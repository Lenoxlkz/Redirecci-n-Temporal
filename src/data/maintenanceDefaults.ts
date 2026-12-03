import { MaintenanceStage } from '../types/maintenance';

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
