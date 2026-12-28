/*
 * Trama de puntos en diagonal (guía de marca, cap. 5). Decorativa: el contenedor necesita
 * position: relative e isolation: isolate. El color sale de la familia de la sección (.tone-*)
 * o de `color`; `flip` la refleja para que crezca hacia la izquierda.
 */
export default function Halftone({ color, flip = false, className = "", style }) {
  return <span className={`halftone ${flip ? "halftoneFlip" : ""} ${className}`} style={{ ...(color && { "--halftone-color": color }), ...style }} aria-hidden="true"/>;
}
