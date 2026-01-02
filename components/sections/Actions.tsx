'use client'
import Image from 'next/image'

const actions = [
  {
    title: "Page d'Accueil",
    img: "/images/Application_page-d'acceuil.png", 
    desc: "Une interface intuitive pour accéder aux outils."
  },
  {
    title: "Suivi des Élèves",
    img: "/images/Application-note-élève.PNG",
    desc: "Appel et attribution d'étoiles pour l'assiduité."
  },
  {
    title: "Récompenses",
    img: "/images/Application_trotinette.png",
    desc: "Motivation maximale avec des trottinettes à gagner !"
  },
  {
    title: "Quiz Intelligents",
    img: "/images/application_quiz.webp",
    desc: "Révisez autrement avec nos quiz interactifs."
  },
  {
    title: "Bibliothèque",
    img: "/images/application_bibliotheque.webp",
    desc: "Accès direct aux ressources pédagogiques."
  }
]

export default function Actions() {
  return (
    <section id="nos-actions" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-[#003F7F] mb-4">Notre Application <span className="text-[#005BAC]">Innovante</span></h2>
          <p className="text-slate-600">Nous avons développé un outil numérique unique pour faciliter le suivi et motiver nos élèves au quotidien.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {actions.map((action, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group border border-slate-100">
              <div className="relative h-64 w-full bg-slate-200">
                <Image 
                  src={action.img} 
                  alt={action.title}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#003F7F] mb-2">{action.title}</h3>
                <p className="text-slate-500 text-sm">{action.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}