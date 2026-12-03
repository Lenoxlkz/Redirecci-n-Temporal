import { MangaPanelMeta, MaintenanceNoticeItem } from '../types/maintenance';

export const HERO_COPY = {
  stampCode: 'HTTP 302 · REDIRECCIÓN TEMPORAL',
  stampJapanese: 'メンテナンス中 · En mantenimiento',
  title: 'Este sitio está en mantenimiento temporal',
  subtitle:
    'Estamos aplicando actualizaciones técnicas y ajustes de rendimiento. El servicio volverá a estar disponible en cuanto finalice la intervención.',
  retryLabel: 'Reintentar acceso',
} as const;

export const ESSENTIAL_ITEMS: readonly MaintenanceNoticeItem[] = [
  {
    number: '01',
    title: 'Aplicación de actualizaciones',
    description:
      'Se instalan los nuevos módulos, correcciones de código y ajustes de infraestructura en el entorno principal.',
  },
  {
    number: '02',
    title: 'Vuelve a intentar en unos minutos',
    description:
      'Puedes usar el botón de reintento o volver a tu marcador original una vez concluida la ventana de mantenimiento.',
  },
];

export const LEFT_MANGA_PANEL: MangaPanelMeta = {
  headerLeft: 'LÁMINA 01 · INTERVENCIÓN TÉCNICA',
  headerRight: '第302話',
  captionTitle: '更新 · DESPLIEGUE',
  captionBody:
    'Se instalan los nuevos módulos, correcciones de código y ajustes de infraestructura en el entorno principal.',
  imageAlt:
    'Ilustración estilo manga cyberpunk de ingenieros actualizando un servidor bajo la lluvia',
};

export const RIGHT_MANGA_PANEL: MangaPanelMeta = {
  headerLeft: 'PROTOCOLO HTTP 302',
  headerRight: 'FOUND · TEMPORAL',
  captionTitle: 'SIN CACHÉ PERMANENTE · RUTA PRESERVADA',
  captionBody:
    'La respuesta 302 indica al navegador que el destino habitual volverá a estar activo en cuanto concluyan las pruebas.',
  imageAlt:
    'Ilustración manga de mano cibernética conectando un cable amarillo de alta tensión a un terminal de servidor',
};
