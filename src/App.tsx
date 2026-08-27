import ScrollProgress from './components/ScrollProgress'
import MatrixRain from './components/MatrixRain'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import VibeDocs from './components/VibeDocs'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <MatrixRain />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <VibeDocs />
        <Contact />
      </main>
    </>
  )
}
