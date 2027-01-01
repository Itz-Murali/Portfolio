<script module lang="ts">
// Scroll speed (px/ms) above which sections skip their animation and appear at once.
const FAST_SCROLL = 1.5;

let lastY = 0;
let lastT = 0;
let speed = 0;
let tracking = false;

const track = () => {
  const now = performance.now();
  const dt = now - lastT;
  if (dt > 0) speed = Math.abs(window.scrollY - lastY) / dt;
  lastY = window.scrollY;
  lastT = now;
};

const isScrollingFast = () => performance.now() - lastT < 200 && speed > FAST_SCROLL;

export const reveal = (node: HTMLElement, threshold = 0.1) => {
  if (!tracking) {
    tracking = true;
    lastY = window.scrollY;
    lastT = performance.now();
    window.addEventListener('scroll', track, { passive: true });
  }

  const show = (instant: boolean) => {
    if (instant) node.classList.add('reveal-instant');
    node.classList.add('visible');
    observer.disconnect();
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      const passed = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
      if (!entry.isIntersecting && !passed) return;
      // Skipped past it, or flinging through the page: no animation, no waiting.
      show(passed || isScrollingFast());
    },
    { threshold }
  );
  observer.observe(node);
  return { destroy: () => observer.disconnect() };
};
</script>
