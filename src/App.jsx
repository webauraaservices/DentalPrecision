import HeroSection from './components/sections/HeroSection'
import GallerySection from './components/sections/GallerySection'
import ServicesSection from './components/sections/ServicesSection'
import ImplantologySection from './components/sections/ImplantologySection'
import TechnologySection from './components/sections/TechnologySection'
import ReviewsSection from './components/sections/ReviewsSection'
import FAQSection from './components/sections/FAQSection'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/sections/Footer'
import TopNav from './components/ui/TopNav'
import SplashScreen from './components/ui/SplashScreen'
import { usePageEffects } from './hooks/usePageEffects'

function App() {
  usePageEffects()

  return (
    <div className="bg-background text-on-background">
      <SplashScreen />
      <TopNav />
      <main>
        <HeroSection />
        <GallerySection />
        <ServicesSection />
        <ImplantologySection />
        <TechnologySection />
        <ReviewsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
