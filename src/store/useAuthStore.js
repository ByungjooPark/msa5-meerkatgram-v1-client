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

  // 3. Actions: Stste를 변경하거나 비지니스 로직 처리를 담당하는 메소드
  const clearAuthStore = () => {
    isLoggedIn.value = false;
    accessToken.value = '';
    userInfo.value = null;
  }

  /**
   * // 로그인 결과를 State에 저장하는 메소드
   * @param {Object} newUserInfo 
   * @param {string} newAccessToken 
   */
  const setAuthState = (newUserInfo, newAccessToken) => {
    accessToken.value = newAccessToken;
    userInfo.value = newUserInfo;
    isLoggedIn.value = true;
  }

  const reissue = async () => {
    try {
      const response = await myAxios.post('/api/auth/reissue-token');
      accessToken.value = response.data.payload.accessToken;
      userInfo.value = response.data.payload.user;
      isLoggedIn.value = true;
    } catch(error) {
      console.error(error);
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
