import { Brain, Rocket, Users } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "IA Aplicada",
    description: "Aprende a usar herramientas de IA generativa para crear soluciones reales",
  },
  {
    icon: Rocket,
    title: "Emprendimiento",
    description: "Construye tu propio MVP y presenta ante inversores en el Demo Day",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Conecta con jóvenes emprendedores de toda Latinoamérica",
  },
];

export const WhatIsNext = () => {
  return (
    <section className="py-20 lg:py-32 bg-background border-t border-border/50">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            ¿Qué es <span className="text-accent">NEXT</span>?
          </h2>
          <p className="text-xl text-muted-foreground">
            Un programa intensivo que transforma jóvenes con curiosidad en 
            <span className="text-foreground font-medium"> creadores tecnológicos</span> listos 
            para construir el futuro de LATAM.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-glow-purple"
            >
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
              
              <div className="relative space-y-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-foreground" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-2xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
