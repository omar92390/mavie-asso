import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import NewsCarousel from '@/components/sections/NewsCarousel'
import About from '@/components/sections/About'
import Actions from '@/components/sections/Actions'
import Partners from '@/components/sections/Partners'
import Footer from '@/components/layout/Footer'
import LocationSection from '@/components/sections/LocationSection'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      {/* 1. SECTION HÉROS */}
      <Hero />

      {/* 2. SECTION ACTUALITÉS */}
      <section id="actualites" className="py-20 container mx-auto px-4">
        {/* Titre sans le trait jaune */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003F7F] mb-4">
            Nos Dernières <span className="text-[#005BAC]">Actualités</span>
          </h2>
        </div>
        <NewsCarousel />
      </section>

      {/* 3. SECTION QUI SOMMES NOUS */}
      <About />

      {/* 4. NOS ACTIONS (Appli) */}
      <Actions />

      {/* 5. LOCALISATION */}
      <LocationSection />

      {/* 6. PARTENAIRES */}
      <Partners />

      <Footer />
    </main>
  )
}