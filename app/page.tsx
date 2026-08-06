import NavHeader from '@/components/nav-header'
import HeroSection from '@/components/Hero'
import AboutSection from '@/components/About'
import ContactSection from '@/components/Contact'
import ServicesSection from '@/components/Services'
import CaseStudiesSection from '@/components/CaseStudies'
import DevelopmentProjectsSection from '@/components/Projects'
import TechStackSection from '@/components/TechStack'
import TestimonialsSection from '@/components/Testimonials'
import CTABannerSection from '@/components/CTABanner'

export default function Home()  {

  return (
    <main className="min-h-screen bg-background text-foreground">
      <NavHeader />
      <HeroSection />
      <ServicesSection />
      <CaseStudiesSection />
      <DevelopmentProjectsSection />
      <TechStackSection />
      <AboutSection />
      <TestimonialsSection />
      <CTABannerSection />
      <ContactSection />
    </main>
  )
}