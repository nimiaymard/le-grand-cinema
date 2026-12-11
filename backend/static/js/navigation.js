"use strict";

const navbar = document.querySelector(".navbar");
const toggle = document.querySelector(".navbar-toggle");
const menu = document.getElementById("navbar-menu");

if (navbar && toggle && menu) {
    const mobile = window.matchMedia("(max-width: 960px)");

    function setMenuState(expanded) {
        toggle.setAttribute("aria-expanded", String(expanded));
        toggle.setAttribute(
            "aria-label",
            expanded ? "Fermer le menu" : "Ouvrir le menu"
        );

        menu.hidden = mobile.matches && !expanded;
    }

    function syncNavigation() {
        const focusInMenu = menu.contains(document.activeElement);
        const focusOnToggle = document.activeElement === toggle;

        toggle.hidden = !mobile.matches;
        setMenuState(!mobile.matches);

        if (mobile.matches && focusInMenu) {
            toggle.focus();
        } else if (!mobile.matches && focusOnToggle) {
            menu.querySelector("a")?.focus();
        }
    }

    toggle.addEventListener("click", function () {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        setMenuState(!expanded);
    });

    navbar.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            mobile.matches &&
            toggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenuState(false);
            toggle.focus();
        }
    });

    document.addEventListener("click", function (event) {
        if (mobile.matches && !navbar.contains(event.target)) {
            if (menu.contains(document.activeElement)) {
                toggle.focus();
            }

            setMenuState(false);
        }
    });

    mobile.addEventListener("change", syncNavigation);

    syncNavigation();
}
