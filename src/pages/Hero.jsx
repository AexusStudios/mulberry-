import { ArrowRight, ChevronRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-label="Mulberry State project video">
        <source src="/Vedios/Hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow light">A NEW WAY OF LIVING</p>
        <h1>Discover Your Own<br />Piece of Paradise.</h1>
        <p className="hero-subtitle">Experience a lifestyle surrounded by nature, open spaces and exceptional recreational experiences.</p>
        <div className="hero-actions">
          <a className="button light-button" href="#masterplan">Explore properties <ArrowRight size={17} /></a>
          <a className="text-button" href="#about">Discover Mulberry State <ChevronRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
