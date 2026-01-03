document.addEventListener("DOMContentLoaded", () => {
  const galleryRoot = document.querySelector("[data-gallery]");
  if (!galleryRoot) return;

  const images = JSON.parse(galleryRoot.dataset.gallery);
  const mainImage = document.getElementById("mainImage");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("closeBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0;

  // CLICK ON THUMBNAIL
  galleryRoot.querySelectorAll("[data-index]").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      currentIndex = parseInt(thumb.dataset.index);
      mainImage.src = images[currentIndex];
    });
  });

  // OPEN LIGHTBOX
  mainImage.addEventListener("click", () => {
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    lightboxImg.src = images[currentIndex];
  });

  // CLOSE
  closeBtn.addEventListener("click", () => {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
  });

  // NAVIGATION
  const updateImage = (direction) => {
    currentIndex = (currentIndex + direction + images.length) % images.length;
    lightboxImg.src = images[currentIndex];
  };

  prevBtn.addEventListener("click", () => updateImage(-1));
  nextBtn.addEventListener("click", () => updateImage(1));

  // ZOOM (pinch/drag basic)
  let scale = 1;

  lightboxImg.addEventListener("wheel", (e) => {
    e.preventDefault();
    scale += e.deltaY * -0.001;
    scale = Math.min(Math.max(1, scale), 4);
    lightboxImg.style.transform = `scale(${scale})`;
  });
});
