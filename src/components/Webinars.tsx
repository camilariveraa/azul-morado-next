import { Link } from "react-router-dom";
import { Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Webinars = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="relative rounded-3xl bg-gradient-to-br from-card via-card to-muted/20 border border-border p-8 sm:p-12 lg:p-16 overflow-hidden">
          {/* Background glow effects */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <Video className="w-4 h-4 text-accent" strokeWidth={1.5} />
                <span className="text-sm text-accent font-medium">Contenido Exclusivo</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
                Webinars
              </h2>
              
              <p className="text-muted-foreground text-lg max-w-xl">
                Accede a nuestras sesiones en vivo y grabaciones con expertos de la industria tech. 
                Aprende de founders, inversores y líderes del ecosistema de startups.
              </p>
            </div>
            
            <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4">
              <Link to="/webinars">
                <Button 
                  size="lg" 
                  className="group bg-gradient-to-r from-accent to-secondary hover:opacity-90 text-white px-8 py-6 text-lg rounded-xl"
                >
                  Ver Webinars
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </Button>
              </Link>
              <a href="https://luma.com/calendar/cal-X9tMShLCAGk9NQA?period=past" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="group border-accent/50 hover:bg-accent/10 text-foreground px-8 py-6 text-lg rounded-xl"
                >
                  Suscríbete al calendario
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
