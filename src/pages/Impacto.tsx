import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogoCloud } from "@/components/ui/logo-cloud";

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
          className="text-muted-foreground hover:text-foreground transition-colors text-sm inline-flex items-center gap-1"
        >
          ← Volver al inicio
        </Link>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-10">
        {/* 1. Título principal */}
        <section>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-left max-w-4xl">
            En Next, por cada estudiante pago becamos a 2 estudiantes que no
            tienen la capacidad económica para acceder al programa
          </h1>
        </section>

        {/* 2. Sección central – 2 columnas */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Columna izquierda – Mapa placeholder */}
          <div className="rounded-2xl border border-border bg-card flex items-center justify-center min-h-72 md:min-h-96">
            <span className="text-muted-foreground font-semibold tracking-widest text-sm uppercase text-center px-6">
              MAPA DE LATAM
            </span>
          </div>

          {/* Columna derecha – Texto + botón */}
          <div className="rounded-2xl border border-border bg-card flex flex-col items-center justify-center gap-8 p-8 min-h-72 md:min-h-96">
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
              <span className="text-muted-foreground font-normal">
                no hay ningún requisito técnico
              </span>
            </p>

            <Button
              size="lg"
              className="w-full max-w-xs text-base min-h-12 font-semibold bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 transition-opacity rounded-xl"
              asChild
            >
              <Link to="/becas">APLICA YA</Link>
            </Button>
          </div>
        </section>

        {/* 3. Bloque de aliados */}
        <section className="rounded-2xl border border-border bg-card py-10 px-6 flex flex-col items-center gap-8 overflow-hidden">
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
              Fundaciones aliadas
            </h2>
            <p className="text-muted-foreground text-sm">
              Organizaciones que confían en Next para transformar vidas
            </p>
          </div>

          <LogoCloud logos={fundacionesLogos} className="w-full" />

          <Button
            size="lg"
            variant="outline"
            className="min-h-12 px-8 rounded-xl text-base border-border hover:bg-muted"
            asChild
          >
            <Link to="/aliados">INSCRIBE TU FUNDACIÓN</Link>
          </Button>
        </section>

        {/* 4. Texto donación de computadores */}
        <section className="text-center max-w-3xl mx-auto">
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Además recolectamos y formateamos computadores por medio de una
            donación condicionada, que si terminan el curso, pueden quedarse con
            el computador.
          </p>
        </section>

        {/* 5. Dos CTAs finales */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-16">
          <Button
            size="lg"
            className="min-h-20 h-auto px-6 py-5 rounded-2xl text-sm sm:text-base font-medium leading-snug text-center whitespace-normal bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 transition-opacity"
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
            className="min-h-20 h-auto px-6 py-5 rounded-2xl text-sm sm:text-base font-medium leading-snug text-center whitespace-normal border-border hover:bg-muted"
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
