import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import Footer from './components/Footer'

export default function App(){
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section id="about" className="section alt">
          <h2 className="section-title">About Me</h2>
          <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <p style={{ marginBottom: 8 }}>
              MSc in Computer Science. PMP-certified. I build accessible, user-first products.
            </p>
            <p>
              I care about clean code, simple design, and delivering real value.
            </p>
          </div>
        </section>

        <Services />
        <SkillsSection />
        <ProjectsSection />

        <section id="contact" className="section alt">
          <h2 className="section-title">Let’s Connect</h2>
          <div className="container" style={{ maxWidth: '720px', margin: '0 auto' }}>
            <form className="form" onSubmit={(e)=>{ e.preventDefault(); alert('Thanks! I will reply soon.'); e.currentTarget.reset() }}>
              <input placeholder="Your Name" required />
              <input type="email" placeholder="you@example.com" required />
              <textarea rows="4" placeholder="Tell me about your project..." required />
              <button type="submit">Send Message</button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
