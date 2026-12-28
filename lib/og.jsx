import { readFileSync } from "node:fs";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
const MARGIN = 72;
const C = { midnight: "#08121A", mint: "#93D2BC" };
const asset = (path, type) => `data:image/${type};base64,${readFileSync(join(process.cwd(), "public", path)).toString("base64")}`;

export function loadFonts() {
  const font = file => readFileSync(join(process.cwd(), "app", "fonts", file));
  return [
    { name: "Archiv Grotesk", weight: 700, style: "normal", data: font("ArchivGrotesk-Bold.otf") },
    { name: "IBM Plex Sans", weight: 500, style: "normal", data: font("IBMPlexSans-Medium.ttf") },
  ];
}
export const imageOptions = fonts => ({ ...OG_SIZE, fonts });

export function SiteImage() {
  return <div style={{ ...OG_SIZE, display: "flex", alignItems: "center", justifyContent: "center", background: C.midnight }}>
    <img src={asset("brand/share.jpg", "jpeg")} {...OG_SIZE} style={{ position: "absolute", top: 0, left: 0 }} alt=""/>
    <img src={asset("brand/outlined.png", "png")} width={720} height={390} alt="GENTE.ARTS"/>
  </div>;
}

const label = { fontFamily: "IBM Plex Sans", fontWeight: 500, fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase" };
const money = price => `${price.toFixed(2).replace(".", ",")} €`;

export function ProductImage({ product, category }) {
  return <div style={{ width: "100%", height: "100%", display: "flex", background: C.midnight, color: "#fff", position: "relative", overflow: "hidden" }}>
    <img src={asset(product.image, "jpeg")} width={1200} height={630} style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, objectFit: "cover" }} alt=""/>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", background: `linear-gradient(180deg, ${C.midnight}33 0%, ${C.midnight}66 45%, ${C.midnight}f2 100%)` }}/>
    <div style={{ position: "absolute", left: MARGIN, top: MARGIN, display: "flex" }}><img src={asset("brand/marca-blanco.png", "png")} width={200} height={106} alt="GENTE.ARTS"/></div>
    <div style={{ position: "absolute", right: MARGIN, top: MARGIN, display: "flex", ...label, textTransform: "none", fontSize: 20, padding: "10px 14px", background: C.midnight, color: "#fff", borderRadius: 6 }}>v{product.version}</div>
    <div style={{ position: "absolute", left: MARGIN, bottom: 92, right: MARGIN, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, ...label, color: "#fff" }}><div style={{ width: 28, height: 4, background: category.hex }}/>{category.label} · {product.gameLabel}</div>
      <div style={{ display: "flex", marginTop: 18, fontFamily: "Archiv Grotesk", fontWeight: 700, fontSize: 64, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{product.name}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, ...label, color: C.mint }}><span>{product.resource} · {product.compat.join(" / ")}</span><span style={{ color: "#fff" }}>{money(product.price)}</span></div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex" }}><img src={asset("brand/share.jpg", "jpeg")} width={1200} height={12} style={{ objectFit: "cover" }} alt=""/></div>
  </div>;
}
