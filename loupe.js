// The loupe, as in the songbook: a click on an image fades in a circle that shows the spot under the cursor
// magnified. It stays on while the cursor moves over the other images too, until the next click (or Esc).
(() => {
  const SIZE = 270, ZOOM = 2.5, BORDER = 3;  // (the size and the border are also in style.css: .loupe)
  const lens = Object.assign(document.createElement("div"), { className: "loupe" });
  document.body.append(lens);
  let on = false, last = null;

  const imageAt = (x, y) => {
    const el = document.elementFromPoint(x, y);
    return el && el.matches("figure img") ? el : null;
  };
  function show() {
    const img = on && last && imageAt(last.x, last.y);
    lens.classList.toggle("on", !!img);
    if (!img) return;
    const r = img.getBoundingClientRect(), x = last.x - r.left, y = last.y - r.top, mid = SIZE / 2 - BORDER;
    Object.assign(lens.style, {
      left: `${last.x - SIZE / 2}px`,
      top: `${last.y - SIZE / 2}px`,
      backgroundImage: `url("${img.currentSrc || img.src}")`,
      backgroundSize: `${r.width * ZOOM}px ${r.height * ZOOM}px`,
      backgroundPosition: `${mid - x * ZOOM}px ${mid - y * ZOOM}px`,
    });
  }
  function toggle(state) {
    on = state;
    document.body.classList.toggle("loupe-on", on);
    show();
  }

  document.addEventListener("click", e => {
    last = { x: e.clientX, y: e.clientY };
    if (e.target.matches("figure img")) toggle(!on);
    else if (on) toggle(false);
  });
  document.addEventListener("mousemove", e => { last = { x: e.clientX, y: e.clientY }; if (on) show(); });
  addEventListener("scroll", () => { if (on) show(); }, { passive: true });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && on) toggle(false); });
})();
