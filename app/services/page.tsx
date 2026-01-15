import { ServicesGrid } from "@/components/services-grid"
import { MarqueeText } from "@/components/marquee-text"
import Link from "next/link"

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 md:py-28">
          <p className="text-primary font-medium mb-4 tracking-wide">NOS SERVICES</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
            Expertise <span className="text-primary">digitale</span>
          </h1>
          <p className="text-xl text-foreground/60 max-w-2xl leading-relaxed">
            Une équipe pluridisciplinaire pour accompagner vos projets de A à Z, de la stratégie à la réalisation
            technique.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <ServicesGrid />

      {/* Process Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Notre <span className="text-primary">méthode</span>
            </h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              Un processus éprouvé pour garantir le succès de chaque projet
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Découverte",
                description: "Analyse de vos besoins, objectifs et contraintes pour définir le périmètre du projet.",
              },
              {
                step: "02",
                title: "Conception",
                description: "Création des maquettes, wireframes et prototypes pour valider l'expérience utilisateur.",
              },
              {
                step: "03",
                title: "Développement",
                description: "Réalisation technique avec les meilleures pratiques et technologies adaptées.",
              },
              {
                step: "04",
                title: "Lancement",
                description: "Mise en production, formation et accompagnement pour un démarrage réussi.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="py-20">
        <Link href="/contact" className="block">
          <MarqueeText
            text="Discutons de votre projet"
            className="py-8 border-y border-border hover:border-primary/50 transition-colors text-2xl"
          />
        </Link>
      </div>
    </div>
  )
}
