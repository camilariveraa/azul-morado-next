
## Plan: Arreglar el fondo de gradiente líquido animado en la página de Webinars

### Diagnóstico del Problema

El fondo animado (`LiquidGradientBackground`) no se muestra porque:

1. **Problema de inicialización con dimensiones 0**: El componente Three.js obtiene las dimensiones del contenedor (`container.clientWidth`, `container.clientHeight`) en el momento del montaje. Si estas son 0, el canvas se crea invisible.

2. **Problema de timing**: El `div` contenedor tiene `position: absolute`, y aunque el padre tiene `position: relative`, las dimensiones pueden no estar calculadas cuando el `useEffect` se ejecuta.

3. **Falta de verificación de dimensiones**: El componente no verifica si las dimensiones son válidas antes de inicializar Three.js.

---

### Solución Propuesta

#### Paso 1: Modificar el componente `LiquidGradientBackground`

Se agregarán las siguientes mejoras al componente:

1. **Verificación de dimensiones antes de inicializar**: Verificar que el contenedor tenga dimensiones válidas (> 0) antes de crear el renderer.

2. **Usar ResizeObserver para detectar cuando el contenedor tiene dimensiones**: En lugar de depender únicamente del montaje inicial, observar cambios en las dimensiones del contenedor.

3. **Reintentar la inicialización si las dimensiones son 0**: Usar un pequeño delay o esperar al siguiente frame si las dimensiones iniciales son 0.

**Cambios específicos en `src/components/ui/liquid-gradient-background.tsx`**:

```typescript
useEffect(() => {
  const container = containerRef.current;
  if (!container) return;

  // Función para inicializar cuando las dimensiones son válidas
  const initializeApp = () => {
    if (container.clientWidth === 0 || container.clientHeight === 0) {
      return false;
    }
    if (appRef.current) appRef.current.cleanup();
    appRef.current = new App(container, color1, color2, speed, intensity);
    return true;
  };

  // Intentar inicializar inmediatamente
  if (!initializeApp()) {
    // Si falla, usar ResizeObserver para esperar dimensiones válidas
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
          initializeApp();
          resizeObserver.disconnect();
          break;
        }
      }
    });
    resizeObserver.observe(container);
    
    return () => {
      resizeObserver.disconnect();
      if (appRef.current) appRef.current.cleanup();
    };
  }

  return () => {
    if (appRef.current) appRef.current.cleanup();
  };
}, [color1, color2, speed, intensity]);
```

#### Paso 2: Asegurar dimensiones explícitas en el contenedor

Agregar estilos inline como fallback para garantizar que el contenedor tenga dimensiones mínimas:

```tsx
return (
  <div 
    ref={containerRef} 
    className={className}
    style={{ minWidth: '100%', minHeight: '100%' }}
  />
);
```

#### Paso 3: Verificar el wrapper en Webinars.tsx

Confirmar que la sección padre tiene una altura definida. Actualmente usa padding (`py-16 sm:py-24`), lo que debería funcionar, pero se puede agregar una altura mínima si es necesario:

```tsx
<section className="relative min-h-[400px] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
```

---

### Resumen de archivos a modificar

| Archivo | Cambio |
|---------|--------|
| `src/components/ui/liquid-gradient-background.tsx` | Agregar verificación de dimensiones + ResizeObserver |
| `src/pages/Webinars.tsx` | Agregar `min-h-[400px]` al section del hero (opcional, como respaldo) |

---

### Detalles Técnicos

- **ResizeObserver**: API nativa del navegador que observa cambios en las dimensiones de un elemento. Tiene excelente soporte (97%+ global).
- **El problema de fondo oscuro**: El color de fondo que ves (`#0a0b19`) proviene de `this.scene.background = new THREE.Color(0x0a0b19)` en la clase `App`. Esto confirma que Three.js sí se inicializa, pero el canvas podría tener 0x0 píxeles.
- **Rendimiento**: ResizeObserver es muy eficiente y solo se desconectará una vez que detecte dimensiones válidas.
