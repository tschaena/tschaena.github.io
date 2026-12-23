// The page works without this file: videos then open on YouTube.

// Load the YouTube player only after a click.
for (const link of document.querySelectorAll("a[data-youtube]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const frame = document.createElement("iframe");
    frame.className = "video-frame";
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1`;
    frame.title = link.dataset.title;
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    link.replaceWith(frame);
    frame.focus();
  });
}

// Pause button for GIFs. Starts paused if the visitor prefers reduced motion.
for (const box of document.querySelectorAll(".anim")) {
  const image = box.querySelector("img");
  const button = document.createElement("button");
  let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  const update = () => {
    image.src = playing ? box.dataset.gif : box.dataset.still;
    button.textContent = playing ? "Pause demo" : "Play demo";
  };
  button.type = "button";
  button.addEventListener("click", () => {
    playing = !playing;
    update();
  });
  update();
  box.querySelector("source")?.remove();
  box.append(button);
}
