"use client";

import { useEffect, useRef } from "react";

/*
 * Ciudad nocturna dibujada en canvas para el configurador en vivo.
 * Tres capas de edificios con ventanas que parpadean, coches con estela en la avenida y un
 * cartel de neón en una azotea con el nombre del servidor. El color elegido enciende el neón y
 * una parte de las ventanas; `wave` (un contador) lanza una ola de luz que recorre la ciudad al
 * publicar. Con «reducir movimiento» se pinta una sola vez, sin parpadeo ni coches.
 * Decorativa: el contenido accesible está en el bloque que la usa.
 */
const LAYERS = [
  { depth: 0.25, color: "#0D1D28", min: 0.3, max: 0.55, width: [40, 90], light: 0.1, win: 3 },
  { depth: 0.55, color: "#0F2431", min: 0.22, max: 0.6, width: [50, 110], light: 0.2, win: 4 },
  { depth: 1, color: "#08121A", min: 0.16, max: 0.46, width: [70, 150], light: 0.3, win: 5 },
];
const WARM = ["#FFCCA7", "#FFE3C2", "#FDA8A1"];

function random(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function build(width, height) {
  const rand = random(42);
  const ground = height * 0.86;
  return LAYERS.map((layer, li) => {
    const buildings = [];
    let x = -40;
    while (x < width + 80) {
      const w = layer.width[0] + rand() * (layer.width[1] - layer.width[0]);
      const h = height * (layer.min + rand() * (layer.max - layer.min));
      const windows = [];
      const cols = Math.max(2, Math.floor((w - 12) / (layer.win * 2.2)));
      const rows = Math.max(3, Math.floor((h - 16) / (layer.win * 2.4)));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (rand() > layer.light) continue;
        windows.push({ c, r, warm: WARM[Math.floor(rand() * WARM.length)], accent: rand() < 0.22, phase: rand() * 1000, flicker: rand() < 0.08 });
      }
      buildings.push({ x, w, h, top: ground - h, cols, rows, windows, antenna: li === 2 && rand() < 0.25 });
      x += w + (li === 2 ? 6 + rand() * 18 : 2 + rand() * 10);
    }
    return { ...layer, buildings };
  });
}

