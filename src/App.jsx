import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Categories from './sections/Categories'
import StatsVideo from './sections/StatsVideo'
import Shots from './sections/Shots'
import Story from './sections/Story'
import Testimonials from './sections/Testimonials'
import HowItWorks from './sections/HowItWorks'
import FAQ from './sections/FAQ'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'

// The page, top to bottom. Each section is a self-contained component in src/sections/.
export default function App() {
  useRevealOnScroll()

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Categories />
        <StatsVideo />
        <Shots />
        <Story />
        <Testimonials />
        <HowItWorks />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
