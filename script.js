// =========================================================
// GLOBAL & UTILITY
// =========================================================
const bodyElement = document.body;
const THEME_KEY = "portfolio-theme";

// Update current year in the footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/**
 * Custom function to display an error or message
 * Instead of alert(), which is forbidden in this environment.
 * @param {string} message The message to display/log.
 */
function showMessage(message) {
  console.log(`[Notification]: ${message}`);
  // In a real app, you would update a toast or modal element here.
  const messageContainer = document.querySelector(".contact-message-status");
  if (messageContainer) {
    messageContainer.textContent = message;
    messageContainer.style.opacity = "1";
    setTimeout(() => {
      messageContainer.style.opacity = "0";
    }, 4000);
  }
}

// =========================================================
// 1. LOADER HIDE
// =========================================================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (!loader) return;

  setTimeout(() => {
    // Use CSS class for smooth transition if available, otherwise apply styles
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
    loader.style.transition = "opacity .6s";
    setTimeout(() => loader.remove(), 800);
  }, 600);
});

// =========================================================
// 2. SCROLL REVEAL (Intersection Observer)
// =========================================================
const revealEls = document.querySelectorAll(
  ".reveal, .section-title, .card-ghost, .project-item, .pill, .hero-text, .avatar-wrap"
);

// We need a unique instance of Intersection Observer
const obs = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        // Stop observing after the element is visible
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 } // 15% of element is visible
);

revealEls.forEach((el) => obs.observe(el));

// =========================================================
// 3. TYPEWRITER EFFECT
// =========================================================
const roles = ["Designer", "Digital Marketer", "Front-end Developer"];
const typedEl = document.getElementById("typed");
let rIndex = 0;
let chIndex = 0;
let deleting = false;
const typeSpeed = 90;
const deleteSpeed = 50;
const hold = 1200;

function tick() {
  if (!typedEl) return;
  const current = roles[rIndex % roles.length];

  // Typing logic
  if (!deleting) {
    // Add one character
    typedEl.textContent = current.slice(0, ++chIndex);
    if (chIndex === current.length) {
      // Start waiting period, then delete
      deleting = true;
      setTimeout(tick, hold);
      return;
    }
  }
  // Deleting logic
  else {
    // Remove one character
    typedEl.textContent = current.slice(0, --chIndex);
    if (chIndex === 0) {
      // Start waiting period, then move to next role
      deleting = false;
      rIndex++;
    }
  }
  // Schedule the next tick
  setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
}

// Start the typewriter effect
if (typedEl) {
  tick();
}

// =========================================================
// 4. PROJECTS FILTER
// =========================================================
const filterBtns = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

function setActiveFilter(btn) {
  // 1. Update button state
  filterBtns.forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const filter = btn.dataset.filter;

  // 2. Filter items
  projectItems.forEach((item) => {
    const cat = item.dataset.category;

    // Reset visibility for smooth transition
    item.style.transition = "opacity 0.3s ease, transform 0.3s ease";

    if (filter === "all" || cat === filter) {
      // Show item
      item.style.display = "block";
      // Use requestAnimationFrame to ensure 'display: block' is rendered before setting opacity
      requestAnimationFrame(() => {
        item.style.opacity = "1";
      });
    } else {
      // Hide item
      item.style.opacity = "0";
      // Wait for fade-out, then set display to none
      setTimeout(() => {
        item.style.display = "none";
      }, 300);
    }
  });
}

// Attach filter listeners
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => setActiveFilter(btn));
});

// =========================================================
// 5. CONTACT FORM (Demo)
// =========================================================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Replacing alert() with custom message/console log
    showMessage(
      "Thanks! Message received (demo). Replace with actual backend later."
    );
    contactForm.reset();
  });
}

