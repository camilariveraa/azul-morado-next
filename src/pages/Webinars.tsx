import { Link } from "react-router-dom";
import { ArrowLeft, Video, Calendar, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const webinars = [
  {
    id: 1,
    title: "Cómo validar tu idea de startup",
    description: "Aprende las metodologías más efectivas para validar tu idea antes de invertir tiempo y recursos.",
    date: "Próximamente",
    duration: "60 min",
    attendees: "150+",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Fundraising para startups en Latam",
    description: "Estrategias y consejos para levantar capital en el ecosistema latinoamericano.",
    date: "Próximamente",
    duration: "90 min",
    attendees: "200+",
    status: "upcoming"
  },
  {
    id: 3,
    title: "Product-Market Fit: Señales y métricas",
    description: "Identifica si tu producto realmente resuelve un problema del mercado.",
    date: "Próximamente",
    duration: "75 min",
    attendees: "180+",
    status: "upcoming"
  }
];

const Webinars = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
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
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Video className="w-4 h-4 text-accent" strokeWidth={1.5} />
            <span className="text-sm text-accent font-medium">Webinars NEXT</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
            Aprende de los mejores
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sesiones en vivo y grabaciones con founders exitosos, inversores y expertos 
            del ecosistema de startups en Latinoamérica.
          </p>
        </div>
      </section>

      {/* Webinars Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 pb-24">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {webinars.map((webinar) => (
              <div 
                key={webinar.id}
                className="group relative rounded-2xl bg-card border border-border p-6 hover:border-accent/50 transition-all duration-300"
              >
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20">
                    {webinar.status === "upcoming" ? "Próximo" : "Disponible"}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Video className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {webinar.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {webinar.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" strokeWidth={1.5} />
                    <span>{webinar.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                    <span>{webinar.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" strokeWidth={1.5} />
                    <span>{webinar.attendees}</span>
                  </div>
                </div>

                <Button 
                  className="w-full mt-6 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20"
                  variant="ghost"
                >
                  Más información
                </Button>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              ¿Quieres recibir notificaciones sobre próximos webinars?
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-accent to-secondary hover:opacity-90 text-white px-8"
            >
              Suscribirse a notificaciones
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Webinars;
