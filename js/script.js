const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("#nav-menu");

menuBtn.addEventListener("click", function () {

    const isOpen = menuBtn.getAttribute("aria-expanded");

    if (isOpen === "true") {
        menuBtn.setAttribute("aria-expanded", "false");
    } else {
        menuBtn.setAttribute("aria-expanded", "true");
    }

});

navMenu.addEventListener("click", function () {
    menuBtn.setAttribute("aria-expanded", "false");
});