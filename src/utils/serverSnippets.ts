import { ServerFormat, ServerSnippetResult } from '../types/maintenance';

export function generateServerSnippet(
  format: ServerFormat,
  destinationUrl: string,
  siteDomain: string = 'mi-sitio.com'
): ServerSnippetResult {
  const cleanSite = siteDomain.trim() || 'mi-sitio.com';
  const safeDest = destinationUrl.trim() || 'https://tu-usuario.github.io/mantenimiento-302/';

  switch (format) {
    case 'nginx':
      return {
        title: 'Nginx (Bloque Server)',
        filename: '/etc/nginx/sites-available/mantenimiento.conf',
        note: 'Usa return 302 (temporal) para que los navegadores y buscadores no guarden en caché la redirección.',
        code: `server {
    listen 80;
    server_name ${cleanSite};

    # Redirección temporal HTTP 302 durante pruebas o actualizaciones
    location / {
        return 302 ${safeDest};
    }
}`,
      };

    case 'cloudflare':
      return {
        title: 'Cloudflare Worker',
        filename: 'worker-maintenance-302.js',
        note: 'Activa o desactiva la ruta en el panel de Cloudflare Workers sin tocar tu servidor de origen.',
        code: `export default {
  async fetch() {
    return Response.redirect(
      "${safeDest}",
      302
    );
  },
};`,
      };

    case 'apache':
      return {
        title: 'Apache (.htaccess)',
        filename: '.htaccess',
        note: 'La bandera R=302 garantiza una redirección temporal y L detiene el procesamiento de reglas posteriores.',
        code: `RewriteEngine On
RewriteCond %{REQUEST_URI} !^/healthcheck$
RewriteRule ^ ${safeDest} [R=302,L]`,
      };

    case 'vercel':
      return {
        title: 'Vercel (vercel.json)',
        filename: 'vercel.json',
        note: 'Usa permanent: false para emitir exactamente un código de estado HTTP 302/307 temporal.',
        code: `{
  "redirects": [
    {
      "source": "/(.*)",
      "destination": "${safeDest}",
      "permanent": false
    }
  ]
}`,
      };

    case 'netlify':
      return {
        title: 'Netlify (_redirects)',
        filename: 'public/_redirects',
        note: 'El sufijo 302! fuerza la redirección temporal incluso si existe un archivo estático en esa ruta.',
        code: `/*  ${safeDest}  302!`,
      };

    case 'html':
      return {
        title: 'Respaldo HTML estático',
        filename: 'index.html (en el sitio en pruebas)',
        note: 'Solo cuando no tienes acceso a reglas del servidor. En producción se recomienda siempre HTTP 302 real.',
        code: `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0;url=${safeDest}" />
  <title>Sitio en mantenimiento</title>
</head>
<body>
  <script>window.location.replace("${safeDest}");</script>
</body>
</html>`,
      };
  }
}
