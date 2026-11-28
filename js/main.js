
/* ==========================================
   PIXELFORGE DIGITAL SOLUTIONS
   Main JavaScript - Version 1.1
========================================== */

// BUSINESS CONFIGURATION

const PIXELFORGE_EMAIL = "14jatinpatel@gmail.com";

// Replace with your actual WhatsApp number.
// Format: 91 followed by your 10-digit number.
const PIXELFORGE_WHATSAPP = "91YOURNUMBER";

// FormSubmit endpoint
const FORM_ENDPOINT =
  "https://formsubmit.app/f/ahpess38pk";


document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================
     1. MOBILE NAVIGATION
  ========================================== */

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {

    toggle.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("open");

      toggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

    });

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");

        toggle.setAttribute("aria-expanded", "false");

      });

    });

  }


  /* ==========================================
     2. AUTOMATIC COPYRIGHT YEAR
  ========================================== */

  document.querySelectorAll("[data-year]").forEach(element => {

    element.textContent = new Date().getFullYear();

  });


  /* ==========================================
     3. BUSINESS EMAIL
  ========================================== */

  document.querySelectorAll("[data-email]").forEach(element => {

    element.href = `mailto:${PIXELFORGE_EMAIL}`;

    if (element.dataset.showEmail === "true") {

      element.textContent = PIXELFORGE_EMAIL;

    }

  });


  /* ==========================================
     4. WHATSAPP CONNECTION
  ========================================== */

  const whatsappConfigured =
    /^\d{10,15}$/.test(PIXELFORGE_WHATSAPP);

  document.querySelectorAll("[data-whatsapp]").forEach(element => {

    if (whatsappConfigured) {

      const message = encodeURIComponent(
        "Hello PixelForge! I would like to discuss a project."
      );

      element.href =
        `https://wa.me/${PIXELFORGE_WHATSAPP}?text=${message}`;

      element.target = "_blank";
      element.rel = "noopener noreferrer";

    } else {

      element.href = "#";

      element.title =
        "WhatsApp number has not been configured yet.";

      element.addEventListener("click", event => {
        event.preventDefault();
      });

    }

  });


  /* ==========================================
     5. CONTACT FORM
  ========================================== */

  const form = document.querySelector("#contact-form");

  if (!form) return;

  const submitButton =
    document.querySelector("#submit-button");

  const statusMessage =
    document.querySelector("#form-status");

  const timestampField =
    document.querySelector("#form-timestamp");

  const replyToField =
    document.querySelector("#replyto");

  const emailField =
    document.querySelector("#email");


  // Set initial submission timestamp.
  if (timestampField) {

    timestampField.value = Date.now();

  }


  // Display status messages safely.
  function showStatus(message, type) {

    statusMessage.textContent = message;

    statusMessage.style.fontWeight = "600";

    if (type === "success") {

      statusMessage.style.color = "#34d399";

    } else if (type === "error") {

      statusMessage.style.color = "#fb7185";

    } else {

      statusMessage.style.color = "#a4aec5";

    }

  }


  // Prevent repeated submissions while processing.
  let isSubmitting = false;


  form.addEventListener("submit", async event => {

    event.preventDefault();

    if (isSubmitting) return;


    /* ======================================
       VALIDATION
    ====================================== */

    if (!form.reportValidity()) return;


    // Basic honeypot check.
    const honeypot =
      form.querySelector('[name="_gotcha"]');

    if (honeypot && honeypot.value.trim() !== "") {

      showStatus(
        "Unable to process this enquiry.",
        "error"
      );

      return;

    }


    // Set reply-to address from customer email.
    if (replyToField && emailField) {

      replyToField.value = emailField.value.trim();

    }


    /* ======================================
       PREPARE SUBMISSION
    ====================================== */

    isSubmitting = true;

    submitButton.disabled = true;

    submitButton.textContent = "Sending enquiry...";

    showStatus(
      "Sending your project enquiry. Please wait...",
      "normal"
    );


    try {

      const formData = new FormData(form);


      /* ==================================
         SEND AJAX REQUEST
      ================================== */

      const response = await fetch(FORM_ENDPOINT, {

        method: "POST",

        headers: {
          "Accept": "application/json"
        },

        body: formData

      });


      // Read JSON response.
      let result;

      try {

        result = await response.json();

      } catch {

        throw new Error(
          "The form service returned an invalid response."
        );

      }


      // Check server response.
      if (!response.ok || !result.ok) {

        throw new Error(
          result.error || "Your enquiry could not be submitted."
        );

      }


      /* ==================================
         SUCCESS
      ================================== */

      showStatus(
        "✓ Your enquiry has been submitted successfully! We will review your message and get back to you.",
        "success"
      );

      form.reset();

      // Refresh timestamp for the next submission.
      if (timestampField) {

        timestampField.value = Date.now();

      }


    } catch (error) {

      console.error("PixelForge form error:", error);

      showStatus(
        "We couldn't submit your enquiry. Please check your connection and try again, or contact us through email or WhatsApp.",
        "error"
      );


    } finally {

      isSubmitting = false;

      submitButton.disabled = false;

      submitButton.textContent =
        "Send project enquiry ↗";

    }

  });

});
