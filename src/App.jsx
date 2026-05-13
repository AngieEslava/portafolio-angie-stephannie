import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Obras from './components/Obras'
import Filosofia from './components/Filosofia'
import Presentaciones from './components/Presentaciones'
// import Servicios from './components/Servicios'
import Contacto from './components/Contacto'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Obras />
      <Filosofia />
      <Presentaciones />
      {/* <Servicios /> */}
      <Contacto />
    </div>
  )
}

export default App