import Navbar from "./components/navbar"
import Footer from "./components/footer"

import Hero from "./sections/hero"
import About from "./sections/about"
import Skills from "./sections/skills"
import Projects from "./sections/projects"
import Contact from "./sections/contact"
import ScrollToTop from "./components/scrolltotop"
import Certifications from "./sections/certifications"

function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      <Contact />

      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App