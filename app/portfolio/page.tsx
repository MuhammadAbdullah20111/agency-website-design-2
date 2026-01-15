import { ProjectFilter } from "@/components/project-filter"
import { MarqueeText } from "@/components/marquee-text"
import Link from "next/link"

export default function Portfolio() {
  return (
    <div className="pt-20">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 md:py-28">
          <p className="text-primary font-medium mb-4 tracking-wide">PORTFOLIO</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
            Nos <span className="text-primary">réalisations</span>
          </h1>
          <p className="text-xl text-foreground/60 max-w-2xl leading-relaxed">
            Explorez notre sélection de projets qui illustrent notre expertise en développement web, mobile et design
            digital.
          </p>
        </div>
      </div>

      {/* Projects with Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <ProjectFilter />
      </div>

      {/* Video Showcase Section */}
      <div className="bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Une approche <span className="text-primary">créative</span> et{" "}
                <span className="text-primary">technique</span>
              </h2>
              <p className="text-foreground/60 leading-relaxed mb-8">
                Chaque projet est une opportunité de repousser les limites du possible. Nous combinons créativité et
                expertise technique pour créer des expériences digitales qui marquent les esprits et génèrent des
                résultats.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-4 bg-background rounded-xl border border-border">
                  <p className="text-3xl font-bold text-primary">200+</p>
                  <p className="text-sm text-foreground/60">Projets livrés</p>
                </div>
                <div className="px-6 py-4 bg-background rounded-xl border border-border">
                  <p className="text-3xl font-bold text-primary">98%</p>
                  <p className="text-sm text-foreground/60">Clients satisfaits</p>
                </div>
                <div className="px-6 py-4 bg-background rounded-xl border border-border">
                  <p className="text-3xl font-bold text-primary">15+</p>
                  <p className="text-sm text-foreground/60">Prix & distinctions</p>
                </div>
              </div>
            </div>
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 border border-border flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center cursor-pointer hover:bg-primary/30 transition-colors">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20">
        <Link href="/contact" className="block">
          <MarqueeText
            text="Démarrer un projet"
            className="py-8 border-y border-border hover:border-primary/50 transition-colors text-2xl"
          />
        </Link>
      </div>
    </div>
  )
}
