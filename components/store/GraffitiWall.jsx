"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "../I18nProvider";

/*
 * Pared de grafiti del configurador (LiveConfigurator).
 * Tres lienzos apilados:
 *   1. el muro: ladrillo pintado con variación por pieza, grano, mortero hundido y manchas de calle;
 *   2. la pieza: la dupla de la marca a spray, con nube clara, sombra en bloque, contorno Midnight,
 *      degradado, brillos, chispas y chorretones. Al cambiar de bote se vuelve a pintar en zigzag;
 *   3. la pintura a mano: el visitante puede pintar arrastrando el puntero; «Limpiar pared» solo aparece
 *      cuando ha pintado algo y borra esa pintura.
 * El muro sigue el tema (claro de día, oscuro de noche). Con «reducir movimiento» no hay animación.
 */
const SILHOUETTE = "/brand/silueta.svg";
const ASPECT = 243 / 334.25;
const MIDNIGHT = "#08121A";
const REVEAL_MS = 1500;

function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function layer(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  return canvas;
}

function tint(source, color) {
  const out = layer(source.width, source.height);
  const ctx = out.getContext("2d");
  ctx.drawImage(source, 0, 0);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, out.width, out.height);
  return out;
}

// Engorda la silueta dibujándola en un anillo de desplazamientos (contornos y nube).
function dilate(mask, radius, color) {
  const out = layer(mask.width, mask.height);
  const ctx = out.getContext("2d");
  const steps = Math.max(12, Math.round(radius * 2.4));
  for (let r = radius; r > 0; r -= Math.max(2, radius / 3)) {
    for (let i = 0; i < steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      ctx.drawImage(mask, Math.cos(a) * r, Math.sin(a) * r);
    }
  }
  ctx.drawImage(mask, 0, 0);
  return tint(out, color);
}

function mix(hex, other, amount) {
  const a = parseInt(hex.slice(1), 16), b = parseInt(other.slice(1), 16);
  const c = [16, 8, 0].map(shift => Math.round(((a >> shift) & 255) * (1 - amount) + ((b >> shift) & 255) * amount));
  return `rgb(${c.join(",")})`;
}

