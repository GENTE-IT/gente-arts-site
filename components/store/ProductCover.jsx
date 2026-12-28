import Halftone from "../brand/Halftone";
import { categoryOf } from "../../data/products";

/*
 * Portada diseñada de un recurso, como la funda de un disco: fondo del tema, la trama de puntos
 * en el color de su categoría y su nombre. Sustituye a las imágenes del juego
 * hasta que haya capturas propias.
 */
export default function ProductCover({ product, size = "md", className = "" }) {
  const category = categoryOf(product);
  return <div className={`cover cover-${size} ${className}`} style={{ "--cover": category.band }} aria-hidden="true">
    <Halftone color="var(--cover)" corner/>
    {size !== "sm" && <span className="coverName">{product.name}</span>}
  </div>;
}
