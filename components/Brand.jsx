import Link from "./StudioLink";
import Logo from "./brand/Logo";

// El logotipo compacto deja espacio para la navegación.
export default function Brand({ footer = false, label = "GENTE.ARTS" }) {
  return <Link className={`brand ${footer ? "brandFooter" : ""}`} href="/" aria-label={label}>{footer ? <Logo variant="marca" x={48}/> : <Logo variant="wordmark" x={28}/>}</Link>;
}
