

# Optimizar flujo principal: quitar Webinars y agregar al Dock

## Objetivo
Eliminar la sección de Webinars de la página principal para mantener el flujo de conversión limpio, y agregarla como item en el dock de navegación que lleve a `/webinars`.

---

## Flujo resultante de la página principal

```text
Hero (gancho + CTA)
  |
WhatIsNext (qué es NEXT + pilares)
  |
Journey (semana a semana)
  |
Mentors (prueba social)
  |
FAQ (resolver objeciones)
  |
Footer (CTA final)
```

De 6 secciones de contenido a 5. Flujo más directo hacia la conversión.

---

## Cambios por archivo

### 1. `src/pages/Index.tsx`
- Eliminar el import de `Webinars`
- Eliminar el bloque JSX que renderiza `<Webinars />` con su wrapper div (lineas 58-63)
- Ajustar spacing de la sección FAQ que le sigue

### 2. `src/components/DockDemo.tsx`
- Agregar un nuevo item "Webinars" al dock con icono `Video` que navegue a `/webinars`
- El dock quedaría con 5 items: Inicio, Programa, Mentores, Webinars, Impacto

### Archivos que NO se tocan
- La página `/webinars` (src/pages/Webinars.tsx) se mantiene intacta con sus CTAs actuales
- Hero3D, WhatIsNext, Journey, Mentors, FAQ, Footer -- sin cambios

---

## Seccion tecnica

### DockDemo.tsx -- nuevo array de items
```text
items = [
  { icon: Home,     label: "Inicio",    scrollTo: "hero" },
  { icon: BookOpen, label: "Programa",  scrollTo: "what-is-next" },
  { icon: Users,    label: "Mentores",  scrollTo: "mentors" },
  { icon: Video,    label: "Webinars",  navigate: "/webinars" },
  { icon: Sparkles, label: "Impacto",   navigate: "/impacto" },
]
```

### Index.tsx -- eliminar bloque Webinars
Remover las lineas 58-63 (el div con id="webinars" que contiene el componente Webinars y su overlay de transicion).

