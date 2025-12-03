import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { BeforeAfterSection } from "@/components/before-after-section"
import { ServicesSection } from "@/components/services-section"
import { SocialsSection } from "@/components/socials-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <BeforeAfterSection />
      <ServicesSection />
      <SocialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
