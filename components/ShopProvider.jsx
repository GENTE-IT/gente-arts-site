"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { products, fullName } from "../data/products";
import { useI18n } from "./I18nProvider";
import { formatMoney } from "../lib/i18n";
import { email } from "../data/site";
import Dialog from "./Dialog";
import Media from "./Media";
import Icon from "./Icon";

const ShopContext = createContext(null);
export const money = (value, lang = "es") => formatMoney(value, lang);
export const useShop = () => useContext(ShopContext);
const validCart = value => Array.isArray(value) ? [...new Set(value)].filter(id => products.some(product => product.id === id)) : [];

export default function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [liked, setLiked] = useState([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const pathname = usePathname();
  const { t, money, category } = useI18n();
  const c = t.cart;

  useEffect(() => {
    try { setCart(validCart(JSON.parse(localStorage.getItem("gente-cart") || "[]"))); } catch {}
    try { setLiked(validCart(JSON.parse(localStorage.getItem("gente-likes") || "[]"))); } catch {}
    setReady(true);
    const sync = event => {
      if (event.key === "gente-cart" || event.key === null) {
        try { setCart(validCart(JSON.parse(event.newValue || "[]"))); } catch { setCart([]); }
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem("gente-cart", JSON.stringify(cart)); } catch {} } }, [cart, ready]);
  useEffect(() => { if (ready) { try { localStorage.setItem("gente-likes", JSON.stringify(liked)); } catch {} } }, [liked, ready]);
  useEffect(() => { setOpen(false); setNotice(""); }, [pathname]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(""), 3500); return () => clearTimeout(timer); }, [notice]);

  const selected = cart.map(id => products.find(product => product.id === id)).filter(Boolean);
  const add = product => {
    setCart(current => current.includes(product.id) ? current : [...current, product.id]);
    setNotice(cart.includes(product.id) ? c.already : c.added(fullName(product)));
  };
  const subject = encodeURIComponent(c.mailSubject);
  const body = encodeURIComponent(c.mailBody + "\n\n" + selected.map(product => "- " + product.name + " · " + product.resource + " v" + product.version).join("\n"));
  const isLiked = id => liked.includes(id);
  const likeCount = product => (product.likes || 0) + (liked.includes(product.id) ? 1 : 0);
  const toggleLike = (id, next) => setLiked(current => next ? (current.includes(id) ? current : [...current, id]) : current.filter(item => item !== id));
  return <ShopContext.Provider value={{ cart, add, openCart: () => setOpen(true), isLiked, likeCount, toggleLike }}>
    {children}
    <div className={`toast ${notice ? "toastVisible" : ""}`} role="status" aria-live="polite">{notice && <><Icon name="check"/><span>{notice}</span></>}</div>
    {open && <Dialog onClose={() => setOpen(false)} className="cartDialog" labelId="cart-title">
      <div className="cartInner">
        <header className="drawerHead"><div><p className="kicker">{c.kicker} · {String(selected.length).padStart(2, "0")}</p><h2 id="cart-title">{c.title}</h2></div><button className="iconButton" onClick={() => setOpen(false)} aria-label={c.close}><Icon name="close"/></button></header>
        {selected.length ? <>
          <div className="drawerItems">{selected.map(product => <article key={product.id}><Media src={product.image} alt={product.name} sizes="100px"/><div><small>{category(product).label} · {product.resource}</small><h3>{fullName(product)}</h3><strong>{money(product.price)}</strong></div><button className="iconButton" onClick={() => setCart(current => current.filter(id => id !== product.id))} aria-label={c.remove(product.name)}><Icon name="close" size={16}/></button></article>)}</div>
          <div className="drawerFooter"><div className="cartTotal"><span>{c.total}</span><strong>{money(selected.reduce((total, product) => total + product.price, 0))}</strong></div><p>{c.note}</p><a className="button darkButton full" href={`mailto:${email}?subject=${subject}&body=${body}`}>{c.ask} <Icon name="diagonal"/></a><small>{c.disabled}</small></div>
        </> : <div className="cartEmpty"><span className="emptyBag"><Icon name="bag" size={36}/></span><h3>{c.emptyTitle}</h3><p>{c.emptyText}</p><button className="button darkButton" onClick={() => setOpen(false)}>{c.keepExploring} <Icon name="arrow"/></button></div>}
      </div>
    </Dialog>}
  </ShopContext.Provider>;
}
