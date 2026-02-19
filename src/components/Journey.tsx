import { Calendar, Target, Lightbulb, Rocket, Users, PresentationIcon, Award, Star } from "lucide-react";
import { Timeline } from "@/components/ui/timeline";

const journeyData = [
  {
    title: "Semana 1-2",
    content: (
      <div>
        <p className="text-foreground text-lg font-normal">
          <strong>Fundamentos & Ideación</strong><br/>
          Aprende las herramientas de IA y no-code, identifica problemas reales que puedas resolver con tecnología.
        </p>
      </div>
    ),
  },
  {
    title: "Semana 3-4",
    content: (
      <div>
        <p className="text-foreground text-lg font-normal">
          <strong>Validación & Prototipo</strong><br/>
          Valida tu idea con usuarios reales y construye tu primer MVP usando herramientas no-code.
        </p>
      </div>
    ),
  },
  {
    title: "Semana 5-6",
    content: (
      <div>
        <p className="text-foreground text-lg font-normal">
          <strong>Desarrollo & Iteración</strong><br/>
          Mejora tu producto con feedback real y perfecciona cada detalle para crear una experiencia excepcional.
        </p>
      </div>
    ),
  },
  {
    title: "Semana 7-8",
    content: (
      <div>
        <p className="text-foreground text-lg font-normal">
          <strong>Preparación & Demo Day</strong><br/>
          Prepara tu pitch perfecto y presenta tu startup ante jueces e inversores en nuestro Demo Day exclusivo.
        </p>
      </div>
    ),
  },
];

export const Journey = () => {
  return (
    <section id="journey" className="py-12 lg:py-16 bg-gradient-to-b from-muted/20 via-background to-muted/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-5 mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            La <span className="text-accent">travesía</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            8 semanas intensivas que transformarán tu idea en realidad
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="max-w-4xl w-full">
            <Timeline data={journeyData} />
          </div>
        </div>
      </div>
    </section>
  );
};
