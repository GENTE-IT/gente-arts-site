"use client";

import Logo from "../brand/Logo";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "../motion/gsap";

// Cortina de entrada: marca y contador 0–100; al llegar se abre hacia arriba y avisa a la portada para que arranque.
// Se muestra una vez por sesión: al volver a la portada desde otra página no se repite.
export const READY_EVENT = "store:ready";
const SEEN_KEY = "gente-loader";
export default function Loader() {
  const root = useRef(null);
  const [done, setDone] = useState(false);
  useGSAP(() => {
    const finish = () => { document.documentElement.dataset.storeReady = "1"; window.dispatchEvent(new Event(READY_EVENT)); setDone(true); };
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (seen) { finish(); return; }
      const count = { value: 0 };
      const number = root.current.querySelector(".loaderCount");
      gsap.timeline({ onComplete: finish })
        .to(count, { value: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => { number.textContent = String(Math.round(count.value)); } })
        .to(".loaderCount, .loaderBrand", { y: -20, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, "-=0.1")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "power4.inOut" }, "-=0.2");
    });
    mm.add("(prefers-reduced-motion: reduce)", finish);
  }, { scope: root });
  if (done) return null;
  return <div className="storeLoader" ref={root} aria-hidden="true"><Logo variant="wordmark" x={42} className="loaderBrand"/><p className="loaderCount">0</p></div>;
}
