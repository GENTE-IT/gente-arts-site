import Halftone from "../brand/Halftone";
import Rayas from "../brand/Rayas";
import { categoryOf } from "../../data/products";

/*
 * Portada diseñada de un recurso, como la funda de un disco: fondo del tema, la trama de puntos
 * en el color de su categoría, su número y su nombre. Sustituye a las imágenes del juego
 * hasta que haya capturas propias.
 */
export default function ProductCover({ product, size = "md", className = "" }) {
  const category = categoryOf(product);
  return <div className={`cover cover-${size} ${className}`} style={{ "--cover": category.band }} aria-hidden="true">
    <Halftone color="var(--cover)" corner/>
    <span className="coverNum">{product.number}</span>
    {size !== "sm" && <Rayas size={22} color="var(--cover)" className="coverRayas"/>}
    {size !== "sm" && <span className="coverName">{product.name}</span>}
  </div>;
}
