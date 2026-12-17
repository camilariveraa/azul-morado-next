const support = [
  { title: "Mentores del ecosistema startup", description: "Cada miércoles, fundadores, CEOs y expertos en vivo." },
  { title: "Junta directiva de IA", description: "Inspirada en figuras como Elon Musk, Steve Jobs y Mark Zuckerberg." },
  { title: "Cohort managers", description: "Dentro y fuera de clase." },
  { title: "Los papás ven el avance", description: "Desde la plataforma del estudiante." },
];

export const Mentors = () => (
  <section id="mentors" className="py-12 lg:py-24 bg-gradient-to-b from-muted/20 via-background to-muted/20">
    <div className="container px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-8 lg:mb-12">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
          Quién los <span className="text-accent">acompaña</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {support.map(({ title, description }) => (
          <article key={title} className="p-6 lg:p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl lg:text-2xl font-semibold mb-3">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
