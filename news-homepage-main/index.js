const hamburgerBtn = document.querySelector(".hamburger-btn");
const closeBtn = document.querySelector(".close-btn");
const navMenuContainer = document.querySelector(".nav-menu-container");
const menuOverlay = document.querySelector(".menu-overlay");

function toggleMenu() {
  navMenuContainer.classList.toggle("active");
  menuOverlay.classList.toggle("active");
  document.body.classList.toggle("no-scroll");
}

hamburgerBtn.addEventListener("click", toggleMenu);
closeBtn.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", toggleMenu);
