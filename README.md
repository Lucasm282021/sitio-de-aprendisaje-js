# Proyecto: Curso Interactivo de JavaScript (JS Academy) v1.0

Este proyecto es una plataforma web educativa interactiva diseñada para enseñar JavaScript desde cero hasta un nivel junior, usando un enfoque práctico sin necesidad de instalar herramientas externas, todo ejecutado desde el propio navegador.

## ✅ Metas Alcanzadas (Completado)
- **Estructura Single Page Application (SPA):** Navegación fluida sin recargar la página.
- **Interfaz Moderna y Responsiva:** Diseño visual atractivo usando CSS moderno (Glassmorphism, Flexbox).
- **Consola Interactiva Simulada:** Se ha interceptado la función `console.log` nativa para que los resultados del código de las lecciones se muestren directamente en la interfaz.
- **Editor de Código Interactivo con Retos:** Implementado un `<textarea>` oscuro estilo terminal donde el alumno puede escribir libremente. Se incluyó un validador en segundo plano por cada lección para forzar a aplicar obligatoriamente lo aprendido (Buenas Prácticas) antes de habilitar el avance a la próxima lección.
- **Didáctica para Principiantes absolutos:** Todas las lecciones han sido enriquecidas profundamente con explicaciones paso a paso de la sintaxis y cuentan con un **Glosario del Principiante** para interiorizar los términos técnicos (Scope, DOM, String, etc).
- **Examen Final Dinámico y Aleatorio:** Un módulo inteligente que rastrea todas las lecciones existentes, extrae su banco de preguntas (`quiz`) en formato JSON, mezcla las opciones y construye un cuestionario aleatorio de 5 preguntas cada vez que se ingresa, autocalculando la nota del estudiante.
- **Botón de Copiado Rápido:** Para portar el código fácilmente a editores locales.
- **Barra de Progreso y Navegación:** Sistema para medir el porcentaje de avance del alumno y marcar los temas completados.
- **Temario Base Actualizado:**
  1. Inicios (¡Bienvenido a JavaScript!)
  2. Preparando tu Entorno Local (IDE)
  3. Variables y su Alcance (Scope)
  4. Tipos de Datos
  5. Condicionales (If / Else)
  6. El Bucle While (Mientras)
  7. El Bucle Do...While
  8. El Bucle For (Para)
  9. Iterando Objetos: For...in
  10. Iterando Listas: For...of
  11. Domando Bucles Anidados: Labels (Etiquetas)
  12. Funciones (Creando comandos)
  13. Arreglos (Arrays)
  14. Objetos y JSON (Diccionarios de la vida real)
  15. Funciones Avanzadas (Flechas, This y Closures)
  16. Magia ES6+ (Descubriendo el Futuro)
  17. Manipulando la Página (DOM)
  18. Eventos DOM (Escuchando Interacciones)
  19. Asincronía y APIs (El tiempo y Fetch)
  20. Proyecto Práctico Integrador
  21. Prueba tus Conocimientos (Examen Final)

## 📌 Tareas Pendientes (Para Futuras Mejoras)

### 📈 Expansión Curricular: Nivel Junior (Segunda Temporada)
- [x] **Módulo de Objetos Profundos:** Creación, lectura y métodos avanzados de Objetos literales (`{}`) y `JSON`.
- [x] **Módulo de Funciones Avanzadas:** Funciones Flecha (Arrow Functions `=>`), el contexto de `this` y Clousures.
- [x] **Módulo de Eventos DOM:** Atrapar interacciones del usuario como clics (`addEventListener`) y manipulación avanzada.
- [x] **Módulo de Magia ES6+:** Sintaxis moderna con Desestructuración, Operadores Spread/Rest y Módulos (`import/export`).
- [x] **Módulo de Asincronía:** Entendiendo el Event Loop, Promesas (`.then()`), y peticiones a servidores usando `async/await` (Fetch API).

### 🛠️ Mejoras de Plataforma y UX
- [ ] **Persistencia de Datos:** Guardar el progreso del usuario y lecciones completadas usando `localStorage` para no perder el avance al refrescar.
- [ ] **Modo Oscuro / Claro:** Agregar un botón (switch) para permitir la alternancia entre temas visuales en la interfaz.
- [ ] **Accesibilidad (a11y):** Revisar estructura semántica del HTML (ARIA) para navegación por tabuladores y lectores de pantalla.

---
*Nota: Este archivo sirve como punto de guardado (Changelog) para no perder el hilo del desarrollo entre sesiones.*
