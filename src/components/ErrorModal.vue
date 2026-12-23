<script setup>
import { onMounted, ref } from 'vue';
import { useErrorStore } from '../store/useErrorStore';

const errorStore = useErrorStore();
const closeButton = ref(null);

// 모달이 열리면 닫기 버튼에 포커스 (엔터키로 뒤 화면의 버튼이 다시 눌리는 것을 방지)
onMounted(() => {
  closeButton.value.focus();
});
</script>

<template>
  <div class="modal-backdrop">
    <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="error-message">
      <p id="error-message">{{ errorStore.message }}</p>
      <!-- 서버에 연결하지 못한 경우 등은 에러 코드가 없음 -->
      <p v-if="errorStore.code" class="modal-code">오류 코드: {{ errorStore.code }}</p>
      <button ref="closeButton" type="button" class="btn btn-block" @click="errorStore.closeError()">닫기</button>
    </div>
  </div>
</template>

<style scoped>
/* 화면 전체를 덮어서 뒤 화면을 클릭할 수 없게 함 */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: var(--color-overlay);
}
.modal {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
  max-width: 320px;
  padding: var(--space-5);
  border-radius: var(--radius);
  background: var(--color-bg);
  text-align: center;
}
.modal-code {
  font-size: var(--font-size-small);
  color: var(--color-text-sub);
}
</style>
