<template>
  <div style="padding: 20px; max-width: 400px; margin: auto">
    <h2>用户登录</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <input v-model="form.email" placeholder="邮箱" style="width: 100%; margin: 8px 0" />
      </div>
      <div>
        <input
          v-model="form.password"
          type="password"
          placeholder="密码"
          style="width: 100%; margin: 8px 0"
        />
      </div>
      <button type="submit" :disabled="loading" style="width: 100%">
        {{ loading ? '登录中...' : '登录' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { login } from '@/api/auth';
import { useRouter } from 'vue-router';

const form = reactive({ email: 'test@example.com', password: 'password' });
const loading = ref(false);
const router = useRouter();

const handleLogin = async () => {
  loading.value = true;
  try {
    await login(form);
    alert('✅ 登录成功！');
    router.push('/profile');
  } catch (err) {
    console.error(err);
    alert('❌ 登录失败，请查看控制台');
  } finally {
    loading.value = false;
  }
};
</script>
