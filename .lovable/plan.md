
# 3 Mejoras rapidas de UX y UI

Basado en tus respuestas:
- **CTA principal**: Aplicar al programa
- **Problema**: Demasiados botones en el hero y demasiados items en el dock
- **Estilo**: Futurista y llamativo, pero minimalista

---

## Mejora 1: Hero simplificado -- un solo CTA dominante

**Problema actual**: 3 botones compiten por atencion (Aplica ahora, Impacto, Dudas Hablemos). El visitante no sabe que hacer primero.

**Solucion**: Jerarquia visual clara con 1 boton principal + 2 secundarios mas discretos.

- "Aplica ahora" se queda como boton grande con gradiente (variant hero) -- es el unico con color
- "Impacto" y "Dudas? Hablemos" se convierten en botones ghost/outline mas pequenos debajo, en una fila separada con texto mas chico
- Esto crea una jerarquia visual clara: accion principal arriba, secundarias abajo

```text
[ ========= APLICA AHORA ========= ]   <-- grande, gradiente, protagonista

   Impacto    |    Dudas? Hablemos     <-- links discretos tipo ghost, mas pequenos
```

**Archivos a modificar**: `src/components/Hero3D.tsx`

---

## Mejora 2: Dock reducido a lo esencial

**Problema actual**: 9 items en el dock (Inicio, Que es NEXT, Programa, Travesia, Mentores, Testimonios, Webinars, FAQ, Impacto). Demasiadas opciones genera paralisis.

**Solucion**: Reducir a 4-5 items clave agrupando conceptos:

1. **Inicio** (Home)
2. **Programa** (agrupa "Que es NEXT" + "Programa" + "Travesia")
3. **Mentores** (se queda)
4. **FAQ** (agrupa dudas generales)
5. **Impacto** (link a /impacto)

Se eliminan como items separados: "Que es NEXT", "Travesia", "Testimonios", "Webinars" (siguen existiendo en la pagina, solo no estan en el dock).

**Archivos a modificar**: `src/components/DockDemo.tsx`

---

## Mejora 3: Pulir espaciado y contraste visual

**Problema**: Algunas secciones se sienten apretadas y los separadores entre secciones son muy sutiles.

**Solucion**: Ajustes puntuales sin redisenar nada:

- **Stats del hero** (8 semanas, 100% Virtual, etc.): Agregar un borde sutil o fondo translucido (`bg-white/5 rounded-xl p-4`) para que se lean como un bloque diferenciado y no como texto suelto
- **Separadores entre secciones en Index**: Cambiar los conectores visuales actuales (lineas y glows muy sutiles) por un espaciado mas generoso (`py-24` en lugar de la superposicion negativa `-mt-16`) para que cada seccion respire mas -- estilo minimalista
- **Hero subtitle**: Aumentar ligeramente el tamano del subtitulo de `text-base sm:text-lg` a `text-lg sm:text-xl` para mejor legibilidad

**Archivos a modificar**: `src/components/Hero3D.tsx`, `src/pages/Index.tsx`

---

## Resumen de archivos a modificar

| Archivo | Cambio |
|---------|--------|
| `src/components/Hero3D.tsx` | Jerarquia de CTAs + stats con fondo + subtitulo mas grande |
| `src/components/DockDemo.tsx` | Reducir de 9 a 5 items |
| `src/pages/Index.tsx` | Espaciado entre secciones mas generoso |

Ninguna seccion se elimina ni se redisena. Son ajustes quirurgicos de jerarquia, densidad y contraste.
