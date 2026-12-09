/* =========================================================
   JASMIN SOLER | COMMUNICATIONS PORTFOLIO
   Small script for two things only:
   1. Opening and closing the mobile navigation menu
   2. Keeping the copyright year in the footer current
   You do not need to edit this file.
   ========================================================= */

(function () {
  "use strict";

  // Tell the CSS that JavaScript is running (used for the mobile menu)
  document.documentElement.classList.remove("no-js");

  /* ---------- 1. Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var closeMenu = function () {
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".nav-toggle__text").textContent = "Menu";
      nav.classList.remove("is-open");
    };

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        toggle.setAttribute("aria-expanded", "true");
        toggle.querySelector(".nav-toggle__text").textContent = "Close";
        nav.classList.add("is-open");
      }
    });

    // Close the menu with the Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close the menu if the window is resized to desktop width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) {
        closeMenu();
      }
    });
  }

  /* ---------- 2. Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
