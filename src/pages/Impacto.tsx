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

          {/* Inscribe tu fundación — mini-section */}
          <div className="bg-[#0f0f18] border border-violet-900/30 rounded-2xl p-10 text-center max-w-2xl mx-auto my-12 shadow-[0_0_60px_rgba(124,58,237,0.12)]">
            <h3 className="text-2xl font-bold text-white mb-3">
              ¿Tu fundación trabaja con jóvenes sin acceso a la tecnología?
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-md mx-auto">
              Únete a nuestra red de fundaciones aliadas y permite que tus becados accedan al programa Next sin costo alguno.
            </p>
            <a
              href="https://form.typeform.com/to/ENgZNNTS?utm_source=pagweb"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-10 py-4 rounded-xl text-base transition-all duration-200 inline-flex items-center gap-2"
            >
              🤝 INSCRIBE TU FUNDACIÓN →
            </a>
          </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto items-stretch">
            {/* Left — Donar dinero */}
            <div className="bg-gradient-to-br from-violet-600/20 to-blue-600/10 border border-violet-500/30 rounded-2xl p-6 flex flex-col gap-3">
              <p className="text-white font-bold inline-flex items-center gap-2">
                💸 Dona dinero
              </p>
              <p className="text-xs text-gray-400">
                Si no tienes un computador para donar, puedes aportar para que recuperemos uno.
              </p>
              <Link
                to="/donar-computadores"
                className="bg-violet-600 text-white text-xs px-4 py-2 rounded-lg w-fit hover:bg-violet-500 transition mt-auto"
              >
                Aportar fondos →
              </Link>
            </div>

            {/* Right — Donar computador */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-3 hover:border-white/20 transition">
              <p className="text-white font-bold inline-flex items-center gap-2">
                🖥️ Dona un computador
              </p>
              <p className="text-xs text-gray-400">
                ¿Tienes un computador que ya no usas? Lo formateamos y se lo entregamos a quien más lo necesita.
              </p>
              <a
                href="mailto:hola@next.com"
                className="border border-white/20 text-white text-xs px-4 py-2 rounded-lg w-fit hover:bg-white/10 transition mt-auto"
              >
                Escríbenos ↗
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>);

}