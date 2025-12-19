/// <reference types="vite/client" />
// src/env.d.ts
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  // 可根据需要添加其他环境变量
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
