import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    initial: "A",
    name: "Alejandro",
    quote: "La mejor decisión de mi vida fue unirme a NEXT. Ahora sé que puedo construir cualquier cosa que imagine.",
    role: "Estudiante Gen Z",
  },
  {
    initial: "L",
    name: "Lucía",
    quote: "Los mentores son increíbles. Cada semana aprendía algo nuevo que podía aplicar inmediatamente a mi proyecto.",
    role: "Fundadora de EdTech",
  },
  {
    initial: "D",
    name: "Diego",
    quote: "NEXT no solo me enseñó tecnología, me enseñó a pensar como emprendedor y a no tener miedo de fallar.",
    role: "Ganador Demo Day 2024",
  },
  {
    initial: "P",
    name: "Paula",
    quote: "La comunidad de NEXT es lo más valioso. Hacer networking con otros jóvenes emprendedores fue transformador.",
    role: "Community Builder",
  },
];

export const TestimonialsSlider = () => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-32 bg-muted/30 border-y border-border/50">
      <div className="container px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Lo que dicen nuestros <span className="text-accent">estudiantes</span>
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Testimonial Card */}
            <div className="p-12 rounded-2xl bg-card border border-accent/30 shadow-glow-purple">
              <div className="flex flex-col items-center text-center space-y-8">
                {/* Initial Avatar */}
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-3xl font-bold shadow-lg">
                  {testimonials[current].initial}
                </div>
                
                {/* Quote */}
                <blockquote className="text-2xl md:text-3xl font-light italic leading-relaxed">
                  "{testimonials[current].quote}"
                </blockquote>
                
                {/* Author */}
                <div className="space-y-1">
                  <div className="text-xl font-semibold">{testimonials[current].name}</div>
                  <div className="text-accent">{testimonials[current].role}</div>
                </div>
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="rounded-full border-accent/50 hover:border-accent hover:bg-accent/10"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="rounded-full border-accent/50 hover:border-accent hover:bg-accent/10"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </Button>
            </div>
            
            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === current ? "w-8 bg-accent" : "bg-muted-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
