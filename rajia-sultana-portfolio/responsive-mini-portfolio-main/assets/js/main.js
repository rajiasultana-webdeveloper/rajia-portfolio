/*=============== FILTERS TABS ===============*/

const tabs = document.querySelectorAll("[data-target]");
const tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const target = document.querySelector(tab.dataset.target);

        tabContents.forEach((tabContent) => {
            tabContent.classList.remove("filters__active");
        });

        if (target) {
            target.classList.add("filters__active");
        }

        tabs.forEach((tab) => {
            tab.classList.remove("filter-tab-active");
        });

        tab.classList.add("filter-tab-active");

    });

});


/*=============== DARK LIGHT THEME ===============*/

const themeButton = document.getElementById("theme-button");

if (themeButton) {

    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        const icon = themeButton.querySelector("i");

        if (document.body.classList.contains("dark-theme")) {
            icon.classList.remove("ri-moon-line");
            icon.classList.add("ri-sun-line");
        } else {
            icon.classList.remove("ri-sun-line");
            icon.classList.add("ri-moon-line");
        }

    });

}


/*=============== SCROLL REVEAL ===============*/

if (typeof ScrollReveal !== "undefined") {

    const sr = ScrollReveal({
        origin: "top",
        distance: "60px",
        duration: 1800,
        delay: 200,
        reset: false
    });

    sr.reveal(".profile__border");
    sr.reveal(".profile__name", { delay: 300 });
    sr.reveal(".profile__profession", { delay: 400 });
    sr.reveal(".profile__social", { delay: 500 });
    sr.reveal(".profile__info", { delay: 600 });
    sr.reveal(".profile__buttons", { delay: 700 });
    sr.reveal(".filters", { delay: 800 });
    sr.reveal(".footer", { delay: 900 });

}