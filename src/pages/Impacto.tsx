import { ExternalLink, Heart, MapPin, Monitor, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LatamMap } from "@/components/LatamMap";
import { DockDemo } from "@/components/DockDemo";
import { Footer } from "@/components/Footer";

const stats = [
  { value: "2:1", label: "Becas por cada cupo pago", icon: Heart },
  { value: "10+", label: "Países en Latinoamérica", icon: MapPin },
  { value: "500+", label: "Estudiantes becados", icon: Users },
  { value: "100%", label: "Sin requisito técnico", icon: Monitor },
];

export default function Impacto() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ── Navbar ── */}
      <div className="sticky top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/95 via-background/90 to-transparent backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-4 py-4">
          <DockDemo />
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative pt-8 pb-20 bg-gradient-to-b from-background via-background to-muted/20 overflow-hidden">
        {/* Radial glow behind title */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/8 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Label */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium">
              <Heart className="w-3.5 h-3.5" />
              Compromiso Social
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-center max-w-4xl mx-auto">
            Por cada estudiante pago{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              becamos a 2
            </span>{" "}
            que no pueden acceder
          </h1>

          <p className="mt-6 text-center text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            En Next creemos que el talento no tiene precio. Nuestro modelo garantiza acceso equitativo al programa para jóvenes de toda Latinoamérica.
          </p>
        </div>
      </section>

      {/* Transition line */}
      <div className="relative h-px">
        <div className="absolute left-1/2 -translate-x-1/2 w-px h-16 -mt-8 bg-gradient-to-b from-accent/50 via-accent/20 to-transparent" />
      </div>

      {/* ── Stats ── */}
      <section className="py-16 bg-gradient-to-b from-muted/20 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="group relative p-6 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300 text-center"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground leading-snug">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mapa + Beca ── */}
      <section className="py-16 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
              Nuestra <span className="text-accent">presencia</span> en LATAM
            </h2>
            <p className="mt-3 text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
              Operamos en los países destacados del mapa. Próximamente en más regiones.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

            {/* Map card */}
            <div className="group relative rounded-2xl border border-accent/20 bg-card overflow-visible hover:border-accent/40 transition-all duration-300">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <LatamMap />
            </div>

            {/* Scholarship card */}
            <div className="flex flex-col gap-6">

              {/* Criteria card */}
              <div className="group relative p-8 rounded-2xl border border-accent/20 bg-card hover:border-accent/40 transition-all duration-300 flex-1">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-semibold">¿Quién puede aplicar a la beca?</h3>
                  </div>

                  <div className="space-y-3 mb-8">
                    {[
                      "Personas proactivas con ganas de aprender",
                      "Curiosidad hacia la tecnología y el emprendimiento",
                      "Sin ningún requisito técnico previo",
                      "Jóvenes de cualquier país de Latinoamérica",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                        <p className="text-muted-foreground text-base leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>

                  <Button
                    size="lg"
                    className="w-full text-base font-semibold bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 transition-opacity rounded-xl min-h-12"
                    asChild
                  >
                    <Link to="/becas">Aplica a la beca →</Link>
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Glow connector */}
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      {/* ── Aliados ── */}
      <section className="py-20 bg-gradient-to-b from-muted/20 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="group relative rounded-2xl border border-accent/20 bg-card p-12 hover:border-accent/40 transition-all duration-300 text-center overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-secondary/5 pointer-events-none" />
            
            <div className="relative">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-6">
                <Users className="w-3.5 h-3.5" />
                Fundaciones aliadas
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">
                Red de <span className="text-accent">fundaciones</span>
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Trabajamos con fundaciones y organizaciones que nos ayudan a identificar y conectar con los mejores talentos sin recursos en toda la región.
              </p>

              {/* Logo placeholder grid */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-10 max-w-2xl mx-auto">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[3/2] rounded-xl border border-border/50 bg-muted/30 flex items-center justify-center"
                  >
                    <span className="text-muted-foreground/40 text-xs">Logo</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                variant="outline"
                className="min-h-12 px-8 rounded-xl text-base border-accent/30 hover:bg-accent/10 hover:border-accent/50 transition-all duration-300"
                asChild
              >
                <Link to="/aliados">Inscribe tu fundación →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Computadores ── */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Monitor className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">
              Computadores para <span className="text-accent">todos</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Recolectamos y formateamos computadores a través de una donación condicionada. Si el estudiante termina el curso, puede{" "}
              <span className="text-foreground font-medium">quedarse con el computador</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* CTA 1 */}
            <div className="group relative p-8 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 hover:border-primary/50 transition-all duration-300 flex flex-col gap-4">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                  <Heart className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold mb-2">¿No tienes computador?</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  Puedes ayudar a financiar la recuperación y formateo de computadores para que lleguen a quienes más los necesitan.
                </p>
                <Button
                  size="default"
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 transition-opacity rounded-xl font-semibold"
                  asChild
                >
                  <Link to="/donar-computadores">Financiar aquí →</Link>
                </Button>
              </div>
            </div>

            {/* CTA 2 */}
            <div className="group relative p-8 rounded-2xl border border-accent/20 bg-card hover:border-accent/40 transition-all duration-300 flex flex-col gap-4">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-card border border-accent/30 flex items-center justify-center mb-4">
                  <Monitor className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold mb-2">¿Tienes un computador?</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  Escríbenos directamente y cuéntanos sobre el equipo. Podemos recogerlo y darle una segunda vida.
                </p>
                <Button
                  size="default"
                  variant="outline"
                  className="w-full border-accent/30 hover:bg-accent/10 hover:border-accent/50 rounded-xl transition-all duration-300"
                  asChild
                >
                  <a href="mailto:hola@next.com" className="flex items-center justify-center gap-2">
                    Escríbenos
                    <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final transition to footer */}
      <div className="relative">
        <div className="h-16 bg-gradient-to-b from-muted/20 to-muted/30" />
      </div>

      <Footer />
    </div>
  );
}
