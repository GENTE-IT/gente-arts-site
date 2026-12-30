import en from "./en";
import es from "./es";
import pt from "./pt";
import fr from "./fr";
import { DEFAULT_LOCALE } from "../lib/i18n";

// Los diccionarios llevan funciones (plurales, nombres), así que se importan como módulos en servidor y cliente.
const dictionaries = { en, es, pt, fr };
export const getDictionary = lang => dictionaries[lang] ?? dictionaries[DEFAULT_LOCALE];
