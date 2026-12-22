// 把元素滚到所在挂轴的上方。不用 scrollIntoView：它会连同外层页面一起滚动，在手机上把整个画面顶上去
export function scrollWithin(el: Element | null | undefined, top = 58) {
  const box = el?.closest('.scroll-panel__paper');
  if (!el || !box) return;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.scrollTo({ top: box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - top, behavior: smooth ? 'smooth' : 'auto' });
}

// 列表里选中的条目不在眼前时，滚到挂轴中部；已看得见就不动
export function revealWithin(el: Element | null | undefined) {
  const box = el?.closest('.scroll-panel__paper');
  if (!el || !box) return;
  const [a, b] = [el.getBoundingClientRect(), box.getBoundingClientRect()];
  if (a.top < b.top + 8 || a.bottom > b.bottom - 8) box.scrollTo({ top: box.scrollTop + a.top - b.top - (b.height - a.height) / 2 });
}
