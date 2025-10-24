import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Music } from "lucide-react";

export const Footer = () => {

  return (
    <footer id="footer" className="relative py-12 lg:py-16 bg-gradient-to-b from-muted/30 via-muted/50 to-muted/70">
      <div className="container px-4">
        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            ¿Listo para construir{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              tu MVP
            </span>?
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Únete a la próxima generación de emprendedores tecnológicos de LATAM
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" className="text-lg" asChild>
              <a href="https://form.typeform.com/to/CEZ0xq1V" target="_blank" rel="noopener noreferrer">
                Aplicar ahora →
              </a>
            </Button>
          </div>
        </div>
        
        {/* Divider */}
        <div className="max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-12" />
        
        {/* Bottom Section */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <img 
                  src="/logo.png" 
                  alt="NEXT Logo" 
                  className="w-32 h-32 object-contain"
                  onError={(e) => {
                    // Fallback si no existe el logo
                    e.currentTarget.style.display = 'none';
                    const nextSibling = e.currentTarget.nextElementSibling as HTMLElement;
                    if (nextSibling) nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-32 h-32 rounded-lg bg-gradient-primary flex items-center justify-center" style={{display: 'none'}}>
                  <span className="text-white font-bold text-4xl">N</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                La próxima generación de LATAM
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/next.fellowship"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-accent/30 hover:border-accent flex items-center justify-center transition-colors hover:bg-accent/10"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a
                href="https://www.linkedin.com/company/nextgenbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-accent/30 hover:border-accent flex items-center justify-center transition-colors hover:bg-accent/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a
                href="https://www.tiktok.com/@next_fellowship"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-accent/30 hover:border-accent flex items-center justify-center transition-colors hover:bg-accent/10"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-center mt-12 text-sm text-muted-foreground">
            <p>© 2025 NEXT. Todos los derechos reservados.</p>
            <div className="flex justify-center gap-6 mt-2">
              <a href="#" className="hover:text-accent transition-colors">
                Política de privacidad
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Términos y condiciones
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
