import Link from "./StudioLink";
import Logo from "./brand/Logo";

// Header and footer: the full mark (lettering + silueta); the footer a touch smaller.
export default function Brand({ footer = false }) {
  return <Link className={`brand ${footer ? "brandFooter" : ""}`} href="/" aria-label="GENTE.ARTS, inicio">{footer ? <Logo variant="marca" x={26}/> : <Logo variant="marca" x={31}/>}</Link>;
}
