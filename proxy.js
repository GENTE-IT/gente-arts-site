import { NextResponse } from "next/server";
import { LOCALES, LOCALE_COOKIE, hasLocale, pickLocale } from "./lib/i18n";

// Direcciones antiguas que siguen funcionando.
const LEGACY = { "/ayuda": "/support", "/tienda": "/" };

/*
 * Toda página vive bajo /<idioma>. Una dirección sin idioma se redirige al elegido a mano
 * (cookie NEXT_LOCALE) o, si no hay, al idioma del navegador o del dispositivo (Accept-Language);
 * si no es uno de los cuatro, a inglés.
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const [, first, ...rest] = pathname.split("/");
  if (hasLocale(first)) {
    const inner = `/${rest.join("/")}`;
    if (!LEGACY[inner]) return;
    request.nextUrl.pathname = LEGACY[inner] === "/" ? `/${first}` : `/${first}${LEGACY[inner]}`;
    return NextResponse.redirect(request.nextUrl, 308);
  }
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  const lang = LOCALES.includes(chosen) ? chosen : pickLocale(request.headers.get("accept-language"));
  const path = LEGACY[pathname] ?? pathname;
  request.nextUrl.pathname = path === "/" ? `/${lang}` : `/${lang}${path}`;
  return NextResponse.redirect(request.nextUrl);
}

// Fuera quedan los archivos internos de Next, las imágenes de vista previa y cualquier archivo con extensión.
export const config = { matcher: ["/((?!_next|og|opengraph-image|icon|apple-icon|favicon|.*\\..*).*)"] };
