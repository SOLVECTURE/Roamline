// Keep only the geometry needed for the next navigation. No DOM nodes are retained.
let entry, exit;
function reduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export function remember(event, p) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || reduced()) return;
  const image = event.currentTarget
    .closest("article")
    ?.querySelector("[data-product]");
  if (image)
    entry = {
      id: p.id,
      from: image.getBoundingClientRect(),
      at: Date.now(),
      url: location.href,
    };
}
function move(el, from) {
  const to = el.getBoundingClientRect();
  if (
    !to.width ||
    !from.width ||
    reduced() ||
    to.top > innerHeight ||
    to.bottom < 0
  )
    return;
  el.animate(
    [
      {
        transformOrigin: "top left",
        transform:
          "translate(" +
          (from.x - to.x) +
          "px," +
          (from.y - to.y) +
          "px) scale(" +
          from.width / to.width +
          ")",
      },
      { transformOrigin: "top left", transform: "none" },
    ],
    { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" },
  );
}
export function enterProduct(el, id) {
  if (entry?.id !== id || Date.now() - entry.at > 4000) return;
  const { from, url } = entry;
  entry = null;
  const frame = requestAnimationFrame(() => {
    if (el.isConnected) move(el, from);
  });
  const back = () => {
    if (url === location.href)
      exit = { from: el.getBoundingClientRect(), id, at: Date.now() };
  };
  window.addEventListener("popstate", back);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("popstate", back);
  };
}
export function restoreCard(el, id) {
  if (!exit || exit.id !== id || Date.now() - exit.at > 2500) return;
  const { from } = exit;
  exit = null;
  requestAnimationFrame(() => {
    if (el?.isConnected) move(el, from);
  });
}
