
# Reorganizar jerarquia de CTAs en toda la pagina

## Objetivo
Implementar una jerarquia clara de llamados a accion donde "Aplica ahora" sea la accion dominante, reduciendo la fatiga de decision para papas y jovenes.

## Cambios

### 1. Hero (`src/components/Hero3D.tsx`)

**Antes:** 3 botones iguales con gradiente (Aplica ahora, Aplica a la beca, Dudas)

**Despues:**
- **Boton principal:** "Aplica ahora" -- unico boton grande con `variant="hero"`, gradiente de marca
- **Link secundario:** "No puedes pagar? Aplica a la beca" -- texto simple debajo del boton, sin boton, solo un `<a>` con estilo `text-muted-foreground hover:text-accent underline`
- **Link terciario:** "Dudas? Hablemos" -- texto aun mas sutil, mismo estilo pero sin subrayado o mas pequeno

Layout: el boton principal ocupa ancho completo en mobile (`w-full sm:w-auto`), los dos links van debajo como texto centrado o alineado a la izquierda.

### 2. Footer (`src/components/Footer.tsx`)

**Antes:** 2 botones grandes con gradiente ("Aplica a nuestros cohortes", "Habla con el equipo") + heading grande

**Despues:**
- Mantener el heading "Listo para construir tu MVP?"
- Mantener el subtitulo
- **Un solo boton:** "Aplica ahora" con `variant="hero"`
- **Link de texto:** "Dudas? Habla con el equipo" como link simple debajo
- Eliminar el segundo boton grande para evitar competencia visual

### 3. Archivos que NO se tocan
- `Index.tsx` -- sin cambios
- `DockDemo.tsx` -- sin cambios
- `button.tsx` -- sin cambios
- Ninguna otra seccion de la pagina

## Seccion tecnica

### Hero3D.tsx -- zona de CTAs (lineas 32-48)
Reemplazar los 3 botones por:
```
<div className="flex flex-col gap-4">
  <Button size="lg" variant="hero" className="text-lg w-full sm:w-auto">
    <a href="typeform-link">Aplica ahora <ExternalLink /></a>
  </Button>
  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
    <a href="beca-link" className="text-muted-foreground hover:text-accent transition-colors underline">
      No puedes pagar? Aplica a la beca
    </a>
    <a href="cal-link" className="text-muted-foreground hover:text-accent transition-colors">
      Dudas? Hablemos
    </a>
  </div>
</div>
```

### Footer.tsx -- zona de CTAs (lineas 19-30)
Reemplazar los 2 botones por:
```
<div className="flex flex-col gap-4 items-center">
  <Button size="lg" variant="hero" className="text-lg">
    <a href="typeform-link">Aplica ahora</a>
  </Button>
  <a href="cal-link" className="text-muted-foreground hover:text-accent text-sm transition-colors">
    Dudas? Habla con el equipo →
  </a>
</div>
```
