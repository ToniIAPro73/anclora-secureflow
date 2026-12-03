/* global window, document */
window.SECUREFLOW_ACCESS_MOCK = {
  copy: {
    es: {
      nav: ['Productos', 'Seguridad', 'FAQ', 'Solicitar acceso'],
      eyebrow: 'ÚNETE A LA LISTA DE ACCESO ANTICIPADO',
      title: 'Prepara tu flujo de datos con más seguridad.',
      body: 'Solicita acceso a una aplicación concreta o a un pack de SecureFlow.',
      name: 'Nombre',
      namePh: 'Tu nombre o responsable',
      email: 'Email',
      emailPh: 'nombre@empresa.com',
      company: 'Empresa',
      companyPh: 'Organización o equipo',
      product: 'Producto o pack de interés',
      selectPh: 'Selecciona una opción',
      message: 'Mensaje opcional',
      messagePh: 'Cuéntanos qué volumen o flujo necesitas habilitar...',
      submit: 'Solicitar acceso',
      preparing: 'Preparando...',
      done: 'Solicitud preparada ✓',
      note: 'El formulario queda preparado para conectar con la whitelist.',
      badges: ['Whitelist por producto', 'Alta controlada', 'Sin almacenamiento compartido'],
      options: [
        { val: 'filestudio', group: 'single', label: 'FileStudio' },
        { val: 'purgedoc', group: 'single', label: 'PurgeDoc' },
        { val: 'tableextract', group: 'single', label: 'TableExtract' },
        { val: 'cleansheet', group: 'single', label: 'CleanSheet' },
        { val: 'pack-2', group: 'pack', label: 'Pack de dos aplicaciones' },
        { val: 'pack-3', group: 'pack', label: 'Pack de tres aplicaciones' },
        { val: 'suite', group: 'suite', label: 'Suite completa (4 apps)' },
      ],
    },
    en: {
      nav: ['Products', 'Security', 'FAQ', 'Request access'],
      eyebrow: 'JOIN THE EARLY ACCESS LIST',
      title: 'Prepare your data flow with more security.',
      body: 'Request access to one SecureFlow application or a pack.',
      name: 'Name',
      namePh: 'Your full name',
      email: 'Email',
      emailPh: 'name@company.com',
      company: 'Company',
      companyPh: 'Organisation or team',
      product: 'Product or pack of interest',
      selectPh: 'Select an option',
      message: 'Optional message',
      messagePh: 'Tell us which document workflow you need to enable...',
      submit: 'Request access',
      preparing: 'Preparing...',
      done: 'Request prepared ✓',
      note: 'The form is ready to connect to the whitelist.',
      badges: ['Per-product whitelist', 'Controlled onboarding', 'No shared storage claim'],
      options: [
        { val: 'filestudio', group: 'single', label: 'FileStudio' },
        { val: 'purgedoc', group: 'single', label: 'PurgeDoc' },
        { val: 'tableextract', group: 'single', label: 'TableExtract' },
        { val: 'cleansheet', group: 'single', label: 'CleanSheet' },
        { val: 'pack-2', group: 'pack', label: 'Pack of two applications' },
        { val: 'pack-3', group: 'pack', label: 'Pack of three applications' },
        { val: 'suite', group: 'suite', label: 'Full suite (4 apps)' },
      ],
    },
  },
  applyTheme(theme) {
    const prefix = window.location.protocol === 'file:' ? './assets/' : '/docs/mocks-liquid-glass/assets/';
    const brandSrc = window.location.protocol === 'file:' ? '../../public/assets/brand/anclora-secureflow.png' : '/assets/brand/anclora-secureflow.png';
    document.documentElement.dataset.theme = theme;
    const bgUrl = `${prefix}access-bg-${theme}.png`;
    document.documentElement.style.setProperty('--access-bg-image', `url('${bgUrl}')`);
    const logo = document.getElementById('brand-logo-img');
    if (logo && !logo.dataset.bound) {
      logo.dataset.bound = '1';
      logo.src = brandSrc;
    }
    return bgUrl;
  },
  bindCardLight(el) {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      const nx = (ev.clientX - r.left) / r.width;
      const ny = (ev.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
    });
  },
};
