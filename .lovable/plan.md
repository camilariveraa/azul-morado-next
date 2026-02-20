

# 3 Mejoras rapidas de UX y UI

Basado en tus respuestas: el CTA sigue siendo "Aplica ahora", hay demasiados items en el dock y contenido repetitivo, y quieres mantener el estilo actual pero mas pulido.

---

## Mejora 1: Simplificar el Dock de navegacion (9 items a 5)

**Problema:** 9 items en el dock causa paralisis de decision. Ademas, "Que es NEXT?", "Programa", "Travesia" y "Testimonios" son granulares y confusos para un papa que llega por primera vez.

**Solucion:** Reducir a 5 items claros:

| Antes (9 items) | Despues (5 items) |
|---|---|
| Inicio | Inicio |
| Que es NEXT? | Programa (agrupa What is Next + ProgramCards + Journey) |
| Programa | Mentores |
| Travesia | FAQ |
| Mentores | Impacto |
| Testimonios | *(eliminado)* |
| Webinars | *(eliminado)* |
| FAQ | |
| Impacto | |

**Archivo:** `src/components/DockDemo.tsx` -- reducir el array `items` de 9 a 5 entradas.

---

## Mejora 2: Eliminar la seccion Testimonios de la pagina principal

**Problema:** Los testimonios actuales son texto generico sin foto ni datos verificables. No agregan credibilidad real y alargan la pagina innecesariamente. El contenido es similar a lo que ya dice la seccion "Que es NEXT?" y los mentores.

**Solucion:** Remover `TestimonialsSlider` del flujo principal. Esto acorta el scroll, reduce la fatiga y deja que las secciones de mayor valor (Mentores, Webinars, FAQ) respiren mejor.

**Archivo:** `src/pages/Index.tsx` -- eliminar el bloque que renderiza `<TestimonialsSlider />` (lineas 67-69).

---

## Mejora 3: Eliminar la seccion ProgramCards (contenido redundante con WhatIsNext + Journey)

**Problema:** "ProgramCards" muestra 3 pilares (Tecnologia e IA, Validacion y MVP, Red y Mentores) que ya estan cubiertos por:
- **WhatIsNext:** lista los mismos 4 pilares (IA Aplicada, Emprendimiento, Comunidad, Compromiso Social)
- **Journey:** detalla semana por semana lo mismo

Tener las 3 secciones seguidas genera la sensacion de "informacion repetida" que mencionaste.

**Solucion:** Eliminar `ProgramCards` del flujo. "WhatIsNext" da el overview y "Journey" da el detalle. No se pierde informacion, solo redundancia.

**Archivo:** `src/pages/Index.tsx` -- eliminar el bloque que renderiza `<ProgramCards />` (lineas 46-51).

---

## Resumen de cambios por archivo

### `src/components/DockDemo.tsx`
- Reducir el array `items` de 9 a 5 items: Inicio, Programa (scroll a `what-is-next`), Mentores, FAQ, Impacto
- Eliminar imports no usados (Info, BookOpen, Map, MessageSquare, Video)

### `src/pages/Index.tsx`
- Eliminar import de `ProgramCards` y `TestimonialsSlider`
- Eliminar el bloque `<ProgramCards />` con su wrapper div
- Eliminar el bloque `<TestimonialsSlider />` con su wrapper div
- Ajustar los margenes negativos de las secciones restantes para que el flujo siga siendo fluido

### Archivos que NO se tocan
- Hero3D.tsx -- sin cambios
- Footer.tsx -- sin cambios
- WhatIsNext.tsx -- sin cambios
- Journey.tsx -- sin cambios
- Mentors.tsx -- sin cambios
- FAQ.tsx -- sin cambios
- Webinars.tsx -- sin cambios
- Ningun archivo de estilos o configuracion

---

## Seccion tecnica

### DockDemo.tsx -- nuevo array de items
```text
items = [
  { icon: Home,       label: "Inicio",    scrollTo: "hero" },
  { icon: BookOpen,   label: "Programa",  scrollTo: "what-is-next" },
  { icon: Users,      label: "Mentores",  scrollTo: "mentors" },
  { icon: HelpCircle, label: "FAQ",       scrollTo: "faq" },
  { icon: Sparkles,   label: "Impacto",   navigate: "/impacto" },
]
```

### Index.tsx -- flujo resultante
```text
Hero3D
  |
WhatIsNext (que es NEXT + pilares)
  |
Journey (semana a semana)
  |
Mentors
  |
Webinars
  |
FAQ
  |
Footer
```

De 8 secciones a 6. Menos scroll, menos redundancia, misma informacion.

