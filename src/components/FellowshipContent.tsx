import { Button } from "@/components/ui/button";

const stories = [
  { name: "Mateo", description: "Trabajó en 30X, entró a una conferencia de Y Combinator y levantó USD 50.000." },
  { name: "José Luis", description: "Empresa con equipo de 3 que organiza eventos en Cali." },
  { name: "Nicolás, 17 años", description: "Virtud IA, alianza con una fintech en Cali." },
  { name: "Tomás, 15 años", description: "Lingua Learning, usada en Latinoamérica." },
];

const included = [
  "6 semanas de clases en vivo grabadas en Nemo",
  "Mentores",
  "Junta de IA",
  "Cohort managers",
  "Grok Bot",
  "Un agente nuevo cada semana",
  "Certificado",
];

export const FellowshipContent = () => (
  <>
    <section id="stories" className="py-12 lg:py-24 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-center mb-8 lg:mb-12">
          Historias <span className="text-accent">reales</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {stories.map(({ name, description }) => (
            <article key={name} className="p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-4">{name}</h3>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section id="price" className="py-12 lg:py-24 bg-gradient-to-b from-muted/20 via-background to-muted/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-center mb-8 lg:mb-12">
          <span className="text-accent">Precio</span>
        </h2>
        <div className="max-w-3xl mx-auto p-6 sm:p-8 lg:p-12 rounded-2xl bg-card border border-accent/50 space-y-6">
          <span className="inline-flex rounded-full bg-accent/10 border border-accent/20 px-4 py-2 text-sm text-accent font-medium">Ahorras USD 400</span>
          <h3 className="text-3xl sm:text-4xl font-semibold leading-tight">USD 800 si reservas hasta el 31 de diciembre de 2026</h3>
          <p className="text-lg text-muted-foreground">USD 1.200 desde el 1 de enero de 2027</p>
          <p className="text-lg font-medium">Reserva con USD 500 · 10 % de descuento para el segundo hijo</p>
          <div className="border-t border-accent/20 pt-6">
            <h4 className="font-semibold text-lg mb-4">Incluye</h4>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {included.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <Button size="lg" variant="hero" className="text-base sm:text-lg w-full sm:w-auto" asChild>
            <a href="https://form.typeform.com/to/CEZ0xq1V?utm_source=cta9sept" target="_blank" rel="noopener noreferrer">Reserva el cupo de tu hijo</a>
          </Button>
        </div>
      </div>
    </section>
    <section id="why-now" className="py-12 lg:py-24 bg-gradient-to-b from-muted/20 via-background to-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">Por qué <span className="text-accent">ahora</span></h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed"><span className="text-foreground font-medium">Gartner:</span> 40 % de las apps de empresas tendrán agentes de IA a fines de 2026.</p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed"><span className="text-foreground font-medium">WEF 2025:</span> 82 % de los ejecutivos planea adoptarlos, y 1 de cada 2 estudiantes siente que no está preparado.</p>
        </div>
      </div>
    </section>
  </>
);
