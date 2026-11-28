// PixelForge website configuration.
// Replace these two values before publishing.
const PIXELFORGE_EMAIL = "14jatinpatel@gmail.com";
const PIXELFORGE_WHATSAPP = "918087857108"; // Country code + number; digits only.

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  document.querySelectorAll("[data-email]").forEach(el => {
    el.href = `mailto:${PIXELFORGE_EMAIL}`;
    if (el.dataset.showEmail === "true") el.textContent = PIXELFORGE_EMAIL;
  });

  document.querySelectorAll("[data-whatsapp]").forEach(el => {
    const message = encodeURIComponent("Hello PixelForge, I'd like to discuss a project.");
    el.href = `https://wa.me/${PIXELFORGE_WHATSAPP}?text=${message}`;
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const service = String(data.get("service") || "General enquiry");
      const message = String(data.get("message") || "").trim();

      const subject = encodeURIComponent(`PixelForge enquiry: ${service}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`
      );

      // This opens the visitor's configured email app. It does not send in the background.
      window.location.href = `mailto:${PIXELFORGE_EMAIL}?subject=${subject}&body=${body}`;
      const status = document.querySelector("#form-status");
      if (status) status.textContent = "Your email app should open with the enquiry prepared. Review it and press Send.";
    });
  }
});
