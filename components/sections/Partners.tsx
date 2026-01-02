'use client'
import Image from 'next/image'

// Liste exacte selon tes fichiers reçus
const logos = [
  '/images/villeneve-la-garenne.jpg', // Attention à la faute "villeneve" dans ton fichier
  '/images/haut-de-seine.png',
  '/images/Préfet_des_Hauts-de-Seine.png',
  '/images/logo_ministere_de_la_ville.jpg',
  '/images/icf-habita.jpeg',
  '/images/1001vies.jpg',
  '/images/belle-etoile.jpeg'
]

export default function Partners() {
  return (
    <section id="partenaires" className="py-16 bg-white border-t border-slate-100">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-10">Ils nous soutiennent</h3>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {logos.map((logo, i) => (
            <div key={i} className="relative w-24 h-24 md:w-32 md:h-24 hover:scale-110 transition-transform duration-300">
              <Image 
                src={logo} 
                alt="Partenaire MAVIE" 
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}