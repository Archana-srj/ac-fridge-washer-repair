import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Process from './components/Process'
import Areas from './components/Areas'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { WHATSAPP_LINK } from './data'

export default function App() {
  return (
    <>
      <Header />
      <main className="tw-font-sans">
        <Hero />
        <Services />
        <About />
        <Process />
        <Areas />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <a className="floating-whatsapp" href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <i className="bi bi-whatsapp" />
      </a>
    </>
  )
}
