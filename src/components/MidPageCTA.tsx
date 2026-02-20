import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export const MidPageCTA = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
            ¿Listo para dar el{" "}
            <span className="text-accent">siguiente paso</span>?
          </h2>
          <p className="text-muted-foreground text-lg">
            Aplica hoy y construye el futuro de LATAM con nosotros
          </p>
          <Button size="lg" variant="hero" className="text-base sm:text-lg min-h-[56px] px-8 w-full sm:w-auto" asChild>
            <a
              href="https://form.typeform.com/to/CZJGX4NT?utm_source=website"
              target="_blank"
              rel="noopener noreferrer"
            >
              Aplica ahora
              <ExternalLink className="ml-2 h-4 w-4" strokeWidth={1.5} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
