import { Gallery4 } from "@/components/ui/gallery4";
import type { Gallery4Item } from "@/components/ui/gallery4";

const projectItems: Gallery4Item[] = [
  {
    id: "ai-tutor",
    title: "StudyAI: Tutor personal con inteligencia artificial",
    description:
      "María (16, Colombia) creó una app que usa IA para generar planes de estudio personalizados. Hoy tiene más de 500 estudiantes activos en 3 países.",
    href: "https://form.typeform.com/to/CZJGX4NT?utm_source=website",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "eco-tracker",
    title: "EcoTrack: Monitoreo de huella de carbono escolar",
    description:
      "Carlos (17, México) desarrolló una plataforma que ayuda a colegios a medir y reducir su huella de carbono con dashboards en tiempo real.",
    href: "https://form.typeform.com/to/CZJGX4NT?utm_source=website",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "marketplace-local",
    title: "MiBarrio: Marketplace para negocios locales",
    description:
      "Sofía (15, Perú) conectó a más de 80 emprendedores de su comunidad con clientes a través de una plataforma con pagos integrados y delivery.",
    href: "https://form.typeform.com/to/CZJGX4NT?utm_source=website",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "health-bot",
    title: "SaludBot: Chatbot de primeros auxilios",
    description:
      "Andrés (18, Chile) construyó un chatbot con IA que guía a jóvenes en situaciones de emergencia básica. Ganador del Demo Day Cohorte 3.",
    href: "https://form.typeform.com/to/CZJGX4NT?utm_source=website",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "language-app",
    title: "LinguaAI: Aprender idiomas con IA generativa",
    description:
      "Valentina (16, Argentina) creó una app que genera conversaciones realistas en inglés adaptadas al nivel del estudiante usando modelos de lenguaje.",
    href: "https://form.typeform.com/to/CZJGX4NT?utm_source=website",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  },
];

export const ProjectsGallery = () => {
  return (
    <Gallery4
      title="Proyectos de nuestros Fellows"
      description="En cada cohorte, jóvenes de toda Latinoamérica transforman ideas en productos reales. Estos son algunos ejemplos."
      items={projectItems}
    />
  );
};
