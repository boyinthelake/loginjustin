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

const header = document.querySelector(".header");

function updateHeader() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();

const gamesSwiper = new Swiper(".games-slider", {

    slidesPerView: 1,

    spaceBetween: 40,

    loop: true,

    speed: 700,

    grabCursor: true,

    navigation: {
        nextEl: ".games-slider .swiper-button-next",
        prevEl: ".games-slider .swiper-button-prev",
    },

    pagination: {
        el: ".games-slider .swiper-pagination",
        clickable: true,
    },

    keyboard: {
        enabled: true,
        onlyInViewport: true,
    }

});

const musicsSwiper = new Swiper(".musics-slider", {

    slidesPerView: 1,

    spaceBetween: 40,

    loop: true,

    speed: 700,

    grabCursor: true,

    navigation: {
        nextEl: ".musics-slider .swiper-button-next",
        prevEl: ".musics-slider .swiper-button-prev",
    },

    pagination: {
        el: ".musics-slider .swiper-pagination",
        clickable: true,
    },

    keyboard: {
        enabled: true,
        onlyInViewport: true,
    }

});