"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";

// Marquesina con fichas de imagen; la velocidad del scroll la acelera o la frena, como la del resto del sitio.
export default function DropMarquee({ items, images }) {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const loop = gsap.to(".dmTrack", { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
      const speed = gsap.quickTo(loop, "timeScale", { duration: 0.6, ease: "power2.out" });
      ScrollTrigger.create({ onUpdate: self => speed(1 + gsap.utils.clamp(-3000, 3000, self.getVelocity()) / 900) });
      return () => loop.kill();
    });
  }, { scope: root });
  const group = prefix => items.map((text, index) => <span key={`${prefix}${index}`} className="dmItem"><em>{text}</em><i className="dmChip" style={{ backgroundImage: `url(${images[index % images.length]})` }}/></span>);
  return <div className="dropMarquee" ref={root} aria-label={items.join(", ")}><div className="dmTrack" aria-hidden="true">{group("a")}{group("b")}</div></div>;
}
