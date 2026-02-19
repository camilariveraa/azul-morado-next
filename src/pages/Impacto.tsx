import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogoCloud } from "@/components/ui/logo-cloud";
import LatamMap from "@/components/LatamMap";

const fundacionesLogos = [
  { src: "/fundaciones/make-a-wish.svg", alt: "Make-A-Wish" },
  { src: "/fundaciones/logo-white.webp", alt: "Fundación Únicah" },
  { src: "/fundaciones/fundacion-televisa.png", alt: "Fundación Televisa" },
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
        {/* 1. Hero heading */}
        <section className="py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-left max-w-4xl">
            En Next, por cada estudiante pago becamos a 2 estudiantes que no
            tienen la capacidad económica para acceder al programa
          </h1>
        </section>

        <div className="border-t border-white/5" />

        {/* 2. Map + Card — two columns */}
        <section className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Left — Map */}
            <div className="flex flex-col h-full">
              <LatamMap />
            </div>

            {/* Right — Info card */}
            <div className="rounded-2xl border border-white/10 bg-[#111118] flex flex-col items-center justify-center gap-8 p-8">
              <p className="text-center text-base sm:text-lg leading-relaxed text-foreground font-medium max-w-sm">
                Para las becas buscamos a personas
                <br />
                que sean proactivas y que sean
                <br />
                curiosas hacia
                <br />
                la tecnología y el emprendimiento
                <br />
                <br />
                <span className="text-gray-400 font-normal">
                  no hay ningún requisito técnico
                </span>
              </p>

              <Button
                size="lg"
                className="w-full max-w-xs text-base py-4 px-8 font-semibold bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 transition-opacity rounded-xl"
                asChild
              >
                <Link to="/becas">APLICA YA</Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="border-t border-white/5" />

        {/* 3. Foundations */}
        <section className="py-20 flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7C3AED] mb-4">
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

        {/* 4. Computer donation text */}
        <section className="py-20 text-center max-w-3xl mx-auto">
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Además recolectamos y formateamos computadores por medio de una
            donación condicionada, que si terminan el curso, pueden quedarse con
            el computador.
          </p>
        </section>

        {/* 5. Two CTAs */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-20">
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
