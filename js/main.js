const $ = (q) => document.querySelector(q);
const $$ = (q) => document.querySelectorAll(q);

const year = new Date().getFullYear();
$("#year").textContent = year;

// Mobile menu
const burger = $("#burger");
const nav = $("#nav");
burger?.addEventListener("click", () => nav.classList.toggle("is-open"));

// Theme toggle (save to localStorage)
const themeToggle = $("#themeToggle");
const saved = localStorage.getItem("theme");
if (saved) document.documentElement.setAttribute("data-theme", saved);

function setToggleIcon() {
  const cur = document.documentElement.getAttribute("data-theme");
  themeToggle.textContent = cur === "light" ? "☀️" : "🌙";
}
setToggleIcon();

themeToggle?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  const next = cur === "light" ? "" : "light";
  if (next) document.documentElement.setAttribute("data-theme", next);
  else document.documentElement.removeAttribute("data-theme");
  localStorage.setItem("theme", next || "");
  setToggleIcon();
});

// Tabs
$$(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".tab").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    const key = btn.dataset.tab;
    $$(".tabs__panel").forEach(p => p.classList.remove("is-active"));
    $(`#tab-${key}`)?.classList.add("is-active");
  });
});

// Counter animation (when section visible)
function animateCount(el) {
  const target = Number(el.dataset.count || "0");
  const start = 0;
  const duration = 900;
  const t0 = performance.now();

  function tick(t) {
    const p = Math.min((t - t0) / duration, 1);
    const val = Math.floor(start + (target - start) * (1 - Math.pow(1 - p, 3)));
    el.textContent = val;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counters = $$(".stat__num");
let counted = false;
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !counted) {
      counted = true;
      counters.forEach(animateCount);
      io.disconnect();
    }
  });
}, { threshold: 0.25 });

const portfolio = $("#portfolio");
if (portfolio) io.observe(portfolio);

// // Fake "Send" button
// $("#sendBtn")?.addEventListener("click", () => {
//   $("#sendHint").textContent = "✅ Message prepared. (Bạn có thể tích hợp Formspree/EmailJS để gửi thật)";
// });
const form = document.querySelector("#contactForm");
const hint = document.querySelector("#sendHint");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  hint.textContent = "Sending...";

  const data = new FormData(form);

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" }
    });

    if (res.ok) {
      hint.textContent = "✅ Sent! I will reply soon.";
      form.reset();
    } else {
      hint.textContent = "❌ Failed. Please try again or email me directly.";
    }
  } catch {
    hint.textContent = "❌ Failed. Please try again or email me directly.";
  }
});

// Typing effect
const words = ["Developer"];
  const typingEl = document.getElementById("typing");

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      typingEl.textContent = currentWord.slice(0, charIndex++);
      if (charIndex > currentWord.length) {
        setTimeout(() => isDeleting = true, 1800);
      }
    } else {
      typingEl.textContent = currentWord.slice(0, charIndex--);
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    const speed = isDeleting ? 120 : 160;
    setTimeout(typeLoop, speed);
  }

  typeLoop();

  // Header hide on scroll down
  // const header = document.querySelector('.header');
  const header = document.querySelector('.header');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;

    // Thêm shadow khi rời top
    if (currentY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Kéo xuống → ẩn
    if (currentY > lastScrollY && currentY > 80) {
      header.classList.add('hide');
    } 
    // Kéo lên → hiện
    else {
      header.classList.remove('hide');
    }

    lastScrollY = currentY;
  });



  // ===== Scroll reveal =====
(() => {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          obs.unobserve(e.target); // animate 1 lần
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );

  els.forEach((el) => io.observe(el));
})();
