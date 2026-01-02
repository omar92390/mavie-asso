import { Mail, Phone, Instagram, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    // ICI : J'ai forcé le fond Bleu Foncé (#003F7F) et le texte Blanc
    <footer id="contact" className="bg-[#003F7F] text-white pt-20 pb-10">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12 mb-16">
        
        {/* Colonne 1 : Info */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-[#FFCC00]">MAVIE</h3>
          <p className="text-slate-300 mb-6 max-w-sm">
            Maison Associative Villenogarennoise d'Initiation et d'Éveil. 
            Soutenir la réussite scolaire et l'épanouissement des jeunes.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" className="bg-white/10 p-2 rounded-full hover:bg-[#FFCC00] hover:text-[#003F7F] transition-colors">
                <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Colonne 2 : Liens Rapides */}
        <div>
          <h4 className="font-bold text-lg mb-6">Liens Rapides</h4>
          <ul className="space-y-3 text-slate-300">
            <li><a href="#actualites" className="hover:text-[#FFCC00] transition-colors">Actualités</a></li>
            <li><a href="#qui-sommes-nous" className="hover:text-[#FFCC00] transition-colors">L'Association</a></li>
            <li><a href="#nos-actions" className="hover:text-[#FFCC00] transition-colors">Nos Actions</a></li>
          </ul>
        </div>

        {/* Colonne 3 : Contact */}
        <div>
          <h4 className="font-bold text-lg mb-6">Contactez-nous</h4>
          <div className="space-y-4 text-slate-300">
            <div className="flex items-center gap-3">
              <Mail className="text-[#FFCC00]" size={18} />
              <a href="mailto:contact@mavie.fr" className="hover:text-white">contact@mavie.fr</a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-[#FFCC00]" size={18} />
              <span>06 95 41 41 70</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-[#FFCC00]" size={18} />
              <span>Villeneuve-la-Garenne, 92390</span>
            </div>
          </div>
        </div>

      </div>

      <div className="border-t border-white/10 pt-8 text-center text-slate-400 text-sm">
        <p>© 2025 Association MAVIE. Tous droits réservés.</p>
      </div>
    </footer>
  )
}