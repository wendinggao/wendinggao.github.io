const links = document.querySelectorAll(".photographs a");
const viewer = document.querySelector(".viewer");
const stage = viewer.querySelector(".stage");
const picture = stage.querySelector("img");
const counter = viewer.querySelector("output");
let current = 0;

function showPhoto(index) {
  current = (index + links.length) % links.length;
  const photo = links[current].querySelector("img");
  picture.alt = photo.alt;
  picture.sizes = "min(100vw, 150vh)";
  picture.srcset = photo.srcset;
  picture.src = links[current].href;
  counter.textContent = [current + 1, links.length].map(n => String(n).padStart(2, "0")).join(" / ");
}

if (typeof viewer.showModal === "function") {
  links.forEach((link, index) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
    });
  });

  viewer.querySelector(".close").addEventListener("click", () => viewer.close());
  viewer.querySelector(".previous").addEventListener("click", () => showPhoto(current - 1));
  viewer.querySelector(".next").addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
  stage.addEventListener("click", event => {
    if (event.target === stage) viewer.close();
  });

  let start;
  stage.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener("touchend", event => {
    if (!start || window.visualViewport?.scale > 1) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      showPhoto(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  });
}
