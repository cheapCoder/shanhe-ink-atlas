// 嵌入模式：网址带 ?embed 时，页面作为别处网页里的一扇小窗——不经开篇、不自动发声，只留地图、纪年、时间轴与所指条目；
// ?embed=play 则随即开始播放
const param = new URLSearchParams(location.search).get('embed');

export const EMBED = param !== null;
export const EMBED_PLAYS = param === 'play';

// 小窗不抢所在网页的滚动：滚轮须按住 Ctrl 或 ⌘，触屏须用双指
export const embedAccepts = (e: Event): boolean =>
  e.type === 'wheel' ? (e as WheelEvent).ctrlKey || (e as WheelEvent).metaKey : e.type !== 'touchstart' || (e as TouchEvent).touches.length > 1;

export function embedCode(link: string, title: string): string {
  const url = new URL(link);
  url.searchParams.set('embed', '1');
  const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<iframe src="${attr(url.href)}" title="${attr(title)}" width="100%" height="520" style="border:0" loading="lazy" allow="fullscreen"></iframe>`;
}
