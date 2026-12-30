/*
 * Cabecera de las páginas de juego: el nombre en letras gigantes con fotos dentro que se funden
 * una tras otra, como el imagotipo de la portada. Solo CSS: con «reducir movimiento» se queda la primera foto.
 */
export default function GameHero({ word, images, lead, className = "" }) {
  const letters = { "--n": images.length };
  return <section className={`gameHero ${className}`} style={letters}>
    <div className="gameHeroWord">
      <h1>{word}</h1>
      {images.map((image, index) => <span key={image} aria-hidden="true" style={{ "--img": `url(${image})`, "--i": index }}>{word}</span>)}
    </div>
    {lead && <p className="gameHeroLead">{lead}</p>}
  </section>;
}
