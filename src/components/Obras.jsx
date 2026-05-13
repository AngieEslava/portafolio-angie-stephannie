import { useState } from 'react'
import './Obras.css'
import Modal from './Modal'
import foto1 from '../assets/angie_cuento1.jpg'
import foto2 from '../assets/angie_cuento2.jpg'
import foto3 from '../assets/angie_cuento3.jpg'
import foto31 from '../assets/angie_cuento31.jpg'
import foto32 from '../assets/angie_cuento32.jpg'
import foto33 from '../assets/angie_cuento33.jpg'
import foto34 from '../assets/angie_cuento34.jpg'
import foto4 from '../assets/angie_cuento4.jpg'
import foto5 from '../assets/angie_cuento5.png'
import foto6 from '../assets/angie_cuento6.jpg'
import lyra1 from '../assets/lyra1e.jpg'
import lyra2 from '../assets/lyra2e.jpg'
import lyra3 from '../assets/lyra3e.jpg'

const obras = [
  {
    tipo: 'Cuento de tradición oral',
    titulo: 'El Campesino y el Matemático',
    desc: 'Un viaje en tren en el que termina pasando lo que menos se espera.',
    descLarga: 'Un viaje en tren en el que termina pasando lo que menos se espera. Un cuento que habla de la sabiduría popular frente al conocimiento académico, y de cómo la vida siempre sorprende.',
    foto: foto1,
    video: null,
    videoTiktok: 'https://www.tiktok.com/@angiestephanniees/video/7502248693647576325',
    galeria: [],
  },
  {
    tipo: 'Cuento de autor',
    titulo: 'Cordero Asado',
    desc: 'Un cuento de thriller policiaco de un crimen perfecto.',
    descLarga: 'Cuento de Tolstoi sobre la ambición humana, la codicia y las consecuencias de querer más de lo que realmente necesitamos. Una historia atemporal que resuena con fuerza en el mundo de hoy.',
    foto: foto2,
    video: 'https://www.youtube.com/watch?v=nQogrrA58fQ',
    galeria: [],
  },
  {
    tipo: 'Mito',
    titulo: 'Los tikunas pueblan la tierra',
    desc: 'Un mito de origen del pueblo tikuna, que habita en la Amazonía colombiana, peruana y brasileña.',
    descLarga: 'Contado en modalidad personaje narrador personificando a una indígena del putumayo llamada Luna Tapia que narra la historia que su abuela le contaba sobre el origen y el principio de la vida de sus ancestros amazónicos. La historia hace parte de la cosmogonía real de la tribu Tikuna que habita en la Amazonía colombiana, peruana y brasileña y esta dirigida a todo tipo de público incluyendo niños que en su curiosidad disfruten escuchar mitos y leyendas de nuestro país. Una historia que nos conecta con las raíces y la memoria viva de nuestros territorios.',
    foto: foto3,
    video: null,
    galeria: [foto31, foto32, foto33, foto34],
  },
  {
    tipo: 'Cuento infantil',
    titulo: 'La Gallinita que Quería Conocer el Mar',
    desc: 'Un cuento infantil sobre la curiosidad, la aventura y el deseo de explorar el mundo más allá de lo conocido.',
    descLarga: 'Un cuento infantil sobre la curiosidad, la aventura y el deseo de explorar el mundo más allá de lo conocido. Una historia que inspira a los pequeños — y a los no tan pequeños — a perseguir sus sueños.',
    foto: foto4,
    video: 'https://www.youtube.com/watch?v=D3rCzsCzVEQ',
    galeria: [],
  },
  {
    tipo: 'Cuento de autor',
    titulo: 'El Amor y la Locura',
    desc: 'La locura quría jugar y todos los sentimientos le siguieron la cuerda.',
    descLarga: 'La locura quría jugar y todos los sentimientos le siguieron la cuerda. Un cuento que explora las emociones humanas a través de personajes alegóricos llenos de vida.',
    foto: foto5,
    video: 'https://youtu.be/pq3Ji3C_Etk',
    videolocal: null,
    galeria: [],
  },
  {
    tipo: 'Creación propia',
    titulo: 'Lyra la IA',
    desc: 'Una conversación profunda sobre la inteligencia artificial y la humanidad.',
    descLarga: 'Una conversación profunda sobre la inteligencia artificial y la humanidad, un viaje al futuro que ya está aquí.',
    foto: foto6,
    video: null,
    galeria: [lyra1, lyra2, lyra3],
  },
]

function Obras() {
  const [obraActiva, setObraActiva] = useState(null)

  return (
    <section id="obras">
      <div className="section-header">
        <span className="section-label">Obras & Repertorio</span>
        <div className="section-rule"></div>
        <span className="section-num">I</span>
      </div>
      <div className="obras-grid">
        {obras.map((obra, i) => (
          <div
            className="obra-card"
            key={i}
            onClick={() => setObraActiva(obra)}
          >
            {obra.foto ? (
              <img src={obra.foto} alt={obra.titulo} className="obra-img" />
            ) : (
              <div className="obra-img-placeholder">
                <span className="placeholder-icon">📷</span>
                <span className="placeholder-text">Tu foto aquí</span>
              </div>
            )}
            <div className="obra-info">
              <div className="obra-tipo">{obra.tipo}</div>
              <div className="obra-titulo">{obra.titulo}</div>
              <div className="obra-desc">{obra.desc}</div>
            </div>
            <div className="obra-cta">Ver más →</div>
          </div>
        ))}
      </div>

      <Modal obra={obraActiva} onClose={() => setObraActiva(null)} />
    </section>
  )
}

export default Obras