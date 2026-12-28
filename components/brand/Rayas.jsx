/*
 * Las tres rayas del ≡ de ARTS, con su forma real del logotipo (gruesa, fina, gruesa).
 * `size` es el ancho en px; `rule` las estira a todo el ancho como separador.
 * Toman el color del texto salvo que se pase `color`.
 */
const BARS = ["M175.8,126c3.6.3.4,8,1,12.1.4,3.3-43.7,2.7-52.8,2.5-1.3,0-2.4-1-2.7-2.2-.6-2.7-.3-6,.3-9.6.2-1,1.1-1.7,2.1-1.6,8.5.8,49.2-1.3,52-1h0Z","M177.6,157.2c-.8,0-39.5-.1-54.2-.2-.9,0-1.6-.6-2-1.4-.8-2.1-1.3-4.3-.1-6.6.3-.7,1-1.1,1.8-1.1,9.7-.2,53.8-.7,54.7-.7s1.1,10-.3,10Z","M175.8,163.7c3.6.3.4,8,1,12.1.4,3.3-43.7,2.7-52.8,2.5-1.3,0-2.4-1-2.7-2.2-.6-2.7-.3-6,.3-9.6.2-1,1.1-1.7,2.1-1.6,8.5.8,49.2-1.3,52-1h0Z"];

export default function Rayas({ size = 24, rule = false, color, className = "" }) {
  if (rule) return <span className={`rayasRule ${className}`} style={color ? { color } : undefined} aria-hidden="true"><i/><i/><i/></span>;
  return <svg className={`rayas ${className}`} viewBox="120.5 125.5 58.5 53.5" width={size} height={size * 53.5 / 58.5} style={color ? { color } : undefined} aria-hidden="true" focusable="false">
    {BARS.map((d, i) => <path key={i} d={d} fill="currentColor"/>)}
  </svg>;
}
