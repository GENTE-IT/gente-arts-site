// Titular de sección del drop: una línea secundaria y el título principal.
export default function Title({ small, children, className = "", ...props }) {
  return <h2 className={`dropTitle ${className}`} {...props}><small>{small}</small><span>{children}</span></h2>;
}
