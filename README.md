# Redirección 302 · Mantenimiento

Página estática directa para usar como destino de **redirección temporal HTTP 302** en múltiples dominios mientras realizas pruebas o actualizaciones.

## Uso con múltiples dominios (parámetros opcionales)

Apunta tu regla `302` hacia la URL publicada en GitHub Pages. Sin parámetros muestra un aviso unificado general; si agregas parámetros por dominio, personaliza automáticamente el sitio, retorno y ventana estimada:

- `?site=mi-tienda.com` — Nombre o dominio del sitio en mantenimiento.
- `?return=https://mi-tienda.com` — URL segura (`http://` o `https://`) para el botón de reintento.
- `?phase=deploy` — Etapa activa (`prepare`, `deploy`, `verify`, `restore`).
- `?eta=30m` — Tiempo estimado (`25m`, `1h30m` o fecha ISO).
- `?reason=...` — Mensaje personalizado para el visitante.
- `?contact=soporte@mi-tienda.com` — Correo o enlace de contacto opcional.

Ejemplo en Nginx:

```nginx
location / {
    return 302 https://tu-usuario.github.io/Redirecci-n-Temporal/?site=mi-tienda.com&return=https://mi-tienda.com&eta=30m;
}
```

## Despliegue en GitHub Pages

1. Sube el proyecto a la rama `main`.
2. En **Settings → Pages**, selecciona **Source: GitHub Actions**.
3. El flujo `.github/workflows/deploy.yml` instala dependencias (con o sin `package-lock.json`), compila `dist/` con `npm run build` y publica automáticamente.
