# Licenciado SV

Aplicación web prototipo para **Licenciado SV**, servicio de consulta de IA legal para El Salvador.

## Características

- **Landing**: Diseño moderno con colores azul oscuro/marino. Presentación del servicio de análisis de contratos y consultas legales.
- **Navegación**: Menú con secciones Inicio, Servicios, Consulta, Contacto.
- **Formulario de Consulta**:
  - Carga de archivos (PDF, Word, imágenes)
  - Tipo de usuario: Empleado / Empleador / Consulta General
  - Ámbito del contrato: Individual / Colectivo
  - Sector del contrato: Público / Privado
  - Tipo de proyecto: Indefinido / Tiempo Determinado
- **Dashboard de Análisis (simulado)**:
  - Tipo de contrato analizado y tipo de proyecto
  - Cumplimiento normativo (art. 17-23, 268, 275, 277 Código de Trabajo) con barras de progreso
  - Normativa legal aplicable (Constitución, Código de Trabajo, Ley de Servicio Civil, etc.)
  - Análisis detallado: Beneficios, Obligaciones, Responsabilidades, Riesgos
  - Métricas visuales de cumplimiento (%)
- **Contacto**: Formulario de contacto en la sección correspondiente.

**Nota:** Es un prototipo. Los resultados del análisis son simulados/de ejemplo.

## Stack

- React 18 + TypeScript
- Vite
- React Router DOM
- Material UI (MUI)

## Requisitos

- Node.js 18+
- npm, yarn o pnpm

## Instalación

```bash
cd licenciado-sv-web
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

## Repositorio Git

Para inicializar un nuevo repositorio en esta carpeta:

```bash
cd licenciado-sv-web
git init
git add .
git commit -m "chore: prototipo Licenciado SV - consulta legal El Salvador"
```

## Estructura

```
licenciado-sv-web/
├── public/
├── src/
│   ├── components/
│   │   └── Layout.tsx       # Navegación (Inicio, Servicios, Consulta, Contacto)
│   ├── data/
│   │   └── simulatedResults.ts  # Resultados de análisis simulados
│   ├── pages/
│   │   ├── HomePage.tsx     # Landing (Hero, Servicios, Contacto)
│   │   ├── ConsultaPage.tsx # Formulario de consulta
│   │   └── ResultadosPage.tsx # Dashboard de análisis
│   ├── types/
│   │   └── consulta.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── theme.ts             # Tema azul oscuro/marino
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
