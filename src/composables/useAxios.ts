// src/composables/useAxios.ts
import axios, { AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // 必须：携带 Cookie（CSRF 依赖）
});

// 请求拦截器：自动附加 X-XSRF-TOKEN
api.interceptors.request.use((config) => {
  if (config.method !== 'get' && config.method !== 'GET') {
    const xsrfCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('XSRF-TOKEN='));
    if (xsrfCookie) {
      const token = xsrfCookie.split('=')[1];
      config.headers['X-XSRF-TOKEN'] = decodeURIComponent(token);
    }
  }
  return config;
});

// 响应拦截器：统一处理 HTTP 状态码
api.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    const status = error.response?.status;

    switch (status) {
      case 400:
        console.error('请求参数错误');
        break;
      case 401:
        console.error('未认证，请登录');
        // 可跳转路由：router.push('/login')
        break;
      case 403:
        console.error('禁止访问');
        break;
      case 404:
        console.error('接口不存在');
        break;
      case 419: // Laravel CSRF token mismatch
        console.warn('CSRF 令牌失效，正在刷新页面...');
        window.location.reload();
        return Promise.reject(error);
      case 500:
        console.error('服务器内部错误');
        break;
      default:
        console.error('网络请求失败:', error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
