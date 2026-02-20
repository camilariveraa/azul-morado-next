import { Cpu, Target, Network } from "lucide-react";

const programCards = [
  {
    icon: Cpu,
    title: "Tecnología & IA",
    description: "Domina las herramientas más avanzadas de inteligencia artificial y automatización.",
    weeks: "Semanas 1-2",
    highlights: [
      "ChatGPT, Claude, Midjourney",
      "Automatización con IA",
      "Análisis de datos",
      "Prototipado rápido"
    ]
  },
  {
    icon: Target,
    title: "Validación & MVP",
    description: "Convierte tu idea en un producto real que los usuarios realmente quieren.",
    weeks: "Semanas 3-6",
    highlights: [
      "Design thinking",
      "Herramientas no-code",
      "Validación de mercado",
      "Pitch perfecto"
    ]
  },
  {
    icon: Network,
    title: "Red & Mentores",
    description: "Accede a la red más poderosa de emprendedores jóvenes de Latinoamérica.",
    weeks: "Todo el programa",
    highlights: [
      "Mentores expertos",
      "Networking LATAM",
      "Demo Day exclusivo",
      "Comunidad alumni"
    ]
  }
];

export const ProgramCards = () => {
  return (
    <section id="program" className="py-12 lg:py-24 bg-gradient-to-b from-muted/20 via-muted/30 to-muted/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            Programa diseñado <span className="text-accent">para ti</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Tres pilares fundamentales que te convertirán en un creador tecnológico
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
            {programCards.map((card, index) => (
              <div key={index} className="p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
                <div className="text-center space-y-6 h-full flex flex-col justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto">
                    <card.icon className="w-10 h-10 text-foreground" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground">
                    {card.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
