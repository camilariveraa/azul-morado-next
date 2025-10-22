import { Calendar, Target, Lightbulb, Rocket, Users, PresentationIcon, Award, Star } from "lucide-react";

const weeks = [
  { week: 1, title: "Fundamentos", icon: Calendar, description: "IA, no-code, herramientas" },
  { week: 2, title: "Ideación", icon: Lightbulb, description: "Encuentra tu problema a resolver" },
  { week: 3, title: "Validación", icon: Target, description: "Investiga y valida tu idea" },
  { week: 4, title: "Prototipo", icon: Rocket, description: "Construye tu primer MVP" },
  { week: 5, title: "Desarrollo", icon: Users, description: "Mejora con feedback real" },
  { week: 6, title: "Iteración", icon: Star, description: "Perfecciona tu producto" },
  { week: 7, title: "Preparación", icon: PresentationIcon, description: "Pitch y presentación" },
  { week: 8, title: "Demo Day", icon: Award, description: "Presenta ante jueces e inversores" },
];

export const Journey = () => {
  return (
    <section className="py-20 lg:py-32 bg-background border-y border-border/50">
      <div className="container px-4">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            La <span className="text-accent">travesía</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            8 semanas intensivas que transformarán tu idea en realidad
          </p>
        </div>
        
        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block relative max-w-7xl mx-auto">
          {/* Connection line */}
          <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-end to-secondary" />
          
          <div className="grid grid-cols-4 gap-4">
            {weeks.map((item, index) => (
              <div
                key={index}
                className="relative flex flex-col items-center text-center space-y-4 group"
              >
                {/* Icon circle */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/50 group-hover:shadow-glow-purple transition-all duration-300 group-hover:scale-110">
                  <item.icon className="w-7 h-7 text-foreground" strokeWidth={1.5} />
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-accent">Semana {item.week}</div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile: Vertical Timeline */}
        <div className="lg:hidden space-y-8 max-w-md mx-auto">
          {weeks.map((item, index) => (
            <div key={index} className="relative flex gap-6 items-start">
              {/* Vertical line */}
              {index < weeks.length - 1 && (
                <div className="absolute left-7 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary-end" />
              )}
              
              {/* Icon */}
              <div className="relative z-10 flex-shrink-0 w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/50">
                <item.icon className="w-6 h-6 text-foreground" strokeWidth={1.5} />
              </div>
              
              {/* Content */}
              <div className="space-y-2 pt-2">
                <div className="text-sm font-medium text-accent">Semana {item.week}</div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
