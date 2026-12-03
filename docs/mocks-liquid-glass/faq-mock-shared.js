/* global window, document */
window.SECUREFLOW_FAQ_MOCK = {
  copy: {
    es: {
      nav: ['Productos', 'Seguridad', 'FAQ', 'Solicitar acceso'],
      eyebrow: 'PREGUNTAS FRECUENTES',
      title: 'Resolvemos tus dudas.',
      subtitle: 'Respuestas claras sobre licencias modulares, whitelist corporativa y procesamiento seguro.',
      cta: 'Solicitar acceso',
      filters: [
        { id: 'all', label: 'Todas (6)' },
        { id: 'access', label: 'Uso y Packs' },
        { id: 'security', label: 'Whitelist y Datos' },
      ],
      items: [
        {
          id: 'single-app',
          num: '01',
          group: 'access',
          tag: 'MODULARIDAD',
          badge: 'Aplicación individual',
          rgb: '55, 239, 255',
          question: '¿Puedo utilizar una sola aplicación?',
          answer: 'Sí. Cada producto puede utilizarse individualmente según el flujo que necesites resolver.',
        },
        {
          id: 'multi-pack',
          num: '02',
          group: 'access',
          tag: 'PACKS',
          badge: 'Cuenta unificada',
          rgb: '31, 157, 255',
          question: '¿Puedo contratar un pack de dos, tres o cuatro aplicaciones?',
          answer: 'Sí. Los packs conceden permisos sobre varios productos desde una misma cuenta.',
        },
        {
          id: 'whitelist',
          num: '03',
          group: 'security',
          tag: 'CONTROL DE ACCESO',
          badge: 'Permiso granular',
          rgb: '138, 125, 255',
          question: '¿Cómo funciona el acceso mediante whitelist?',
          answer: 'La whitelist se gestiona por usuario y producto. El acceso se habilita solo para las aplicaciones autorizadas.',
        },
        {
          id: 'storage',
          num: '04',
          group: 'security',
          tag: 'CUSTODIA DE ARCHIVOS',
          badge: 'Sin almacenamiento común',
          rgb: '55, 239, 255',
          question: '¿Se almacenan mis documentos?',
          answer: 'Cada aplicación define su propio flujo de procesamiento. SecureFlow no promete almacenamiento común donde no existe.',
        },
        {
          id: 'expand',
          num: '05',
          group: 'access',
          tag: 'ESCALABILIDAD',
          badge: 'Ampliación flexible',
          rgb: '31, 157, 255',
          question: '¿Puedo ampliar mi acceso más adelante?',
          answer: 'Sí. Puedes solicitar que se añadan productos o cambiar a un pack más amplio.',
        },
        {
          id: 'roadmap',
          num: '06',
          group: 'access',
          tag: 'ECOSISTEMA',
          badge: 'Misma cuenta',
          rgb: '138, 125, 255',
          question: '¿Se añadirán nuevas aplicaciones a SecureFlow?',
          answer: 'Sí. El catálogo está preparado para incorporar nuevas aplicaciones sin cambiar tu cuenta.',
        },
      ],
    },
    en: {
      nav: ['Products', 'Security', 'FAQ', 'Request access'],
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Answers, without the noise.',
      subtitle: 'Clear guidance on modular licensing, corporate whitelist permissions, and document workflows.',
      cta: 'Request access',
      filters: [
        { id: 'all', label: 'All (6)' },
        { id: 'access', label: 'Plans & Packs' },
        { id: 'security', label: 'Whitelist & Data' },
      ],
      items: [
        {
          id: 'single-app',
          num: '01',
          group: 'access',
          tag: 'MODULARITY',
          badge: 'Single product',
          rgb: '55, 239, 255',
          question: 'Can I use a single application?',
          answer: 'Yes. Each product can be used independently for the workflow you need to solve.',
        },
        {
          id: 'multi-pack',
          num: '02',
          group: 'access',
          tag: 'PACKS',
          badge: 'Unified account',
          rgb: '31, 157, 255',
          question: 'Can I purchase a pack of two, three or four applications?',
          answer: 'Yes. Packs grant access to several products from one account.',
        },
        {
          id: 'whitelist',
          num: '03',
          group: 'security',
          tag: 'ACCESS CONTROL',
          badge: 'Granular scope',
          rgb: '138, 125, 255',
          question: 'How does whitelist access work?',
          answer: 'Whitelist access is managed per user and product.',
        },
        {
          id: 'storage',
          num: '04',
          group: 'security',
          tag: 'DOCUMENT CUSTODY',
          badge: 'No shared storage claim',
          rgb: '55, 239, 255',
          question: 'Are my documents stored?',
          answer: 'Each application defines its own processing flow. SecureFlow does not promise shared storage where none exists.',
        },
        {
          id: 'expand',
          num: '05',
          group: 'access',
          tag: 'SCALING',
          badge: 'Flexible upgrade',
          rgb: '31, 157, 255',
          question: 'Can I expand my access later?',
          answer: 'Yes. Request additional products or move to a wider pack.',
        },
        {
          id: 'roadmap',
          num: '06',
          group: 'access',
          tag: 'ECOSYSTEM',
          badge: 'Same account',
          rgb: '138, 125, 255',
          question: 'Will new applications be added to SecureFlow?',
          answer: 'Yes. The catalogue is prepared for future applications without changing your account.',
        },
      ],
    },
  },
  applyTheme(theme) {
    const prefix = window.location.protocol === 'file:' ? './assets/' : '/docs/mocks-liquid-glass/assets/';
    const brandSrc = window.location.protocol === 'file:' ? '../../public/assets/brand/anclora-secureflow.png' : '/assets/brand/anclora-secureflow.png';
    document.documentElement.dataset.theme = theme;
    const bgUrl = `${prefix}faq-bg-${theme}.png`;
    document.documentElement.style.setProperty('--faq-bg-image', `url('${bgUrl}')`);
    const logo = document.getElementById('brand-logo-img');
    if (logo && !logo.dataset.bound) {
      logo.dataset.bound = '1';
      logo.src = brandSrc;
    }
    return bgUrl;
  },
  bindForwardBezel(el) {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      const nx = (ev.clientX - r.left) / r.width - 0.5;
      const ny = (ev.clientY - r.top) / r.height - 0.5;
      /* Rotación sutil centrada + empuje frontal Z (--sc / --tz en CSS), sin elevar hacia arriba */
      el.style.setProperty('--rx', `${(-ny * 2.2).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(nx * 3.0).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '50%');
    });
  },
};
