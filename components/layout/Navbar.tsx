'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  // J'ai mis à jour la liste pour correspondre à l'ordre de ta page
  const navLinks = [
    { name: 'Actualités', href: '#actualites' },
    { name: 'Qui sommes-nous ?', href: '#qui-sommes-nous' },
    { name: 'Nos Actions', href: '#nos-actions' },
    { name: 'Où nous trouver', href: '#localisation' }, // <-- NOUVEAU LIEN AJOUTÉ
    { name: 'Partenaires', href: '#partenaires' },
  ]

  return (
    <header className="fixed top-0 w-full z-50 bg-[#003F7F] text-white shadow-md">
      {/* Conteneur RELATIF pour permettre le positionnement Absolu des éléments gauche/droite */}
      <div className="container mx-auto px-6 py-3 flex items-center justify-center relative min-h-[70px]">
        
        {/* 1. LOGO -> ABSOLU À GAUCHE */}
        <Link href="/" className="flex items-center gap-3 group absolute left-6 top-1/2 -translate-y-1/2 z-20">
          <div className="relative w-10 h-10 bg-white rounded-full overflow-hidden p-0.5">
             <Image 
                src="/images/mavie-logo.jpg" 
                alt="Logo MAVIE" 
                width={40} 
                height={40} 
                className="object-cover w-full h-full rounded-full"
             />
          </div>
          <span className="text-xl font-bold tracking-wide group-hover:text-[#FFCC00] transition-colors hidden xl:block">MAVIE</span>
        </Link>

        {/* 2. LIENS -> CENTRÉS (Au milieu de l'écran) */}
        <nav className="hidden md:flex gap-6 lg:gap-8 items-center justify-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-[#FFCC00] transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#FFCC00] after:left-0 after:-bottom-1 after:transition-all hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* 3. BOUTON CONTACT (Desktop) -> ABSOLU À DROITE */}
        <Link 
            href="#contact" 
            className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 bg-[#FFCC00] text-[#003F7F] px-5 py-2 rounded-full font-bold hover:bg-white transition-all transform hover:scale-105 shadow-lg z-20"
        >
            Contact
        </Link>

        {/* 4. BOUTON MENU (Mobile) -> ABSOLU À DROITE */}
        <button 
          className="md:hidden text-white hover:text-[#FFCC00] absolute right-6 top-1/2 -translate-y-1/2 z-20" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MENU MOBILE (Déroulant) */}
      {isOpen && (
        <div className="md:hidden bg-[#003F7F] border-t border-white/10 absolute w-full shadow-xl">
          <nav className="flex flex-col p-6 gap-4 text-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="py-2 hover:bg-white/10 rounded-lg hover:text-[#FFCC00] transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
             <Link href="#contact" onClick={() => setIsOpen(false)} className="bg-[#FFCC00] text-[#003F7F] py-3 rounded-xl font-bold mt-2">
                Contactez-nous
             </Link>
          </nav>
        </div>
      )}
    </header>
  )
}