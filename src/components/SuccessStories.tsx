const stories = [
  {
    initial: "M",
    name: "María",
    age: 16,
    quote: "En 8 semanas pasé de no saber programar a crear una app de IA que ayuda a estudiantes con tareas. Ahora tengo 500 usuarios activos.",
  },
  {
    initial: "C",
    name: "Carlos",
    age: 17,
    quote: "NEXT me conectó con mentores increíbles. Mi proyecto de automatización con n8n ganó el Demo Day y recibí mi primera inversión.",
  },
  {
    initial: "S",
    name: "Sofía",
    age: 15,
    quote: "Pensaba que emprender era para mayores. NEXT me demostró que la edad no importa cuando tienes las herramientas correctas.",
  },
];

export const SuccessStories = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Historias de <span className="text-accent">éxito</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Jóvenes que transformaron sus ideas en realidad
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {stories.map((story, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-glow-purple"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
              
              <div className="relative space-y-6">
                {/* Initial avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-2xl font-bold shadow-lg">
                  {story.initial}
                </div>
                
                {/* Quote */}
                <blockquote className="text-muted-foreground italic leading-relaxed">
                  "{story.quote}"
                </blockquote>
                
                {/* Author info */}
                <div className="pt-4 border-t border-border/50">
                  <div className="font-semibold">{story.name}</div>
                  <div className="text-sm text-muted-foreground">{story.age} años</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
