document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector(".site-nav");
    const toggle = document.querySelector(".site-nav-toggle");

    if (!nav || !toggle) return;

    toggle.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("site-nav-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll(".site-nav-menu a").forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("site-nav-open");
            toggle.setAttribute("aria-expanded", "false");
        });
    });
});
