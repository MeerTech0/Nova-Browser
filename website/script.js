/* Nova Browser — website interactions */

// --- AI Search: send query to the AI search endpoint ---
document.getElementById("aiSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("aiSearchInput");
  const q = input.value.trim();
  if (!q) return;
  // Nova AI Search endpoint (same as in-browser default)
  window.open("https://www.perplexity.ai/search?q=" + encodeURIComponent(q), "_blank");
});

// --- Mood theme switcher: live-preview the browser mockup ---
const mockup = document.getElementById("browserMockup");
const moodButtons = document.querySelectorAll(".mood-btn");

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    moodButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    mockup.dataset.mood = btn.dataset.mood;
  });
});

// --- Scroll reveal animations ---
const revealEls = document.querySelectorAll(".section, .card, .download-card");
revealEls.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

// --- Smooth anchor offset for fixed nav ---
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
      }
    }
  });
});
