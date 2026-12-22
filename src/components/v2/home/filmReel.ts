import { sequence, shots } from "./alpine";

// A continuous 35mm strip. Project the two edges of a helix into screen space
// and paint small sections of the negative from back to front.
const pitch = 540;
const height = 360;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, f: number) => a + (b - a) * f;

function negative(image: HTMLImageElement) {
  const film = document.createElement("canvas");
  film.width = 4 * pitch;
  film.height = height;
  const ctx = film.getContext("2d")!;
  ctx.fillStyle = "#100e10";
  ctx.fillRect(0, 0, film.width, height);
  for (let i = 0; i < 4; i++) {
    const n = sequence[i];
    const x = i * pitch;
    ctx.drawImage(image, n % 2 * 836 + 3, Math.floor(n / 2) * 470 + 3, 830, 464, x + 7, 37, 526, 286);
    ctx.fillStyle = "#ffa16b";
    ctx.font = "bold 9px monospace";
    ctx.fillText("BROLL   35MM     ►    0" + (i + 1) + "A", x + 14, 34);
    ctx.fillText("▎▏▊▏▍▍ ▏▍▏▌   52 19", x + 378, height - 27);
    for (let j = 0; j < 12; j++) {
      for (const y of [6, height - 22]) {
        ctx.fillStyle = "#ffdbb6";
        ctx.beginPath();
        ctx.roundRect(x + j * 45 + 10, y, 24, 16, 3);
        ctx.fill();
      }
    }
  }
  // Light reflected in the acetate at grazing angles.
  const sheen = ctx.createLinearGradient(0,0,0,height);
  sheen.addColorStop(0, "#fff7e3");
  sheen.addColorStop(.012, "#ff785644");
  sheen.addColorStop(.14, "#fba56c00");
  sheen.addColorStop(.87, "#f4512600");
  sheen.addColorStop(.992, "#ff5d3944");
  sheen.addColorStop(1, "#fff0dc");
  ctx.fillStyle = sheen;
  ctx.fillRect(0,0,film.width,height);
  return film;
}

