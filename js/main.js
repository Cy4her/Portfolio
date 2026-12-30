"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const nav = navbar?.querySelector("nav");
  if (!nav) return;
  const mobile = window.matchMedia("(max-width: 850px)");
  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-controls", nav.id);
  toggle.innerHTML = "<span></span><span></span><span></span>";
  navbar.append(toggle);
  const brand = navbar.querySelector(".brand");
  const content = Array.from(document.body.children).filter(el => el !== navbar && el.matches("main, section, footer, .skip-link"));
  function setMenu(open, restore = false) {
    navbar.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    nav.inert = mobile.matches && !open;
    content.forEach(el => { el.inert = open; });
    if (open) nav.querySelector("a")?.focus();
    if (restore) toggle.focus();
  }
  setMenu(false);
  document.body.classList.add("js-ready");
  toggle.addEventListener("click", () => setMenu(!navbar.classList.contains("menu-open"), navbar.classList.contains("menu-open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  mobile.addEventListener("change", () => setMenu(false));
  document.addEventListener("keydown", event => {
    if (!navbar.classList.contains("menu-open")) return;
    if (event.key === "Escape") { event.preventDefault(); setMenu(false, true); }
    if (event.key === "Tab") {
      const items = [brand, ...nav.querySelectorAll("a"), toggle].filter(Boolean);
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
});
