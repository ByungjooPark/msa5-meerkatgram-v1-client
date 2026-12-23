<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <main class="page page-narrow stack">
    <p class="notice notice-error">존재하지 않는 페이지입니다.</p>
    <p class="link-row"><RouterLink to="/">메인으로</RouterLink></p>
  </main>
</template>
