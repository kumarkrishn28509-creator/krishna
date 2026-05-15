/* =====================================================
   Oxygen Gym — interactions
   - 3D cursor follow + hover state
   - Intro: trigger exit after wall break or skip click
   - Gallery: shuffle on hover/touch
   - Power section: trigger falling-dumbbell + dust
     when section enters viewport
   ===================================================== */

(function () {
  "use strict";

  // -------- Footer year --------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // -------- 3D cursor --------
  const cursor = document.querySelector(".cursor3d");
  const trail = document.querySelector(".cursor3d-trail");
  if (cursor && trail && window.matchMedia("(pointer: fine)").matches) {
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;

    window.addEventListener("mousemove", (e) => {
      cx = e.clientX;
      cy = e.clientY;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    });

    function animateTrail() {
      tx += (cx - tx) * 0.18;
      ty += (cy - ty) * 0.18;
      trail.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateTrail);
    }
    animateTrail();

    const hoverSelectors = "a, button, .shuffle-card, .plan, .wa-float";
    document.querySelectorAll(hoverSelectors).forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
    });
  }

  // -------- Intro animation flow --------
  const intro = document.getElementById("intro");
  const skipBtn = document.querySelector(".skip-intro");

  function dismissIntro() {
    if (!intro || document.body.classList.contains("intro-done")) return;
    intro.classList.add("is-done");
    setTimeout(() => {
      document.body.classList.add("intro-done");
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = "";
    }, 1500);
  }

  // Auto-dismiss after intro animation completes
  setTimeout(dismissIntro, 6200);

  if (skipBtn) skipBtn.addEventListener("click", dismissIntro);
  if (intro) {
    intro.addEventListener("click", (e) => {
      if (e.target.closest(".skip-intro")) return;
      // Allow click anywhere on intro to skip after a moment
      if (performance.now() > 500) dismissIntro();
    });
  }

  // -------- Gallery shuffle on hover / touch --------
  const grid = document.querySelector("[data-shuffle]");
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".shuffle-card"));

    function shuffleArray(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function shuffleImages() {
      const imgs = cards.map((c) => c.querySelector("img").src);
      const caps = cards.map((c) => c.querySelector("figcaption").textContent);
      const order = shuffleArray([0, 1, 2, 3]);
      cards.forEach((card, i) => {
        const src = imgs[order[i]];
        const cap = caps[order[i]];
        card.classList.add("is-shuffling");
        setTimeout(() => {
          card.querySelector("img").src = src;
          card.querySelector("figcaption").textContent = cap;
        }, 300);
        setTimeout(() => card.classList.remove("is-shuffling"), 800);
      });
    }

    let lastShuffle = 0;
    function maybeShuffle() {
      const now = performance.now();
      if (now - lastShuffle < 700) return;
      lastShuffle = now;
      shuffleImages();
    }

    cards.forEach((card) => {
      card.addEventListener("mouseenter", maybeShuffle);
      card.addEventListener("touchstart", maybeShuffle, { passive: true });
      card.addEventListener("click", maybeShuffle);
    });
  }

  // -------- Falling dumbbell trigger on scroll into view --------
  const stage = document.querySelector("[data-power-stage]");
  if (stage && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            // Trigger fall + impact and leave the dumbbell at rest on the floor.
            stage.classList.add("is-impact");
          } else if (!entry.isIntersecting) {
            // Out of view: reset so the next scroll-in re-triggers the fall.
            stage.classList.remove("is-impact");
          }
        });
      },
      { threshold: [0, 0.35, 0.6] }
    );
    obs.observe(stage);
  }
})();
