import { defineStore } from "pinia";
import { ref } from "vue";
import { getErrorCode, getErrorMessage } from "../utils/errorMessage";

export const useErrorStore = defineStore('errorStore', () => {
  // State
  const isOpen = ref(false); // 에러 모달 출력 여부
  const code = ref('');
  const message = ref('');

  // Actions
  /**
   * 에러 모달 열기 (화면의 catch에서 호출)
   * @param {Error} error catch에서 받은 에러
   */
  const openError = (error) => {
    code.value = getErrorCode(error);
    message.value = getErrorMessage(error);
    isOpen.value = true;
  }

  // 에러 모달 닫기
  const closeError = () => {
    isOpen.value = false;
  }

  return {
    // State
    isOpen,
    code,
    message,

    // Actions
    openError,
    closeError,
  }
});
