<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';
import myAxios from '../api/myAxios';
import { useErrorStore } from '../store/useErrorStore';

const router = useRouter();
const authStore = useAuthStore();
const errorStore = useErrorStore();

const redirectLogin = () => {
  // URL을 히스토리 스택에 추가하고 해당 URL로 이동
  router.push('/login');
}

const redirectSignUp = () => {
  router.push('/sign-up');
}

const logout = async () => {
  try {
    await myAxios.post('/api/auth/logout');
    authStore.clearAuthStore();
  } catch(error) {
    // 로그인이 만료되어 실패하면 이미 로그아웃 상태이므로, 실패로 안내하지 않음
    if(!authStore.isLoggedIn) {
      return;
    }

    errorStore.openError(error);
  }
}

</script>

<template>
  <header class="header">
    <RouterLink class="logo" to="/">Meerkatgram</RouterLink>
    <div class="header-actions">
      <button
        v-if="!authStore.isLoggedIn"
        class="btn btn-small btn-outline"
        @click="redirectLogin()"
      >로그인</button>

      <button
        v-if="!authStore.isLoggedIn"
        class="btn btn-small"
        @click="redirectSignUp()"
      >회원가입</button>

      <button
        v-if="authStore.isLoggedIn"
        class="btn btn-small"
        @click="logout()"
      >로그아웃</button>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--width-wide);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.logo {
  font-size: 22px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: -0.02em;
}
.header-actions {
  display: flex;
  gap: var(--space-2);
}
</style>
