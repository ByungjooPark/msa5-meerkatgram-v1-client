<script setup>
import { onBeforeMount, ref } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios';
import { useErrorStore } from '../../store/useErrorStore';

const errorStore = useErrorStore();

const posts = ref([]);
const nextPage = ref(0);
const hasNext = ref(true);

const getPagination = async () => {
  try {
    const params = {
      page: nextPage.value,
    };

    const response = await myAxios.get('/api/posts', { params });
    posts.value.push(...response.data.payload.posts);
    nextPage.value = response.data.payload.page + 1;
    hasNext.value = response.data.payload.hasNext;
  } catch (error) {
    errorStore.openError(error);
  }
}

// -----------------------
// 라이프 사이클 훅스
// -----------------------
onBeforeMount(getPagination);

</script>

<template>
  <main class="page">
    <div class="post-grid">
      <div v-for="post in posts" :key="post.id">
        <RouterLink class="post-thumb" :to="`/posts/${post.id}`">
          <img :src="post.image" :alt="post.id">
        </RouterLink>
      </div>
    </div>
    <div class="more">
      <button
        v-if="hasNext"
        class="btn btn-outline"
        @click="getPagination()"
      >더 보기</button>
    </div>
  </main>
</template>

<style scoped>
.post-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2);
}
.post-thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
}
.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-surface);
}
.more {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
