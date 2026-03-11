import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";
import { AnimatedText } from "@/components/ui/animated-text";
import { Button } from "@/components/ui/button";
import LiquidGradientBackground from "@/components/ui/liquid-gradient-background";

const webinars = [{
  id: 0,
  title: "Ciberseguridad para Beginners x Opportuni",
  description: "Alguien podría estar viendo tu pantalla ahora mismo y no lo sabrías. Aprende cómo funcionan los ataques más comunes, por qué tú ya eres un objetivo y qué hacer para protegerte sin ser experto en tecnología. Sobre Opportuni: comunidad de +10,000 jóvenes en México y Colombia que conecta talento con becas, empleos y programas de desarrollo.",
  date: "10 de marzo / 2026",
  duration: "60 min",
  attendees: "100+",
  status: "recorded",
  recordingUrl: "https://us06web.zoom.us/rec/share/FsN-a0c-LEWy3wPrSyp9xdAc5yjjI2HGfc_-WCcMPPJv3e-6vqlFOhIAXGNdXEeW.fkjSYeHdzzv07GNn"
}, {
  id: 1,
  title: "101 Notion",
  description: "Aprende desde cero: cómo descargar Notion, crear tu cuenta y entender su interfaz, hasta cómo usarla de manera práctica para organizar tu vida personal o gestionar tu negocio. Saldrás con una base lista para empezar a aplicarla en tu día a día.",
  date: "3 de marzo / 2026",
  duration: "60 min",
  attendees: "100+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/wFORWrnq2tr_cYVdI0KRkeSbR2fKs3NLkTjvvRhAC-JP4A0tP-IJT2GV37lJ-P6F.amvv5ieDSVJe4mE2"
}, {
  id: 2,
  title: "Toolkit para Metas Reales x Women In Tech",
  description: "La mayoría de las metas no fallan por falta de disciplina, sino por falta de diseño. Aprenderás a estructurar objetivos claros, estratégicos y alineados con lo que realmente te impulsa. Finalizarás con un roadmap de 8 pasos para convertir tus metas en resultados concretos y sostenibles.",
  date: "24 de febrero / 2026",
  duration: "60 min",
  attendees: "100+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/4vFlO_s1FWHENItdsj36cm4YNTwEe4PYVYopqayRBnLZOJbFRgnRYLQ67YQVEjFC.QEs6-D1lzYTsuui-"
}, {
  id: 3,
  title: "Agente para mejorar comunicación entre áreas",
  description: "Crea un agente de voz que responda las preguntas repetitivas de tu equipo por ti. En este webinar aprenderás cómo diseñarlo y conectarlo a tu información interna para reducir interrupciones, ahorrar tiempo y enfocarte en lo estratégico.",
  date: "17 de febrero / 2026",
  duration: "60 min",
  attendees: "100+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/_g170zjRtu9SKk9kFrSHxbppZPJ6Osd4PL80_HAzxryQ204YoLobfM8-St898Qo8.e6B89qjo_7qN0PBC"
}, {
  id: 4,
  title: "Ingeniería de Prompts y Toolkits para nuevos techies",
  description: "Aprende a dominar el arte de crear prompts efectivos y descubre los toolkits esenciales que todo nuevo profesional tech necesita conocer.",
  date: "10 de febrero / 2026",
  duration: "60 min",
  attendees: "100+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/bnmYM19qR7OsZXI3K5pvAhjWHIk932Dsfxl6dxIvSMklYsGSvbm87Mr9Rzu68vZb.CJoReoyJJvErnBXe"
}, {
  id: 5,
  title: "Startups vs. empresas tradicionales",
  description: "Descubre las diferencias clave entre startups y empresas tradicionales, sus modelos de negocio, cultura organizacional y estrategias de crecimiento.",
  date: "3 de febrero / 2026",
  duration: "60 min",
  attendees: "120+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/qNS_aD5eWxHjwdrKKJSzX3I7FtUqwhsvPFxNFrJjeKLdD6BgaDEmrvUhQ-oF5ng2.g-0sQdMB4RAdQHVl?startTime=1770160172000"
}, {
  id: 6,
  title: "La evolución de las startups",
  description: "Este webinar presenta un recorrido claro por la historia real de las startups, desde sus primeras ideas hasta sus decisiones clave de crecimiento.",
  date: "21 de enero / 2026",
  duration: "60 min",
  attendees: "150+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/o7267NP2hlj5gFrwQDJL6diF6-b4W_XK2QxuZumpLXKn1mK-ZUQNC7BxVF7glAE8.RYMhdzouKCWhekIx"
}, {
  id: 7,
  title: "Contenido Líder",
  description: "En esta clase vas a aprender cómo crear videos y publicidad que realmente vendan, aunque no tengas experiencia previa ni equipos costosos.",
  date: "13 de enero / 2026",
  duration: "75 min",
  attendees: "180+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/WUhlXW897r7SSJ9yqD25-wIboYp7k8ef5wE-H4zNM5V7VwvTq9f_A0JHyhY0eNG5.mC6IKVfMwAk4oJUe"
}, {
  id: 8,
  title: "Uso empresarial con n8n",
  description: "En esta sesión práctica de 60 minutos, aprenderás a construir tu primer flujo de automatización con n8n, la herramienta de flujo de trabajo líder en el mercado.",
  date: "23 de diciembre / 2025",
  duration: "90 min",
  attendees: "200+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/22vFkprvcCBmNU1_2e9jkL6AiQrRzYE8TmmTiRpd3wo05Y_bh1V61rBqwJS0Y6FN.HpzSJNJbGuL2mAws"
}, {
  id: 9,
  title: "Crea tu website con agente integrado de atención al cliente",
  description: "Un webinar donde vamos a enseñar paso a paso cómo integrar un agente de atención al cliente que habla, entiende, responde y resuelve… directo en una página web.",
  date: "9 de diciembre / 2025",
  duration: "60 min",
  attendees: "100+",
  status: "upcoming",
  recordingUrl: "https://us06web.zoom.us/rec/share/hFjG5EQ2QhMq5Jh1hpUEXGM8Jekj6nY6eDd-pfwFODurH779hooW0I6enqY1G_sN.KRFZfNeNppedRoCa"
}];

