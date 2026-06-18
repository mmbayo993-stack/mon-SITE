const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

const updateHeader = () => {
  header?.classList.toggle("scrolled", window.scrollY > 20);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

toggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(Boolean(open)));
});

document.querySelectorAll("[data-nav] a").forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const finalValue = Number(target.dataset.count || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(finalValue / 45));
    const timer = window.setInterval(() => {
      current += step;
      if (current >= finalValue) {
        current = finalValue;
        window.clearInterval(timer);
      }
      target.textContent = String(current);
    }, 24);
    countObserver.unobserve(target);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-count]").forEach((item) => countObserver.observe(item));

const filterInput = document.querySelector("[data-filter]");
const filterItems = document.querySelectorAll("[data-filter-item]");

filterInput?.addEventListener("input", () => {
  const query = filterInput.value.trim().toLowerCase();
  filterItems.forEach((item) => {
    const content = item.dataset.filterItem || item.textContent.toLowerCase();
    item.hidden = query.length > 0 && !content.includes(query);
  });
});

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.querySelector("[data-form-note]");
  if (note) note.textContent = "Votre demande a bien ete preparee. La connexion backend pourra etre ajoutee ensuite.";
  event.currentTarget.reset();
});
