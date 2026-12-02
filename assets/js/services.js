/**
 * services.js
 * -----------
 * Behaviour for Pages/services.html:
 *   1. Typing animation for the AI terminal visual.
 *   2. Consultancy chat that loops question -> typing -> answer.
 *
 * Reveal-on-scroll is shared and lives in main.js. Every animation here is
 * skipped for visitors who have asked their OS to reduce motion; the
 * content itself is always available.
 */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Type out the AI terminal the first time it becomes visible.
function typeTerminal(pre) {
  if (pre.dataset.done || reduceMotion) return;
  pre.dataset.done = "1";
  const spans = [...pre.querySelectorAll("span")];
  const texts = spans.map((s) => s.textContent);
  spans.forEach((s) => (s.textContent = ""));
  pre.classList.add("typing");
  let si = 0, ci = 0;
  (function tick() {
    if (si >= spans.length) { pre.classList.remove("typing"); return; }
    spans[si].textContent = texts[si].slice(0, ++ci);
    if (ci >= texts[si].length) { si++; ci = 0; setTimeout(tick, 450); } else { setTimeout(tick, 22); }
  })();
}

const termObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { typeTerminal(e.target); termObserver.unobserve(e.target); } });
}, { threshold: 0.4 });
document.querySelectorAll("[data-type]").forEach((el) => termObserver.observe(el));

// Consultancy chat: loop through question -> typing -> answer pairs.
document.querySelectorAll(".qa-list").forEach((list) => {
  const qas = [...list.querySelectorAll(".qa")];
  if (!qas.length) return;
  if (reduceMotion) { qas[0].classList.add("on", "show-q", "show-a"); return; }
  let i = 0;
  (function play() {
    qas.forEach((q) => q.classList.remove("on", "show-q", "typing", "show-a"));
    const qa = qas[i];
    qa.classList.add("on");
    setTimeout(() => qa.classList.add("show-q"), 100);
    setTimeout(() => qa.classList.add("typing"), 900);
    setTimeout(() => { qa.classList.remove("typing"); qa.classList.add("show-a"); }, 2100);
    i = (i + 1) % qas.length;
    setTimeout(play, 5600);
  })();
});
