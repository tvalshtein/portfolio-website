// Full-screen photo viewer: click a photo, then arrow keys, swipe, or the buttons. Esc closes.
(() => {
  const photos = [...document.querySelectorAll("a.photo")];
  if (!photos.length || !window.HTMLDialogElement) return;
  const box = document.createElement("dialog");
  box.className = "viewer";
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML = `<img alt=""><p class="viewer-count" aria-live="polite"></p>
    <button type="button" class="viewer-prev" aria-label="Previous photo">←</button>
    <button type="button" class="viewer-next" aria-label="Next photo">→</button>
    <button type="button" class="viewer-close" aria-label="Close">×</button>`;
  document.body.append(box);
  const img = box.querySelector("img"), count = box.querySelector("p");
  let at = 0;
  const show = (i) => {
    at = (i + photos.length) % photos.length;
    img.src = photos[at].href;
    img.alt = photos[at].querySelector("img").alt;
    count.textContent = `${at + 1} / ${photos.length}`;
    new Image().src = photos[(at + 1) % photos.length].href;
  };
  photos.forEach((a, i) => a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); show(i); box.showModal();
  }));
  box.querySelector(".viewer-prev").onclick = () => show(at - 1);
  box.querySelector(".viewer-next").onclick = () => show(at + 1);
  box.querySelector(".viewer-close").onclick = () => box.close();
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  box.addEventListener("close", () => { img.removeAttribute("src"); photos[at].focus(); });
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
