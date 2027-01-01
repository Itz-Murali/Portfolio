<script lang="ts">
  import { onMount } from 'svelte';
  import FallStars from '$lib/components/ui/FallStars.svelte';

  const MODEL_URL = '/murali.livliv';
  const COVER_URL = '/murali-cover.webp';
  const fullText = 'Developer • Student • Tech Lover';

  let typedText = $state('');
  let ready = $state(false);
  let failed = $state(false);
  let canvas: HTMLCanvasElement;
  let player: import('@livliv-dev/player').Player | undefined;

  const MOVES = ['nod', 'shake', 'tilt', 'hop', 'shy', 'perk', 'lean', 'fidget', 'startle', 'blinks', 'laugh', 'wink', 'smug', 'gasp', 'bow'] as const;
  let lastMove = -1;
  let smileTimer: ReturnType<typeof setTimeout> | undefined;
  let mask: CanvasRenderingContext2D | null = null;

  // Only the drawn character reacts, not the empty space around it.
  function onCharacter(e: PointerEvent) {
    if (!mask) return true;
    const x = (e.offsetX / canvas.clientWidth) * mask.canvas.width;
    const y = (e.offsetY / canvas.clientHeight) * mask.canvas.height;
    return mask.getImageData(x, y, 1, 1).data[3] > 20;
  }

  function press(e: PointerEvent) {
    if (!player || !ready || !onCharacter(e)) return;
    const [x, y] = player.canvasToModel(e.offsetX, e.offsetY);
    if (player.touch('down', x, y)) {
      canvas.setPointerCapture(e.pointerId);
      return;
    }
    let next = Math.floor(Math.random() * (MOVES.length - 1));
    if (next >= lastMove && lastMove >= 0) next++;
    lastMove = next;
    player.act(MOVES[next]);
    clearTimeout(smileTimer);
    if (Math.random() < 0.4 && player.setExpression('smile')) smileTimer = setTimeout(() => player?.setExpression(null), 1600);
  }

  function touchMove(e: PointerEvent, type: 'move' | 'up' | 'cancel') {
    if (player?.touching) player.touch(type, ...player.canvasToModel(e.offsetX, e.offsetY));
  }

  onMount(() => {
    const cover = new Image();
    cover.src = COVER_URL;
    cover.onload = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 384;
      mask = c.getContext('2d', { willReadFrequently: true });
      mask?.drawImage(cover, 0, 0, c.width, c.height);
    };
    let gone = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    import('@livliv-dev/player')
      .then(async ({ Player }) => {
        if (gone) return;
        player = new Player(canvas, { idle: !still, followPointer: still ? false : 'page', maxFrameRate: 30 });
        // slight inset so hair never clips at the top; y keeps the body flush with the bottom
        Object.assign(player.view, { zoom: 0.97, y: -0.015 });
        await player.load(MODEL_URL);
        ready = true;
      })
      .catch(() => {
        if (!gone) failed = true;
      });

    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        typedText = fullText.slice(0, index);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 70);

    return () => {
      gone = true;
      clearTimeout(smileTimer);
      clearInterval(interval);
      player?.dispose({ release: true });
    };
  });
</script>

<section class="hero relative isolate flex flex-col items-center justify-end px-4 pb-8 overflow-hidden">
  <div aria-hidden="true" class="hero-bg absolute inset-0 -z-10 overflow-hidden">
    <picture class="contents"><source media="(max-width: 640px)" srcset="/hero-bg-mobile.webp" /><img src="/hero-bg.webp" alt="" class="hero-zoom w-full h-full object-cover object-center" fetchpriority="high" /></picture>
    <picture class="contents"><source media="(max-width: 640px)" srcset="/hero-night-mobile.webp" /><img src="/hero-night.webp" alt="" class="hero-zoom absolute inset-0 w-full h-full object-cover object-center opacity-0 dark:opacity-100 transition-opacity duration-1000" fetchpriority="low" /></picture>
    <div class="absolute inset-0 bg-white/10 dark:bg-transparent"></div>
  </div>

  {#each { length: 10 } as _, i}
    <span aria-hidden="true" class="fall-petal -z-10 dark:hidden" style="left: {(i * 37 + 5) % 95}%; animation-delay: {i * 0.9}s"></span>
  {/each}

  <FallStars />


  <div class="hero-character">
    {#if !ready}
      <img src={COVER_URL} alt="" draggable="false" class="pointer-events-none absolute inset-0 w-full h-full object-contain object-bottom" fetchpriority="high" />
    {/if}
    <canvas
      bind:this={canvas}
      class="relative w-full h-full {failed ? 'hidden' : ''}"
      role="img"
      aria-label="Animated character of Murali"
      onpointerdown={press}
      onpointermove={(e) => touchMove(e, 'move')}
      onpointerup={(e) => touchMove(e, 'up')}
      onpointercancel={(e) => touchMove(e, 'cancel')}
      oncontextmenu={(e) => e.preventDefault()}
    ></canvas>
  </div>

  <div aria-hidden="true" class="hero-waves text-background">
    <svg viewBox="0 0 800 60" preserveAspectRatio="none" class="wave" style="animation-duration: 14s; animation-direction: normal; opacity: 0.35"><path d="M0 24C50 4 150 4 200 24S350 44 400 24S550 4 600 24S750 44 800 24V60H0Z" /></svg>
    <svg viewBox="0 0 800 60" preserveAspectRatio="none" class="wave" style="animation-duration: 10s; animation-direction: reverse; opacity: 0.55"><path d="M0 32C50 12 150 12 200 32S350 52 400 32S550 12 600 32S750 52 800 32V60H0Z" /></svg>
    <svg viewBox="0 0 800 60" preserveAspectRatio="none" class="wave" style="animation-duration: 7s; animation-direction: normal; opacity: 1"><path d="M0 42C50 22 150 22 200 42S350 62 400 42S550 22 600 42S750 62 800 42V60H0Z" /></svg>
  </div>

  <div class="hero-details relative z-10 flex flex-col items-center text-center pointer-events-none [&_a]:pointer-events-auto">
  <h1 class="name-wipe hero-glow text-5xl md:text-7xl font-name hero-title leading-normal px-3 text-gradient hero-name">Murali</h1>

  <p style="animation-delay: 1.6s" class="rise min-h-7 whitespace-nowrap hero-glow text-[13px] md:text-lg hero-tagline font-code font-medium text-foreground">
    <span aria-hidden="true">{typedText}</span>
    <span class="sr-only">{fullText}</span>
    <span aria-hidden="true" class="inline-block align-middle w-0.5 h-4 bg-primary ml-1 animate-pulse"></span>
  </p>

  </div>
</section>
