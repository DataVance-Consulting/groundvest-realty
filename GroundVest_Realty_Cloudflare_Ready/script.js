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

// LOAD PUBLISHED PROPERTIES
async function loadPublicProperties() {
  const container = document.getElementById("portfolio-list");
  if (!container) return;

  try {
    const response = await fetch(
      "https://groundvest-enquiries-api.ridakinwande08.workers.dev/properties"
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error("Unable to load properties.");
    }

    const properties = result.properties || [];

    if (!properties.length) {
      container.innerHTML = "<p>No properties are currently available.</p>";
      return;
    }

    container.innerHTML = properties.map(property => `
      <article class="property-card">
        ${property.images && property.images.length ? `
  <div class="property-gallery">
    ${property.images.map((image, index) => `
  <img class="property-image gallery-clickable"
    src="${escapeHTML(image)}"
    alt="${escapeHTML(property.title)}"
    data-gallery-index="${index}"
    data-property-title="${escapeHTML(property.title)}"
    loading="lazy">
`).join("")}
  </div>
` : ""}
<h3>${escapeHTML(property.title)}</h3>
        <p>${escapeHTML(property.location)}</p>
        <p>${property.price ? "₦" + Number(String(property.price).replace(/[^0-9.]/g, "")).toLocaleString("en-NG") : "Price on request"}</p>
        ${property.description ? `<p class="property-description">${escapeHTML(property.description).replace(/\n/g, "<br>")}</p>` : ""}
        <p>${escapeHTML(property.property_type || "")}</p>
        <a href="#contact" class="button">Enquire Now</a>
      </article>
    `).join("");

  } catch (error) {
    container.innerHTML = "<p>Property listings are temporarily unavailable.</p>";
    console.error(error);
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

loadPublicProperties();

// PROPERTY IMAGE GALLERY FUNCTIONALITY
const galleryViewer = document.getElementById("gallery-viewer");
const galleryMainImage = document.getElementById("gallery-main-image");
const galleryCounter = document.getElementById("gallery-counter");

let galleryImages = [];
let galleryIndex = 0;

function showGalleryImage() {
  galleryMainImage.src = galleryImages[galleryIndex];
  galleryCounter.textContent =
    `${galleryIndex + 1} / ${galleryImages.length}`;
}

document.addEventListener("click", event => {
  const clickedImage = event.target.closest(".gallery-clickable");

  if (!clickedImage) return;

  const propertyCard = clickedImage.closest(".property-card");

  galleryImages = Array.from(
    propertyCard.querySelectorAll(".gallery-clickable")
  ).map(image => image.src);

  galleryIndex = Number(clickedImage.dataset.galleryIndex);

  showGalleryImage();
  galleryViewer.classList.add("active");
});

document.getElementById("gallery-close").addEventListener("click", () => {
  galleryViewer.classList.remove("active");
});

document.getElementById("gallery-prev").addEventListener("click", () => {
  galleryIndex =
    (galleryIndex - 1 + galleryImages.length) % galleryImages.length;

  showGalleryImage();
});

document.getElementById("gallery-next").addEventListener("click", () => {
  galleryIndex = (galleryIndex + 1) % galleryImages.length;

  showGalleryImage();
});

galleryViewer.addEventListener("click", event => {
  if (event.target === galleryViewer) {
    galleryViewer.classList.remove("active");
  }
});

document.addEventListener("keydown", event => {
  if (!galleryViewer.classList.contains("active")) return;

  if (event.key === "Escape") {
    galleryViewer.classList.remove("active");
  }

  if (event.key === "ArrowRight") {
    document.getElementById("gallery-next").click();
  }

  if (event.key === "ArrowLeft") {
    document.getElementById("gallery-prev").click();
  }
});

// MOBILE GALLERY SWIPE GESTURE
let touchStartX = 0;
let touchEndX = 0;

galleryViewer.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

galleryViewer.addEventListener("touchend", event => {
  touchEndX = event.changedTouches[0].screenX;

  const swipeDistance = touchEndX - touchStartX;

  if (Math.abs(swipeDistance) < 50) return;

  if (swipeDistance < 0) {
    document.getElementById("gallery-next").click();
  } else {
    document.getElementById("gallery-prev").click();
  }
}, { passive: true });