export function mountReel(canvas: HTMLCanvasElement, area: HTMLElement, clock: HTMLElement, pause: HTMLButtonElement, slider: HTMLInputElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const screen = area.querySelector<HTMLElement>("[data-stage-height]")!;
  const copy = area.querySelector<HTMLElement>("[data-intro]")!;
  const titles = area.querySelectorAll<HTMLElement>("[data-scene]");
  const tracker = area.querySelector<HTMLElement>("[data-tracker]")!;
  const tag = tracker.querySelector("span")!;
  const hand = area.querySelector<HTMLElement>("[data-hand]")!;
  const image = new Image();
  let film: HTMLCanvasElement | null = null;
  let width = 0, h = 0, dpi = 1, raf = 0, last = 0;
  let running = !reduce.matches, visible = true, disposed = false;
  let elapsed = 0, phase = 4.5, px = 0, py = 0, tx = 0, ty = 0;
  let drag: number | null = null, velocity = 0, progress = 0, active = -1;
  const dust = Array.from({ length: 780 }, () => ({
    angle: Math.random() * 12 - 6,
    radius: Math.random() ** 2,
    side: Math.random() < .5 ? -1 : 1,
    size: Math.random() ** 3 * 1.6 + .35,
    speed: .11 + Math.random() * .23,
  }));

  function draw(now: number) {
    raf = 0;
    if (!ctx || !film || !visible || disposed || !width) return;
    if (running && drag === null && now - last < 31) {
      request();
      return;
    }
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    if (running && drag === null) {
      elapsed += dt;
      phase += dt * (.68 + velocity);
      velocity *= Math.exp(-dt * 4);
      px = mix(px, tx, 1 - Math.exp(-dt * 5));
      py = mix(py, ty, 1 - Math.exp(-dt * 5));
    }
    phase = (phase % 12 + 12) % 12;
    const tc = Math.floor(phase * 24);
    if (clock.firstChild) clock.firstChild.nodeValue = "00:00:" + String(Math.floor(tc / 24)).padStart(2,"0") + ":" + String(tc % 24).padStart(2,"0");
    slider.value = String(phase);
    slider.style.setProperty("--head", phase / 12 * 100 + "%");
    const index = Math.floor(phase / 3);
    if (index !== active) {
      active = index;
      tag.textContent = shots[sequence[active]].subject;
      titles.forEach((title, i) => title.toggleAttribute("data-active", i === active));
    }
    const flat = progress * progress * (3 - 2 * progress);
    const scale = Math.min(width / 760, h / 695) * dpi;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(scale, 0, 0, scale, width * dpi / 2, h * dpi / 2);
    const tilt = -.135 + .07 * Math.sin(elapsed * .47) + .15 * px;
    const ca = Math.cos(tilt), sa = Math.sin(tilt);
    const spin = .18 * Math.sin(elapsed * .54) + px * .46;
    const lean = .31 + py * .19 + Math.cos(elapsed * .7) * .035;
    const sn = Math.sin(lean), cs = Math.cos(lean);

    // Moving the camera along the optical axis opens the spiral into a straight timeline.
    function point(t: number, v: number, radius = 0) {
      const a = t + spin;
      const r = 234 + radius + v * Math.sin(t * .8 + elapsed * .57) * .24;
      const x = r * Math.sin(a);
      const y = -t * 55 + v;
      const z = r * Math.cos(a);
      const depth = z * cs - y * sn;
      const k = 960 / (960 - depth);
      const sy = y * cs + z * sn;
      return {
        x: mix((x * ca - sy * sa) * k, t * 200, flat),
        y: mix((x * sa + sy * ca) * k - 4, v * .86, flat),
        z: mix(depth, 0, flat),
      };
    }

    ctx.globalCompositeOperation = "lighter";
    for (const p of dust) {
      const t = ((p.angle + 6 + elapsed * p.speed) % 12) - 6;
      const pos = point(t, p.side * (92 + p.radius * 128), p.radius * 175);
      ctx.globalAlpha = (1 - flat) * (.23 + .76 * (1 - p.radius)) * clamp((pos.z + 510) / 560) * clamp(6 - Math.abs(t));
      ctx.fillStyle = p.size > 1.25 ? "#ffd2a0" : "#ff4820";
      ctx.fillRect(pos.x, pos.y, p.size * 1.25, p.size * 1.25);
    }
    // Fine parallel strands of reflected light around the roll.
    for (const side of [-1,1]) {
      for (let k = 0; k < 6; k++) {
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const t = -5.6 + i * 11.2 / 180;
          const p = point(t, side * (94 + k * 3 + 9 * Math.sin(t * 2 + k + elapsed)), k * 5);
          ctx.lineTo(p.x, p.y);
        }
        ctx.globalAlpha = (1 - flat) * (.34 - k * .045);
        ctx.lineWidth = k === 0 ? 1.2 : .55;
        ctx.strokeStyle = "#ff5738";
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "source-over";

    // Each slice shares its boundary with the next. The small overlap hides
    // subpixel seams on high density screens, even while dragging.
    const count = width < 560 ? 230 : 350;
    const band = 87;
    const edges = Array.from({length: count + 1}, (_, i) => {
      const t = i / count * 11.6 - 5.8;
      return { t, top: point(t, -band), bottom: point(t, band) };
    });
    const strips = edges.slice(0, -1).map((edge, i) => ({...edge, next: edges[i+1]}));
    strips.sort((a,b) => a.top.z - b.top.z);
    const step = 11.6 / count;
    const frameLength = 1.1;
    for (const { t, top, bottom, next } of strips) {
      const dx = (next.top.x - top.x + next.bottom.x - bottom.x) / 2;
      const dy = (next.top.y - top.y + next.bottom.y - bottom.y) / 2;
      const vx = bottom.x - top.x, vy = bottom.y - top.y;
      const face = (dx * vy - dy * vx) / (step * 234 * band * 2);
      const u = ((t / frameLength + phase / 3) % 4 + 4) % 4 * pitch;
      const w = step / frameLength * pitch;
      const light = clamp(.26 + .74 * (top.z + 215) / 456 + .08 * Math.cos(t * 3));
      const fade = clamp((5.8 - Math.abs(t)) * 1.35);
      const gloss = Math.pow(Math.max(0, Math.cos(3.5 * (t + spin) - .8 + .36 * Math.sin(elapsed))), 16);
      ctx.setTransform(scale * dx, scale * dy, scale * vx, scale * vy,
        width * dpi / 2 + scale * (top.x + (next.top.x - top.x - dx) * .5),
        h * dpi / 2 + scale * (top.y + (next.top.y - top.y - dy) * .5));
      const overlap = Math.min(.8, .16 * (1 - flat) + 1.45 / Math.max(.1, Math.abs(face * step * 234 * scale)));
      ctx.globalAlpha = fade;
      const span = w * (1 + overlap);
      const sw = Math.min(span, film.width - u);
      ctx.drawImage(film, u, 0, sw, height, 0, 0, sw / w, 1);
      if (sw < span) ctx.drawImage(film, 0, 0, span - sw, height, sw / w, 0, (span - sw) / w, 1);
      ctx.globalAlpha = fade * (1 - light) * (1 - flat);
      ctx.fillStyle = "#120807";
      ctx.fillRect(0, 0, 1 + overlap, 1);
      ctx.globalAlpha = fade * (1 - flat) * (.02 + .13 * gloss + .54 * Math.exp(-Math.abs(face) * 5));
      ctx.fillStyle = Math.abs(face) < .48 ? "#ff3f18" : "#ffbb84";
      ctx.fillRect(0,0,1 + overlap,1);
    }
    // Project the tracked subject through the same camera as the moving film.
    // Keep the annotation in screen space so the text remains crisp on the bends.
    const shot = shots[sequence[index]];
    const offset = phase / 3 - index;
    const t = (shot.x - offset) * frameLength;
    const center = point(t, (shot.y - .5) * band * 1.59);
    const unit = scale / dpi * 960 / (960 - center.z);
    const w = Math.max(30, unit * shot.width * frameLength * 234);
    const boxHeight = Math.max(30, unit * shot.height * band * 1.59);
    const x = width / 2 + center.x * scale / dpi - w / 2;
    const y = h / 2 + center.y * scale / dpi - boxHeight / 2;
    tracker.style.transform = `translate3d(${x}px,${y}px,0)`;
    tracker.style.width = w + "px";
    tracker.style.height = boxHeight + "px";
    tracker.style.opacity = String(clamp((1 - flat * 2.5)) * clamp(Math.min(offset, 1 - offset) * 10));
    tracker.style.setProperty("--scan", (offset * 100).toFixed(1) + "%");
    ctx.globalAlpha = 1;
    if (running && drag === null) request();
  }

  function request() {
    if (!disposed && visible && !raf) raf = requestAnimationFrame(draw);
  }
  function resize() {
    width = canvas.clientWidth;
    h = canvas.clientHeight;
    dpi = Math.min(1.5, window.devicePixelRatio, 1240 / width);
    canvas.width = Math.round(width * dpi);
    canvas.height = Math.round(h * dpi);
    scroll();
  }
  function scroll() {
    const bounds = area.getBoundingClientRect();
    const distance = bounds.height - screen.offsetHeight;
    progress = distance < 1 ? 0 : clamp(-bounds.top / distance);
    copy.inert = progress > .36;
    area.style.setProperty("--scroll", progress.toFixed(4));
    request();
  }
  function move(e: PointerEvent) {
    tx = (e.clientX / innerWidth - .5) * 2;
    ty = (e.clientY / innerHeight - .5) * 2;
    if (e.target === canvas && !reduce.matches) {
      hand.style.transform = `translate3d(${e.offsetX}px,${e.offsetY}px,0) translate(-50%,-50%)`;
    }
    if (drag !== null && canvas.hasPointerCapture(e.pointerId)) {
      const delta = (drag - e.clientX) / width * 11;
      phase += delta;
      velocity = Math.max(-10, Math.min(10, delta * 25));
      drag = e.clientX;
      request();
    }
  }
  function down(e: PointerEvent) {
    canvas.setPointerCapture(e.pointerId);
    drag = e.clientX;
    velocity = 0;
  }
  function up() { drag = null; request(); }
  function seek() { phase = Number(slider.value); velocity = 0; request(); }
  function playback() {
    pause.setAttribute("aria-label", running ? "Pause reel" : "Play reel");
    pause.dataset.playing = String(running);
    request();
  }
  function toggle() { running = !running; playback(); }
  function keydown(e: KeyboardEvent) {
    if (e.key.startsWith("Arrow") || e.key.startsWith("Page") || e.key === "Home" || e.key === "End") {
      running = false;
      playback();
    }
  }
  function preference() { running = !reduce.matches; playback(); scroll(); }
  const resizeObserver = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  });
  resizeObserver.observe(canvas);
  view.observe(area);
  reduce.addEventListener("change", preference);
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("pointermove", move, { passive: true });
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("lostpointercapture", up);
  pause.addEventListener("click", toggle);
  slider.addEventListener("input", seek);
  slider.addEventListener("keydown", keydown);
  playback();
  image.onload = () => {
    if (disposed) return;
    film = negative(image);
    resize();
    canvas.style.opacity = "1";
  };
  image.src = "/clips/alpine.webp";
  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    view.disconnect();
    reduce.removeEventListener("change", preference);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("lostpointercapture", up);
    pause.removeEventListener("click", toggle);
    slider.removeEventListener("input", seek);
    slider.removeEventListener("keydown", keydown);
  };
}
