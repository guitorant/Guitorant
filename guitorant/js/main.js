// Main JS — Guitorant

(function () {
  const navbar = document.getElementById("navbar");
  const hamburger = document.querySelector(".navbar__hamburger");
  const navLinks = document.querySelector(".navbar__links");

  function onScroll() {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  hamburger?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  function currentPageFile() {
    const parts = window.location.pathname.split("/").filter(Boolean);
    let file = parts[parts.length - 1] || "";
    if (!file || !file.includes(".")) return "index.html";
    return file;
  }

  function setActiveNavLink() {
    const page = currentPageFile();
    document.querySelectorAll(".navbar__links a").forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      const linkFile = href.split("/").pop().split("#")[0];
      if (linkFile === page) link.classList.add("active");
    });
  }

  setActiveNavLink();

  document.querySelectorAll(".navbar__links a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      hamburger?.setAttribute("aria-expanded", "false");
    });
  });
})();

function toggleDetalle(id) {
  const detalle = document.getElementById('detalle-' + id);
  detalle.classList.toggle('active');
}
