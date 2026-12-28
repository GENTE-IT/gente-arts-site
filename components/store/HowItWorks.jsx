import Rayas from "../brand/Rayas";

// Cómo funciona la compra: los tres pasos de la tarjeta de acceso (mismo contenido que la ayuda).
const STEPS = [
  ["Elige", "Reserva en el drop los recursos que necesita tu servidor."],
  ["Activa", "Cada recurso llega como una tarjeta de acceso con su clave. La vinculas a tu servidor."],
  ["Descarga", "Archivos, documentación y actualizaciones de esa versión, siempre a mano."],
];

export default function HowItWorks() {
  return <section className="howItWorks tone-teal" id="como-funciona" aria-labelledby="como-funciona-title">
    <h2 id="como-funciona-title" className="howTitle" data-reveal>Cómo funciona</h2>
    <ol className="howSteps" data-reveal-group>
      {STEPS.map(([title, text], index) => <li key={title}>
        <span className="howNum" aria-hidden="true">0{index + 1}</span>
        <Rayas rule className="howRule"/>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>)}
    </ol>
  </section>;
}
