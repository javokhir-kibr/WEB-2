document.getElementById("year").textContent = new Date().getFullYear();


const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

const currentTheme = localStorage.getItem("theme") || "light";
html.setAttribute("data-theme", currentTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

const counters = document.querySelectorAll("[data-target]");

function runCounter(el) {
  const target = Number(el.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 80));

  function tick() {
    current += increment;

    if (current >= target) {
      el.textContent = target.toLocaleString("uz-UZ");
      return;
    }

    el.textContent = current.toLocaleString("uz-UZ");
    requestAnimationFrame(tick);
  }

  tick();
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach((counter) => observer.observe(counter));

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Xatolik yuz berdi");
    }

    status.textContent = "Xabaringiz muvaffaqiyatli yuborildi.";
    form.reset();
  } catch (error) {
    status.textContent = "Demo rejim: backend ulanmagan yoki server ishlamayapti.";
  }
});