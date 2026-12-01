(() => {
  const gallery = document.querySelector(".demo-workspace");
  if (!gallery) return;

  const video = gallery.querySelector("video");
  const caption = gallery.querySelector("[data-demo-caption]");
  const openClip = gallery.querySelector(".demo-file");
  const clips = gallery.querySelectorAll(".demo-clip");

  for (const clip of clips) {
    clip.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (!clip.hasAttribute("aria-current")) {
        for (const item of clips) item.removeAttribute("aria-current");
        clip.setAttribute("aria-current", "true");
        video.pause();
        video.poster = clip.querySelector("img").src;
        video.src = clip.href;
        caption.textContent = clip.dataset.caption;
        openClip.href = clip.href;
      }
      video.play().catch(() => {
        // Native playback controls and the direct clip link remain available.
      });
    });
  }
})();
