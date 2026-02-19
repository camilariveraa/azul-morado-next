"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { User } from "lucide-react";

interface Testimonial {
  text: string;
  name: string;
  role: string;
}

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className={props.className}>
      <motion.div
        animate={isPaused ? {} : {
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="flex flex-col gap-6 pb-6 bg-background"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, name, role }, i) => (
                <div className="p-8 rounded-2xl border border-border bg-card shadow-card max-w-sm sm:max-w-md lg:max-w-xs w-full" key={i}>
                  <div className="text-foreground">{text}</div>
                  <div className="flex items-center gap-2 mt-5">
                    <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center">
                      <User className="h-5 w-5 text-foreground" />
                    </div>
                    <div className="flex flex-col">
                      <div className="font-medium tracking-tight leading-5 text-foreground">{name}</div>
                      <div className="leading-5 opacity-60 tracking-tight text-muted-foreground">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

const testimonials = [
  {
    text: "Convivir con personas que también comparten mi interés por emprender y ayudar me ha mantenido motivado, con más ganas de salir a crear proyectos.",
    name: "Sebastián",
    role: "Estudiante Next",
  },
  {
    text: "Me ayudaron a tener valor y a entender que nunca debo rendirme con lo que quiero para mí.",
    name: "Ana",
    role: "Estudiante Next",
  },
  {
    text: "Antes mi mentalidad me hacía sentir pequeña, pero al conocer a profesores exitosos y con trayectoria siento que he crecido y confirmé que sí se puede.",
    name: "Sofía",
    role: "Estudiante Next",
  },
  {
    text: "Las diferentes herramientas que me dieron, especialmente el uso de la IA, son cosas que valoro mucho porque antes no sabía cómo empezar, y ahora me acercan a terminar mis emprendimientos.",
    name: "Andrés",
    role: "Estudiante Next",
  },
  {
    text: "Aprendí demasiado sobre hacia dónde quiero ir y qué tipo de emprendedora quiero ser. ¡Valentina Ponce, una gran profesora!",
    name: "Miguel",
    role: "Estudiante Next",
  },
  {
    text: "Siempre supe que quería emprender, y después de Next no solo aprendí cómo hacerlo, sino que ahora creo que ya puedo lograrlo.",
    name: "José Luis",
    role: "Estudiante Next",
  },
  {
    text: "Todos los conceptos de MVP, pricing y costos me ayudaron a darme cuenta de cómo desarrollar proyectos exitosos.",
    name: "Santiago",
    role: "Estudiante Next",
  },
  {
    text: "Nunca pensé que podría conocer a tantos empresarios y personas exitosas que hoy me motivan a llegar a donde ellos han llegado.",
    name: "María José",
    role: "Estudiante Next",
  },
  {
    text: "Las herramientas y los retos me han ayudado a desarrollar habilidades y fortalecer mi deseo de emprender.",
    name: "Nicolás",
    role: "Estudiante Next",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials = () => {
  return (
    <section className="bg-gradient-to-b from-muted/20 via-background to-muted/20 my-8 relative">
      <div className="container z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mt-5 text-foreground text-center">
            Lo que dicen nuestros <span className="text-accent">estudiantes</span>
          </h2>
          <p className="text-center mt-5 opacity-75 text-muted-foreground text-lg">
            Descubre cómo NEXT ha transformado las vidas de jóvenes emprendedores.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};

export default { Testimonials };
