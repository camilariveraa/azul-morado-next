import { Linkedin } from "lucide-react";

const mentors = [
  {
    name: "Andrés Bilbao",
    role: "Founder & CEO",
    description: "Emprendedor serial, fundador de 3 startups en LATAM. Ex-Google.",
    initial: "AB",
    linkedin: "#",
  },
  {
    name: "Daniel Bilbao",
    role: "Tech Lead",
    description: "Ingeniero de software con 10+ años. Especialista en IA y no-code.",
    initial: "DB",
    linkedin: "#",
  },
  {
    name: "Valentina Ponce de León",
    role: "Product Strategy",
    description: "Product Manager en unicornio LATAM. Mentora de +50 startups.",
    initial: "VP",
    linkedin: "#",
  },
  {
    name: "Dylan Rosemberg",
    role: "Growth Expert",
    description: "Growth hacker con experiencia en escalamiento 0-1M usuarios.",
    initial: "DR",
    linkedin: "#",
  },
];

export const Mentors = () => {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Aprende de los <span className="text-accent">mejores</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mentores con experiencia real en startups y tecnología
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {mentors.map((mentor, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-glow-purple"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-primary opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-opacity duration-300" />
              
              <div className="relative space-y-4 text-center">
                {/* Avatar with initial */}
                <div className="mx-auto w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center text-3xl font-bold shadow-lg">
                  {mentor.initial}
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{mentor.name}</h3>
                  <div className="text-sm font-medium text-accent">{mentor.role}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mentor.description}
                  </p>
                </div>
                
                <a
                  href={mentor.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:text-secondary transition-colors"
                >
                  <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                  LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
