"use client";

import Logo from "../brand/Logo";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";

export default function GiantMark() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(".giantWord", { yPercent: 18 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 45%", scrub: true } });
    });
  }, { scope: root });
  return <div className="giantMark" ref={root} aria-hidden="true"><Logo variant="wordmark" className="giantWord" x="clamp(42px, 11vw, 180px)" title=""/></div>;
}
