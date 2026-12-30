import { notFound } from "next/navigation";

// Cualquier dirección que no exista dentro de un idioma muestra el 404 de ese idioma.
export default function Missing() { notFound(); }
