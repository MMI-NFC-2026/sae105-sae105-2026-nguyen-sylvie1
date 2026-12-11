
const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const lightboxImg = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const items = [...document.querySelectorAll("[data-full-img]")];
  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    lightboxImg.src = item.dataset.fullImg;
    lightboxImg.alt = item.dataset.fullAlt || item.alt || item.getAttribute("aria-label") || "";
    lightboxCaption.textContent = item.dataset.fullCaption || "";
    lightboxCaption.hidden = !lightboxCaption.textContent;
  };

  document.body.addEventListener("click", (event) => {
    const item = event.target.closest("[data-full-img]");
    if (item) {
      showImage(items.indexOf(item));
      lightbox.showModal();
      return;
    }

    if (event.target.closest("[data-lightbox-prev]")) {
      showImage(currentIndex - 1);
    } else if (event.target.closest("[data-lightbox-next]")) {
      showImage(currentIndex + 1);
    } else if (event.target.closest("[data-lightbox-close]")) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(currentIndex + 1);
    }
  });
}