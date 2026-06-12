// js/index.js
window.addEventListener("load", () => {
  const swiper = new Swiper(".second-right.swiper", {
    loop: true,
    speed: 600,

    // Auto sliding
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    // How many cards shown
    slidesPerView: 1.15,
    spaceBetween: 5,

    // Dots
    pagination: {
      el: ".second-right .swiper-pagination",
      clickable: true,
    },

    // Responsive
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 22 },
      1024: { slidesPerView: 3, spaceBetween: 26 },
    },
  });
});