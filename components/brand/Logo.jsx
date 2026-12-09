/*
 * Logo GENTE.ARTS (documento «gente-arch-OK»): lettering GENTE / ≡ARTS y la silueta de la dupla,
 * uno señalando al cielo. Los vectores viven en public/brand/*.svg y se pintan como máscara CSS con
 * background currentColor, así el mismo archivo sirve en positivo (tinta Noche sobre claro), en
 * negativo (Coral sobre Noche, la primera pareja del documento) y sobre fotografía (blanco).
 * `x` es la unidad (px o cualquier longitud CSS): la altura de cada versión es x·k.
 *
 *   marca    — lettering + silueta a la derecha (cabecera, pie)
 *   wordmark — solo el lettering (tarjetas, espacios estrechos)
 *   silueta  — solo la dupla (portada, 404, estados vacíos)
 *
 * `on`: "auto" sigue el tema; "light" / "dark" fuerzan la tinta de ese tema; "photo" es blanco sobre imagen.
 */
export const MARKS = {
  marca: { file: "/brand/marca.svg", w: 387.5, h: 204.3, k: 2 },
  wordmark: { file: "/brand/wordmark.svg", w: 298.9, h: 94.4, k: 1 },
  silueta: { file: "/brand/silueta.svg", w: 263.1, h: 363.3, k: 3 },
};
const ALIAS = { horizontal: "marca", principal: "marca", isotipo: "silueta" };

export default function Logo({ variant = "marca", x = 28, on = "auto", className = "", title = "GENTE.ARTS" }) {
  const key = ALIAS[variant] ?? variant;
  const mark = MARKS[key] ?? MARKS.marca;
  const style = { "--x-base": typeof x === "number" ? `${x}px` : x, "--logo-k": mark.k, "--logo-ratio": mark.w / mark.h, "--logo-mask": `url(${mark.file})` };
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
  return <span className={`logo logo-${key} ${on === "auto" ? "" : `logo-on-${on}`} ${className}`} style={style} {...a11y}><i className="logoMark"/></span>;
}

/** Lettering pequeño en línea (tarjetas), a altura de texto. `mono` = siempre blanco, para ir sobre fotografía. */
export function Wordmark({ className = "", mono = false }) {
  return <Logo variant="wordmark" x="2.1em" on={mono ? "photo" : "auto"} className={className} title=""/>;
}
