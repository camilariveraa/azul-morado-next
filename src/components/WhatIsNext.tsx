import { Brain, Rocket, Users } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "IA Aplicada",
    description:
      "Aprende a usar herramientas de IA generativa para crear soluciones reales",
  },
  {
    icon: Rocket,
    title: "Emprendimiento",
    description:
      "Construye tu propio MVP y presenta ante inversores en el Demo Day",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Conecta con jóvenes emprendedores de toda Latinoamérica",
  },
];

export const WhatIsNext = () => {
  return (
    <section
      id="what-is-next"
      className="py-12 lg:py-16 bg-gradient-to-b from-background via-background to-muted/20"
    >
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            ¿Qué es <span className="text-accent">NEXT</span>?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Un programa intensivo que transforma jóvenes con curiosidad en
            <span className="text-foreground font-medium">
              {" "}
              creadores tecnológicos
            </span>{" "}
            listos para construir el futuro de LATAM.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
          {/* Left side - Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <feature.icon
                      className="w-6 h-6 text-foreground"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Video Preview */}
          <div className="relative">
            <div className="aspect-video rounded-2xl bg-card border border-accent/20 overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://drive.google.com/file/d/1tFs1akZ1vJKSyJe_kH6MZFFcgEZQEo1k/preview"
                title="Andrés Bilbao - NEXT"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg scale-125"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
