'use client'
import { MapPin, Bus, Navigation } from 'lucide-react'

export default function LocationSection() {
  const googleMapsLink = "https://www.google.com/maps/dir/?api=1&destination=6+rue+Hector+Berlioz+Villeneuve-la-Garenne0"

  return (
    <section id="localisation" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-[#003F7F] mb-4">
            Où <span className="text-[#005BAC]">sommes-nous ?</span>
          </h2>
          <p className="text-slate-600">
            Retrouvez-nous facilement au cœur de Villeneuve-la-Garenne, accessible via plusieurs lignes de transport.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            
            {/* Adresse */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-[#003F7F]">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#003F7F] mb-1">Notre Adresse</h3>
                <p className="text-slate-700 font-medium">6 rue Hector Berlioz</p>
                <p className="text-slate-500">92390 Villeneuve-la-Garenne</p>
              </div>
            </div>

            {/* Transports */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-[#003F7F] mb-6 flex items-center gap-2">
                <Bus size={24} /> Accès Transports
              </h3>
              
              <div className="space-y-6">
                
                {/* Tram T1 - BLEU */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-8 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white shadow-sm border border-blue-700">
                     <span className="text-lg leading-none">T1</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Tramway T1</p>
                    <p className="text-sm text-slate-600">Arrêt : <span className="font-medium text-[#005BAC]">Mairie de Villeneuve-la-Garenne</span></p>
                  </div>
                </div>

                {/* Bus 137 & 177 */}
                <div className="flex items-start gap-4">
                  <div className="flex flex-col gap-2">
                    {/* Bus 137 : ORANGE */}
                    <div className="w-12 h-6 bg-orange-500 text-white text-xs font-bold flex items-center justify-center shadow-sm rounded-sm">
                      137
                    </div>
                    {/* Bus 177 : VERT */}
                    <div className="w-12 h-6 bg-green-600 text-white text-xs font-bold flex items-center justify-center shadow-sm rounded-sm">
                      177
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Lignes de Bus 137 & 177</p>
                    <p className="text-sm text-slate-600">Arrêt : <span className="font-medium text-[#005BAC]">Lycée Petiet</span> ou <span className="font-medium text-[#005BAC]">Maurice Ravel</span></p>
                  </div>
                </div>

                {/* Bus 261 */}
                <div className="flex items-start gap-4">
                  {/* Bus 261 : ROUGE */}
                  <div className="flex-shrink-0 w-12 h-6 bg-red-600 text-white text-xs font-bold flex items-center justify-center shadow-sm rounded-sm">
                    261
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Ligne de Bus 261</p>
                    <p className="text-sm text-slate-600">Arrêt : <span className="font-medium text-[#005BAC]">Ampère</span></p>
                  </div>
                </div>

              </div>
            </div>

            <a 
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full flex items-center justify-center gap-2 bg-[#003F7F] text-white py-4 px-6 rounded-xl font-bold hover:bg-[#002a55] transition-colors shadow-lg hover:shadow-xl"
            >
              <Navigation size={20} className="group-hover:-translate-y-1 transition-transform" />
              Calculer mon itinéraire
            </a>
          </div>

          <div className="h-full min-h-[400px] bg-slate-200 rounded-2xl overflow-hidden shadow-lg border border-slate-100 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2621.848658666666!2d2.326!3d48.928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66f1b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2s6%20Rue%20Hector%20Berlioz%2C%2092390%20Villeneuve-la-Garenne!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr"
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '500px' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}