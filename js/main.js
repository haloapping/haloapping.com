const nav = document.querySelector(".site-nav");
const toggle = nav?.querySelector(".nav-toggle");
const navList = nav?.querySelector("#site-nav-list");
const toggleLabel = toggle?.querySelector("[data-nav-label]");
const narrow = window.matchMedia("(max-width: 760px)");

if (nav && toggle && navList) {
  const isOpen = () => nav.hasAttribute("data-open");

  const syncInert = () => {
    navList.inert = narrow.matches && !isOpen();
  };

  const setOpen = (open, { focusToggle = false } = {}) => {
    nav.toggleAttribute("data-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (toggleLabel) {
      toggleLabel.textContent = open ? "Close menu" : "Menu";
    }
    if (focusToggle) toggle.focus();
    syncInert();
  };

  syncInert();

  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  navList.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (isOpen() && !nav.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false, { focusToggle: true });
    }
  });

  nav.addEventListener("focusout", (event) => {
    if (!isOpen() || !event.relatedTarget || nav.contains(event.relatedTarget)) {
      return;
    }
    // Let the browser finish moving focus before the list turns inert.
    requestAnimationFrame(() => {
      if (!nav.contains(document.activeElement)) setOpen(false);
    });
  });

  // The inline nav returns above the breakpoint; never leave the menu open.
  narrow.addEventListener("change", (event) => {
    if (event.matches) syncInert();
    else setOpen(false);
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setOpen(false);
  });
}