// =========================================================
// 6. PARTICLE BACKGROUND (Canvas)
// =========================================================
(function () {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let w = (canvas.width = innerWidth);
  let h = (canvas.height = innerHeight);

  // Calculate number of particles based on screen size (min 20)
  const num = Math.max(20, Math.floor((w * h) / 100000));
  const pts = [];

  // Particle initialization
  for (let i = 0; i < num; i++) {
    pts.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.6,
    });
  }

  // Handle resize
  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    // Re-initialize or adjust particle positions if needed on resize,
    // but for simplicity, we just resize canvas here.
  }
  window.addEventListener("resize", resize);

  // Animation Loop
  function frame() {
    ctx.clearRect(0, 0, w, h);

    // Draw connections between particles
    for (let i = 0; i < pts.length; i++) {
      const A = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const B = pts[j];
        const dx = A.x - B.x;
        const dy = A.y - B.y;
        const d = Math.sqrt(dx * dx + dy * dy);

        if (d < 160) {
          // Connect points with a faint line
          // Uses primary color (18,142,142) from CSS variable set
          ctx.strokeStyle = `rgba(18,142,142,${0.11 * (1 - d / 160)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(A.x, A.y);
          ctx.lineTo(B.x, B.y);
          ctx.stroke();
        }
      }
    }

    // Move and draw particles
    for (const p of pts) {
      p.x += p.vx;
      p.y += p.vy;

      // Boundary reflection
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      // Uses secondary color (8,76,74) from CSS variable set
      ctx.fillStyle = "rgba(8,76,74,0.95)";
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  // Start the animation
  frame();
})();

// =========================================================
// 7. BUTTON RIPPLE EFFECT
// =========================================================
(function () {
  const rippleButtons = document.querySelectorAll(".btn, .filter-btn, .pill");
  rippleButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      // Prevent ripple on link click if it's an anchor tag
      if (this.tagName === "A" && e.button !== 0) return;

      // Find existing ripple and remove to prevent stacking
      const existingRipple = this.querySelector(".ripple");
      if (existingRipple) existingRipple.remove();

      const r = document.createElement("span");
      r.className = "ripple";

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      r.style.width = r.style.height = size + "px";
      // Calculate mouse position relative to the button for center placement
      r.style.left = e.clientX - rect.left - size / 2 + "px";
      r.style.top = e.clientY - rect.top - size / 2 + "px";

      this.appendChild(r);
      // Remove the ripple element after animation finishes
      setTimeout(() => r.remove(), 600);
    });
  });
})();

// =========================================================
// 8. LIGHT/DARK MODE TOGGLE
// =========================================================
const modeToggle = document.getElementById("modeToggle");

// Function to set the theme based on the key
function setTheme(theme) {
  if (theme === "dark") {
    bodyElement.classList.add("dark-mode");
    // We use 'light-mode' in CSS but the toggle itself is about dark mode, so we remove the light class if it exists.
    bodyElement.classList.remove("light-mode");
    if (modeToggle) modeToggle.textContent = "☀️"; // Sun icon for switching to light
  } else {
    bodyElement.classList.remove("dark-mode");
    bodyElement.classList.add("light-mode");
    if (modeToggle) modeToggle.textContent = "🌙"; // Moon icon for switching to dark
  }
  // Save the preference
  localStorage.setItem(THEME_KEY, theme);
}

// Function to toggle the theme state
function toggleTheme() {
  const isCurrentlyDark = bodyElement.classList.contains("dark-mode");
  const newTheme = isCurrentlyDark ? "light" : "dark";
  setTheme(newTheme);
}

// Function that runs once on page load to apply saved theme or system preference
function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // 1. Check for saved preference
  if (savedTheme) {
    setTheme(savedTheme);
  }
  // 2. If no saved preference, use system preference (Defaulting to Dark if match found)
  else if (prefersDark) {
    setTheme("dark");
  }
  // 3. Fallback to Light (default in CSS is dark, so we force light if no preference is found)
  else {
    setTheme("light");
  }
}

// Event listeners
document.addEventListener("DOMContentLoaded", initializeTheme);
if (modeToggle) {
  modeToggle.addEventListener("click", toggleTheme);
}
