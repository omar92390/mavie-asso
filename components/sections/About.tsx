'use client'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'

export default function About() {
  const features = [
    "Soutien scolaire (Maths, Français, Langues...)",
    "Stages de renforcement vacances",
    "Sorties culturelles & Voyages",
    "Ateliers informatique & Parentalité"
  ]

  return (
    <section id="qui-sommes-nous" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Titre sans le trait jaune */}
        <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-[#003F7F] mb-4">
              Qui <span className="text-[#005BAC]">sommes-nous ?</span>
            </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Texte Principal */}
            <div className="md:w-1/2 space-y-6 text-lg text-slate-700 leading-relaxed">
              <p>
                <strong>MAVIE</strong> (Maison Associative Villenogarennoise d'Initiation et d'Éveil) est une association créée en 2007 par <strong>Ridha Ben Rehouma</strong>.
              </p>
              <p>
                Notre mission est d'accompagner les jeunes de la <strong>6ème à la terminale</strong> dans leur parcours scolaire. Nous mettons en place un dispositif d'encadrement pour favoriser la réussite académique et l'épanouissement personnel.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-[#005BAC] mt-6">
                <p className="italic text-[#003F7F] font-medium">
                  "Notre objectif est de promouvoir une approche globale de l’apprentissage."
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 mt-4">
                {features.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-medium text-[#003F7F]">
                    {/* ICI : Changement en vert (text-green-600) */}
                    <CheckCircle2 className="text-green-600 flex-shrink-0" size={24} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Bloc Visuel avec Logo */}
            <div className="md:w-1/2 flex flex-col items-center justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-white p-2">
                 <Image 
                    src="/images/mavie-logo.jpg" 
                    alt="Logo MAVIE" 
                    fill
                    className="object-cover"
                 />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-4xl font-bold text-[#003F7F] mb-2">MAVIE</h3>
                <p className="text-[#FFCC00] text-xl tracking-widest uppercase font-bold">Depuis 2007</p>
              </div>
            </div>
        </div>

      </div>
    </section>
  )
}