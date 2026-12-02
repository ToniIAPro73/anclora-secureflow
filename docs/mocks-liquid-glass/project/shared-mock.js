/* global window, document */
(() => {
  const ASSET_BASE = window.location.protocol === 'file:' ? '../../../public/assets' : '/assets';
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const DATA = {
    es: {
      nav: { products: 'Productos', security: 'Seguridad', faq: 'FAQ', access: 'Solicitar acceso', menu: 'Abrir menú', langLabel: 'Idioma' },
      theme: { dark: 'Oscuro', light: 'Claro', toLight: 'Activar modo claro', toDark: 'Activar modo oscuro' },
      hero: {
        eyebrow: 'ANCLORA SECUREFLOW',
        v1: {
          title: 'Del archivo original al dato listo para usar.',
          body: 'Prepara archivos, protege información sensible, extrae datos y automatiza tus flujos de trabajo.',
        },
        v2: {
          title: 'Cuatro etapas conectadas bajo control total.',
          body: 'Orquesta preparación, anonimización, extracción y limpieza desde una experiencia unificada y trazable.',
        },
        v3: {
          title: 'Los datos avanzan. Tu control también.',
          body: 'Arquitectura diseñada para convertir documentos complejos en datos fiables sin perder visibilidad ni seguridad.',
        },
        primary: 'Solicitar acceso',
        secondary: 'Descubrir SecureFlow',
        signals: ['PROCESSING', 'CONTROL', 'READY'],
        floatTag: 'FLUJO ACTIVO',
        floatState: 'Protegido',
        floatFile: 'Informe_Financiero_Q4.pdf',
        floatMeta: 'Preparado · PII anonimizada · Listo para extraer',
      },
      products: {
        eyebrow: 'NUESTRAS SOLUCIONES',
        title: 'Cuatro capacidades, un flujo completo.',
        sub: 'Cada herramienta funciona de forma independiente o encadenada dentro de un mismo flujo controlado.',
        link: 'Conocer producto',
        items: [
          { id: 'filestudio', tone: 'cyan', cat: 'PREPARAR', name: 'FileStudio', desc: 'Prepara, convierte y organiza tus archivos.', logo: `${ASSET_BASE}/brand/anclora-filestudio.png` },
          { id: 'purgedoc', tone: 'blue', cat: 'PROTEGER', name: 'PurgeDoc', desc: 'Protege y anonimiza información sensible.', logo: `${ASSET_BASE}/brand/anclora-purgedoc.png` },
          { id: 'tableextract', tone: 'violet', cat: 'EXTRAER', name: 'TableExtract', desc: 'Extrae tablas y datos estructurados desde documentos.', logo: `${ASSET_BASE}/brand/anclora-tableextractor.png` },
          { id: 'cleansheet', tone: 'teal', cat: 'AUTOMATIZAR', name: 'CleanSheet', desc: 'Limpia, transforma y automatiza tus datos.', logo: `${ASSET_BASE}/brand/anclora-clearsheet.png` },
        ],
      },
      security: {
        eyebrow: 'SEGURIDAD POR DISEÑO',
        title: 'Tus datos, siempre bajo control.',
        sub: 'Confidencialidad, integridad y cumplimiento integrados en cada etapa del flujo documental.',
        items: [
          { icon: 'lock', title: 'Confidencialidad', desc: 'Procesamiento orientado a proteger información sensible.' },
          { icon: 'shield', title: 'Integridad', desc: 'Resultados trazables, verificables y reproducibles.' },
          { icon: 'users', title: 'Cumplimiento', desc: 'Herramientas diseñadas para flujos documentales y de datos controlados.' },
        ],
        cta: 'Solicitar acceso de evaluación',
      },
      faq: {
        eyebrow: 'PREGUNTAS FRECUENTES',
        title: 'Resolvemos tus dudas.',
        sub: 'Respuestas claras sobre acceso por aplicación, packs, whitelist y tratamiento de documentos.',
        items: [
          ['¿Puedo utilizar una sola aplicación?', 'Sí. Cada producto puede utilizarse individualmente según el flujo que necesites resolver.'],
          ['¿Puedo contratar un pack de dos, tres o cuatro aplicaciones?', 'Sí. Los packs conceden permisos sobre varios productos desde una misma cuenta.'],
          ['¿Cómo funciona el acceso mediante whitelist?', 'La whitelist se gestiona por usuario y producto. El acceso se habilita solo para las aplicaciones autorizadas.'],
          ['¿Se almacenan mis documentos?', 'Cada aplicación define su propio flujo de procesamiento. SecureFlow no promete almacenamiento común donde no existe.'],
          ['¿Puedo ampliar mi acceso más adelante?', 'Sí. Puedes solicitar que se añadan productos o cambiar a un pack más amplio.'],
          ['¿Se añadirán nuevas aplicaciones a SecureFlow?', 'Sí. El catálogo está preparado para incorporar nuevas aplicaciones sin cambiar tu cuenta.'],
        ],
      },
      form: {
        eyebrow: 'ÚNETE A LA LISTA DE ACCESO ANTICIPADO',
        title: 'Prepara tu flujo de datos con más seguridad.',
        body: 'Solicita acceso a una aplicación concreta o a un pack de SecureFlow.',
        bullets: [
          'Acceso gestionado mediante whitelist por usuario y producto.',
          'Compatible con aplicaciones individuales o packs combinados.',
          'Sin envío automático ni almacenamiento oculto en esta landing.',
        ],
        name: 'Nombre',
        namePh: 'Laura Martín',
        email: 'Email',
        emailPh: 'laura@empresa.com',
        company: 'Empresa',
        companyPh: 'Empresa S.L.',
        product: 'Producto o pack de interés',
        selectPh: 'Selecciona una opción',
        message: 'Mensaje opcional',
        messagePh: 'Cuéntanos qué tipo de archivos o flujo necesitas automatizar',
        submit: 'Solicitar acceso',
        pending: 'Preparando...',
        done: 'Solicitud preparada',
        requiredErr: 'Selecciona un producto o pack para continuar.',
        note: 'El formulario queda preparado para conectar con la whitelist. Todavía no se ha enviado ningún dato.',
        plans: [
          'FileStudio',
          'PurgeDoc',
          'TableExtract',
          'CleanSheet',
          'Pack de dos aplicaciones',
          'Pack de tres aplicaciones',
          'SecureFlow Complete',
        ],
      },
      footer: 'Datos seguros. Organizaciones más inteligentes.',
    },
    en: {
      nav: { products: 'Products', security: 'Security', faq: 'FAQ', access: 'Request access', menu: 'Open menu', langLabel: 'Language' },
      theme: { dark: 'Dark', light: 'Light', toLight: 'Enable light mode', toDark: 'Enable dark mode' },
      hero: {
        eyebrow: 'ANCLORA SECUREFLOW',
        v1: {
          title: 'From the original file to data ready to use.',
          body: 'Prepare files, protect sensitive information, extract data and automate your workflows.',
        },
        v2: {
          title: 'Four connected stages under complete control.',
          body: 'Orchestrate preparation, redaction, extraction and cleansing through one traceable experience.',
        },
        v3: {
          title: 'Data moves forward. Your control stays intact.',
          body: 'Built to turn complex documents into reliable structured data without sacrificing visibility.',
        },
        primary: 'Request access',
        secondary: 'Discover SecureFlow',
        signals: ['PROCESSING', 'CONTROL', 'READY'],
        floatTag: 'ACTIVE FLOW',
        floatState: 'Protected',
        floatFile: 'Financial_Report_Q4.pdf',
        floatMeta: 'Prepared · PII redacted · Ready to extract',
      },
      products: {
        eyebrow: 'OUR SOLUTIONS',
        title: 'Four capabilities, one complete flow.',
        sub: 'Each tool works standalone or chained inside a unified, controlled data pipeline.',
        link: 'Learn about the product',
        items: [
          { id: 'filestudio', tone: 'cyan', cat: 'PREPARE', name: 'FileStudio', desc: 'Prepare, convert and organise your files.', logo: `${ASSET_BASE}/brand/anclora-filestudio.png` },
          { id: 'purgedoc', tone: 'blue', cat: 'PROTECT', name: 'PurgeDoc', desc: 'Protect and anonymise sensitive information.', logo: `${ASSET_BASE}/brand/anclora-purgedoc.png` },
          { id: 'tableextract', tone: 'violet', cat: 'EXTRACT', name: 'TableExtract', desc: 'Extract tables and structured data from documents.', logo: `${ASSET_BASE}/brand/anclora-tableextractor.png` },
          { id: 'cleansheet', tone: 'teal', cat: 'AUTOMATE', name: 'CleanSheet', desc: 'Clean, transform and automate your data.', logo: `${ASSET_BASE}/brand/anclora-clearsheet.png` },
        ],
      },
      security: {
        eyebrow: 'SECURITY BY DESIGN',
        title: 'Your data, always under control.',
        sub: 'Confidentiality, integrity and compliance built into every step of your document workflow.',
        items: [
          { icon: 'lock', title: 'Confidentiality', desc: 'Processing designed to protect sensitive information.' },
          { icon: 'shield', title: 'Integrity', desc: 'Traceable, verifiable and reproducible results.' },
          { icon: 'users', title: 'Compliance', desc: 'Tools designed for controlled document and data workflows.' },
        ],
        cta: 'Request evaluation access',
      },
      faq: {
        eyebrow: 'FREQUENTLY ASKED QUESTIONS',
        title: 'Answers, without the noise.',
        sub: 'Clear guidance on single apps, multi-product packs, whitelist access and document handling.',
        items: [
          ['Can I use a single application?', 'Yes. Each product can be used independently for the workflow you need to solve.'],
          ['Can I purchase a pack of two, three or four applications?', 'Yes. Packs grant access to several products from one account.'],
          ['How does whitelist access work?', 'Whitelist access is managed per user and product.'],
          ['Are my documents stored?', 'Each application defines its own processing flow. SecureFlow does not promise shared storage where none exists.'],
          ['Can I expand my access later?', 'Yes. Request additional products or move to a wider pack.'],
          ['Will new applications be added to SecureFlow?', 'Yes. The catalogue is prepared for future applications without changing your account.'],
        ],
      },
      form: {
        eyebrow: 'JOIN THE EARLY ACCESS LIST',
        title: 'Prepare your data flow with more security.',
        body: 'Request access to one SecureFlow application or a pack.',
        bullets: [
          'Whitelist access managed per user and product.',
          'Available for individual apps or bundled packs.',
          'No hidden persistence or automated backend dispatch on this landing.',
        ],
        name: 'Name',
        namePh: 'Laura Martin',
        email: 'Email',
        emailPh: 'laura@company.com',
        company: 'Company',
        companyPh: 'Company Ltd.',
        product: 'Product or pack of interest',
        selectPh: 'Select an option',
        message: 'Optional message',
        messagePh: 'Tell us about your files or workflow needs',
        submit: 'Request access',
        pending: 'Preparing...',
        done: 'Request prepared',
        requiredErr: 'Select a product or pack to continue.',
        note: 'The form is ready to connect to the whitelist. No data has been sent yet.',
        plans: [
          'FileStudio',
          'PurgeDoc',
          'TableExtract',
          'CleanSheet',
          'Pack of two applications',
          'Pack of three applications',
          'SecureFlow Complete',
        ],
      },
      footer: 'Safer data. Smarter organisations.',
    },
  };

  const ICONS = {
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    down: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    chev: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    lock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 5 3.2 8.7 7 10 3.8-1.3 7-5 7-10V6l-7-3Z"/><path d="m9.5 12 1.8 1.8 3.6-3.8"/></svg>',
    users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pulse: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
    filestudio: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    purgedoc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 5 3.2 8.7 7 10 3.8-1.3 7-5 7-10V6l-7-3Z"/><path d="M9 12h6"/></svg>',
    tableextract: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/></svg>',
    cleansheet: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M4 12h16M4 17h8"/><circle cx="17" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg>',
  };

  function renderHeroVisual(variant, t) {
    if (variant === 'v2') {
      return `
        <div class="lg-card pipeline-card">
          <div class="pipeline-card__top">
            <span>PIPELINE · 01 → 04</span>
            <span class="hero-float-pill"><i></i>${t.hero.floatState}</span>
          </div>
          <div class="pipeline-steps">
            ${t.products.items.map((p, idx) => `
              <div class="pipeline-node">
                <span class="product-card__logo" style="width:36px;height:36px;border-radius:10px;flex-shrink:0">${ICONS[p.id]}</span>
                <div>
                  <span>0${idx + 1} · ${p.cat}</span>
                  <strong>${p.name}</strong>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="pipeline-footer">
            <span>${t.hero.floatFile}</span>
            <span>${t.hero.floatMeta}</span>
          </div>
        </div>
      `;
    }

    return `
      <div class="lg-surface hero-stage">
        <div class="hero-art-frame">
          <img src="${ASSET_BASE}/secureflow-hero.png" alt="Anclora SecureFlow visual">
          <div class="hero-art-scrim" aria-hidden="true"></div>
        </div>
        <aside class="lg-card hero-float-card">
          <div class="hero-float-head">
            <span>${t.hero.floatTag}</span>
            <span class="hero-float-pill"><i></i>${t.hero.floatState}</span>
          </div>
          <div class="hero-float-file">
            <div>
              <strong>${t.hero.floatFile}</strong>
              <small>${t.hero.floatMeta}</small>
            </div>
            ${ICONS.check}
          </div>
          <div class="hero-float-bar"><span></span></div>
        </aside>
      </div>
    `;
  }

  function renderHero(variant, t) {
    const copy = t.hero[variant];
    const signals = `
      <div class="hero-signal-row" aria-hidden="true">
        <span class="lg-surface signal-pill"><span class="signal-dot">${ICONS.pulse}</span>${t.hero.signals[0]}</span>
        <span class="signal-link"></span>
        <span class="lg-surface signal-pill"><span class="signal-dot">${ICONS.lock}</span>${t.hero.signals[1]}</span>
        <span class="signal-link"></span>
        <span class="lg-surface signal-pill signal-pill--ready"><span class="signal-dot">${ICONS.check}</span>${t.hero.signals[2]}</span>
      </div>
    `;

    if (variant === 'v3') {
      return `
        <section id="top" class="sf-hero">
          <div class="sf-container">
            <div class="hero-centered">
              <p class="eyebrow">${t.hero.eyebrow}</p>
              <h1>${copy.title}</h1>
              <p class="hero-lead">${copy.body}</p>
              <div class="hero-actions">
                <a class="lg-btn lg-btn--tinted lg-btn--xl" href="#access">${t.hero.primary}${ICONS.arrow}</a>
                <a class="lg-btn lg-btn--clear lg-btn--xl" href="#products">${t.hero.secondary}${ICONS.down}</a>
              </div>
            </div>
            <div class="lg-surface hero-panorama">
              <div class="hero-panorama__visual">
                <img src="${ASSET_BASE}/secureflow-hero.png" alt="Anclora SecureFlow">
              </div>
              <div class="hero-panorama__console">
                <div class="hero-float-head">
                  <span>${t.hero.floatTag}</span>
                  <span class="hero-float-pill"><i></i>${t.hero.floatState}</span>
                </div>
                <div class="console-list">
                  ${t.products.items.map((p, idx) => `
                    <div class="console-item">
                      <strong>${p.name}</strong>
                      <span>0${idx + 1} · ${p.cat}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="hero-float-bar"><span></span></div>
              </div>
            </div>
            ${signals}
          </div>
        </section>
      `;
    }

    return `
      <section id="top" class="sf-hero">
        <div class="sf-container">
          <div class="hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">${t.hero.eyebrow}</p>
              <h1>${copy.title}</h1>
              <p class="hero-lead">${copy.body}</p>
              <div class="hero-actions">
                <a class="lg-btn lg-btn--tinted lg-btn--xl" href="#access">${t.hero.primary}${ICONS.arrow}</a>
                <a class="lg-btn lg-btn--clear lg-btn--xl" href="#products">${t.hero.secondary}${ICONS.down}</a>
              </div>
            </div>
            ${renderHeroVisual(variant, t)}
          </div>
          ${signals}
        </div>
      </section>
    `;
  }

  function mount(root) {
    const state = {
      variant: root.dataset.variant || 'v1',
      theme: root.dataset.theme || 'dark',
      locale: root.dataset.locale || 'es',
      viewportLabel: root.dataset.viewportLabel || '1440px Desktop',
      variantTitle: root.dataset.variantTitle || 'V1 · Prism Marine',
      openFaq: null,
      menuOpen: root.dataset.menuOpen === 'true',
      selectOpen: root.dataset.selectOpen === 'true',
      selectedPlan: root.dataset.selectedPlan || '',
      formValues: { name: '', email: '', company: '', message: '' },
      submitted: false,
      submitting: false,
      error: '',
    };

    const render = () => {
      const t = DATA[state.locale];
      root.dataset.variant = state.variant;
      root.dataset.theme = state.theme;
      root.dataset.locale = state.locale;
      document.documentElement.lang = state.locale;

      const selectedLabel = state.selectedPlan || t.form.selectPh;

      root.innerHTML = `
        <div class="mock-ribbon" role="region" aria-label="Mock controls">
          <div class="mock-ribbon__meta">
            <span class="mock-chip">${state.variantTitle}</span>
            <span class="mock-chip">${state.viewportLabel}</span>
            <span class="mock-chip">${state.theme === 'dark' ? t.theme.dark : t.theme.light}</span>
          </div>
          <div class="mock-ribbon__controls">
            <button type="button" class="mock-pill-btn" data-action="theme" data-val="dark" aria-pressed="${state.theme === 'dark'}">${t.theme.dark}</button>
            <button type="button" class="mock-pill-btn" data-action="theme" data-val="light" aria-pressed="${state.theme === 'light'}">${t.theme.light}</button>
            <button type="button" class="mock-pill-btn" data-action="locale" data-val="es" aria-pressed="${state.locale === 'es'}">ES</button>
            <button type="button" class="mock-pill-btn" data-action="locale" data-val="en" aria-pressed="${state.locale === 'en'}">EN</button>
          </div>
        </div>

        <div class="sf-header-wrap">
          <div class="sf-container">
            <header class="lg-surface sf-header">
              <a class="sf-brand" href="#top" aria-label="Anclora SecureFlow">
                <img src="${ASSET_BASE}/brand/anclora-secureflow.png" alt="">
                <span>Anclora <em>SecureFlow</em></span>
              </a>
              <nav class="sf-nav" aria-label="Navegación principal">
                <a href="#products">${t.nav.products}</a>
                <a href="#security">${t.nav.security}</a>
                <a href="#faq">${t.nav.faq}</a>
              </nav>
              <div class="sf-header-actions">
                <div class="lg-tabs" role="group" aria-label="${t.nav.langLabel}">
                  <button type="button" data-action="locale" data-val="es" class="${state.locale === 'es' ? 'is-active' : ''}" aria-pressed="${state.locale === 'es'}">ES</button>
                  <button type="button" data-action="locale" data-val="en" class="${state.locale === 'en' ? 'is-active' : ''}" aria-pressed="${state.locale === 'en'}">EN</button>
                </div>
                <button type="button" class="lg-surface lg-theme-btn" data-action="toggle-theme" aria-label="${state.theme === 'dark' ? t.theme.toLight : t.theme.toDark}">
                  ${state.theme === 'dark' ? ICONS.moon : ICONS.sun}
                </button>
                <a class="lg-btn lg-btn--tinted" href="#access">${t.nav.access}</a>
              </div>
              <div class="sf-mobile-trigger-wrap">
                <button type="button" class="lg-surface sf-mobile-trigger" data-action="toggle-menu" aria-label="${t.nav.menu}" aria-expanded="${state.menuOpen}">
                  ${ICONS.menu}
                </button>
                <nav class="lg-surface lg-menu-popover ${state.menuOpen ? 'is-open' : ''}" aria-label="Menú móvil">
                  <a class="lg-menu-row" href="#products" data-action="close-menu">${t.nav.products}</a>
                  <a class="lg-menu-row" href="#security" data-action="close-menu">${t.nav.security}</a>
                  <a class="lg-menu-row" href="#faq" data-action="close-menu">${t.nav.faq}</a>
                  <div class="lg-menu-sep"></div>
                  <div class="lg-menu-tools">
                    <div class="lg-tabs" role="group" aria-label="${t.nav.langLabel}">
                      <button type="button" data-action="locale" data-val="es" class="${state.locale === 'es' ? 'is-active' : ''}">ES</button>
                      <button type="button" data-action="locale" data-val="en" class="${state.locale === 'en' ? 'is-active' : ''}">EN</button>
                    </div>
                    <button type="button" class="lg-surface lg-theme-btn" data-action="toggle-theme" aria-label="${state.theme === 'dark' ? t.theme.toLight : t.theme.toDark}">
                      ${state.theme === 'dark' ? ICONS.moon : ICONS.sun}
                    </button>
                  </div>
                  <div class="lg-menu-sep"></div>
                  <a class="lg-btn lg-btn--tinted" href="#access" data-action="close-menu">${t.nav.access}</a>
                </nav>
              </div>
            </header>
          </div>
        </div>

        <main>
          ${renderHero(state.variant, t)}

          <section id="products" class="sf-products">
            <div class="sf-products__bg" aria-hidden="true"></div>
            <div class="sf-products__scrim" aria-hidden="true"></div>
            <div class="sf-container">
              <div class="lg-card products-head">
                <p class="eyebrow">${t.products.eyebrow}</p>
                <h2 class="sec-title">${t.products.title}</h2>
                <p class="sec-sub">${t.products.sub}</p>
              </div>
              <div class="products-grid">
                ${t.products.items.map((item, idx) => `
                  <article class="lg-card product-card" data-tone="${item.tone}">
                    <div class="product-card__top">
                      <span class="product-card__logo" aria-hidden="true">${ICONS[item.id]}</span>
                      <span class="product-card__index">0${idx + 1}</span>
                    </div>
                    <p class="product-card__cat">${item.cat}</p>
                    <h3>${item.name}</h3>
                    <p class="product-card__desc">${item.desc}</p>
                    <a class="lg-btn lg-btn--clear" href="#access" data-select-plan="${item.name}">${t.products.link}${ICONS.arrow}</a>
                  </article>
                `).join('')}
              </div>
            </div>
          </section>

          <section id="security" class="sf-section">
            <div class="sf-container">
              <div class="security-layout">
                <div>
                  <div class="security-head">
                    <p class="eyebrow">${t.security.eyebrow}</p>
                    <h2 class="sec-title">${t.security.title}</h2>
                    <p class="sec-sub">${t.security.sub}</p>
                  </div>
                  ${state.variant === 'v3' ? `<div class="security-cta-row"><a class="lg-btn lg-btn--clear" href="#access">${t.security.cta}${ICONS.arrow}</a></div>` : ''}
                </div>
                <div class="security-grid">
                  ${t.security.items.map((item) => `
                    <article class="lg-card security-card">
                      <div class="security-icon">${ICONS[item.icon]}</div>
                      <div>
                        <h3>${item.title}</h3>
                        <p>${item.desc}</p>
                      </div>
                    </article>
                  `).join('')}
                </div>
              </div>
              ${state.variant !== 'v3' ? `<div class="security-cta-row"><a class="lg-btn lg-btn--clear" href="#access">${t.security.cta}${ICONS.arrow}</a></div>` : ''}
            </div>
          </section>

          <section id="faq" class="sf-section sf-faq">
            <div class="sf-container">
              <div class="faq-layout">
                <div class="faq-head">
                  <p class="eyebrow">${t.faq.eyebrow}</p>
                  <h2 class="sec-title">${t.faq.title}</h2>
                  <p class="sec-sub">${t.faq.sub}</p>
                </div>
                <div class="faq-list">
                  ${t.faq.items.map(([q, a], idx) => {
                    const isOpen = state.openFaq === idx;
                    return `
                      <div class="lg-card faq-item ${isOpen ? 'is-open' : ''}">
                        <button type="button" class="faq-trigger" data-action="faq" data-idx="${idx}" aria-expanded="${isOpen}">
                          <span>${q}</span>
                          <span class="faq-plus">${ICONS.plus}</span>
                        </button>
                        <div class="faq-panel" ${isOpen ? '' : 'hidden'}>
                          <p>${a}</p>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </section>

          <section id="access" class="sf-section sf-access">
            <div class="sf-container">
              <div class="access-layout">
                <div>
                  <p class="eyebrow">${t.form.eyebrow}</p>
                  <h2 class="sec-title">${t.form.title}</h2>
                  <p class="sec-sub">${t.form.body}</p>
                  <div class="access-rule"></div>
                  <ul class="access-highlights">
                    ${t.form.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                </div>
                <div class="lg-card access-card">
                  <form class="access-form" novalidate>
                    <div class="form-grid">
                      <label class="field">
                        <span class="field-label">${t.form.name}</span>
                        <input class="field-input" name="name" value="${esc(state.formValues.name)}" placeholder="${t.form.namePh}" autocomplete="name" required>
                      </label>
                      <label class="field">
                        <span class="field-label">${t.form.email}</span>
                        <input class="field-input" type="email" name="email" value="${esc(state.formValues.email)}" placeholder="${t.form.emailPh}" autocomplete="email" required>
                      </label>
                      <label class="field">
                        <span class="field-label">${t.form.company}</span>
                        <input class="field-input" name="company" value="${esc(state.formValues.company)}" placeholder="${t.form.companyPh}" autocomplete="organization">
                      </label>
                      <div class="field">
                        <span class="field-label" id="sf-plan-label">${t.form.product}</span>
                        <div class="lg-select">
                          <button type="button" class="lg-surface lg-select-trigger" data-action="toggle-select" aria-labelledby="sf-plan-label" aria-expanded="${state.selectOpen}">
                            <span>${selectedLabel}</span>
                            ${ICONS.chev}
                          </button>
                          <div class="lg-surface lg-select-menu ${state.selectOpen ? 'is-open' : ''}" role="listbox" aria-labelledby="sf-plan-label">
                            ${t.form.plans.map((plan) => `
                              <button type="button" class="lg-select-opt" role="option" data-action="pick-plan" data-val="${plan}" aria-selected="${state.selectedPlan === plan}">
                                <span>${plan}</span>
                                ${state.selectedPlan === plan ? ICONS.check : ''}
                              </button>
                            `).join('')}
                          </div>
                        </div>
                      </div>
                    </div>
                    ${state.error ? `<p class="form-status" role="alert">${state.error}</p>` : ''}
                    <label class="field">
                      <span class="field-label">${t.form.message}</span>
                      <textarea class="field-textarea" name="message" rows="3" placeholder="${t.form.messagePh}">${esc(state.formValues.message)}</textarea>
                    </label>
                    <div class="action-row">
                      <button type="submit" class="lg-btn--tinted lg-action-btn">
                        <span>${state.submitting ? t.form.pending : state.submitted ? t.form.done : t.form.submit}</span>
                        <span class="lg-action-droplet">${state.submitted ? ICONS.check : ICONS.arrow}</span>
                      </button>
                      <p class="form-status" role="status">${state.submitted ? t.form.note : ''}</p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer class="sf-footer">
          <div class="sf-container">
            <div class="footer-grid">
              <a class="sf-brand" href="#top" aria-label="Anclora SecureFlow">
                <img src="${ASSET_BASE}/brand/anclora-secureflow.png" alt="">
                <span>Anclora <em>SecureFlow</em></span>
              </a>
              <p class="footer-tagline">${t.footer}</p>
              <nav class="footer-nav" aria-label="Footer">
                <a href="#products">${t.nav.products}</a>
                <a href="#security">${t.nav.security}</a>
                <a href="#faq">${t.nav.faq}</a>
              </nav>
            </div>
          </div>
        </footer>
      `;
    };

    root.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action], [data-select-plan]');
      if (!target) return;

      if (target.dataset.selectPlan) {
        state.selectedPlan = target.dataset.selectPlan;
        state.error = '';
        render();
        return;
      }

      const action = target.dataset.action;
      if (action === 'theme') {
        state.theme = target.dataset.val;
        render();
      } else if (action === 'toggle-theme') {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        render();
      } else if (action === 'locale') {
        state.locale = target.dataset.val;
        state.selectedPlan = '';
        render();
      } else if (action === 'toggle-menu') {
        state.menuOpen = !state.menuOpen;
        render();
      } else if (action === 'close-menu') {
        state.menuOpen = false;
        render();
      } else if (action === 'faq') {
        const idx = Number(target.dataset.idx);
        state.openFaq = state.openFaq === idx ? null : idx;
        render();
      } else if (action === 'toggle-select') {
        state.selectOpen = !state.selectOpen;
        render();
      } else if (action === 'pick-plan') {
        state.selectedPlan = target.dataset.val;
        state.selectOpen = false;
        state.error = '';
        render();
      }
    });

    root.addEventListener('input', (event) => {
      const target = event.target;
      if (target && target.name && Object.hasOwn(state.formValues, target.name)) {
        state.formValues[target.name] = target.value;
      }
    });

    root.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && (state.menuOpen || state.selectOpen)) {
        state.menuOpen = false;
        state.selectOpen = false;
        render();
      }
    });

    root.addEventListener('submit', (event) => {
      event.preventDefault();
      const t = DATA[state.locale];
      if (!state.selectedPlan) {
        state.error = t.form.requiredErr;
        state.submitted = false;
        render();
        return;
      }
      state.error = '';
      state.submitted = true;
      render();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.sf-mock').forEach(mount);
  });
})();
