/* Shared navigation, footer, portrait fallback and small interactions. */
(function () {
  "use strict";

  const page = document.body.dataset.page || "home";
  const navItems = [
    ["home", "Home", "index.html"],
    ["about", "About", "about.html"],
    ["research", "Research", "research.html"],
    ["publications", "Publications", "publications.html"],
    ["teaching", "Teaching", "teaching.html"],
    ["collaborations", "Collaborations", "collaborations.html"],
    ["contact", "Contact", "contact.html"]
  ];

  const header = document.getElementById("site-header");
  if (header) {
    const links = navItems.map(([key, label, href]) => {
      const current = page === key || (page === "publication-detail" && key === "publications");
      const cls = key === "contact" ? ' class="nav-contact"' : "";
      const aria = current ? ' aria-current="page"' : "";
      return `<a href="${href}"${cls}${aria}>${label}</a>`;
    }).join("");

    header.innerHTML = `
      <header class="site-header">
        <div class="nav-wrap">
          <a class="brand" href="index.html" aria-label="Dilip Kumar Sah home">
            <span class="brand-mark">DS</span>
            <span class="brand-text">
              <strong>DILIP KUMAR SAH</strong>
              <small>ACADEMIC PORTFOLIO</small>
            </span>
          </a>
          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-navigation">☰</button>
          <nav class="site-nav" id="primary-navigation" aria-label="Main navigation">${links}</nav>
        </div>
      </header>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="section-shell">
          <div class="footer-main">
            <div class="footer-brand">
              <a class="brand" href="index.html">
                <span class="brand-mark">DS</span>
                <span class="brand-text"><strong>DILIP KUMAR SAH</strong><small>ACADEMIC PORTFOLIO</small></span>
              </a>
              <p>Mathematics · Research · Teaching<br>Patan Multiple Campus, Tribhuvan University, Nepal.</p>
            </div>
            <nav class="footer-links" aria-label="Footer navigation">
              ${navItems.map(([, label, href]) => `<a href="${href}">${label}</a>`).join("")}
            </nav>
          </div>
          <div class="footer-bottom">
            <span>© ${year} Dilip Kumar Sah. All rights reserved.</span>
            <span>Academic information is subject to verification and update.</span>
          </div>
        </div>
      </footer>`;
  }

  // Mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuButton.textContent = isOpen ? "×" : "☰";
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      }
    });
  }

  // Use the placeholder illustration when the real portrait has not been added.
  document.querySelectorAll(".profile-portrait").forEach(function (image) {
    const frame = image.closest(".portrait-frame, .about-photo-frame");
    image.addEventListener("load", function () {
      if (frame && image.naturalWidth > 0) frame.classList.add("has-photo");
    });
    image.addEventListener("error", function () {
      image.style.display = "none";
      if (frame) frame.classList.remove("has-photo");
    });
    if (image.complete && image.naturalWidth > 0 && frame) frame.classList.add("has-photo");
  });

  // Contact form is a front-end layout until a real email service is configured.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const feedback = document.getElementById("form-feedback");
      if (feedback) {
        feedback.textContent = "This demonstration form is not connected to an email service yet. Add an official email address and connect a form provider before publishing.";
      }
    });
  }
})();