function paintWall(ctx, w, h, dark) {
  const rand = seeded(7);
  const base = dark ? [27, 37, 44] : [232, 226, 217];
  const mortar = dark ? "#0E161C" : "#CFC6B8";
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, w, h);
  const bw = 88, bh = 38, gap = 4;
  for (let row = 0, y = 0; y < h; row += 1, y += bh + gap) {
    for (let x = row % 2 ? -bw / 2 : 0; x < w; x += bw + gap) {
      const j = (rand() - .5) * (dark ? 10 : 14);
      ctx.fillStyle = `rgb(${base.map(v => Math.round(v + j + (rand() - .5) * 4)).join(",")})`;
      ctx.beginPath();
      ctx.roundRect(x, y, bw, bh, 3);
      ctx.fill();
      // Luz por arriba y sombra por abajo: el ladrillo sobresale del mortero.
      ctx.fillStyle = dark ? "#ffffff0a" : "#ffffff59";
      ctx.fillRect(x + 2, y, bw - 4, 2);
      ctx.fillStyle = dark ? "#0000004d" : "#00000014";
      ctx.fillRect(x + 2, y + bh - 2, bw - 4, 2);
      if (rand() < .18) { // desconchones
        ctx.fillStyle = dark ? "#00000033" : "#0000000f";
        ctx.beginPath();
        ctx.ellipse(x + rand() * bw, y + rand() * bh, 3 + rand() * 9, 2 + rand() * 5, rand() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  // Grano fino.
  for (let i = 0; i < (w * h) / 55; i += 1) {
    ctx.fillStyle = rand() < .5 ? (dark ? "#ffffff0d" : "#ffffff40") : (dark ? "#0000002e" : "#00000012");
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 1.5, 1 + rand() * 1.5);
  }
  // Manchas de humedad y suciedad de calle, más densas abajo.
  for (let i = 0; i < 9; i += 1) {
    const x = rand() * w, y = h * (.35 + rand() * .75), r = 60 + rand() * 180;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, dark ? "#00000040" : "#5a4a3214");
    g.addColorStop(1, "#0000");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const floor = ctx.createLinearGradient(0, h * .72, 0, h);
  floor.addColorStop(0, "#0000");
  floor.addColorStop(1, dark ? "#00000066" : "#3b2f2026");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 0, w, h);
  // Restos de carteles arrancados y un tag viejo, para que el muro tenga vida.
  ctx.save();
  ctx.globalAlpha = dark ? .12 : .16;
  ctx.fillStyle = dark ? "#9fb3bd" : "#8c7f70";
  ctx.translate(w * .86, h * .18);
  ctx.rotate(.06);
  ctx.fillRect(-46, -30, 92, 64);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = dark ? .18 : .14;
  ctx.strokeStyle = dark ? "#e9e3da" : MIDNIGHT;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(w * .06, h * .9);
  ctx.bezierCurveTo(w * .1, h * .84, w * .12, h * .95, w * .16, h * .88);
  ctx.bezierCurveTo(w * .19, h * .83, w * .2, h * .93, w * .24, h * .87);
  ctx.stroke();
  ctx.restore();
}

function buildPiece(img, color, w, h, dark) {
  const ph = Math.round(Math.min(h * .8, (w * .9) / (ASPECT + .24)));
  const pw = Math.round(ph * ASPECT);
  const pad = Math.round(ph * .12);
  const W = pw + pad * 2, H = ph + pad * 2;
  const rand = seeded(color.length * 97 + 13);

  const mask = layer(W, H);
  mask.getContext("2d").drawImage(img, pad, pad, pw, ph);
  const data = mask.getContext("2d").getImageData(0, 0, W, H).data;
  const solid = (x, y) => data[(Math.round(y) * W + Math.round(x)) * 4 + 3] > 128;

  const out = layer(W, H);
  const ctx = out.getContext("2d");
  const u = ph / 400; // unidad relativa al tamaño de la pieza
  const blur = typeof ctx.filter === "string";

  // 1. Nube clara alrededor, con neblina de spray.
  const cloud = dilate(mask, 15 * u, dark ? "#EDE7DE" : "#FBF8F3");
  if (blur) { ctx.filter = `blur(${6 * u}px)`; ctx.globalAlpha = .55; ctx.drawImage(cloud, 0, 0); ctx.filter = "none"; ctx.globalAlpha = 1; }
  ctx.drawImage(cloud, 0, 0);
  // Borde fino de la nube.
  ctx.globalCompositeOperation = "destination-over";
  ctx.drawImage(dilate(mask, 17 * u, mix(MIDNIGHT, "#ffffff", dark ? .1 : .25)), 0, 0);
  ctx.globalCompositeOperation = "source-over";

  // 2. Sombra en bloque hacia abajo a la derecha.
  const block = dilate(mask, 4 * u, mix(color, MIDNIGHT, .78));
  for (let i = Math.round(11 * u); i > 0; i -= 1) ctx.drawImage(block, i, i * .9);

  // 3. Chorretones: salen de los bordes inferiores de la pieza.
  const drips = [];
  for (let n = 0; n < 60 && drips.length < 11; n += 1) {
    const x = pad + rand() * pw;
    for (let y = pad + ph * (.25 + rand() * .7); y < H - 2; y += 1) {
      if (solid(x, y) && !solid(x, y + 2)) {
        drips.push({ x, y: y - 3 * u, len: (14 + rand() * 70) * u, wid: (3 + rand() * 3.5) * u });
        break;
      }
    }
  }
  const drawDrips = (fill, extra) => {
    ctx.fillStyle = fill;
    for (const d of drips) {
      ctx.beginPath();
      ctx.roundRect(d.x - d.wid / 2 - extra, d.y, d.wid + extra * 2, d.len, d.wid);
      ctx.arc(d.x, d.y + d.len, d.wid * .8 + extra, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  drawDrips(MIDNIGHT, 2 * u);

  // 4. Contorno Midnight.
  ctx.drawImage(dilate(mask, 4.5 * u, MIDNIGHT), 0, 0);
  drawDrips(color, 0);

  // 5. Relleno: color con degradado, banda de fade, trazos de bote y grano.
  const fill = tint(mask, color);
  const f = fill.getContext("2d");
  f.globalCompositeOperation = "source-atop";
  const light = f.createLinearGradient(pad, pad, pad + pw * .6, pad + ph);
  light.addColorStop(0, "#ffffff73");
  light.addColorStop(.45, "#ffffff00");
  light.addColorStop(1, "#08121A59");
  f.fillStyle = light;
  f.fillRect(0, 0, W, H);
  const band = f.createLinearGradient(0, pad + ph * .38, 0, pad + ph * .62);
  band.addColorStop(0, "#0000");
  band.addColorStop(.5, mix(color, "#ffffff", .55));
  band.addColorStop(1, "#0000");
  f.globalAlpha = .55;
  f.fillStyle = band;
  f.fillRect(0, 0, W, H);
  f.globalAlpha = 1;
  for (let i = 0; i < 14; i += 1) { // pasadas de spray
    f.strokeStyle = rand() < .5 ? "#ffffff1f" : "#08121A1a";
    f.lineWidth = (6 + rand() * 14) * u;
    f.lineCap = "round";
    f.beginPath();
    const y = pad + rand() * ph;
    f.moveTo(pad - 10, y);
    f.quadraticCurveTo(W / 2, y + (rand() - .5) * 60 * u, W + 10, y + (rand() - .5) * 40 * u);
    f.stroke();
  }
  for (let i = 0; i < (pw * ph) / 30; i += 1) {
    f.fillStyle = rand() < .5 ? "#ffffff26" : "#08121A21";
    f.fillRect(pad + rand() * pw, pad + rand() * ph, 1.2, 1.2);
  }
  ctx.drawImage(fill, 0, 0);

  // 6. Brillo en los bordes de arriba a la izquierda.
  const rim = tint(mask, "#ffffff");
  const r = rim.getContext("2d");
  r.globalCompositeOperation = "destination-out";
  r.drawImage(mask, 3.5 * u, 3.5 * u);
  ctx.globalAlpha = .8;
  ctx.drawImage(rim, 0, 0);
  ctx.globalAlpha = 1;

  // 7. Chispas de brillo.
  const glint = (x, y, s) => {
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  };
  for (let n = 0, placed = 0; n < 200 && placed < 5; n += 1) {
    const x = pad + rand() * pw, y = pad + rand() * ph * .7;
    if (solid(x, y) && !solid(x - 6 * u, y - 6 * u)) { glint(x, y, (6 + rand() * 7) * u); placed += 1; }
  }
  return { canvas: out, w: W, h: H, pad };
}

export default function GraffitiWall({ color, piece, children }) {
  const wallRef = useRef(null);
  const pieceRef = useRef(null);
  const paintRef = useRef(null);
  const [painted, setPainted] = useState(false);
  const { t } = useI18n();
  const state = useRef({ img: null, color, size: null, raf: 0 });
  state.current.color = color;

  // Muro y pieza: se repintan al cambiar de tamaño, de tema o de bote.
  useEffect(() => {
    const s = state.current;
    const wall = wallRef.current, pieceCanvas = pieceRef.current;
    const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDark = () => document.documentElement.dataset.theme === "dark";

    const size = () => {
      const { width, height } = wall.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      return { width, height, ratio };
    };
    const prepare = canvas => {
      const { width, height, ratio } = s.size;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      return ctx;
    };
    const drawWall = () => { const ctx = prepare(wall); paintWall(ctx, s.size.width, s.size.height, isDark()); };

    const drawPiece = animate => {
      cancelAnimationFrame(s.raf);
      if (!s.img) return;
      const { width, height } = s.size;
      const ctx = prepare(pieceCanvas);
      const built = buildPiece(s.img, s.color, width, height, isDark());
      const x = Math.round(width < 640 ? (width - built.w) / 2 : width * .1 - built.w * .05);
      const y = Math.round(height - built.h + built.pad * .35);
      if (!animate) { ctx.drawImage(built.canvas, x, y); return; }
      // Repintado en zigzag, como si alguien pasara el bote por la pared.
      const reveal = layer(built.w, built.h);
      const rc = reveal.getContext("2d");
      const rows = 7;
      const path = [];
      for (let i = 0; i <= rows; i += 1) {
        const py = built.h * (i / rows);
        path.push(i % 2 ? [built.w * 1.05, py] : [-built.w * .05, py]);
      }
      const at = t => {
        const seg = Math.min(rows - 1, Math.floor(t * rows));
        const k = t * rows - seg;
        const [ax, ay] = path[seg], [bx, by] = path[seg + 1];
        return [ax + (bx - ax) * k, ay + (by - ay) * k];
      };
      const start = performance.now();
      let last = at(0);
      const radius = built.w * .2;
      const frame = now => {
        const t = Math.max(0, Math.min(1, (now - start) / REVEAL_MS));
        const next = at(t);
        const steps = Math.max(1, Math.ceil(Math.hypot(next[0] - last[0], next[1] - last[1]) / (radius * .25)));
        for (let i = 1; i <= steps; i += 1) {
          const px = last[0] + (next[0] - last[0]) * i / steps, py = last[1] + (next[1] - last[1]) * i / steps;
          const g = rc.createRadialGradient(px, py, 0, px, py, radius);
          g.addColorStop(0, "#000f"); g.addColorStop(.6, "#000c"); g.addColorStop(1, "#0000");
          rc.fillStyle = g;
          rc.fillRect(px - radius, py - radius, radius * 2, radius * 2);
        }
        last = next;
        const temp = layer(built.w, built.h);
        const tc = temp.getContext("2d");
        tc.drawImage(reveal, 0, 0);
        tc.globalCompositeOperation = "source-in";
        tc.drawImage(built.canvas, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(temp, x, y);
        if (t < 1) {
          // Neblina del bote en la boquilla.
          const mist = ctx.createRadialGradient(x + next[0], y + next[1], 0, x + next[0], y + next[1], radius * 1.3);
          mist.addColorStop(0, `${s.color}55`); mist.addColorStop(1, `${s.color}00`);
          ctx.fillStyle = mist;
          ctx.fillRect(x + next[0] - radius * 1.3, y + next[1] - radius * 1.3, radius * 2.6, radius * 2.6);
          s.raf = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(built.canvas, x, y);
        }
      };
      s.raf = requestAnimationFrame(frame);
    };
    s.drawPiece = drawPiece;

    const redraw = () => { s.size = size(); drawWall(); drawPiece(false); };
    s.size = size();
    drawWall();
    const img = new Image();
    img.onload = () => { s.img = img; drawPiece(motion); };
    img.src = SILHOUETTE;

    let width = s.size.width;
    const resize = new ResizeObserver(() => {
      const next = wall.getBoundingClientRect().width;
      if (Math.abs(next - width) > 1) { width = next; redraw(); }
    });
    resize.observe(wall);
    const theme = new MutationObserver(redraw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { cancelAnimationFrame(s.raf); resize.disconnect(); theme.disconnect(); };
  }, []);

  useEffect(() => {
    if (!piece) return;
    const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    state.current.drawPiece?.(motion);
  }, [piece]);

  // Pintura a mano con el puntero.
  useEffect(() => {
    const canvas = paintRef.current;
    const ctx = canvas.getContext("2d");
    let painting = false, last = null, still = 0;
    const fit = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const spray = (x, y) => {
      const c = state.current.color;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
      g.addColorStop(0, `${c}cc`); g.addColorStop(.5, `${c}55`); g.addColorStop(1, `${c}00`);
      ctx.fillStyle = g;
      ctx.fillRect(x - 14, y - 14, 28, 28);
      ctx.fillStyle = c;
      for (let i = 0; i < 18; i += 1) {
        const a = Math.random() * Math.PI * 2, r = 8 + Math.random() * 14;
        ctx.globalAlpha = .3 + Math.random() * .5;
        ctx.fillRect(x + Math.cos(a) * r, y + Math.sin(a) * r, 1.3, 1.3);
      }
      ctx.globalAlpha = 1;
    };
    const drip = (x, y) => { // si el bote se queda quieto, la pintura chorrea
      const c = state.current.color, len = 18 + Math.random() * 40;
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.roundRect(x - 2, y, 4, len, 2);
      ctx.arc(x, y + len, 3, 0, Math.PI * 2);
      ctx.fill();
    };
    const point = event => { const b = canvas.getBoundingClientRect(); return { x: event.clientX - b.left, y: event.clientY - b.top }; };
    let timer = 0;
    const hold = () => { clearInterval(timer); timer = setInterval(() => { if (painting && performance.now() - still > 450) { drip(last.x, last.y); still = performance.now(); } }, 120); };
    const down = event => { painting = true; setPainted(true); last = point(event); still = performance.now(); canvas.setPointerCapture(event.pointerId); spray(last.x, last.y); hold(); };
    const move = event => {
      if (!painting) return;
      const next = point(event);
      const steps = Math.max(1, Math.ceil(Math.hypot(next.x - last.x, next.y - last.y) / 4));
      for (let i = 1; i <= steps; i += 1) spray(last.x + (next.x - last.x) * i / steps, last.y + (next.y - last.y) * i / steps);
      if (steps > 1) still = performance.now();
      last = next;
    };
    const up = () => { painting = false; clearInterval(timer); };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  const clear = () => {
    const canvas = paintRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    setPainted(false);
  };

  return <div className="wall">
    <canvas ref={wallRef} className="wallLayer" aria-hidden="true"/>
    <canvas ref={pieceRef} className="wallLayer" role="img" aria-label={t.wall.label}/>
    <canvas ref={paintRef} className="wallLayer wallPaint" aria-hidden="true"/>
    {children}
    {painted && <button type="button" className="wallClear" onClick={clear}>{t.wall.clear}</button>}
  </div>;
}
