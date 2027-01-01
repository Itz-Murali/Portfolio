<script module lang="ts">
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

export const reveal = (node: HTMLElement) => {
  if (!tracking) {
    tracking = true;
    lastY = window.scrollY;
    lastT = performance.now();
    window.addEventListener('scroll', track, { passive: true });
  }

  if (node.getBoundingClientRect().top < window.innerHeight) return;

  node.classList.add('reveal-pending');

  const show = (instant: boolean) => {
    if (instant) node.classList.add('reveal-instant');
    node.classList.remove('reveal-pending');
    node.classList.add('visible');
    observer.disconnect();
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      show(entry.boundingClientRect.bottom < 0 || isScrollingFast());
    },
    { rootMargin: '100000px 0px 120px 0px' }
  );
  observer.observe(node);
  return { destroy: () => observer.disconnect() };
};
</script>
