/* Shared behaviour for the site shell on every page. */
(function () {
  "use strict";

  var toggle = document.querySelector(".site-menu-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") === "true" &&
          !event.target.closest(".site-header")) {
        setOpen(false);
      }
    });
  }

  /* Mark the current section when a page did not set aria-current itself. */
  if (nav && !nav.querySelector('[aria-current="page"]')) {
    var path = window.location.pathname;
    var section = null;
    if (/\/Lab_work\//.test(path)) section = "Lab Work";
    else if (/\/my_world\//.test(path)) section = "Experiences";
    else if (/lab-work-index\.html$/.test(path)) section = "Documentation";
    else if (/about-the-author\.html$/.test(path)) section = "About";
    else if (/\/(index\.html)?$/.test(path)) section = "Home";
    if (section) {
      nav.querySelectorAll("a").forEach(function (link) {
        if (link.textContent.trim() === section) link.setAttribute("aria-current", "page");
      });
    }
  }

  /* Open the lab code card when linked directly with #code. */
  var codeCard = document.getElementById("code");
  if (codeCard && window.location.hash === "#code") codeCard.open = true;

  /* Copy buttons in lab code cards. */
  document.querySelectorAll("[data-copy-target]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-copy-target"));
      if (!target || !navigator.clipboard) return;
      navigator.clipboard.writeText(target.textContent).then(function () {
        var original = button.textContent;
        button.textContent = "Copied";
        setTimeout(function () { button.textContent = original; }, 1600);
      }).catch(function () { /* clipboard unavailable: leave the label alone */ });
    });
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();

/* Instant navigation: prerender same-site pages on hover/touch intent
   (Speculation Rules, Chrome). Other browsers simply ignore it. */
(function () {
  "use strict";
  if (!HTMLScriptElement.supports || !HTMLScriptElement.supports("speculationrules")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var rules = {
    prerender: [{
      source: "document",
      where: { and: [
        { href_matches: "/*" },
        { not: { href_matches: "/*#*" } },
        { not: { selector_matches: "[target=_blank]" } }
      ]},
      eagerness: "moderate"
    }]
  };
  var script = document.createElement("script");
  script.type = "speculationrules";
  script.textContent = JSON.stringify(rules);
  document.head.appendChild(script);
})();
