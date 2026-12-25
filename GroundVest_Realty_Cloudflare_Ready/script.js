const API_ENDPOINT = "https://groundvest-enquiries-api.ridakinwande08.workers.dev/api/enquiries";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav a").forEach(link =>
    link.addEventListener("click", () => nav.classList.remove("open"))
  );
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const feedback = document.getElementById("form-feedback");
    const data = Object.fromEntries(new FormData(form).entries());

    button.disabled = true;
    button.textContent = "Sending…";
    feedback.textContent = "Sending your enquiry securely…";
    feedback.style.color = "";

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "We could not submit your enquiry. Please try again.");
      }
      form.reset();
      feedback.textContent = "Thank you. Your enquiry has been received. Our team will follow up.";
      feedback.style.color = "#176b4a";
    } catch (error) {
      feedback.textContent = (error.message || "Something went wrong.") + " You can also email info@groundvestgroup.com.";
      feedback.style.color = "#9b3b32";
    } finally {
      button.disabled = false;
      button.textContent = "Send enquiry";
    }
  });
}
