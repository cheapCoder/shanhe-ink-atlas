// 预处理数据（疆域、底图）的网址：带上按内容算出的版本号（见 vite.config.ts），托管方可以让浏览器长期缓存，
// 数据一更新网址就变，新版代码不会读到缓存里的旧数据。root 供后台线程使用：那里没有页面的相对路径基准，由调用方传入绝对地址
export const DATA_ROOT = `${import.meta.env.BASE_URL}data/`;

export const dataFile = (path: string, root = DATA_ROOT): string => `${root}${path}?v=${import.meta.env.VITE_DATA_VERSION ?? ''}`;