const Webinars = () => {
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  const toggleExpand = (id: number) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return <div className="min-h-screen text-foreground relative">
      {/* Full page liquid gradient background */}
      <LiquidGradientBackground 
        className="fixed inset-0 w-full h-full" 
        color1={[0.30, 0.08, 0.42]}
        color2={[0.35, 0.05, 0.25]}
        speed={0.5}
        intensity={0.8}
      />
      
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              <span>Volver al inicio</span>
            </Link>
            <img src="/logo.png" alt="NEXT" className="h-8" />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl relative z-10 flex flex-col gap-6">
          <AnimatedText
            text="Aprende de los mejores"
            as="h1"
            textClassName="text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground"
            underlineGradient="from-accent via-secondary to-accent"
            underlineHeight="h-1"
            underlineOffset="-bottom-3"
            duration={0.08}
            delay={0.04}
          />
          
          <p className="text-lg text-muted-foreground max-w-xl">Acá podrás acceder a las grabaciones de los webinars pasados de los martes.</p>
        </div>
      </section>

      {/* Webinars Grid */}
      <section className="pt-0 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {webinars.map(webinar => <div key={webinar.id} className="group relative rounded-2xl bg-black/30 backdrop-blur-sm border border-white/10 p-6 hover:border-accent/50 transition-all duration-300">
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  
                </div>

                <div className="mb-4">
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {webinar.title}
                  </h3>
                  
                  <p 
                    onClick={() => toggleExpand(webinar.id)}
                    className={`text-muted-foreground text-sm cursor-pointer hover:text-foreground/70 transition-colors ${expandedIds.has(webinar.id) ? '' : 'line-clamp-2'}`}
                  >
                    {webinar.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" strokeWidth={1.5} />
                    <span>{webinar.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    
                    
                  </div>
                  
                </div>

                {webinar.recordingUrl ? (
                  <a href={webinar.recordingUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button className="w-full mt-6 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20" variant="ghost">
                      Ver webinar
                    </Button>
                  </a>
                ) : (
                  <Button className="w-full mt-6 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20" variant="ghost" disabled>
                    Próximamente
                  </Button>
                )}
              </div>)}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              ¿Quieres tener acceso a nuestro calendario de webinars?
            </p>
            <a href="https://luma.com/calendar/cal-X9tMShLCAGk9NQA?period=past" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="hero" className="px-8">
                Subscríbete a nuestro calendario de webinars
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>;
};
export default Webinars;
