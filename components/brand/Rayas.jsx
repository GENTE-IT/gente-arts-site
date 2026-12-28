/*
 * Las tres rayas del ≡ de ARTS. `size` es el ancho en px; `rule` las estira a todo el ancho
 * como separador. Toman el color del texto salvo que se pase `color`.
 */
export default function Rayas({ size = 24, rule = false, color, className = "" }) {
  const style = { ...(color && { "--rayas-color": color, color }), ...(!rule && { "--rayas-size": `${size}px` }) };
  return <span className={`${rule ? "rayasRule" : "rayas"} ${className}`} style={style} aria-hidden="true"><i/><i/><i/></span>;
}
