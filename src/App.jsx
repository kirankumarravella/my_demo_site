import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Tools from './components/Tools'
import Education from './components/Education'
import Internship from './components/Internship'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Tools />
        <Education />
        <Internship />
        <Projects />
        <Resume />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
