import './Servicios.css'

const servicios = [
  {
    num: '01',
    titulo: 'Espectáculos en vivo',
    desc: 'Presentaciones unipersonales para teatros, festivales, universidades, bibliotecas y eventos culturales.',
  },
  {
    num: '02',
    titulo: 'Cuentos de Papel',
    desc: 'Usando técnicas de cuentería y Pop-Up, creo experiencias narrativas personalizadas para que crees tu propio cuento en papel.',
  },
  {
    num: '03',
    titulo: 'Storytelling corporativo',
    desc: 'Conferencias y experiencias narrativas para empresas que quieren conectar con equipos y clientes.',
  },
]

function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <span className="servicios-label">Lo que ofrezco</span>
      <p className="servicios-heading">Servicios artísticos</p>
      <div className="servicios-grid">
        {servicios.map((s, i) => (
          <div className="servicio-item" key={i}>
            <div className="servicio-num">{s.num}</div>
            <div className="servicio-titulo">{s.titulo}</div>
            <div className="servicio-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Servicios