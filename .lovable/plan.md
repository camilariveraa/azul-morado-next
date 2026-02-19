

# Mejora del flujo principal (UX) de la app

## Analisis del flujo actual

Hoy un visitante en tu homepage recorre **9 secciones** antes de llegar al footer:

```text
Hero --> Que es NEXT --> Programa --> Travesia --> Mentores --> Testimonios --> Webinars --> FAQ --> Footer
```

**Problemas detectados:**

1. **3 secciones explican lo mismo** (Que es NEXT, Programa, Travesia) -- el visitante se pierde en detalles antes de convencerse
2. **0 CTAs intermedios** -- hay un CTA en el hero y otro al final. Si alguien scrollea 5 secciones y esta convencido, no tiene donde hacer click hasta llegar abajo
3. **El Footer tiene un Typeform distinto** al del Hero -- hay que unificar
4. **Demasiado scroll** para llegar a la prueba social (testimonios estan en la seccion 6 de 9)

---

## Flujo propuesto: 5 pasos claros

La logica es: **Enganchar --> Explicar --> Probar --> Resolver dudas --> Convertir**

```text
PASO 1: Hero (enganchar + CTA principal)
   |
PASO 2: Que es NEXT + Programa (explicar -- consolidado en 1 seccion)
   |
PASO 3: Mentores + Testimonios (prueba social)
   |
   --- CTA intermedio: "Aplica ahora" ---
   |
PASO 4: Webinars + FAQ (resolver dudas restantes)
   |
PASO 5: Footer (ultimo CTA unificado)
```

---

## Cambios concretos

### 1. Consolidar "Que es NEXT" + "Programa" + "Travesia" en 2 secciones

**Eliminar la seccion "Programa diseñado para ti" (ProgramCards)** porque repite contenido que ya esta en "Que es NEXT" (los 4 feature cards ya cubren IA, emprendimiento, comunidad). La Travesia (timeline de 8 semanas) se queda como segunda seccion del programa porque aporta informacion concreta y diferente.

**Resultado**: 3 secciones del programa pasan a ser 2.

**Archivos a modificar**: `src/pages/Index.tsx` (eliminar ProgramCards del layout)

### 2. Subir Testimonios mas arriba + agregar CTA intermedio

Mover testimonios justo despues de Mentores para que la prueba social este mas cerca del principio. Agregar un **CTA intermedio simple** entre la prueba social y los webinars -- una franja centrada con el boton "Aplica ahora" que lleva al mismo Typeform del hero.

**Resultado**: El visitante convencido puede aplicar sin scrollear hasta el footer.

**Archivos a modificar**: `src/pages/Index.tsx` (reordenar secciones + agregar componente CTA intermedio)

**Archivo nuevo**: `src/components/MidPageCTA.tsx` (componente simple: titulo + boton)

### 3. Unificar el link de Typeform en el Footer

El footer actualmente apunta a `CEZ0xq1V` (formulario diferente). Cambiarlo al mismo link del hero (`CZJGX4NT`) y simplificar a un solo boton "Aplica ahora" en lugar de dos botones grandes.

Mantener "Habla con el equipo" como link secundario mas discreto (similar a lo que hicimos en el hero).

**Archivos a modificar**: `src/components/Footer.tsx`

### 4. Resultado final del orden de secciones

| # | Seccion | Proposito |
|---|---------|-----------|
| 1 | Hero | Enganchar + CTA principal |
| 2 | Que es NEXT (con video) | Explicar el programa |
| 3 | Travesia (timeline) | Detallar semana a semana |
| 4 | Mentores | Prueba social - quienes enseñan |
| 5 | Testimonios | Prueba social - resultados reales |
| 6 | **CTA intermedio** (nuevo) | Conversion a mitad de pagina |
| 7 | Webinars | Contenido que genera confianza |
| 8 | FAQ | Resolver objeciones |
| 9 | Footer | CTA final unificado |

---

## Que sobra y que falta

**Sobra:**
- La seccion **ProgramCards** ("Programa diseñado para ti") -- es redundante con "Que es NEXT" que ya tiene los 4 pilares

**No falta ninguna pantalla** -- las 2 paginas actuales (Index e Impacto) cubren bien los dos flujos: el visitante que quiere aplicar (Index) y el que quiere entender el impacto social (Impacto, accesible desde el dock)

---

## Resumen de archivos a modificar

| Archivo | Cambio |
|---------|--------|
| `src/pages/Index.tsx` | Eliminar ProgramCards, reordenar secciones, agregar MidPageCTA |
| `src/components/MidPageCTA.tsx` | Nuevo: franja simple con CTA "Aplica ahora" |
| `src/components/Footer.tsx` | Unificar Typeform link, simplificar a 1 CTA principal + 1 secundario |

No se toca ninguna seccion internamente (ni Hero, ni Mentores, ni FAQ, etc). Solo se cambia el orden y se agrega 1 componente nuevo.
