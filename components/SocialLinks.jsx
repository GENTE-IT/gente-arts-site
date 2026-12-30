import Icon from "./Icon";
import { socials } from "../data/site";
import { getDictionary } from "../dictionaries";

/*
 * Round social buttons. `compact` shows icons only (header, menu); the full
 * variant adds the handle next to the icon (footer).
 */
export default function SocialLinks({ compact = false, className = "", lang }) {
  const t = getDictionary(lang).social;
  return <ul className={`socialLinks ${compact ? "socialCompact" : ""} ${className}`} aria-label={t.label}>
    {socials.map(social => <li key={social.id}><a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={t.of(social.label)} data-magnetic><Icon name={social.id} size={18}/>{!compact && <span>{social.label}</span>}</a></li>)}
  </ul>;
}
