import Hero from "../components/home/Hero"
import Services from "../components/home/Services"
import HowItWorks from "../components/home/HowItWorks"
import FeaturedPackages from "../components/home/FeaturedPackages"
import WhyChooseUs from "../components/home/WhyChooseUs"
import Gallery from "../components/home/Gallery"
import Testimonials from "../components/home/Testimonials"
import AppDownload from "../components/home/AppDownload"
import Partner from "../components/home/Partner"
import CTA from "../components/home/CTA"

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <FeaturedPackages />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <AppDownload />
      <Partner />
      <CTA />
    </>
  )
}