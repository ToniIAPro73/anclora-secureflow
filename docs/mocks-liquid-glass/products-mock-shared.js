/* global window, document */
window.SECUREFLOW_PRODUCTS_MOCK = {
  copy: {
    es: {
      nav: ['Productos', 'Seguridad', 'FAQ', 'Solicitar acceso'],
      eyebrow: 'NUESTRAS SOLUCIONES',
      title: 'Cuatro capacidades, un flujo completo.',
      link: 'Conocer producto',
      categories: { Prepare: 'PREPARAR', Protect: 'PROTEGER', Extract: 'EXTRAER', Automate: 'AUTOMATIZAR' },
      products: [
        { id: 'filestudio', category: 'Prepare', name: 'FileStudio', description: 'Prepara, convierte y organiza tus archivos.', rgb: '55, 239, 255' },
        { id: 'purgedoc', category: 'Protect', name: 'PurgeDoc', description: 'Protege y anonimiza información sensible.', rgb: '31, 157, 255' },
        { id: 'tableextract', category: 'Extract', name: 'TableExtract', description: 'Extrae tablas y datos estructurados desde documentos.', rgb: '138, 125, 255' },
        { id: 'cleansheet', category: 'Automate', name: 'CleanSheet', description: 'Limpia, transforma y automatiza tus datos.', rgb: '0, 215, 255' },
      ],
    },
    en: {
      nav: ['Products', 'Security', 'FAQ', 'Request access'],
      eyebrow: 'OUR SOLUTIONS',
      title: 'Four capabilities, one complete flow.',
      link: 'Explore product',
      categories: { Prepare: 'PREPARE', Protect: 'PROTECT', Extract: 'EXTRACT', Automate: 'AUTOMATE' },
      products: [
        { id: 'filestudio', category: 'Prepare', name: 'FileStudio', description: 'Prepare, convert and organise your files.', rgb: '55, 239, 255' },
        { id: 'purgedoc', category: 'Protect', name: 'PurgeDoc', description: 'Protect and anonymise sensitive information.', rgb: '31, 157, 255' },
        { id: 'tableextract', category: 'Extract', name: 'TableExtract', description: 'Extract tables and structured data from documents.', rgb: '138, 125, 255' },
        { id: 'cleansheet', category: 'Automate', name: 'CleanSheet', description: 'Clean, transform and automate your data.', rgb: '0, 215, 255' },
      ],
    },
  },
  assetPrefix() {
    return window.location.protocol === 'file:' ? '../../public/assets/' : '/assets/';
  },
  applyThemeAssets(theme) {
    const prefix = this.assetPrefix();
    const bgUrl = `${prefix}secureflow-products-background-${theme}.png`;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.setProperty('--products-bg-image', `url('${bgUrl}')`);
    const brandImg = document.getElementById('brand-logo-img');
    if (brandImg && !brandImg.dataset.bound) {
      brandImg.dataset.bound = '1';
      brandImg.src = `${prefix}brand/anclora-secureflow.png`;
    }
    return bgUrl;
  },
};
