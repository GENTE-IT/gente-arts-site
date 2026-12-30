import StudioLink from "./StudioLink";
import Brand from "./Brand";
import Navigation from "./Navigation";
import Icon from "./Icon";
import ScrollMotion from "./motion/ScrollMotion";
import SocialLinks from "./SocialLinks";
import { email, domain, handle } from "../data/site";
import { getDictionary } from "../dictionaries";

export function SiteHeader() {
  return <Navigation/>;
}

export function SiteFooter({ lang }) {
  const t = getDictionary(lang);
  return <footer className="siteFooter">
    <div className="footerTop">
      <div className="footerBrand" data-reveal><Brand footer/><SocialLinks lang={lang}/></div>
      <div className="footerLinks" data-reveal-group>
        <div><h3>{t.footer.shop}</h3><StudioLink href="/gta-v">GTA V <Icon name="diagonal" size={14}/></StudioLink><StudioLink href="/gta-vi">GTA VI</StudioLink><StudioLink href="/studio">GENTE Studio</StudioLink><StudioLink href="/gta-v#catalogo">{t.footer.catalog}</StudioLink></div>
        <div><h3>{t.footer.support}</h3><StudioLink href="/support">{t.footer.support}</StudioLink><StudioLink href="/support#docs">{t.footer.docs}</StudioLink><StudioLink href="/support#licencias">{t.footer.licenses}</StudioLink><a href={`mailto:${email}`}><code>{email}</code></a></div>
      </div>
    </div>
    <p className="footerLegal">{t.legal}</p>
    {/* Barra de cierre en tres columnas con filetes, como la de la guía de marca */}
    <div className="footerBottom"><span>© 2026 GENTE.ARTS</span><span>{domain} · {handle}</span><a href="#top" aria-label={t.footer.toTop}>{t.footer.top} <Icon name="up" size={12}/></a></div>
    <ScrollMotion scope="footer"/>
  </footer>;
}
