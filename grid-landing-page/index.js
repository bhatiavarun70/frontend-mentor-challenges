const menuButton = document.querySelector(".nav-menu-btn");
const menu = document.querySelector("#menu");
const menuContent = document.querySelector(".menu-content");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
});

menu.addEventListener("click", (event) => {
  if (!menuContent.contains(event.target)) {
    menu.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
