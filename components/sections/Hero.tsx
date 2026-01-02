'use client'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    // ICI : Dégradé forcé from-[#003F7F] to-[#005BAC]
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#003F7F] to-[#005BAC] text-white pt-20">
      
      {/* Formes décoratives en fond */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#FFCC00] opacity-10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 text-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-[#FFCC00] text-sm font-bold mb-6 backdrop-blur-md">
            🚀 Mes Rêves, Ma Réussite, MAVIE
          </span>
          
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            L'excellence pour <br />
            <span className="text-[#FFCC00]">
              tous les élèves
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Soutien scolaire, orientation, et épanouissement culturel à Villeneuve-la-Garenne.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="#contact" className="px-8 py-4 bg-[#FFCC00] text-[#003F7F] font-bold rounded-full hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2">
              Nous Rejoindre <ArrowRight size={20} />
            </Link>
            <Link href="#qui-sommes-nous" className="px-8 py-4 bg-white/10 border border-white/20 backdrop-blur-md text-white font-bold rounded-full hover:bg-white/20 transition-all">
              Découvrir l'Asso
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}