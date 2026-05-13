import './Contacto.css'

function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <div className="contacto-left">
        <h2 className="contacto-heading">
          Hablemos.<em>Contemos juntos.</em>
        </h2>
        <p className="contacto-sub">
          ¿Quieres llevar los cuentos a tu escenario, evento o comunidad? Escríbeme.
        </p>
      </div>
      <div className="contacto-info">
        <div className="contacto-item">
          <span className="contacto-label">Ciudad</span>
          <span className="contacto-val">Medellín, Colombia</span>
        </div>
        <div className="contacto-item">
          <span className="contacto-label">Correo</span>
          <a href="mailto:angiesteph.eslava@gmail.com" className="contacto-val contacto-link">
            angiesteph.eslava@gmail.com
          </a>
        </div>
        <div className="contacto-item">
          <span className="contacto-label">Instagram</span>
          <a href="https://www.instagram.com/egastinb5/" target="_blank" rel="noreferrer" className="contacto-val contacto-link">
            @egastinb5
          </a>
        </div>
        <div className="contacto-item">
          <span className="contacto-label">Disponibilidad</span>
          <span className="contacto-val">Disponible para contratación</span>
        </div>
      </div>
      <footer className="footer-line">
        <span>Angie Stephannie · Cuentera</span>
        <span>Medellín · Colombia · 2025</span>
        <span>Narración Oral · Ciencia Ficción</span>
      </footer>
    </section>
  )
}

export default Contacto