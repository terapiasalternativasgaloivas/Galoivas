"use strict";
const menu = document.querySelector("#menu"),
  nav = document.querySelector("#nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
window
  .matchMedia("(min-width: 1220px)")
  .addEventListener("change", () => toggleMenu(false));
document.querySelector("#year").textContent = new Intl.DateTimeFormat("es-CR", {
  year: "numeric",
  timeZone: "America/Costa_Rica",
}).format(new Date());
function choose(button) {
  for (const other of button.parentElement.children) {
    const active = other === button;
    other.setAttribute("aria-pressed", String(active));
    const panel = document.getElementById(other.getAttribute("aria-controls"));
    panel.hidden = !active;
    if (!active)
      panel.querySelectorAll("details[open]").forEach((d) => (d.open = false));
  }
}
document
  .querySelectorAll(".filters button")
  .forEach((b) => (b.onclick = () => choose(b)));
document.querySelectorAll("summary").forEach(
  (s) =>
    (s.onclick = () => {
      const card = s.parentElement;
      if (!card.open) {
        card.parentElement
          .querySelectorAll("details[open]")
          .forEach((d) => (d.open = false));
        requestAnimationFrame(() => {
          if (card.getBoundingClientRect().top < nav.parentElement.offsetHeight)
            card.scrollIntoView();
        });
      }
    }),
);
function openService(hash) {
  if (!/^#services-\d+$/.test(hash)) return;
  const card = document.getElementById(hash.slice(1));
  if (!card) return;
  choose(
    document.querySelector('[aria-controls="' + card.parentElement.id + '"]'),
  );
  card.open = true;
  card.querySelector("summary").focus({ preventScroll: true });
  card.scrollIntoView();
}
document.querySelectorAll(".related").forEach(
  (link) =>
    (link.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (location.hash !== link.hash) {
        if (location.protocol === "file:") location.hash = link.hash;
        else history.pushState(null, "", link.hash);
      }
      openService(link.hash);
    }),
);
window.addEventListener("hashchange", () => openService(location.hash));
openService(location.hash);
const sections = [...document.querySelectorAll("main>section")];
function mark() {
  const active =
    sections
      .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.32)
      .pop() || sections[0];
  for (const a of nav.children)
    if (a.hash === "#" + active.id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
}
addEventListener("scroll", mark, { passive: true });
mark();
