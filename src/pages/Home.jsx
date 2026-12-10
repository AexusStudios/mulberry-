import Hero from './Hero'
import About from './About'
import Features from './Features'
import Amenities from './Amenities'
import Masterplan from './Masterplan'
import Gallery from './Gallery'
import Contact from './Contact'
import PlaceholderPage from './PlaceholderPage'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Features />
      <Masterplan />
      <Amenities />
      <PlaceholderPage id="development" eyebrow="DEVELOPMENT" title="Development overview" description="Verified project stages and progress updates will be published here as they are provided." />
      <Gallery />
      <PlaceholderPage id="central-park" eyebrow="MULBERRY CENTRAL PARK" title="A green heart for the community." description="Official plans and facility details for Mulberry Central Park will be shared here once confirmed." />
      <Contact />
    </main>
  )
}
