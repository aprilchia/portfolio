const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Always start the portfolio homepage at the top on a fresh load or refresh.
// Clear any saved section hash on reload so the browser does not jump to it.
const isPortfolioHome =
  window.location.pathname === "/portfolio/" ||
  window.location.pathname === "/portfolio/index.html" ||
  window.location.pathname === "/" ||
  window.location.pathname === "/index.html";

if (isPortfolioHome) {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  if (window.location.hash) {
    window.history.replaceState(
      null,
      document.title,
      window.location.pathname + window.location.search
    );
  }

  window.addEventListener("pageshow", () => {
    window.scrollTo(0, 0);
  });
}
