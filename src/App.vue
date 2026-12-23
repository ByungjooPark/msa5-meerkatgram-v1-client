<script setup>
import Header from './components/Header.vue';
import UserInfo from './components/UserInfo.vue';
import ErrorModal from './components/ErrorModal.vue';
import { useErrorStore } from './store/useErrorStore';

const errorStore = useErrorStore();
</script>

<template>
  <Header />
  <UserInfo />
  <router-view /> <!-- vue-router에서 설정한 컴포넌트를 출력하는 위치 -->
  <ErrorModal v-if="errorStore.isOpen" /> <!-- 모든 화면이 함께 사용하는 에러 모달 -->
</template>
