import Navbar from './components/layout/Navbar'
import SocialRail from './components/layout/SocialRail'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Journey from './components/sections/Journey'
import Contact from './components/sections/Contact'

function App() {
  return (
    <div className="min-h-screen bg-[#080714] text-[#F5F3FF]">
      <Navbar />
      <SocialRail />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
