# Servia · decisiones de diseño y arquitectura

Proyecto nuevo e independiente de Gestia. Toma de Gestia los patrones técnicos (sitio estático, JS sin dependencias, datos en el navegador, PWA) y no comparte código de negocio.

## Estructura
- `index.html`: carga los módulos en orden.
- `core.js`: utilidades, formatos de moneda y fecha, estado, guardado y reglas de dominio (totales, saldos, estados).
- `sample.js`: datos de demostración ficticios.
- `ui.js`: modales, formularios con validación, adjuntos de fotos y alertas.
- `views.js`: pantallas, detalles con solapas, gráficos SVG, paginado y `render()`.
- `app.js`: acciones de los botones (`data-a`), eventos e inicio.
- `styles.css`, `sw.js`, `manifest.webmanifest`, iconos: estilo y PWA.

## Datos
Todo se guarda en `localStorage` (clave `servia_v1`) como un solo objeto. «Restablecer demo» vuelve a cargar los datos de ejemplo. Para varios usuarios haría falta un servidor y una base de datos; las funciones `save()` y `load()` son el punto a reemplazar.

## Reglas de consistencia
- Los materiales de una orden descuentan stock y registran el movimiento; al quitarlos o cancelar la orden vuelven al inventario.
- No se usa más stock del disponible.
- Solo se cobran órdenes finalizadas y nunca por encima del saldo. Los cobros se anulan, no se borran.
- No se finaliza sin técnico y solución. No se reabre una orden con cobros.
- Clientes, equipos y técnicos se dan de baja de forma lógica y solo sin órdenes abiertas.
- Se evitan duplicados de cliente, técnico, código de repuesto y serie de equipo.

## Interfaz
Barra lateral oscura, contenido claro, acento violeta. Cada pantalla entra en una sola vista: los listados se paginan según el alto de la ventana y los detalles usan solapas. Los indicadores del panel son botones que abren la lista filtrada.
