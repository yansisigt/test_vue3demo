// src/main.ts
import { createApp } from 'vue';
import App from './App.vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import Login from './views/UserLogin.vue';
import Profile from './views/UserProfile.vue';

// 初始化 CSRF Token（应用启动时获取一次）
import { fetchCsrfToken } from './api/auth';
fetchCsrfToken().then((data)=>{
  console.log('CSRF Token 已获取',data);
}).catch(() => {
  console.warn('未能获取 CSRF Token，可能影响登录安全');
});

const routes = [
  { path: '/', component: Login },
  { path: '/profile', component: Profile },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

createApp(App).use(router).mount('#app');
