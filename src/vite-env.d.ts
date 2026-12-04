/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 可选的背景音乐地址（相对站点根目录或完整 URL）；不设置则使用实时合成的配乐
  readonly VITE_BGM_URL?: string;
}
