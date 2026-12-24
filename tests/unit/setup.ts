// 单元测试在 Node 里运行，只补上界面语言与链接解析用到的几个浏览器全局量
Object.assign(globalThis, {
  location: new URL('http://localhost/?lang=zh'),
  localStorage: { getItem: () => null, setItem: () => undefined },
  document: { documentElement: {}, querySelector: () => null },
  window: globalThis,
});
