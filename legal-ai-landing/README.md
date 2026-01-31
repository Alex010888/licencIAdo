# LicenciadoSV - Landing Page

Landing page para promocionar **LicenciadoSV**, un SaaS que ofrece:

- **Análisis de contratos**: revisión de cláusulas, riesgos y recomendaciones
- **Trámites legales paso a paso**: guías y requisitos
- **Consultas en lenguaje natural**: chatbot para preguntas legales

## Stack

- React 18 + TypeScript
- Vite
- TanStack Query (React Query)
- React Router DOM
- Material UI (MUI)

## Requisitos

- Node.js 18+
- npm, yarn o pnpm

## Instalación

```bash
cd legal-ai-landing
npm install
```

## Repositorio Git

El proyecto está preparado para usar Git. Si aún no has inicializado el repositorio en esta carpeta:

```bash
cd legal-ai-landing
git init
git add .
git commit -m "chore: boilerplate landing LicenciadoSV"
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en el navegador.

## Build

```bash
npm run build
```

Los archivos se generan en `dist/`.

## Preview de producción

```bash
npm run preview
```

## Estructura del proyecto

```
legal-ai-landing/
├── public/
├── src/
│   ├── pages/
│   │   └── LandingPage.tsx
│   ├── theme.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

Este proyecto es solo la landing de promoción del producto; no incluye la implementación de LicenciadoSV ni del chatbot.
