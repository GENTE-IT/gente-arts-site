"use client";

import Link, { useLinkStatus } from "next/link";
import { useI18n } from "./I18nProvider";

// Shows the lattice while the next page is still loading after a click.
function PendingHint() {
  const { pending } = useLinkStatus();
  const { t } = useI18n();
  return pending ? <span className="linkPending"><span className="tinySpinner"/>{t.common.loading}</span> : null;
}

// Los enlaces internos ("/gta-v") se abren en el idioma de la página ("/es/gta-v").
export default function StudioLink({ children, className = "", href, ...props }) {
  const { href: at } = useI18n();
  return <Link {...props} href={at(href)} className={`studioLink ${className}`}>{children}<PendingHint/></Link>;
}
