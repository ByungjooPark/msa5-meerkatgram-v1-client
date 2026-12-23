import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";
import router from "../router/router";

// 인터셉터에서 따로 처리하는 API의 주소
//    - 토큰 재발급 주소는 `useAuthStore.js`에도 있으므로, 바꿀 때 함께 변경할 것
const AUTH_API = {
  REISSUE_TOKEN: '/api/auth/reissue-token',
  LOGOUT: '/api/auth/logout',
};

const myAxios = axios.create({
  // Axios 호출 시, url 가장 앞에 내가 설정한 값을 접두사로 붙인다.
  //    - 개발 환경: `.env`에 값을 설정하지 않는다. (`vite.config.js`의 프록시가 `/api` 요청을 백엔드로 전달)
  //    - 배포 환경: 화면과 API 서버의 주소가 다르면 `.env`에 API 서버의 Origin을 설정 (끝에 `/` 없이)
  //        예) VITE_API_SERVER_URL=https://api.example.com
  //    - `VITE_`로 시작하는 값은 브라우저에 그대로 공개되므로, 비밀번호나 키를 넣지 않는다.
  baseURL: import.meta.env.VITE_API_SERVER_URL,
  // header 셋팅
  headers: {
    'Content-Type': 'application/json',
  },
  // 크로스 도메인(서로 다른 도메인)에 요청을 보낼 때,
  // credential 정보를 담아서 보낼지 여부를 설정
  //    credential 정보: Cookies, Header Authorization 항목 등
  withCredentials: true,
});

// Request Interceptor
myAxios.interceptors.request.use(async (config) => {
  const authStore = useAuthStore();

  if(config.url !== AUTH_API.REISSUE_TOKEN && authStore.isLoggedIn) {
    // 엑세스 토큰 만료 확인
    //    - 요청이 백엔드에 도착하는 사이에 만료되지 않도록, 만료 1분 전부터 재발급한다.
    const claims = jwtDecode(authStore.accessToken);
    const now = dayjs().unix();
    const expTime = dayjs.unix(claims.exp).add(-1, 'minute').unix();

    if(now >= expTime) {
      await authStore.reissue();

      // 갱신에 실패하면 원래 요청을 보내지 않는다
      if(!authStore.isLoggedIn) {
        // 로그아웃은 로그인 화면으로 보내지 않고 로그아웃 처리를 이어 감
        if(config.url !== AUTH_API.LOGOUT) {
          router.replace({ path: '/login' });
        }
        const error = new Error('토큰 갱신 실패');
        // 화면에서 백엔드의 에러와 같은 방법으로 처리할 수 있도록, 로그인 만료 코드를 설정
        error.response = { data: { code: 'E04' } };
        return Promise.reject(error);
      }
    }
  }

  // 엑세스 토큰이 있으면 Header의 Authorization에 Bearer 토큰을 셋팅
  //    토큰 재발급 요청은 제외 (만료된 엑세스 토큰을 함께 보내면 백엔드의 필터가 401로 거부한다.)
  if(config.url !== AUTH_API.REISSUE_TOKEN && authStore.accessToken) {
    config.headers.Authorization = `Bearer ${authStore.accessToken}`;
  }

  return config;
});

// Response Interceptor
myAxios.interceptors.response.use(
  // 성공하면 그대로 반환
  (response) => response,
  // 실패하면 로그인 만료(E02, E04)만 여기서 공통으로 처리하고, 에러는 요청한 화면의 catch로 전달
  (error) => {
    const code = error.response?.data?.code;
    const url = error.config?.url;

    // 토큰 재발급의 실패는 `authStore.reissue()`에서 처리
    if(['E02', 'E04'].includes(code) && url !== AUTH_API.REISSUE_TOKEN) {
      useAuthStore().clearAuthStore();

      // 로그아웃은 로그인 화면으로 보내지 않음
      if(url !== AUTH_API.LOGOUT) {
        router.replace({ path: '/login' });
      }
    }

    return Promise.reject(error);
  }
);

export default myAxios;
