/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 可选的背景音乐地址（相对站点根目录或完整 URL）；不设置则使用实时合成的配乐
  readonly VITE_BGM_URL?: string;
  // public/data 的内容版本，由 vite.config.ts 算出
  readonly VITE_DATA_VERSION?: string;
}

// 讲解长文，由 scripts/vite/content_split.ts 在构建时生成
declare module 'virtual:prose/*' {
  const prose: import('./data/prose').Prose;
  export default prose;
}
