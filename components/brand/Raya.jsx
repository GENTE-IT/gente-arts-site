export default function Raya({ className = "", height, band, style }) {
  if (band) return <i className={`band ${className}`} style={{ "--band": band, ...style }} aria-hidden="true"/>;
  return <span className={`raya ${className}`} style={{ height, ...style }} aria-hidden="true"/>;
}
