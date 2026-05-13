import './Hero.css'
import angie from '../assets/angie_portada.jpg'


function Hero() {
  return (
    <section className="hero">
      <div className="hero-foto">
        <img src={angie} alt="Angie Stephannie" />
      </div>
      {/* <div className="hero-quote">
        <p className="big-quote">
          "Si da miedo. <span>hay que hacerlo con miedo</span>"
        </p>
        <span className="quote-attr">— Lo primero que aprendi en cuenteria</span>
      </div> */}
      <div className="hero-divider"></div>
      <div className="hero-bio">
        <p className="drop-cap">
          Soy ingeniera, analista de datos y cuentera. Llegué a la narración oral buscando perder el miedo a hablar en público, y terminé encontrando algo mucho más grande — la belleza del arte de la palabra, la emoción de la literatura y la valentía para compartir historias que transportan a mundos inimaginables.
        </p>
        <p>
          Vivo en Medellín desde 2012, ciudad que me enseñó que la tecnología y la imaginación no son opuestos — son el mismo sueño contado en idiomas distintos. Por eso cuento ciencia ficción: porque Verne, Asimov y Bradbury imaginaron con palabras el mundo que hoy habitamos.
        </p>
        {/* <p className="bio-maxima">
          "Sé impecable con tus palabras" — Miguel Ruiz
        </p> */}
      </div>
    </section>
  )
}

export default Hero