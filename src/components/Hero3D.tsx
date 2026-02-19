import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { Spotlight } from "@/components/ui/interactive-spotlight";
import { SplineScene } from "@/components/ui/splite";
import { Link } from "react-router-dom";
import AnimatedGitHubButton from "@/components/ui/animated-github-button";
export const Hero3D = () => {
  return <section id="hero" className="relative min-h-[calc(100vh-80px)] lg:min-h-screen flex items-center justify-center overflow-hidden">
      
      <div className="w-full min-h-[calc(100vh-80px)] lg:min-h-screen relative overflow-hidden">
        <Spotlight className="z-20" size={350} springOptions={{
        bounce: 0.1
      }} />
        
        <div className="flex flex-col lg:flex-row h-full min-h-[calc(100vh-80px)] lg:min-h-screen">
          {/* Left content */}
          <div className="flex-1 p-6 sm:p-8 lg:p-16 relative z-10 flex flex-col justify-center">
            <div className="max-w-2xl space-y-6 sm:space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground relative">
                  
                  Construye el futuro de{" "}
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    Latinoamérica
                  </span>
                </h1>
                
                <p className="text-lg sm:text-xl text-muted-foreground">
                  Programa intensivo de 8 semanas en IA y Emprendimiento para jóvenes de 13 a 18 años.
                </p>
              </div>
              
              <div className="flex flex-col gap-4 w-full">
                {/* Primary CTA */}
                <Button size="lg" variant="hero" className="text-base min-h-14 px-8 w-full sm:max-w-md" asChild>
                  <a href="https://form.typeform.com/to/CZJGX4NT?utm_source=website" target="_blank" rel="noopener noreferrer">
                    Aplica ahora
                    <ExternalLink className="ml-2 h-4 w-4" strokeWidth={1.5} />
                  </a>
                </Button>
                
                {/* Secondary links */}
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="text-sm text-muted-foreground hover:text-foreground" asChild>
                    <Link to="/impacto">Impacto</Link>
                  </Button>
                  <span className="text-muted-foreground/30">|</span>
                  <Button variant="ghost" size="sm" className="text-sm text-muted-foreground hover:text-foreground" asChild>
                    <a href="https://cal.com/samuel-giraldo-wei1ct/reunion-de-20-minutos-next" target="_blank" rel="noopener noreferrer">Hablemos

                  </a>
                  </Button>
                  <span className="text-muted-foreground/30">|</span>
                  <AnimatedGitHubButton href="https://github.com/next-fellowship" label="GitHub" />
                </div>
              </div>

              {/* Stats or badges */}
              <div className="flex flex-wrap gap-6 sm:gap-8 pt-6 sm:pt-8 bg-foreground/5 rounded-xl p-5">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-accent">8</div>
                  <div className="text-sm text-muted-foreground">Semanas</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-accent">100%</div>
                  <div className="text-sm text-muted-foreground">Virtual</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-accent">LATAM</div>
                  <div className="text-sm text-muted-foreground">Pan-regional</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-accent">2 becas</div>
                  <div className="text-sm text-muted-foreground">Por cada pago</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content - 3D Scene */}
          <div className="flex-1 relative min-h-[400px] sm:min-h-[500px] lg:min-h-screen">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-primary/10 via-transparent to-primary-end/20" />
            <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="w-full h-full" />
          </div>
        </div>
      </div>
    </section>;
};