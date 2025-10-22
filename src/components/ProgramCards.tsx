import { Code2, Trophy, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";

const programs = [
  {
    icon: Code2,
    title: "Fundamentos Tech",
    description: "Domina IA generativa, no-code, n8n y Supabase para crear aplicaciones sin límites.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Trophy,
    title: "Proyecto Real",
    description: "Construye tu MVP en 8 semanas y preséntalo en el Demo Day con premios de hasta $5,000 USD.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Globe,
    title: "Red Global",
    description: "Únete a una comunidad de fundadores jóvenes en toda Latinoamérica y accede a mentorías exclusivas.",
    gradient: "from-indigo-500 to-purple-500",
  },
];

export const ProgramCards = () => {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Programa diseñado <span className="text-accent">para ti</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tres pilares fundamentales que te convertirán en un creador tecnológico
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="group relative p-8 bg-card border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-glow-purple overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative space-y-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center shadow-lg`}>
                  <program.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">{program.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
