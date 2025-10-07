# AventuraTravel — Agencia de Turismo (React + Vite + Tailwind)

## Requisitos
- Node.js 18+
- Cuenta de Netlify

## Desarrollo local
```bash
npm install
npm run dev
```
Abre http://localhost:5173

## Build
```bash
npm run build
```
Se genera la carpeta `dist/`.

## Deploy en Netlify (opción 1: Git)
1. Crea un repositorio en GitHub/GitLab/Bitbucket y sube estos archivos.
2. En Netlify: **Add new site → Import from Git**.
3. Selecciona el repo.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

## Deploy en Netlify (opción 2: Drag & Drop)
1. Ejecuta `npm run build`.
2. Arrastra la carpeta `dist/` a https://app.netlify.com/drop

## Variables opcionales
- Configura dominio personalizado desde el panel de Netlify.
- Activa HTTPS automático.
