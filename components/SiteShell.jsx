import StudioLink from "./StudioLink";
import Brand from "./Brand";
import Navigation from "./Navigation";
import Icon from "./Icon";
import ScrollMotion from "./motion/ScrollMotion";
import SocialLinks from "./SocialLinks";
import { email, domain, legal } from "../data/site";

export function SiteHeader() {
  return <Navigation/>;
}

export function SiteFooter() {
  return <footer className="siteFooter">
    <div className="footerTop">
      <div className="footerBrand" data-reveal><Brand footer/><SocialLinks/></div>
      <div className="footerLinks" data-reveal-group>
        <div><h3>Tienda</h3><StudioLink href="/gta-v">GTA V <Icon name="diagonal" size={14}/></StudioLink><StudioLink href="/gta-vi">GTA VI</StudioLink><StudioLink href="/#tienda">Catálogo</StudioLink></div>
        <div><h3>Soporte</h3><StudioLink href="/ayuda">Ayuda</StudioLink><StudioLink href="/ayuda#licencias">Licencias</StudioLink><a href={`mailto:${email}`}><code>{email}</code></a></div>
      </div>
    </div>
    <div className="footerBottom"><span>© 2026 GENTE.ARTS · {domain}</span><p>{legal}</p><a href="#top" aria-label="Volver al principio">Arriba <Icon name="up" size={12}/></a></div>
    <ScrollMotion scope="footer"/>
  </footer>;
}
