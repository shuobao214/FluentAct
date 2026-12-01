/* Progressive enhancements only: the page, images, and videos work without JS. */
(() => {
  "use strict";

  const videos = [...document.querySelectorAll("video")];
  videos.forEach((video) => {
    video.addEventListener("play", () => {
      videos.forEach((other) => { if (other !== video) other.pause(); });
    });
  });

  const dialog = document.querySelector(".image-dialog");
  if (dialog && typeof dialog.showModal === "function") {
    const image = dialog.querySelector("img");
    const caption = document.getElementById("image-dialog-caption");
    let trigger;
    document.querySelectorAll("[data-lightbox]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        trigger = link;
        image.src = link.href;
        image.alt = link.querySelector("img").alt;
        caption.textContent = link.dataset.caption;
        dialog.showModal();
        document.body.classList.add("dialog-open");
        dialog.querySelector(".image-dialog-content").scrollTo(0, 0);
      });
    });
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      trigger?.focus({ preventScroll: true });
    });
  }

  const copyButton = document.querySelector("[data-copy-citation]");
  const citation = document.getElementById("citation-text");
  if (copyButton && citation) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      const status = document.getElementById("copy-status");
      status.textContent = "";
      try {
        await navigator.clipboard.writeText(citation.textContent.trim());
        status.textContent = "Copied!";
        return;
      } catch {
        // Local pages and embedded browsers may only allow copying a selection.
      }
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(citation);
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        if (document.execCommand("copy")) {
          selection.removeAllRanges();
          status.textContent = "Copied!";
          return;
        }
      } catch {
        // Keep the selected text available to the browser's Copy command.
      }
      status.textContent = "BibTeX selected. Use your browser’s Copy command.";
    });
  }

  const sectionLinks = [...document.querySelectorAll(".nav-links a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    sectionLinks.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section) observer.observe(section);
    });
  }
})();
