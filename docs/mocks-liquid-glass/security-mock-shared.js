/* global window, document */
window.SECUREFLOW_SECURITY_MOCK = {
  copy: {
    es: {
      nav: ['Productos', 'Seguridad', 'FAQ', 'Solicitar acceso'],
      eyebrow: 'SEGURIDAD POR DISEÑO',
      title: 'Tus datos, siempre bajo control.',
      subtitle: 'Arquitectura orientada a procesar archivos sensibles con trazabilidad verificable y control de acceso granular.',
      badge: 'ARQUITECTURA ZERO-TRUST',
      cta: 'Solicitar acceso de evaluación',
      pillars: [
        {
          id: 'confidentiality',
          icon: 'lock',
          tag: '01 · AISLAMIENTO',
          title: 'Confidencialidad',
          description: 'Procesamiento orientado a proteger información sensible.',
          detail: 'Flujos ejecutados bajo control estricto por producto y usuario, minimizando la exposición de documentos originales.',
          metric: 'Acceso por whitelist',
          rgb: '55, 239, 255',
        },
        {
          id: 'integrity',
          icon: 'shield',
          tag: '02 · VERIFICACIÓN',
          title: 'Integridad',
          description: 'Resultados trazables, verificables y reproducibles.',
          detail: 'Cada transformación conserva correspondencia clara con el origen para auditar salidas en entornos corporativos.',
          metric: 'Salida determinista',
          rgb: '31, 157, 255',
        },
        {
          id: 'compliance',
          icon: 'users',
          tag: '03 · GOBERNANZA',
          title: 'Cumplimiento',
          description: 'Herramientas diseñadas para flujos documentales y de datos controlados.',
          detail: 'Permisos separados por aplicación o pack sin prometer almacenamiento común inexistente.',
          metric: 'Flujos auditables',
          rgb: '138, 125, 255',
        },
      ],
    },
    en: {
      nav: ['Products', 'Security', 'FAQ', 'Request access'],
      eyebrow: 'SECURITY BY DESIGN',
      title: 'Your data, always under control.',
      subtitle: 'Architecture built to process sensitive files with verifiable traceability and granular access control.',
      badge: 'ZERO-TRUST ARCHITECTURE',
      cta: 'Request evaluation access',
      pillars: [
        {
          id: 'confidentiality',
          icon: 'lock',
          tag: '01 · ISOLATION',
          title: 'Confidentiality',
          description: 'Processing designed to protect sensitive information.',
          detail: 'Workflows operate under strict per-user and per-product boundaries, minimising exposure of original documents.',
          metric: 'Whitelist gated',
          rgb: '55, 239, 255',
        },
        {
          id: 'integrity',
          icon: 'shield',
          tag: '02 · VERIFICATION',
          title: 'Integrity',
          description: 'Traceable, verifiable and reproducible results.',
          detail: 'Every transformation preserves clear traceability to the source for corporate verification and audit.',
          metric: 'Deterministic output',
          rgb: '31, 157, 255',
        },
        {
          id: 'compliance',
          icon: 'users',
          tag: '03 · GOVERNANCE',
          title: 'Compliance',
          description: 'Tools designed for controlled document and data workflows.',
          detail: 'Per-application or pack permissions without claiming shared storage where none exists.',
          metric: 'Controlled workflows',
          rgb: '138, 125, 255',
        },
      ],
    },
  },
  icons: {
    lock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-3.5 7-10V5.5L12 3 5 5.5V11c0 6.5 7 10 7 10z"/><path d="m9.5 12 1.8 1.8 3.6-3.8"/></svg>',
    users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.75"/></svg>',
  },
  applyTheme(theme) {
    const prefix = window.location.protocol === 'file:' ? './assets/' : '/docs/mocks-liquid-glass/assets/';
    const brandSrc = window.location.protocol === 'file:' ? '../../public/assets/brand/anclora-secureflow.png' : '/assets/brand/anclora-secureflow.png';
    document.documentElement.dataset.theme = theme;
    const bgUrl = `${prefix}security-bg-${theme}.png`;
    document.documentElement.style.setProperty('--security-bg-image', `url('${bgUrl}')`);
    const logo = document.getElementById('brand-logo-img');
    if (logo && !logo.dataset.bound) {
      logo.dataset.bound = '1';
      logo.src = brandSrc;
    }
    return bgUrl;
  },
  bindPointerBezel(el) {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      const nx = (ev.clientX - r.left) / r.width - 0.5;
      const ny = (ev.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${Math.min(0, -ny * 3.8).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(nx * 4.4).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '16%');
    });
  },
};
