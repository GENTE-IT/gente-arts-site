"use client";

import StudioLink from "../../components/StudioLink";
import Icon from "../../components/Icon";
import Logo from "../../components/brand/Logo";
import { useI18n } from "../../components/I18nProvider";

// not-found no recibe params: toma el idioma del layout a través del contexto.
export default function NotFound() {
  const { t } = useI18n();
  const n = t.notFound;
  return <main className="errorPage" id="contenido">
    <p className="kicker">{n.kicker}</p>
    <div className="errorArt" aria-hidden="true"><span>4</span><Logo variant="isotipo" x=".19em" className="errorIsotipo"/><span>4</span><small>{n.art}</small></div>
    <h1>{n.title}</h1><p>{n.text[0]}<br/>{n.text[1]}</p>
    <div className="errorActions"><StudioLink className="button darkButton" href="/">{n.home} <Icon name="back"/></StudioLink><StudioLink className="button outlineButton" href="/gta-v">{n.explore} <Icon name="diagonal"/></StudioLink></div>
  </main>;
}
