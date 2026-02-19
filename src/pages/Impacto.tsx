import { ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogoCloud } from "@/components/ui/logo-cloud";
import LatamMap from "@/components/LatamMap";

const fundacionesLogos = [
  { src: "/fundaciones/make-a-wish.svg", alt: "Make-A-Wish" },
  { src: "/fundaciones/logo-white.webp", alt: "Fundación Únicah" },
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
          className="text-gray-400 hover:text-foreground transition-colors text-sm inline-flex items-center gap-1"
        >
          ← Volver al inicio
        </Link>
      </div>

      <main className="max-w-6xl mx-auto px-6">
        {/* 1. Scholarships section */}
        <section className="py-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl mb-10">
            En Next, por cada estudiante pago becamos a 2 estudiantes que no
            tienen la capacidad económica para acceder al programa
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Left — Map */}
            <LatamMap />

            {/* Right — Redesigned card */}
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 flex flex-col">
              <span className="bg-violet-600/20 text-violet-400 text-xs px-3 py-1 rounded-full inline-block self-start mb-5">
                🎯 Beca Next
              </span>

              <p className="text-white text-xl font-medium leading-relaxed text-center mb-6">
                Buscamos personas proactivas y curiosas hacia la tecnología y el emprendimiento
              </p>

              <div className="space-y-3 mb-6">
                {CHECKLIST.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Check className="h-4 w-4 text-violet-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="w-full py-4 font-bold text-base bg-gradient-to-r from-violet-600 to-blue-500 text-white rounded-xl hover:opacity-90 transition"
                asChild
              >
                <Link to="/becas">APLICA YA →</Link>
              </Button>

              <p className="text-gray-500 text-xs italic text-center mt-4">
                "Por cada estudiante pago, becamos a 2 más"
              </p>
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
            asChild
          >
            <Link to="/aliados">INSCRIBE TU FUNDACIÓN</Link>
          </Button>
        </section>

        <div className="border-t border-white/5" />

        {/* 3. Computer donation */}
        <section className="py-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Además recolectamos y formateamos computadores por medio de una
            donación condicionada, que si terminan el curso, pueden quedarse con
            el computador.
          </p>
        </section>

        {/* 4. Two CTAs */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-16">
          <Button
            size="lg"
            className="h-auto py-5 px-8 rounded-xl text-sm sm:text-base font-medium leading-snug text-center whitespace-normal bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 transition-opacity"
            asChild
          >
            <Link to="/donar-computadores">
              ¿No tienes un computador? Puedes ayudar a financiar la
              recuperación de los computadores aquí
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-auto py-5 px-8 rounded-xl text-sm sm:text-base font-medium leading-snug text-center whitespace-normal border border-white/20 bg-transparent text-foreground hover:bg-white/5 transition-colors"
            asChild
          >
            <a href="mailto:hola@next.com">
              ¿Tienes un computador? Escríbenos
              <ExternalLink className="ml-2 h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </Button>
        </section>
      </main>
    </div>
  );
}
