// 把元素滚到所在挂轴的上方。不用 scrollIntoView：它会连同外层页面一起滚动，在手机上把整个画面顶上去
export function scrollWithin(el: Element | null | undefined, top = 58) {
  const box = el?.closest('.scroll-panel__paper');
  if (!el || !box) return;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.scrollTo({ top: box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - top, behavior: smooth ? 'smooth' : 'auto' });
}
