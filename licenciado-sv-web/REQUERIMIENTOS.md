# Licenciado SV — Requerimientos (ya implementados)

Aplicación web moderna y responsive para **Licenciado SV**, servicio de consulta de IA legal para El Salvador.

---

## Requerimientos

### Landing Page
- [x] **Implementado:** Diseño moderno con colores azul oscuro/azul marino.
- [x] **Implementado:** Presentación del servicio de análisis de contratos y consultas legales.
- [x] **Implementado:** Hero con gradiente (#0d2137, #1a3a5c, #143352), CTA “Iniciar consulta” y “Ver servicios”.

### Navegación
- [x] **Implementado:** Menú con secciones: **Inicio**, **Servicios**, **Consulta**, **Contacto**.
- [x] **Implementado:** Inicio y Contacto como anclas en la misma página (#servicios, #contacto).
- [x] **Implementado:** Consulta como ruta `/consulta`.
- [x] **Implementado:** Menú responsive: drawer lateral en móvil, barra en desktop.

### Formulario de Consulta (`/consulta`)
- [x] **Implementado:** Carga de archivos (PDF, Word, imágenes) — múltiples archivos, lista con nombre y tamaño, opción de eliminar.
- [x] **Implementado:** Selección de tipo de usuario: **Empleado** / **Empleador** / **Consulta General**.
- [x] **Implementado:** Selección de tipo de contrato:
  - Ámbito: **Individual** / **Colectivo**
  - Sector: **Público** / **Privado**
- [x] **Implementado:** Tipo de proyecto: **Indefinido** / **Tiempo Determinado**.
- [x] **Implementado:** Botón “Analizar contrato” que envía a `/resultados` con datos en `sessionStorage`.

### Dashboard de Análisis — resultados simulados (`/resultados`)
- [x] **Implementado:** Tipo de contrato analizado (ej. “Contrato Individual - Sector Privado”).
- [x] **Implementado:** Tipo de proyecto (Indefinido / Tiempo Determinado).
- [x] **Implementado:** Cumplimiento normativo: **art. 17-23**, **art. 268**, **art. 275**, **art. 277** del Código de Trabajo — barras de progreso y chips Cumple/Revisar.
- [x] **Implementado:** Normativa legal aplicable: Constitución, Código de Trabajo, Ley de Servicio Civil, Reglamento, convenios OIT.
- [x] **Implementado:** Análisis detallado:
  - **Beneficios** (lista con iconos)
  - **Obligaciones** (lista)
  - **Responsabilidades** (lista)
  - **Riesgos** (lista con iconos de advertencia)
- [x] **Implementado:** Métricas visuales de cumplimiento: barra de cumplimiento global (%) y barras por artículo con porcentajes.
- [x] **Implementado:** Datos simulados según selección del formulario (prototipo).

### Sección de Contacto
- [x] **Implementado:** Formulario de contacto en la landing (ancla #contacto): Nombre, Correo, Asunto, Mensaje.
- [x] **Implementado:** Botón “Enviar mensaje” (acción de envío no conectada a backend).

### Diseño
- [x] **Implementado:** Profesional, moderno, responsive.
- [x] **Implementado:** Esquema de colores azul oscuro/marino (tema MUI en `src/theme.ts`).
- [x] **Implementado:** Visualizaciones claras: `LinearProgress` para %, tarjetas, listas e iconos para métricas y datos legales.

### Nota
- **Prototipo:** Los resultados del análisis son simulados/de ejemplo (`src/data/simulatedResults.ts`), mostrando cómo funcionaría el servicio.

---

## Stack técnico

- React 18 + TypeScript
- Vite
- React Router DOM
- Material UI (MUI)

## Rutas

| Ruta         | Página        | Descripción                          |
|-------------|---------------|--------------------------------------|
| `/`         | HomePage      | Landing (Hero, Servicios, Contacto) |
| `/consulta` | ConsultaPage  | Formulario de consulta               |
| `/resultados` | ResultadosPage | Dashboard de análisis (simulado)   |

## Archivos principales

- `src/components/Layout.tsx` — Navegación (AppBar + drawer móvil).
- `src/pages/HomePage.tsx` — Landing, Servicios, Contacto.
- `src/pages/ConsultaPage.tsx` — Formulario (archivos, tipo usuario, contrato, proyecto).
- `src/pages/ResultadosPage.tsx` — Dashboard con métricas y análisis simulado.
- `src/data/simulatedResults.ts` — Datos de ejemplo del análisis.
- `src/types/consulta.ts` — Tipos del formulario y del resultado.
- `src/theme.ts` — Tema azul oscuro/marino.
