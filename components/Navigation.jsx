"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./motion/gsap";
import Brand from "./Brand";
import StudioLink from "./StudioLink";
import Icon from "./Icon";
import Dialog from "./Dialog";
import { useShop } from "./ShopProvider";
import SocialLinks from "./SocialLinks";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import { email } from "../data/site";
import LanguageSelect, { chooseLanguage, pathIn } from "./LanguageSelect";
import { useI18n } from "./I18nProvider";
import { LOCALES, LOCALE_NAMES, stripLocale } from "../lib/i18n";

// La portada no va en el menú: se llega pulsando el logotipo.
const PATHS = ["/gta-v", "/gta-vi", "/studio", "/support"];

/*
 * Cabecera a todo el ancho. Logotipo a la izquierda, secciones en texto
 * (la actual en negrita) y, a la derecha, idioma, perfil (tema) y cesta, solo con iconos.
 * En móvil quedan la cesta y el menú; el idioma y el tema pasan al menú.
 */
export default function Navigation() {
  const { lang, t } = useI18n();
  const fullPath = usePathname();
  const pathname = stripLocale(fullPath);
  const NAMES = { "/gta-v": "GTA V", "/studio": "Studio", "/gta-vi": "GTA VI", "/support": t.nav.support };
  const links = PATHS.map(path => [path, NAMES[path]]);
  const header = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart, openCart } = useShop();
  // Al añadir un producto, la cesta da un pequeño salto (la clave cambia y la animación vuelve a empezar).
  const [bump, setBump] = useState(0);
  const count = useRef(cart.length);
  useEffect(() => { if (cart.length > count.current) setBump(n => n + 1); count.current = cart.length; }, [cart.length]);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useGSAP(() => {
    // Más compacta al hacer scroll; se esconde al bajar rápido y vuelve al subir.
    ScrollTrigger.create({ start: "top -40px", end: "max", toggleClass: { targets: header.current, className: "isScrolled" } });
    const show = gsap.quickTo(header.current, "yPercent", { duration: 0.45, ease: "power3.out" });
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: self => { if (self.direction === 1 && self.scroll() > 320 && self.getVelocity() > 600) show(-100); else if (self.direction === -1) show(0); },
    });
  }, { scope: header });
  const current = href => pathname === href || pathname.startsWith(href + "/");
  return <header className="siteHeader" ref={header}>
    <Brand/>
    <nav className="desktopNav" aria-label={t.nav.main}><ul>{links.map(([href, label]) => <li key={href}><StudioLink href={href} aria-current={current(href) ? "page" : undefined}>{label}{href === "/gta-vi" && <span className="navDot" aria-hidden="true"/>}</StudioLink></li>)}</ul></nav>
    <div className="headerActions">
      <LanguageSelect/>
      <ProfileMenu/>
      <button type="button" className="headerIcon cartTrigger" onClick={openCart} aria-label={t.cart.open(cart.length)}>
        <Icon name="bag" size={19}/>
        {cart.length > 0 && <span key={bump} className="cartBadge" aria-hidden="true">{cart.length}</span>}
      </button>
      <button type="button" className="headerIcon menuTrigger" onClick={() => setMenuOpen(true)} aria-label={t.nav.openMenu} aria-haspopup="dialog" aria-expanded={menuOpen}><Icon name="menu"/></button>
    </div>
    {menuOpen && <Dialog className="menuDialog" labelId="menu-title" onClose={() => setMenuOpen(false)}><div className="menuInner">
      <div className="menuTop"><p id="menu-title" className="kicker">{t.nav.explore}</p><button className="iconButton" onClick={() => setMenuOpen(false)} aria-label={t.nav.closeMenu}><Icon name="close"/></button></div>
      <nav aria-label={t.nav.mobile}>{links.map(([href, label], index) => <StudioLink key={href} href={href} aria-current={current(href) ? "page" : undefined} onClick={() => setMenuOpen(false)}><small>0{index + 1}</small>{label}<Icon name="diagonal"/></StudioLink>)}</nav>
      <a className="menuContact" href={`mailto:${email}`}>hola@gente.arts <Icon name="diagonal"/></a>
      <p className="menuLabel">{t.profile.theme}</p>
      <ThemeToggle/>
      <p className="menuLabel">{t.language.label}</p>
      <div className="menuLangs" role="group" aria-label={t.language.label}>{LOCALES.map(code => <a key={code} href={pathIn(fullPath, code)} lang={code} hrefLang={code} aria-current={code === lang} onClick={() => chooseLanguage(code)}>{LOCALE_NAMES[code]}</a>)}</div>
      <SocialLinks compact className="menuSocial" lang={lang}/>
    </div></Dialog>}
  </header>;
}
