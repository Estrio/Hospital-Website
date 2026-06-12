// js/index.js

// 1. Swiper Logic
window.addEventListener("load", () => {
  const swiper = new Swiper(".second-right.swiper", {
    loop: true,
    speed: 600,
    autoplay: { delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true },
    slidesPerView: 1.15,
    spaceBetween: 5,
    pagination: { el: ".second-right .swiper-pagination", clickable: true },
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 22 },
      1024: { slidesPerView: 3, spaceBetween: 26 },
    },
  });
});

// 2. Modal Logic
function openAuthModal(view = 'login') {
  const modal = document.getElementById('auth-modal');
  if (modal) {
    modal.classList.remove('hidden');
    toggleAuthView(view);
  } else {
    console.error("Modal not found in the DOM! Check fetching_html.js");
  }
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.add('hidden');
}

function toggleAuthView(view) {
  const loginView = document.getElementById('login-view');
  const signupView = document.getElementById('signup-view');

  if (view === 'login') {
    loginView.classList.remove('hidden');
    signupView.classList.add('hidden');
  } else {
    loginView.classList.add('hidden');
    signupView.classList.remove('hidden');
  }
}

// Close modal when clicking outside the white box
window.addEventListener('click', (e) => {
  const modal = document.getElementById('auth-modal');
  if (e.target === modal) {
    closeAuthModal();
  }
});