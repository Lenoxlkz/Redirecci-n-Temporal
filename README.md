# Redirección 302 · Centro de Mantenimiento

Página estática unificada para recibir tráfico redirigido mediante **HTTP 302 (Redirección Temporal)** desde múltiples sitios web mientras ejecutas pruebas, despliegues o actualizaciones.

## Uso en múltiples sitios mediante parámetros URL

Apunta tus reglas `302` a la URL donde publiques este proyecto en GitHub Pages y personaliza cada sitio pasando parámetros opcionales:

- `?site=mi-tienda.com` — Nombre o dominio del sitio en mantenimiento.
- `?return=https://mi-tienda.com` — Enlace seguro (`http://` o `https://`) para el botón **Reintentar / Volver al sitio**.
- `?phase=deploy` — Etapa activa (`prepare`, `deploy`, `verify`, `restore`).
- `?eta=30m` — Ventana estimada (`25m`, `1h30m` o fecha ISO `2026-12-03T02:00:00Z`).
- `?reason=...` — Motivo directo mostrado al visitante.
- `?contact=soporte@mi-tienda.com` — Correo o URL de contacto opcional.

También puedes abrir **Configurar en mis sitios** dentro de la misma página para generar la URL completa y copiar reglas listas para **Nginx**, **Cloudflare**, **Apache**, **Vercel** o **Netlify**.

## Despliegue en GitHub Pages

1. Sube este repositorio a GitHub en la rama `main`.
2. En tu repositorio, ve a **Settings → Pages** y elige **Source: GitHub Actions**.
3. El flujo `.github/workflows/deploy.yml` compilará `dist/` con `npm run build` y lo publicará automáticamente.

## Estructura modular

- `src/types/maintenance.ts`: Contratos TypeScript para contexto y configuraciones 302.
- `src/utils/redirectContext.ts`: Lectura y sanitización segura de parámetros URL, cálculo de ETA y constructor de URLs.
- `src/utils/serverSnippets.ts`: Generador de configuraciones HTTP 302 para múltiples plataformas.
- `src/data/maintenanceDefaults.ts`: Textos base en español, etapas de mantenimiento y perfiles de prueba.
- `src/components/`: Componentes desacoplados (`TopBar`, `MangaHeroPanel`, `MaintenanceBreakdown`, `RedirectConfigDrawer`, `Footer`).
