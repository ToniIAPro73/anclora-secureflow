# Informe de correcciones — Anclora SecureFlow

**Fecha:** 2026-12-08  
**Base:** `f92f45f` (`development`)  
**Alcance:** persistencia local del formulario y giro del brillo en cuatro superficies.

## Archivos modificados

- `src/components/AccessRequestForm.tsx`: controla los campos Nombre, Email, Empresa y Mensaje en el componente. Conserva la `key` de `GlassCard`; el aviso usa un indicador booleano y sigue traduciendo `t.note` al renderizar. No almacena los valores fuera del estado React.
- `src/styles.css`: anima `::before` en lugar de la tarjeta para productos y consola; define `sf-beam`; activa el giro de FAQ solo con hover/foco y conserva la opacidad de la FAQ abierta; una regla final detiene las cinco pseudo-capas con movimiento reducido.
- `src/components/AccessRequestForm.test.tsx`: prueba de regresión con Vitest, React DOM y `act`. Simula `@/components/liquid-glass` solo en esta prueba.
- `_design-review/anclora-secureflow/correcciones/`: capturas antes/después enlazadas abajo.

## Resultados antes y después

### Formulario

Antes: línea base con lint PASS, 2 tests PASS y build PASS. En navegador, tras rellenar los cuatro campos, cambiar tema o idioma los vaciaba. La nueva prueba falló primero contra ese comportamiento (`name` quedó vacío), y pasó después de controlar los campos.

Después: tras rellenar, cambiar a tema claro e inglés, y luego volver al tema oscuro, se conservaron `Alex Rivera`, `alex@example.com`, `Anclora` y `Please keep this text.`. La prueba final pasó.

| Estado | Capturas locales (PNG ignorados por `.gitignore`) |
|---|---|
| Antes, formulario vacío | `baseline-form.png` |
| Antes, campos vaciados al cambiar tema | `baseline-reset-theme.png` |
| Después, tema claro e inglés con valores conservados | `after-form-light-en.png` |
| Después, tema oscuro e inglés con valores conservados | `after-form-dark-en.png` |

### Brillo del borde

Antes, todas las pseudo-capas se mantenían en `145deg` entre muestras separadas. Producto y consola animaban la tarjeta contenedora; FAQ y acceso declaraban `sf-beam` sin definirlo.

Después, dos lecturas del `--beam-angle` computado en `::before`, con hover, dieron valores distintos en cada superficie:

| Superficie | Ángulos después | Capturas locales (PNG ignorados por `.gitignore`) |
|---|---:|---|
| `.product-card` | 145° → 157,84° | `baseline-product-beam.png` · `after-product-beam.png` |
| `.security-console-card` | 305,70° → 374,29° | `baseline-security-beam.png` · `after-security-beam.png` |
| `.faq-spotlight` | 145° → 197,51° | `baseline-faq-spotlight-beam.png` · `after-faq-spotlight-beam.png` |
| `.faq-tile` | 259,35° → 309,95° | `baseline-faq-tile-beam.png` · `after-faq-tile-beam.png` |
| `.access-shell` | 145° → 194,99° | `baseline-access-beam.png` · `after-access-beam.png` |

Las capturas de brillo antes/después usan el mismo tema oscuro e idioma español; los ángulos se leyeron del estilo computado del navegador. Los PNG se conservan en esta carpeta local, excluidos del commit por `.gitignore`.

La ficha FAQ abierta sin hover ni foco conserva opacidad `0.9` y tiene `animation: none`. Con `prefers-reduced-motion: reduce`, el `animation` computado de `::before` es `none` para las cinco capas (producto, consola, spotlight, ficha y acceso). Revisé tema claro y oscuro. `anclora-visual-qa check` pasó y el navegador no registró errores.

## Línea base y verificación final

| Comando | Antes | Después |
|---|---|---|
| `npm run lint` | PASS | PASS |
| `npm test` | 1 archivo, 2 tests PASS | 2 archivos, 3 tests PASS |
| `npm run build` | PASS | PASS |
| `anclora-visual-qa check` | Reproducción en Chrome | PASS sobre `vite preview` |

Bundle de la línea base: CSS 105,88 kB (19,33 gzip); `index` JS 536,98 kB (180,29 gzip); `sheet-presentation` 38,52 kB (13,89 gzip); `announce` 0,72 kB (0,45 gzip); HTML 0,95 kB (0,42 gzip). Después: CSS 106,14 kB (19,33 gzip) e `index` JS 537,22 kB (180,35 gzip); los demás chunks no cambiaron. El build ya advertía antes que el chunk principal supera 500 kB minificados; queda registrado y sin cambios por el alcance solicitado.

## No verificado y otros hallazgos

- No verifiqué GPU real, Safari, Firefox ni móvil físico.
- La advertencia preexistente del chunk principal >500 kB sigue presente; no la corregí.

No se modificaron `src/components/liquid-glass/`, `accessRequestService.ts`, dependencias ni `package-lock.json`. Sin commit, push, promoción ni despliegue.
