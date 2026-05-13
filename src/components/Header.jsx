import './Header.css'

function Header() {
  return (
    <header className="masthead">
      <div className="masthead-top">
        <span>Narración Oral · Cuentería</span>
        <span>Medellín, Colombia</span>
        <span>Portafolio Artístico</span>
      </div>

      <div className="masthead-title">
        <h1 className="name-display">
          Angie <em>Stephannie</em>
        </h1>
        <p className="tagline">Cuentera · Narradora · Ingeniera</p>
      </div>

      <nav className="masthead-nav">
        <a href="#obras">Cuentos</a>
        <a href="#filosofia">Propuesta Artística</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  )
}

export default Header