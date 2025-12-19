<template>
  <div style="padding: 20px">
    <h2>用户资料</h2>
    <pre v-if="user">{{ JSON.stringify(user, null, 2) }}</pre>
    <p v-else>加载中...</p>
    <button @click="handleLogout">退出登录</button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getUser, logout } from '@/api/auth';
import { useRouter } from 'vue-router';

interface User {
  id: number | string;
  name: string;
  email?: string;
}

const user = ref<User | null>(null);
const router = useRouter();

onMounted(async () => {
  try {
    const res = await getUser();
    user.value = res.data;
  } catch (err) {
    console.error(err);
    alert('获取用户信息失败');
    router.push('/');
  }
});

const handleLogout = async () => {
  await logout();
  alert('已退出登录');
  router.push('/');
};
</script>
