import { ExternalLink, Check, Laptop, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogoCloud } from "@/components/ui/logo-cloud";
import LatamMap from "@/components/LatamMap";

const fundacionesLogos = [
  { src: "/fundaciones/make-a-wish.svg", alt: "Make-A-Wish" },
  { src: "/fundaciones/logo-white.webp", alt: "Fundación Únicah" },
  { src: "/fundaciones/fundacion-televisa.png", alt: "Fundación Televisa" },
  { src: "/fundaciones/proyecto-de-vida.png", alt: "Fundación Proyecto de Vida" },
  { src: "/fundaciones/karis-lnv.png", alt: "Fundación Karis & Liceo Nueva Vida" },
  { src: "/fundaciones/manos-corazon.jpeg", alt: "Fundación Manos y Corazón" },
  { src: "/fundaciones/fundacion-talentos.png", alt: "Fundación Talentos" },
  { src: "/fundaciones/fundacion-acres.png", alt: "Fundación Acres" },
  { src: "/fundaciones/posible-2026.png", alt: "POSiBLE 2026" },
  { src: "/fundaciones/tecnolochicas.png", alt: "Tecnolochicas México" },
];


const CHECKLIST = [
"Sin requisitos técnicos",
"100% online y flexible",
"Mentoría personalizada"];


export default function Impacto() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Back link */}
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <Link
          to="/"
          className="text-gray-400 hover:text-foreground transition-colors text-sm inline-flex items-center gap-1">

          ← Volver al inicio
        </Link>
      </div>

      <main className="max-w-6xl mx-auto px-6">
        {/* 1. Map + Card section */}
        <section className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
            {/* Left column — label + map + legend */}
            <div className="md:col-span-3 flex flex-col">
              <span className="text-xs tracking-widest text-violet-400 uppercase mb-2">
                Países con presencia
              </span>
              <LatamMap />
            </div>

            {/* Right column — heading + card */}
            <div className="md:col-span-2 flex flex-col self-start">
              <h1 className="text-xl md:text-2xl font-bold text-white leading-snug mb-4">
                En Next, por cada estudiante pago becamos a 2 estudiantes que no tienen la capacidad económica para acceder al programa
              </h1>
              <div
                className="rounded-2xl border border-violet-900/40 p-7 flex flex-col"
                style={{
                  backgroundColor: "#13131a",
                  boxShadow: "0 0 40px rgba(124,58,237,0.15)"
                }}>

              



              <p className="text-white text-lg font-medium leading-snug mb-5">
                Buscamos personas proactivas y curiosas hacia la tecnología y el emprendimiento
              </p>

              <div className="border-t border-white/[0.08] my-4" />

              <div className="space-y-3">
                {CHECKLIST.map((item) =>
                  <div key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Check className="h-4 w-4 text-violet-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                  )}
              </div>

              <div className="border-t border-white/[0.08] my-4" />

              <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-violet-600 to-blue-500 text-white font-bold py-3.5 rounded-xl mt-1 hover:opacity-90 transition text-sm"
                  asChild>

                <a href="https://form.typeform.com/to/CZJGX4NT?utm_source=website" target="_blank" rel="noopener noreferrer">APLICA YA →</a>
              </Button>

              <p className="text-gray-500 text-xs italic text-center mt-3">
                "Por cada estudiante pago, becamos a 2 más"
              </p>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-white/5" />

        {/* 2. Foundations */}
        <section className="py-16 flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-500 mb-4">
            Nuestros aliados
          </span>
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground text-center">
            Fundaciones aliadas
          </h2>
          <p className="text-gray-400 text-sm text-center mt-2 mb-12">
            Organizaciones que confían en Next para transformar vidas
          </p>

          <LogoCloud logos={fundacionesLogos} className="w-full" />

          <Button
            size="lg"
            variant="outline"
            className="mt-10 py-4 px-8 rounded-xl text-base border border-white/20 bg-transparent text-foreground hover:bg-white/5 transition-colors"
            asChild>

            <a href="https://form.typeform.com/to/ENgZNNTS?utm_source=pagweb" target="_blank" rel="noopener noreferrer">INSCRIBE TU FUNDACIÓN</a>
          </Button>
        </section>

        <div className="border-t border-white/5" />

        {/* 3. Computer donation */}
        <section className="text-center max-w-xl mx-auto mt-8">
          <p className="text-gray-400 text-sm leading-relaxed">
            Además recolectamos y formateamos computadores por medio de una
            donación condicionada, que si terminan el curso, pueden quedarse con
            el computador.
          </p>
        </section>

        {/* 4. Two CTAs */}
        <div className="border-t border-white/5 pt-8 mt-8 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              size="lg"
              className="min-h-[80px] px-8 py-6 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-500 hover:opacity-90 transition-all duration-200 flex items-center gap-3 justify-center"
              asChild>
              <Link to="/donar-computadores">
                <Laptop size={18} strokeWidth={1.5} />
                ¿Sin computador? Ayuda a recuperar uno →
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="min-h-[80px] px-8 py-6 rounded-2xl text-sm font-semibold text-white bg-transparent border-2 border-white/20 hover:border-violet-500/50 hover:bg-white/5 transition-all duration-200 flex items-center gap-3 justify-center"
              asChild>
              <a href="mailto:hola@next.com">
                <Monitor size={18} strokeWidth={1.5} />
                ¿Tienes un computador? Escríbenos
                <ExternalLink size={14} className="text-gray-400" strokeWidth={1.5} />
              </a>
            </Button>
          </div>
        </div>
      </main>
    </div>);

}