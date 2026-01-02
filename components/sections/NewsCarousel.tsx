'use client'
import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    id: 1,
    image: '/images/mavie_atelier_sophrologie.jpg',
    title: 'Atelier Sophrologie',
    desc: 'Gestion du stress et relaxation.',
  },
  {
    id: 2,
    image: '/images/mavie_parentalite.png',
    title: 'Ateliers Parentalité',
    desc: 'Renforcer les liens familiaux.',
  },
  {
    id: 3,
    image: '/images/mavie_barbecue.png',
    title: 'Barbecue Annuel',
    desc: 'Moment de partage convivial.',
  },
  {
    id: 4,
    image: '/images/mavie_dauphine.png',
    title: 'Sortie Paris Dauphine',
    desc: 'Découverte des études supérieures.',
  },
  {
    id: 5,
    image: '/images/mavie_slogant.png',
    title: 'Notre Devise',
    desc: 'Mes Rêves, Ma Réussite, MAVIE.',
  },
  {
    id: 6,
    image: '/images/mavie_tournoi_futsal.jpg',
    title: 'Tournoi de Futsal',
    desc: 'Compétition inter-niveaux pour les élèves.',
  },
]

export default function NewsCarousel() {
  const [index, setIndex] = useState(0)

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl bg-slate-900 border border-slate-700">
      <AnimatePresence mode='wait'>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute inset-0">
             <Image 
              src={slides[index].image} 
              alt="Background"
              fill
              className="object-cover opacity-30 blur-xl scale-110"
            />
          </div>

          <div className="relative w-full h-full p-4 md:p-8 z-10 flex items-center justify-center">
            <div className="relative w-full h-full max-w-lg shadow-2xl">
                <Image 
                  src={slides[index].image} 
                  alt={slides[index].title}
                  fill
                  className="object-contain rounded-lg"
                  priority
                />
            </div>
          </div>

          <div className="absolute bottom-0 w-full bg-black/60 backdrop-blur-sm p-4 text-center z-20">
             <h3 className="text-xl font-bold text-[#FFCC00]">{slides[index].title}</h3>
             <p className="text-sm text-white">{slides[index].desc}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-[#005BAC] rounded-full text-white transition-all z-30">
        <ChevronLeft size={32} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-[#005BAC] rounded-full text-white transition-all z-30">
        <ChevronRight size={32} />
      </button>
    </div>
  )
}