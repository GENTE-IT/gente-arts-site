import { readFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Link-preview images (Open Graph) drawn with next/og after the brand manual:
 * the banner (ch. 15: logo left, dupla right bleeding, raya on the bottom
 * edge) and the product thumbnail (darkened capture, category band, name,
 * version and raya). Dark is the canonical version.
 */
export const OG_SIZE = { width: 1200, height: 630 };
const MARGIN = 72;
export const C = { noche: "#0A0A0C", asfalto: "#16171B", hormigon: "#8C9099", papel: "#F5F4F0", coral: "#E04A3A", naranja: "#EE7B2F", ambar: "#F3B43C", pacifico: "#2D6CB3" };
const BANDS = [C.coral, C.naranja, C.ambar, C.pacifico];

// Logo (public/brand, rasterizado desde los SVG), incrustado en base64 porque next/og no resuelve rutas relativas.
const brandUri = file => `data:image/png;base64,${readFileSync(join(process.cwd(), "public", "brand", file)).toString("base64")}`;
const SILUETA = { w: 2192, h: 3028 };
const MARCA = { w: 3229, h: 1703 };

export function Dupla({ height = 320, style }) {
  return <img src={brandUri("silueta-coral.png")} width={Math.round((height * SILUETA.w) / SILUETA.h)} height={height} style={style} alt=""/>;
}
export function Raya({ height = 12, style }) {
  return <div style={{ display: "flex", width: "100%", height, ...style }}>{BANDS.map(band => <div key={band} style={{ flex: 1, background: band }}/>)}</div>;
}
// Marca completa en negativo (las piezas OG son siempre oscuras): Coral sobre Noche, blanco sobre fotografía. `size` es la unidad x: la altura es 2x.
export function Wordmark({ size = 44, ink = "coral", style }) {
  const height = size * 2;
  return <img src={brandUri(`marca-${ink}.png`)} width={Math.round((height * MARCA.w) / MARCA.h)} height={height} style={style} alt=""/>;
}

const FONT_SOURCES = [
  { name: "Archivo", weight: 700, css: "https://fonts.googleapis.com/css2?family=Archivo:wght@700" },
  { name: "IBM Plex Sans", weight: 500, css: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@500" },
  { name: "JetBrains Mono", weight: 500, css: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500" },
];
let fontsPromise;
export function loadFonts() {
  fontsPromise ||= Promise.all(FONT_SOURCES.map(async font => {
    try {
      const css = await fetch(font.css).then(response => response.text());
      const url = css.match(/url\((https:[^)]+\.ttf)\)/)?.[1];
      if (!url) return null;
      const data = await fetch(url).then(response => response.arrayBuffer());
      return { name: font.name, weight: font.weight, style: "normal", data };
    } catch { return null; }
  })).then(list => list.filter(Boolean));
  return fontsPromise;
}
export const imageOptions = fonts => ({ ...OG_SIZE, fonts: fonts.length ? fonts : undefined });

const mono = { fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: 18, letterSpacing: "0.1em", textTransform: "uppercase" };
const money = price => `${price.toFixed(2).replace(".", ",")} €`;
const captureUri = image => `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", image)).toString("base64")}`;

// Banner: logo and claim on the left, the dupla on the right bleeding past the
// bottom edge, the raya closing the piece.
export function SiteImage() {
  return <div style={{ width: "100%", height: "100%", display: "flex", background: C.noche, color: "#fff", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: MARGIN, top: 236, display: "flex", flexDirection: "column" }}>
      <Wordmark size={72}/>
      <div style={{ display: "flex", marginTop: 26, fontFamily: "IBM Plex Sans", fontWeight: 500, fontSize: 28, color: C.hormigon }}>Scripts, mapeados y ropa para tu servidor.</div>
    </div>
    <div style={{ position: "absolute", right: MARGIN, top: MARGIN, display: "flex", ...mono, color: C.hormigon }}>gente.ws · @gentearts</div>
    <div style={{ position: "absolute", right: 60, bottom: 12, display: "flex" }}><Dupla height={470}/></div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex" }}><Raya height={12}/></div>
  </div>;
}

// Product thumbnail: capture darkened at the bottom, category band and label,
// name in Archivo, version in mono, the raya as the floor.
export function ProductImage({ product, category }) {
  return <div style={{ width: "100%", height: "100%", display: "flex", background: C.noche, color: "#fff", position: "relative", overflow: "hidden" }}>
    <img src={captureUri(product.image)} width={1200} height={630} style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, objectFit: "cover" }} alt=""/>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", background: `linear-gradient(180deg, ${C.noche}33 0%, ${C.noche}66 45%, ${C.noche}f2 100%)` }}/>
    <div style={{ position: "absolute", left: MARGIN, top: MARGIN, display: "flex" }}><Wordmark size={34} ink="blanco"/></div>
    <div style={{ position: "absolute", right: MARGIN, top: MARGIN, display: "flex", ...mono, textTransform: "none", fontSize: 20, padding: "10px 14px", background: C.asfalto, color: "#fff", borderRadius: 6 }}>v{product.version}</div>
    <div style={{ position: "absolute", left: MARGIN, bottom: 92, right: MARGIN, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, ...mono, color: "#fff" }}><div style={{ width: 28, height: 4, background: category.hex }}/>{category.label} · {product.gameLabel}</div>
      <div style={{ display: "flex", marginTop: 18, fontFamily: "Archivo", fontWeight: 700, fontSize: 64, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{product.name}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, ...mono, color: C.hormigon }}><span>{product.resource} · {product.compat.join(" / ")}</span><span style={{ color: "#fff" }}>{money(product.price)}</span></div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex" }}><Raya height={12}/></div>
  </div>;
}
