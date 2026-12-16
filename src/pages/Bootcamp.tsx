import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RobotViewer } from "@/components/bootcamp/RobotViewer";
import {
  Award,
  BookOpen,
  Camera,
  Check,
  Clock,
  Coffee,
  FileText,
  Gift,
  Laptop,
  MapPin,
  Presentation,
  Quote,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

const PAGE_TITLE = "Next Bootcamp 2027";
const PAGE_DESCRIPTION = "4 mañanas para que tu hijo construya con IA. Bogotá y Medellín, enero 2027.";

const steps = [
  {
    when: "Sábado 16 y domingo 17 de enero",
    text: "Primer fin de semana presencial.",
  },
  {
    when: "Lunes 18 a viernes 22",
    text: "Retos cortos en casa; el equipo les responde si se traban.",
  },
  {
    when: "Sábado 23 y domingo 24 de enero",
    text: "Segundo fin de semana presencial.",
  },
  {
    when: "Domingo 24",
    text: "Demo Day, con premios para los ganadores (créditos en herramientas de IA) y certificado para todos los que completen.",
  },
];

type Level = {
  id: string;
  label: string;
  title: string;
  audience: string;
  learn?: string;
  tools: { name: string; use: string }[];
  paths?: { name: string; use: string }[];
  takeaway: string;
  sessions: string[];
  place: string;
  earlyPrice: string;
  regularPrice: string;
  bring: string;
};

const levels: Level[] = [
  {
    id: "nivel-1",
    label: "Nivel 1",
    title: "Crea tu app con IA",
    audience: "Para jóvenes que están empezando. No necesitan experiencia ni saber programar.",
    learn: "Aprenden las bases de la IA y a pedirle bien las cosas.",
    tools: [
      { name: "Wispr", use: "dictar" },
      { name: "Lovable", use: "primera versión web" },
      { name: "ElevenLabs", use: "voz, sonidos y música" },
      { name: "Higgsfield", use: "imágenes y video" },
    ],
    paths: [
      { name: "Aprender", use: "app para estudiar" },
      { name: "Crear", use: "juego, historia o página de emprendimiento" },
      { name: "Moverse", use: "app de deporte" },
      { name: "Explorar", use: "idiomas o lugares" },
    ],
    takeaway: "Un producto propio con voz e imágenes, y un video para presentarlo.",
    sessions: [
      "Bases de IA y primera versión",
      "Voz, imágenes y más",
      "El video de su producto",
      "Demo Day",
    ],
    place: "Bogotá. 50 cupos.",
    earlyPrice: "USD 590",
    regularPrice: "USD 650",
    bring: "Computador, cargador y audífonos.",
  },
  {
    id: "nivel-2",
    label: "Nivel 2",
    title: "Lanza tu producto con IA",
    audience: "Para jóvenes que ya crearon cosas con IA (por ejemplo con Lovable).",
    tools: [
      { name: "Claude Code y Vercel", use: "construir y publicar, si quieren con su propio dominio" },
      { name: "Supabase y WorkOS", use: "base de datos y cuentas de usuario" },
      { name: "PostHog y ElevenLabs", use: "métricas y agente de voz" },
    ],
    takeaway: "Un producto propio publicado en internet, con cuentas de usuario, datos y un agente de voz.",
    sessions: [
      "Define su producto y lo publica",
      "Lo conecta a una base de datos",
      "Cuentas y métricas",
      "Agente de voz y Demo Day",
    ],
    place: "Bogotá y Medellín. 50 cupos por ciudad.",
    earlyPrice: "USD 650",
    regularPrice: "USD 750",
    bring: "Computador y cargador con todo instalado (reciben antes una guía en video).",
  },
];

const included: { icon: LucideIcon; text: string }[] = [
  { icon: Clock, text: "20 horas presenciales" },
  { icon: Sparkles, text: "Herramientas de IA sin costo adicional" },
  { icon: Gift, text: "Welcome kit" },
  { icon: Coffee, text: "Refrigerio" },
  { icon: Presentation, text: "Demo Day" },
  { icon: Trophy, text: "Premios" },
  { icon: Award, text: "Certificado" },
];

const families: { icon: LucideIcon; title: string; note?: string }[] = [
  { icon: FileText, title: "Reporte de cada sesión" },
  { icon: Camera, title: "Fotos del Demo Day", note: "Las familias no entran a la sala." },
  { icon: BookOpen, title: "Guía para acompañar a su hijo en casa" },
];

const stories = [
  {
    name: "Nicolás, 17 años",
    text: "Creó Virtud IA, hizo una alianza con una fintech en Cali y ya tiene un equipo de 3.",
  },
  {
    name: "Tomás, 15 años",
    text: "Creó Lingua Learning, que se usa en Latinoamérica.",
  },
];

const faqs = [
  {
    q: "¿Mi hijo necesita saber programar?",
    a: "Para Nivel 1, no. Nivel 2 es para quienes ya crearon algo con IA.",
  },
  {
    q: "¿Cuánto cuesta y cómo reservo?",
    a: "Nivel 1: USD 590 reservando hasta el 31 de diciembre de 2026 y USD 650 desde el 1 de enero de 2027. Nivel 2: USD 650 reservando hasta el 31 de diciembre de 2026 y USD 750 desde el 1 de enero de 2027. Se reserva con USD 200. Tu asesor de Next te envía el link de pago.",
  },
  {
    q: "¿Dónde es?",
    a: "En Bogotá (y Medellín para Nivel 2). La sede exacta te la confirmamos pronto.",
  },
  {
    q: "¿Qué debe llevar?",
    a: "Computador y cargador; audífonos en Nivel 1.",
  },
  {
    q: "¿Cómo sé cómo le va?",
    a: "Reciben un reporte de cada sesión y fotos del Demo Day.",
  },
];

const setMeta = (selector: string, attr: string, key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  const created = !tag;
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  const previous = tag.getAttribute("content");
  tag.setAttribute("content", content);
  return () => {
    if (created) tag?.remove();
    else if (previous !== null) tag?.setAttribute("content", previous);
  };
};

const sectionTitle = "text-3xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-5xl";
const cardBase = "rounded-2xl border border-border bg-card shadow-card-soft";
const groupLabel = "text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground";

const Bootcamp = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    document.documentElement.classList.add("theme-bootcamp");
    const restore = [
      setMeta('meta[name="description"]', "name", "description", PAGE_DESCRIPTION),
      setMeta('meta[property="og:title"]', "property", "og:title", PAGE_TITLE),
      setMeta('meta[property="og:description"]', "property", "og:description", PAGE_DESCRIPTION),
    ];
    return () => {
      document.title = previousTitle;
      document.documentElement.classList.remove("theme-bootcamp");
      restore.forEach((undo) => undo());
    };
  }, []);

  return (
    <div className="theme-bootcamp min-h-screen overflow-x-hidden bg-background text-base font-medium leading-relaxed tracking-[-0.01em] text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <img src="/brand/logo-next-horizontal-color.png" alt="Next" className="h-9 w-auto" width={1901} height={827} />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-muted-foreground sm:flex" aria-label="Secciones">
          <a href="#como-funciona" className="transition-colors hover:text-foreground">Cómo funciona</a>
          <a href="#niveles" className="transition-colors hover:text-foreground">Niveles</a>
          <a href="#preguntas" className="transition-colors hover:text-foreground">Preguntas</a>
        </nav>
      </header>

      <main>
        {/* Inicio */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24 lg:pt-12">
          <div>
            <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-[4.25rem]">
              Que tu hijo construya con IA en dos fines de semana
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Next Bootcamp 2027 · 4 mañanas presenciales · 16, 17, 23 y 24 de enero · 8:00 a. m. a 1:00 p. m.
            </p>
            <p className="mt-6 flex items-center gap-3 text-base font-semibold">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Users className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              Más de 1.300 estudiantes ya han pasado por Next
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#nivel-1"
                className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground transition hover:brightness-95 sm:w-auto"
              >
                Ver Nivel 1
              </a>
              <a
                href="#nivel-2"
                className="inline-flex h-14 w-full items-center justify-center rounded-xl border border-border bg-background px-8 text-base font-semibold text-foreground transition hover:bg-muted sm:w-auto"
              >
                Ver Nivel 2
              </a>
            </div>
          </div>

          {/* Momento de marca: el robot sobre negro con el degradado Next */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-next opacity-25 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] bg-stage">
              <RobotViewer className="aspect-[4/5] w-full" />
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-next" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-6 bg-muted py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className={sectionTitle}>Cómo funciona</h2>

            <ol className="mt-10 grid gap-0 lg:grid-cols-4 lg:gap-6">
              {steps.map((step, index) => (
                <li key={step.when} className="relative flex gap-5 pb-8 last:pb-0 lg:flex-col lg:gap-5 lg:pb-0">
                  {index < steps.length - 1 && (
                    <>
                      <span className="absolute left-5 top-10 h-full w-px bg-border lg:hidden" aria-hidden="true" />
                      <span className="absolute left-10 right-[-1.5rem] top-5 hidden h-px bg-border lg:block" aria-hidden="true" />
                    </>
                  )}
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-snug tracking-[-0.02em]">{step.when}</h3>
                    <p className="mt-1 text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 inline-flex items-center gap-3 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold sm:text-base">
              <Clock className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
              20 horas en total, 2 facilitadores por cada 25 jóvenes
            </p>
          </div>
        </section>

        {/* Dos niveles */}
        <section id="niveles" className="scroll-mt-6 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className={sectionTitle}>Dos niveles</h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {levels.map((level) => (
                <article key={level.id} id={level.id} className={`${cardBase} flex scroll-mt-6 flex-col p-6 sm:p-8`}>
                  <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-primary ring-1 ring-inset ring-primary/20">
                    {level.label}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">{level.title}</h3>
                  <p className="mt-3 text-muted-foreground">{level.audience}</p>
                  {level.learn && <p className="mt-2 text-muted-foreground">{level.learn}</p>}

                  {/* Precio */}
                  <div className="mt-6 rounded-xl bg-primary/[0.07] p-5 ring-1 ring-inset ring-primary/15">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">Precio hasta el 31 de diciembre</p>
                    <p className="mt-1 text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">{level.earlyPrice}</p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Reservando hasta el 31 de diciembre de 2026 · {level.regularPrice} desde el 1 de enero de 2027.
                    </p>
                    <p className="mt-2 text-sm font-semibold">Reserva con USD 200.</p>
                  </div>

                  <div className="mt-6 space-y-6">
                    <div>
                      <p className={groupLabel}>Herramientas</p>
                      <ul className="mt-3 space-y-2">
                        {level.tools.map((tool) => (
                          <li key={tool.name}>
                            <span className="font-bold">{tool.name}</span>
                            <span className="text-muted-foreground"> · {tool.use}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {level.paths && (
                      <div>
                        <p className={groupLabel}>Eligen un camino</p>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {level.paths.map((path) => (
                            <li key={path.name} className="rounded-xl border border-border px-4 py-3">
                              <span className="block font-bold">{path.name}</span>
                              <span className="text-sm text-muted-foreground">{path.use}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <p className={groupLabel}>Se llevan</p>
                      <p className="mt-3 flex gap-3">
                        <Check className="mt-1 h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                        <span className="font-semibold">{level.takeaway}</span>
                      </p>
                    </div>

                    <div>
                      <p className={groupLabel}>Sesiones</p>
                      <ol className="mt-3 space-y-2">
                        {level.sessions.map((session, index) => (
                          <li key={session} className="flex gap-3">
                            <span className="w-12 shrink-0 text-sm font-semibold leading-7 text-primary">Día {index + 1}</span>
                            <span>{session}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                    <p className="flex gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        <span className="font-semibold">{level.place}</span>
                        <span className="block text-muted-foreground">Sede: te la confirmamos pronto</span>
                      </span>
                    </p>
                    <p className="flex gap-3">
                      <Laptop className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        <span className="font-semibold">Traer: </span>
                        {level.bring}
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="bg-muted py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className={sectionTitle}>Qué incluye</h2>
            <p className="mt-3 text-muted-foreground">En ambos niveles.</p>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {included.map(({ icon: Icon, text }) => (
                <li key={text} className="rounded-2xl border border-border bg-background p-5">
                  <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 font-semibold leading-snug">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Para las familias */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className={sectionTitle}>Para las familias</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {families.map(({ icon: Icon, title, note }) => (
                <li key={title} className={`${cardBase} p-6`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug tracking-[-0.02em]">{title}</h3>
                  {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Historias reales */}
        <section className="bg-muted py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className={sectionTitle}>Historias reales</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {stories.map((story) => (
                <article key={story.name} className="rounded-2xl border border-border bg-background p-6 sm:p-8">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{story.name}</h3>
                  <p className="mt-3 text-muted-foreground">{story.text}</p>
                </article>
              ))}
            </div>
            <figure className="mt-12 max-w-3xl">
              <Quote className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <blockquote className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
                “Hay puertas que nadie ha tocado por miedo a intentarlo”
              </blockquote>
              <figcaption className="mt-4 text-muted-foreground">Andrés Bilbao, fundador de Next</figcaption>
            </figure>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section id="preguntas" className="scroll-mt-6 py-16 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className={sectionTitle}>Preguntas frecuentes</h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.q} value={`faq-${index}`} className="border-border">
                  <AccordionTrigger className="gap-4 py-5 text-left text-lg font-bold tracking-[-0.02em] hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-base text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Cierre */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-stage px-6 py-14 text-stage-foreground sm:px-12 sm:py-20">
            <p className="max-w-3xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              Cupos limitados: 50 por ciudad y nivel. Habla con tu asesor de Next para reservar.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <p className="mx-auto max-w-6xl px-5 text-sm text-muted-foreground sm:px-8">
          NEXT · Programa de IA y emprendimiento para jóvenes
        </p>
      </footer>
    </div>
  );
};

export default Bootcamp;
