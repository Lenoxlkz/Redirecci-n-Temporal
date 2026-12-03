# Redirección 302 · Mantenimiento

Página central única de **redirección temporal HTTP 302** para apuntar cualquiera de tus sitios durante tareas de mantenimiento sin exponer nombres de dominio específicos.

## Cómo usarla en tus servidores

Apunta la regla `302` de cualquier dominio directamente a la URL pública de este repositorio en GitHub Pages:

```nginx
location / {
    return 302 https://tu-usuario.github.io/Redirecci-n-Temporal/;
}
```

## Despliegue en GitHub Pages

1. Sube el proyecto a la rama `main`.
2. En **Settings → Pages**, selecciona **Source: GitHub Actions**.
3. El flujo `.github/workflows/deploy.yml` instala dependencias automáticamente (con o sin `package-lock.json`), compila `dist/` y publica la página.