export default function NightCity({ accent = "#93D2BC", name = "", wave = 0, className = "" }) {
  const canvas = useRef(null);
  const state = useRef({ accent, name, waveStart: -1, pointer: 0, city: null, cars: [] });
  state.current.accent = accent;
  state.current.name = name;

  useEffect(() => { if (wave) state.current.waveStart = performance.now(); }, [wave]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).getPropertyValue("--font-display") || "sans-serif";
    let width = 0, height = 0, frame = 0, visible = true, last = 0;
    const s = state.current;

    const resize = () => {
      const rect = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      el.width = Math.round(width * dpr); el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.city = build(width, height);
      s.signMax = width > 900 ? 0.62 : 0.9;
      const rand = random(7);
      s.cars = Array.from({ length: 14 }, (_, i) => ({ x: rand() * width, speed: 40 + rand() * 90, lane: i % 2, len: 30 + rand() * 50 }));
      draw(performance.now());
    };

    const paintSky = ctx => {
      const ground = height * 0.86;
      const sky = ctx.createLinearGradient(0, 0, 0, ground);
      sky.addColorStop(0, "#050C12"); sky.addColorStop(0.6, "#0B1E2B"); sky.addColorStop(1, "#1A2E3A");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
      // Resplandor de la ciudad en el horizonte, teñido con el color elegido.
      const glow = ctx.createRadialGradient(width * 0.55, ground, 10, width * 0.55, ground, width * 0.7);
      glow.addColorStop(0, s.accent + "55"); glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, width, ground);
      // Trama de puntos de la marca en el cielo: crece hacia el horizonte.
      ctx.fillStyle = s.accent;
      for (let y = 14; y < ground * 0.8; y += 14) {
        const k = y / (ground * 0.8);
        ctx.globalAlpha = 0.05 + k * 0.22;
        for (let x = (y / 14) % 2 ? 7 : 0; x < width; x += 14) { const rr = 0.4 + k * k * 3.2; ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    };

    const draw = now => {
      if (!s.city) return;
      const ground = height * 0.86;
      // El cielo (degradado, resplandor y trama) solo cambia con el tamaño o el color: se cachea.
      const key = s.accent + width + "x" + height;
      if (s.skyKey !== key) {
        s.skyKey = key;
        s.sky = s.sky || document.createElement("canvas");
        const dpr = el.width / width; s.sky.width = el.width; s.sky.height = el.height;
        const sctx = s.sky.getContext("2d"); sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintSky(sctx);
      }
      ctx.drawImage(s.sky, 0, 0, width, height);

      const waveX = s.waveStart < 0 ? -1 : ((now - s.waveStart) / 1400) * (width + 200) - 100;
      const t = now / 1000;
      let sign = null;

      s.city.forEach((layer, li) => {
        const shift = s.pointer * 18 * layer.depth;
        layer.buildings.forEach(b => {
          const x = b.x + shift;
          if (x > width + 20 || x + b.w < -20) return;
          ctx.fillStyle = layer.color; ctx.fillRect(x, b.top, b.w, b.h + 2);
          if (b.antenna) { ctx.fillRect(x + b.w / 2 - 1, b.top - 26, 2, 26); ctx.fillStyle = Math.sin(t * 3 + b.x) > 0 ? "#E94E5E" : "#5a1a22"; ctx.fillRect(x + b.w / 2 - 2, b.top - 29, 4, 4); }
          const size = layer.win;
          b.windows.forEach(w => {
            if (w.flicker && !still && Math.sin(t * 2 + w.phase) > 0.75) return;
            const wx = x + 6 + w.c * size * 2.2, wy = b.top + 8 + w.r * size * 2.4;
            const lit = waveX >= 0 && wx < waveX;
            ctx.globalAlpha = 0.55 + 0.45 * layer.depth;
            ctx.fillStyle = w.accent || (lit && w.c % 2 === 0) ? s.accent : w.warm;
            ctx.fillRect(wx, wy, size, size * 1.2);
          });
          ctx.globalAlpha = 1;
          if (li === 2 && !sign && x > width * 0.22 && x + b.w < width * s.signMax && b.w > 90) sign = { x, top: b.top, w: b.w };
        });
      });

      // Cartel de neón con el nombre del servidor.
      if (sign && s.name) {
        const label = s.name.toUpperCase();
        const fontSize = Math.max(14, Math.min(34, width / 30));
        ctx.font = `700 ${fontSize}px ${font}`;
        const tw = ctx.measureText(label).width;
        const bw = tw + 28, bh = fontSize + 22, bx = sign.x + sign.w / 2 - bw / 2, by = sign.top - bh - 18;
        ctx.fillStyle = "#08121A"; ctx.fillRect(bx + bw / 2 - 2, by + bh, 4, 18); ctx.fillRect(bx + 10, by + bh, 3, 18); ctx.fillRect(bx + bw - 13, by + bh, 3, 18);
        const on = still || waveX < 0 || Math.sin(now / 40) > -0.6 || waveX > width;
        ctx.shadowColor = s.accent; ctx.shadowBlur = on ? 22 : 4;
        ctx.strokeStyle = s.accent; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
        ctx.fillStyle = on ? s.accent : s.accent + "66"; ctx.textBaseline = "middle"; ctx.fillText(label, bx + 14, by + bh / 2 + 1);
        ctx.shadowBlur = 0;
      }

      // Avenida con coches.
      ctx.fillStyle = "#050B10"; ctx.fillRect(0, ground, width, height - ground);
      ctx.fillStyle = s.accent + "33"; ctx.fillRect(0, ground, width, 2);
      s.cars.forEach(car => {
        const y = ground + (car.lane ? (height - ground) * 0.62 : (height - ground) * 0.32);
        const x = car.lane ? car.x : width - car.x;
        const grad = ctx.createLinearGradient(x - (car.lane ? car.len : -car.len), y, x, y);
        grad.addColorStop(0, "transparent"); grad.addColorStop(1, car.lane ? "#FFE3C2" : "#E94E5E");
        ctx.fillStyle = grad; ctx.fillRect(Math.min(x, x - (car.lane ? car.len : -car.len)), y - 1.5, car.len, 3);
      });
    };

    const loop = now => {
      frame = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      s.cars.forEach(car => { car.x = (car.x + car.speed * dt) % (width + 80); });
      draw(now);
    };

    const onPointer = event => { const rect = el.getBoundingClientRect(); s.pointer = ((event.clientX - rect.left) / rect.width - 0.5) * 2; };
    const observer = new ResizeObserver(resize); observer.observe(el);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); io.observe(el);
    if (!still) { frame = requestAnimationFrame(loop); el.parentElement?.addEventListener("pointermove", onPointer); }
    s.redraw = () => draw(performance.now() + 100000);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); io.disconnect(); el.parentElement?.removeEventListener("pointermove", onPointer); };
  }, []);

  // Con «reducir movimiento» no hay bucle: se repinta al cambiar color, nombre u ola.
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) state.current.redraw?.(); }, [accent, name, wave]);

  return <canvas ref={canvas} className={`nightCity ${className}`} aria-hidden="true"/>;
}
