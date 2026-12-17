const weeks = [
  { week: 1, title: "Problema", description: "Arma su junta de IA" },
  { week: 2, title: "Solución", description: "Versión 1 y agente de contenido" },
  { week: 3, title: "Negocio y precios", description: "Agente de finanzas" },
  { week: 4, title: "Adquisición", description: "Agentes que buscan clientes" },
  { week: 5, title: "Ventas y pitch", description: "Agente de seguimiento" },
  { week: 6, title: "Presentación final", description: "Jefe de gabinete" },
];

export const WhatIsNext = () => (
  <section id="what-is-next" className="py-12 lg:py-24 bg-gradient-to-b from-background via-background to-muted/20">
    <div className="container px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-8 lg:mb-12">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
          Qué construye <span className="text-accent">tu hijo</span>
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          En seis semanas identifica un problema real, construye la solución y define cómo cobrar. Cada semana suma un agente de IA nuevo a su negocio.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {weeks.map(({ week, title, description }) => (
          <article key={week} className="p-6 lg:p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
            <p className="text-accent text-sm font-medium mb-3">Semana {week}</p>
            <h3 className="text-xl lg:text-2xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </article>
        ))}
      </div>
      <div className="max-w-3xl mx-auto text-center space-y-3 mt-8 lg:mt-12">
        <p className="text-lg sm:text-xl font-medium">Su negocio funciona con un equipo de agentes que se comunican entre sí.</p>
        <p className="text-muted-foreground">Presentación final con datos reales y certificado.</p>
      </div>
    </div>
  </section>
);
