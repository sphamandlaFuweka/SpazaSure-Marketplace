(() => {
const BASE = "assets/images/";

const imgMap = {
  "img-nav-logo": ["Logo2026.png", "Logo1.png", "logo.png"],
  "img-footer-logo": ["Logo2026.png", "Logo1.png", "logo.png"]
};

function tryLoad(imgEl, names, idx) {
  if (idx >= names.length) {
    if (imgEl.id === "img-nav-logo" || imgEl.id === "img-footer-logo") {
      imgEl.style.display = "none";
    }
    return;
  }

  const name = names[idx];
  const url = name.includes("://") ? name : BASE + name;
  imgEl.src = url;
  imgEl.onerror = () => tryLoad(imgEl, names, idx + 1);
  imgEl.onload = () => {
    imgEl.onerror = null;
  };
}

document.addEventListener("DOMContentLoaded", () => {
  Object.entries(imgMap).forEach(([id, names]) => {
    const el = document.getElementById(id);
    if (el) tryLoad(el, names, 0);
  });

  const form = document.getElementById("contactForm");
  if (form instanceof HTMLFormElement) setupContactForm(form);
});

function setupContactForm(form) {
  const ageRange = form.elements.namedItem("ageRange");
  const marketingConsent = form.elements.namedItem("marketingConsent");
  const minorNotice = document.getElementById("marketingConsentMinor");
  const status = document.getElementById("contactFormStatus");
  const submitButton = form.querySelector('button[type="submit"]');

  const updateMarketingConsent = () => {
    const isMinor = ageRange.value === "Under 18";
    if (isMinor) marketingConsent.checked = false;
    marketingConsent.disabled = isMinor;
    minorNotice.hidden = !isMinor;
  };

  ageRange.addEventListener("change", updateMarketingConsent);
  updateMarketingConsent();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    submitButton.disabled = true;
    const originalButtonText = submitButton.textContent;
    submitButton.textContent = "Submitting...";

    const values = new FormData(form);
    const contact = {
      firstName: values.get("firstName"),
      lastName: values.get("lastName"),
      ageRange: values.get("ageRange"),
      gender: values.get("gender"),
      businessName: values.get("businessName"),
      phone: values.get("phone"),
      whatsapp: values.get("whatsapp"),
      email: values.get("email"),
      userType: values.get("userType"),
      hasSmartphone: values.get("hasSmartphone"),
      town: values.get("town"),
      comments: values.get("comments"),
      marketingConsent: values.get("marketingConsent") === "yes",
      website: values.get("website") || "",
    };

    try {
      const saved = await fetch(form.dataset.waitlistEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(contact),
      });
      const savedResult = await saved.json();
      if (!saved.ok || savedResult.success === false) {
        throw new Error(savedResult.message || "We couldn't save your details. Please try again.");
      }

      try {
        const emailed = await fetch(form.action, { method: "POST", body: values });
        const emailResult = await emailed.json();
        if (!emailed.ok || emailResult.success === false) {
          throw new Error("email notification failed");
        }
        status.textContent = "Thank you. Your details have been received, and we'll be in touch.";
        status.style.color = "var(--green)";
      } catch {
        status.textContent = "Your details were saved, but our email notification did not send. We can still see your submission.";
        status.style.color = "var(--ink2)";
      }

      form.reset();
      updateMarketingConsent();
    } catch (error) {
      status.textContent = error instanceof Error
        ? error.message
        : "We couldn't submit your details. Please try again.";
      status.style.color = "var(--red)";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
}

const ftData = {
  retailers: [
    { icon: "fa-boxes-stacked", cl: "g", t: "Product catalog", d: "Browse hundreds of products with live pricing, pack sizes, and real-time availability for your shop.", p: "Browse products" },
    { icon: "fa-cart-plus", cl: "y", t: "Easy ordering", d: "Place orders in minutes, track deliveries, download receipts, and view your full order history.", p: "Order now" },
    { icon: "fa-chart-line", cl: "b", t: "Spending analytics", d: "Know your monthly spend, top products, and exactly how much you have saved through pooling.", p: "View insights" },
    { icon: "fa-magnifying-glass", cl: "r", t: "Product verification", d: "Scan barcodes to verify authenticity, check expiry dates, and report counterfeit goods.", p: "Coming soon" }
  ],
  suppliers: [
    { icon: "fa-shop", cl: "g", t: "Supplier portal", d: "List your products, update stock in real time, and receive aggregated orders from township retailers.", p: "List products" },
    { icon: "fa-chart-line", cl: "y", t: "Sales analytics", d: "Track your sales performance, top-moving products, and revenue trends across all retailers.", p: "View reports" },
    { icon: "fa-inbox", cl: "b", t: "Order management", d: "Receive and fulfil bulk orders with automated notifications and status updates.", p: "Manage orders" },
    { icon: "fa-circle-check", cl: "r", t: "Verified supplier badge", d: "Build trust with township retailers through SpazaSure's supplier verification checks.", p: "Get verified" }
  ]
};

function swTab(btn, tab) {
  document.querySelectorAll(".ftab").forEach((t) => t.classList.remove("on"));
  btn.classList.add("on");

  const target = document.getElementById("ftcards");
  if (!target) return;

  target.innerHTML = ftData[tab]
    .map(
      (f) => `
        <div class="fc">
          <div class="fc-icon ${f.cl}"><i class="fas ${f.icon}"></i></div>
          <h3>${f.t}</h3>
          <p>${f.d}</p>
          <span class="fc-pill">${f.p}</span>
        </div>
      `
    )
    .join("");
}

function openLightbox(element) {
  const targetImg = element.querySelector(".gallery-img");
  const modal = document.getElementById("galleryModal");
  const modalImg = document.getElementById("modalImage");

  if (targetImg && modal && modalImg) {
    modalImg.src = targetImg.src;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
}

function closeLightbox() {
  const modal = document.getElementById("galleryModal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}
})();
