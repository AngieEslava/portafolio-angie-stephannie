import './Presentaciones.css'
import foto1SJ from '../assets/fotoencuentrosanjeronimo1.jpg'
import foto2SJ from '../assets/fotoencuentrosanjeronimo.jpg'
import videoSJ from '../assets/videosanjeronimo.mp4'
import foto1Cafe from '../assets/cafe1.jpg'
import foto2Cafe from '../assets/cafe2.jpg'

function Presentaciones() {
  return (
    <section id="presentaciones" className="presentaciones">
      <span className="presentaciones-label">Lo que ofrezco</span>
      <p className="presentaciones-heading">Presentaciones</p>

{/* Evento 1 — San Jerónimo */}
      <div className="evento">
        <div className="evento-info">
          <h3 className="evento-titulo">Verbena Cultural de San Jerónimo</h3>
          <p className="evento-desc">
            Presentación de <em>El Campesino y el Matemático</em> en la verbena cultural del municipio de San Jerónimo.
          </p>
        </div>
        <div className="evento-media evento-media--video">
          <div className="evento-fotos-stack">
            <img src={foto1SJ} alt="San Jerónimo 1" className="evento-foto" />
            <img src={foto2SJ} alt="San Jerónimo 2" className="evento-foto evento-foto-derecha" />
          </div>
          <div className="evento-video-wrap">
            <video
              src={videoSJ}
              muted
              loop
              playsInline
              onMouseEnter={e => e.target.play()}
              onMouseLeave={e => { e.target.pause(); e.target.currentTime = 0 }}
            />
            <span className="video-hint">▶ Pasa el cursor</span>
          </div>
        </div>
      </div>

      <div className="evento-divider" />

      {/* Evento 2 — Café Aroma */}
      <div className="evento">
        <div className="evento-info">
          <h3 className="evento-titulo">Noche de Cuentería — Café Aroma, Sabaneta</h3>
          <p className="evento-desc">
            Presentación de <em>Cuanta Tierra Necesita un Hombre</em> de León Tolstoi en el Café Aroma de Sabaneta, un café consentido por los cuentos.
          </p>
        </div>
        <div className="evento-media evento-media--dos">
          <img src={foto1Cafe} alt="Café Aroma 1" className="evento-foto" />
          <img src={foto2Cafe} alt="Café Aroma 2" className="evento-foto" />
        </div>
      </div>

    </section>
  )
}

export default Presentaciones