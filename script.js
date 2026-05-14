const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

function getWhatsAppPhone() {
  const fromBody = document.body?.getAttribute("data-whatsapp-phone");
  return (fromBody || "51999999999").replace(/\D/g, "");
}

function whatsAppUrl(text) {
  return `https://wa.me/${getWhatsAppPhone()}?text=${encodeURIComponent(text)}`;
}

const defaultMessage = "Hola Valdezzani, vi su catálogo y quiero información.";

function bindGlobalWaLinks() {
  const url = whatsAppUrl(defaultMessage);
  ["header-wa", "footer-wa", "float-wa"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", url);
  });
}

bindGlobalWaLinks();

document.querySelectorAll(".wa-product").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const name = card?.querySelector(".product-name")?.textContent?.trim() || "un producto";
    const price = card?.querySelector(".product-price")?.textContent?.trim() || "";
    const msg = `Hola Valdezzani, me interesa: ${name}${price ? ` (${price})` : ""}. ¿Disponible?`;
    window.open(whatsAppUrl(msg), "_blank", "noopener,noreferrer");
  });
});

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const searchInput = document.getElementById("product-search");
const shopItems = document.querySelectorAll(".shop-item");

function applySearch() {
  const q = (searchInput?.value || "").toLowerCase().trim();
  shopItems.forEach((item) => {
    const name = (item.getAttribute("data-name") || "").toLowerCase();
    item.style.display = name.includes(q) ? "" : "none";
  });
}

if (searchInput) searchInput.addEventListener("input", applySearch);
