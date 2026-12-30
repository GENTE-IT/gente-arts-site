"use client";

import Icon from "../../components/Icon";
import { useI18n } from "../../components/I18nProvider";

export default function Error({ retry, reset }) {
  const { t, href } = useI18n();
  return <main id="contenido" className="errorPage runtimeError">
    <p className="kicker">{t.error.kicker}</p>
    <div className="errorSignal" aria-hidden="true"><Icon name="refresh" size={56}/></div>
    <h1>{t.error.title}</h1><p>{t.error.text[0]}<br/>{t.error.text[1]}</p>
    <div className="errorActions"><button className="button darkButton" onClick={() => (retry || reset)()}>{t.error.retry} <Icon name="refresh"/></button><a className="button outlineButton" href={href("/")}>{t.error.home} <Icon name="arrow"/></a></div>
  </main>;
}
