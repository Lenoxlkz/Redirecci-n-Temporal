import { MaintenanceStage, ServerFormat, SitePreset } from '../types/maintenance';

export const MAINTENANCE_STAGES: readonly MaintenanceStage[] = [
  {
    id: 'prepare',
    stepNumber: '01',
    japaneseTag: '準備 · RESPALDO',
    title: 'Respaldo y pausa controlada',
    description:
      'Se detienen nuevas escrituras y se asegura una copia íntegra de la configuración y los datos antes de intervenir.',
  },
  {
    id: 'deploy',
    stepNumber: '02',
    japaneseTag: '更新 · DESPLIEGUE',
    title: 'Aplicación de actualizaciones',
    description:
      'Se instalan los nuevos módulos, correcciones de código y ajustes de infraestructura en el entorno principal.',
  },
  {
    id: 'verify',
    stepNumber: '03',
    japaneseTag: '検証 · PRUEBAS',
    title: 'Pruebas de integridad',
    description:
      'Validamos rutas, tiempos de respuesta y estabilidad general para confirmar que todo opere sin errores.',
  },
  {
    id: 'restore',
    stepNumber: '04',
    japaneseTag: '復旧 · RETORNO',
    title: 'Restablecimiento del acceso',
    description:
      'Se retira la redirección temporal 302 y el sitio vuelve a atender tráfico normal en su dirección habitual.',
  },
];

export const REASSURANCE_FACTS: readonly {
  title: string;
  summary: string;
}[] = [
  {
    title: 'Redirección estrictamente temporal (HTTP 302)',
    summary:
      'Tu navegador ni los buscadores reemplazan la dirección original. En cuanto terminemos, la URL de siempre volverá a cargar con normalidad.',
  },
  {
    title: 'Tus datos y cuenta permanecen intactos',
    summary:
      'Esta página funciona únicamente como punto de espera mientras se completan las actualizaciones técnicas; no almacena sesiones ni formularios.',
  },
  {
    title: 'Vuelve a intentar en unos minutos',
    summary:
      'Puedes usar el botón de reintento o volver a tu marcador original una vez concluida la ventana de mantenimiento.',
  },
];

export const SERVER_FORMAT_OPTIONS: readonly {
  id: ServerFormat;
  label: string;
}[] = [
  { id: 'nginx', label: 'Nginx' },
  { id: 'cloudflare', label: 'Cloudflare' },
  { id: 'apache', label: 'Apache' },
  { id: 'vercel', label: 'Vercel' },
  { id: 'netlify', label: 'Netlify' },
  { id: 'html', label: 'HTML' },
];

export const SAMPLE_SITE_PRESETS: readonly SitePreset[] = [
  {
    label: 'Tienda Neo-Akira',
    site: 'tienda-akira.com',
    returnUrl: 'https://tienda-akira.com',
    phase: 'deploy',
    eta: '25m',
    reason:
      'Estamos actualizando el catálogo y el procesador de pagos. Volvemos en unos minutos sin afectar tus pedidos.',
  },
  {
    label: 'Portal Clientes',
    site: 'portal.kurostudio.dev',
    returnUrl: 'https://portal.kurostudio.dev',
    phase: 'verify',
    eta: '15m',
    reason:
      'Ejecutando pruebas finales tras la migración de base de datos y certificados de seguridad.',
  },
  {
    label: 'App en Pruebas',
    site: 'beta.nexus-lab.io',
    returnUrl: 'https://beta.nexus-lab.io',
    phase: 'prepare',
    eta: '1h',
    reason:
      'Realizando pruebas controladas de una nueva versión. El acceso regresará automáticamente al concluir.',
  },
];
