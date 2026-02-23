import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogoCloud } from "@/components/ui/logo-cloud";
import LatamMap from "@/components/LatamMap";

const fundacionesLogos = [
  { src: "/fundaciones/posible.png", alt: "POSiBLE 2026" },
  { src: "/fundaciones/fundacion-talentos.png", alt: "Fundación Talentos" },
  { src: "/fundaciones/proyecto-de-vida.png", alt: "Fundación Proyecto de Vida" },
  { src: "/fundaciones/karis-lnv.png", alt: "Fundación Karis & Liceo Nueva Vida" },
  { src: "/fundaciones/corazon.jpeg", alt: "Fundación Corazón" },
  { src: "/fundaciones/acres.png", alt: "Fundación Acres" },
  { src: "/fundaciones/tecnolochicas.png", alt: "Tecnolochicas México" },
  { src: "/fundaciones/make-a-wish-new.svg", alt: "Make-A-Wish" },
  { src: "/fundaciones/unicah.webp", alt: "Fundación Únicah" },
  { src: "/fundaciones/fundacion-televisa.png", alt: "Fundación Televisa" },
];

const CHECKLIST = [
  "Sin requisitos técnicos",
  "100% online y flexible",
  "Mentoría personalizada",
];

export default function Impacto() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Back link */}
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <Link
          to="/"
          className="text-muted-foreground hover:text-foreground transition-colors text-sm inline-flex items-center gap-1"
        >
          ← Volver al inicio
        </Link>
      </div>

      <main className="max-w-6xl mx-auto px-6">
        {/* 1. Foundations — Inscribe tu fundación */}
        <section className="py-12 md:py-24 flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Nuestros aliados
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground text-center">
            Fundaciones aliadas
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground text-center mt-4 mb-12">
            Organizaciones que confían en Next para transformar vidas
          </p>

          <LogoCloud logos={fundacionesLogos} className="w-full" />

          <div className="mt-12 text-center">
            <Link
              to="/aliados"
              className="bg-gradient-primary text-foreground font-bold px-10 py-4 rounded-xl text-sm hover:opacity-90 transition-all duration-200 inline-flex items-center"
            >
              INSCRIBE TU FUNDACIÓN
            </Link>
          </div>
        </section>

        <div className="border-t border-border" />

        {/* 2. Map + Card section */}
        <section className="py-12 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 items-start">
            {/* Left column — label + map + legend */}
            <div className="md:col-span-3 flex flex-col">
              <span className="text-xs tracking-widest text-accent uppercase mb-2">
                Países con presencia
              </span>
              <LatamMap />
            </div>

            {/* Right column — heading + card */}
            <div className="md:col-span-2 flex flex-col self-start">
              <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground leading-snug mb-4">
                En Next, por cada estudiante pago becamos a 2 estudiantes que no tienen la capacidad económica para acceder al programa
              </h1>
              <div className="rounded-2xl border border-accent/20 bg-card p-5 md:p-7 flex flex-col shadow-glow-purple/20">
                <p className="text-foreground text-lg font-medium leading-snug mb-5">
                  Buscamos personas proactivas y curiosas hacia la tecnología y el emprendimiento
                </p>

                <div className="border-t border-border my-4" />

                <div className="space-y-3">
                  {CHECKLIST.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Check className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border my-4" />

                <Button
                  size="lg"
                  variant="hero"
                  className="w-full rounded-xl mt-1 text-sm"
                  asChild
                >
                  <Link to="/becas">APLICA YA →</Link>
                </Button>

                <p className="text-muted-foreground text-xs italic text-center mt-3">
                  "Por cada estudiante pago, becamos a 2 más"
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Donación de computadores */}
        <section className="py-12 md:py-24">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground text-center">
            Donación de computadores
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground text-center max-w-lg mx-auto mt-4 mb-12">
            Recolectamos y formateamos computadores usados para entregarlos a estudiantes becados que no tienen uno. Si completan el programa, se lo quedan. Puedes ayudar de dos formas:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch max-w-3xl mx-auto">
            {/* Dona dinero */}
            <div className="bg-gradient-to-br from-accent/20 to-secondary/10 border border-accent/30 rounded-2xl p-6 flex flex-col gap-3">
              <p className="text-foreground font-bold text-lg">Dona dinero</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Si no tienes un computador para donar, puedes aportar para que recuperemos uno.
              </p>
              <Link
                to="/donar-computadores"
                className="bg-gradient-primary text-foreground font-semibold text-sm px-6 py-2.5 rounded-xl w-fit hover:opacity-90 transition-all duration-200 mt-auto"
              >
                Aportar fondos
              </Link>
            </div>

            {/* Dona un computador */}
            <div className="bg-muted/20 border border-border rounded-2xl p-6 flex flex-col gap-3 hover:border-accent/30 transition">
              <p className="text-foreground font-bold text-lg">Dona un computador</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                ¿Tienes un computador que ya no usas? Lo formateamos y se lo entregamos a quien más lo necesita.
              </p>
              <a
                href="mailto:hola@next.com"
                className="border border-border bg-transparent text-foreground font-semibold text-sm px-6 py-2.5 rounded-xl w-fit hover:bg-muted/30 transition-all duration-200 mt-auto"
              >
                Escríbenos
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
