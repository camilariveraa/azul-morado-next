import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Necesito experiencia previa en programación?",
    answer: "No, NEXT está diseñado para todos los niveles. Te enseñaremos desde cero usando herramientas no-code e IA que facilitan el proceso de creación.",
  },
  {
    question: "¿Cuál es el costo del programa?",
    answer: "El programa tiene un costo accesible con opciones de becas disponibles para estudiantes destacados. Contáctanos para más información sobre planes de pago.",
  },
  {
    question: "¿El programa es 100% virtual?",
    answer: "Sí, NEXT es completamente virtual para que puedas participar desde cualquier parte de Latinoamérica. Las sesiones son en vivo con grabaciones disponibles.",
  },
  {
    question: "¿Qué pasa si no puedo asistir a todas las sesiones?",
    answer: "Todas las sesiones quedan grabadas y disponibles. Sin embargo, recomendamos asistir en vivo para aprovechar al máximo la interacción con mentores y compañeros.",
  },
  {
    question: "¿Recibiré un certificado al finalizar?",
    answer: "Sí, al completar el programa recibirás un certificado de finalización de NEXT que podrás agregar a tu portafolio y LinkedIn.",
  },
  {
    question: "¿Hay oportunidades después del Demo Day?",
    answer: "Los mejores proyectos pueden recibir inversión seed, mentoría continua y acceso a la red de alumni NEXT para seguir creciendo.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-12 lg:py-16 bg-gradient-to-b from-muted/20 via-background to-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            Preguntas <span className="text-accent">frecuentes</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Todo lo que necesitas saber sobre NEXT
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-accent/20 bg-card px-6 data-[state=open]:border-accent/50 transition-colors"
              >
                <AccordionTrigger className="text-left text-base sm:text-lg lg:text-xl font-semibold hover:no-underline py-4 sm:py-6 min-h-12">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base sm:text-lg text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
