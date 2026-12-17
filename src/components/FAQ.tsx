import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Necesito experiencia previa en programación?",
    answer: "No necesitan saber programar: muchos llegaron sin saber.",
  },
  {
    question: "¿Cuál es el costo del programa?",
    answer: "USD 800 si reservas hasta el 31 de diciembre de 2026: ahorras USD 400. USD 1.200 desde el 1 de enero de 2027. Reserva con USD 500. Hay un 10 % de descuento para el segundo hijo.",
  },
  {
    question: "¿El programa es 100% virtual?",
    answer: "Sí. Next Fellowship 2027 son 6 semanas 100 % virtuales, con clases en vivo lunes, miércoles y jueves de 6:00 a 7:00 p. m. (hora Colombia), de 1 hora cada una.",
  },
  {
    question: "¿Qué pasa si no puedo asistir a todas las sesiones?",
    answer: "La clase queda grabada en Nemo, la plataforma de Next, donde también están las entregas y el avance. Entre clases trabajan a su ritmo.",
  },
  {
    question: "¿Recibiré un certificado al finalizar?",
    answer: "Sí. El programa incluye una presentación final con datos reales y certificado.",
  },
  {
    question: "¿Hay clase los días festivos?",
    answer: "Sí, hay clase aunque sea festivo: el programa es internacional.",
  },
  {
    question: "¿Cómo vemos el avance los papás?",
    answer: "Los papás ven el avance desde la plataforma del estudiante.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-12 lg:py-24 bg-gradient-to-b from-muted/20 via-background to-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            Preguntas <span className="text-accent">frecuentes</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Todo lo que necesitas saber sobre Next Fellowship 2027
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
