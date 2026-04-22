import Hero from './components/Hero'
import './App.css'
import Header from './components/Header'
import Section from './components/About'
import { GlobalCss } from './styles'
import Projects from './components/ProjectsList'
import Footer from './components/Footer'
import Contact from './components/Contact'

function App() {

  return (
    <>
    <GlobalCss />
    <Header />
    <Hero />
    <Section />
    <Projects />
    <Contact />
    <Footer />
    </>
  )
}

export default App
