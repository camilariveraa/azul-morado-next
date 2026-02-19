import { Brain, Rocket, Users, Heart } from "lucide-react";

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
  {
    icon: Heart,
    title: "Compromiso Social",
    description:
      "Por cada cupo pago, becamos a 2 high performers que no pueden acceder al programa",
  },
];

export const WhatIsNext = () => {
  return (
    <section
      id="what-is-next"
      className="py-8 lg:py-12 bg-gradient-to-b from-background via-background to-muted/20"
    >
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-5 mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
            ¿Qué es <span className="text-accent">NEXT</span>?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Un programa intensivo que transforma jóvenes con curiosidad en
            <span className="text-foreground font-medium">
              {" "}
              creadores tecnológicos
            </span>{" "}
            listos para construir el futuro de LATAM.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto items-start">
          {/* Left side - Features */}
          <div className="space-y-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-5 lg:p-6 rounded-2xl bg-card border border-border shadow-card hover:border-accent/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-3 lg:space-x-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <feature.icon
                      className="w-5 h-5 lg:w-6 lg:h-6 text-foreground"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Video Preview */}
          <div className="relative flex justify-center lg:sticky lg:top-8">
            <div className="w-full max-w-sm aspect-[9/14] rounded-2xl bg-card border border-accent/20 overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/wQ3kRhRvVVY"
                title="NEXT Program - YouTube"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
