const sessions = [
  { day: "Lunes", description: "Concepto corto y a construir." },
  { day: "Miércoles", description: "Sesión con un mentor." },
  { day: "Jueves", description: "Construir y avanzar." },
];

export const Journey = () => (
  <section id="journey" className="py-12 lg:py-24 bg-gradient-to-b from-muted/20 via-background to-muted/20">
    <div className="container px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-8">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
          Cómo <span className="text-accent">funciona</span>
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
          Clases en vivo lunes, miércoles y jueves de 6:00 a 7:00 p. m. (hora Colombia), 1 hora cada una.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {sessions.map(({ day, description }) => (
          <article key={day} className="p-6 lg:p-8 rounded-2xl bg-card border border-accent/20">
            <h3 className="text-xl lg:text-2xl font-semibold text-accent mb-3">{day}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </article>
        ))}
      </div>
      <div className="max-w-3xl mx-auto text-center text-base sm:text-lg text-muted-foreground leading-relaxed space-y-4 mt-8">
        <p>Entre clases trabajan a su ritmo; si no alcanzan a llegar, la clase queda grabada en Nemo, la plataforma de Next (clases, entregas y avance).</p>
        <p>Hay clase aunque sea festivo: el programa es internacional.</p>
        <p className="text-foreground font-medium">No necesitan saber programar: muchos llegaron sin saber.</p>
      </div>
    </div>
  </section>
);
