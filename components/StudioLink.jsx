"use client";

import Link from "next/link";
import { useI18n } from "./I18nProvider";

// Los enlaces internos ("/gta-v") se abren en el idioma de la página ("/es/gta-v").
export default function StudioLink({ children, className = "", href, ...props }) {
  const { href: at } = useI18n();
  return <Link {...props} href={at(href)} className={`studioLink ${className}`}>{children}</Link>;
}
