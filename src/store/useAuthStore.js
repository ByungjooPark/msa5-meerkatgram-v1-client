import { defineStore } from "pinia";
import { ref } from "vue";
import myAxios from "../api/myAxios";

export const useAuthStore = defineStore('authStore', () => {
  // 1. State: 모든 컴포넌트가 공유하는 중앙 데이터
  const isLoggedIn = ref(false);
  const accessToken = ref('');
  const userInfo = ref(null);
  const isReissued = ref(false); // 화면을 처음 불러온 뒤, 토큰 재발급 시도 여부를 저장하는 플래그

  // 2. Getters: State를 기반으로 계산된 파생 데이터

  // 3. Actions: State를 변경하거나 비지니스 로직 처리를 담당하는 메소드
  // 로그인 정보를 모두 비워 로그아웃 상태로 변경
  const clearAuthStore = () => {
    isLoggedIn.value = false;
    accessToken.value = '';
    userInfo.value = null;
  }

  /**
   * 로그인 결과를 State에 저장하는 메소드
   * @param {Object} newUserInfo 
   * @param {string} newAccessToken 
   */
  const setAuthState = (newUserInfo, newAccessToken) => {
    accessToken.value = newAccessToken;
    userInfo.value = newUserInfo;
    isLoggedIn.value = true;
  }

  // 진행 중인 토큰 재발급 요청 (화면에 보여줄 값이 아니므로 ref로 만들지 않음)
  let reissueRequest = null;

  /**
   * 토큰 재발급
   *   - 리프레시 토큰은 한 번만 사용할 수 있으므로, 이미 진행 중이면 새로 요청하지 않고 같은 결과를 기다린다.
   */
  const reissue = () => {
    if(!reissueRequest) {
      reissueRequest = requestReissue().finally(() => {
        reissueRequest = null;
      });
    }

    return reissueRequest;
  }

  // 토큰 재발급 API 호출 (실패하면 예외를 던지지 않고, 로그아웃 상태로 변경)
  const requestReissue = async () => {
    try {
      const response = await myAxios.post('/api/auth/reissue-token');
      setAuthState(response.data.payload.user, response.data.payload.accessToken);
    } catch(error) {
      // 로그인하지 않은 상태로 화면을 처음 열면 리프레시 토큰이 없어 실패하는 것이 정상
      console.error(error);
      clearAuthStore();
    } finally {
      isReissued.value = true;
    }
  }

  return {
    // State
    isLoggedIn,
    accessToken,
    userInfo,
    isReissued,

    // Getters

    // Actions
    clearAuthStore,
    setAuthState,
    reissue,
  }
});
