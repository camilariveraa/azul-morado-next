import { ExternalLink, Check, Laptop, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogoCloud } from "@/components/ui/logo-cloud";
import LatamMap from "@/components/LatamMap";

const fundacionesLogos = [
  { src: "/fundaciones/make-a-wish.svg", alt: "Make-A-Wish" },
  { src: "/fundaciones/logo-white.webp", alt: "Fundación Únicah" },
  { src: "/fundaciones/proyecto-de-vida.png", alt: "Fundación Proyecto de Vida" },
  { src: "/fundaciones/karis-lnv.png", alt: "Fundación Karis & Liceo Nueva Vida" },
  { src: "/fundaciones/manos-corazon.jpeg", alt: "Fundación Manos y Corazón" },
  { src: "/fundaciones/fundacion-talentos.png", alt: "Fundación Talentos", invert: true },
  { src: "/fundaciones/fundacion-acres.png", alt: "Fundación Acres", width: 180, height: 60 },
  { src: "/fundaciones/tecnolochicas.png", alt: "Tecnolochicas México" },
  { src: "/fundaciones/posible-2026.png", alt: "POSiBLE 2026" },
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

          {/* Inscribe tu fundación — simple CTA */}
          <a
            href="https://form.typeform.com/to/ENgZNNTS?utm_source=pagweb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 border border-white/20 bg-transparent text-foreground hover:bg-white/5 transition-colors py-4 px-8 rounded-xl text-base font-semibold inline-flex items-center gap-2"
          >
            INSCRIBE TU FUNDACIÓN
            <ExternalLink size={14} className="text-gray-400" />
          </a>
        </section>

        <div className="border-t border-white/5" />

        {/* 3. Computer donation */}
        <section className="py-16">
          <h2 className="text-xl font-bold text-white text-center">
            Donación de computadores
          </h2>
          <p className="text-sm text-gray-400 text-center max-w-lg mx-auto mt-2 mb-8">
            Recolectamos y formateamos computadores usados para entregarlos a estudiantes becados que no tienen uno. Si completan el programa, se lo quedan. Puedes ayudar de dos formas:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto items-stretch">
            {/* Left — Donar dinero */}
            <div className="group bg-gradient-to-br from-violet-600/15 to-violet-900/10 border border-violet-500/20 rounded-2xl p-7 flex flex-col gap-4 hover:border-violet-500/40 transition-all duration-300">
              <div className="h-10 w-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                <Laptop size={20} className="text-violet-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Dona dinero</p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Si no tienes un computador para donar, puedes aportar para que recuperemos uno.
                </p>
              </div>
              <Link
                to="/donar-computadores"
                className="bg-violet-600 text-white text-xs font-medium px-5 py-2.5 rounded-lg w-fit hover:bg-violet-500 transition mt-auto inline-flex items-center gap-1.5"
              >
                Aportar fondos
                <span className="text-violet-300">→</span>
              </Link>
            </div>

            {/* Right — Donar computador */}
            <div className="group bg-white/[0.03] border border-white/10 rounded-2xl p-7 flex flex-col gap-4 hover:border-white/20 transition-all duration-300">
              <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                <Monitor size={20} className="text-gray-300" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Dona un computador</p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  ¿Tienes un computador que ya no usas? Lo formateamos y se lo entregamos a quien más lo necesita.
                </p>
              </div>
              <a
                href="mailto:hola@next.com"
                className="border border-white/15 text-white text-xs font-medium px-5 py-2.5 rounded-lg w-fit hover:bg-white/10 transition mt-auto inline-flex items-center gap-1.5"
              >
                Escríbenos
                <ExternalLink size={12} className="text-gray-500" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>);

}