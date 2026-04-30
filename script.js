/* ════════════════════════════════════════════════════════════════════
   MODELOS — para sumar un nuevo modelo, agregá una entrada acá.
   Cada modelo puede tener uno o más colores (variantes).
   El primer color del array es el que se muestra al abrir la página.
═════════════════════════════════════════════════════════════════════ */
const MODELS = [
  {
    id: 'monkler-perla',
    name: 'MONKLER',
    description: 'Diseñada para destacar. Su acabado brillante y acolchado premium combinan estilo y funcionalidad en cada detalle. Ligera, abrigada y perfecta para cualquier ocasión.',
    price: '89.999',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    tagLabel: 'Colección 2025',
    features: [
      { name: 'Ligera',    sub: 'Máximo confort' },
      { name: 'Abrigada',  sub: 'Protección térmica' },
      { name: 'Brillante', sub: 'Acabado premium' }
    ],
    whatsappPhone: '5492993240971',
    colors: [
      {
        key: 'perla',
        label: 'PERLA',
        swatch: '#d4cfc8',
        model:  'model-monkler-plata.png',
        mockup: 'mockup-monkler-plata.png'
      },
      {
        key: 'tabaco',
        label: 'TABACO',
        swatch: '#6b5040',
        model:  'model-monkler-tabaco.png',
        mockup: 'mockup-monkler-tabaco.png'
      },
      {
        key: 'onix',
        label: 'ONIX',
        swatch: '#1a1a1a',
        model:  'model-monkler-onix.png',
        mockup: 'mockup-monkler-onix.png'
      }
    ]
  },

  {
    id: 'pato',
    name: 'PATO',
    description: 'Bomber acolchada de silueta urbana. Tejido de alto brillo con costuras geométricas y puños elastizados. Liviana, versátil y pensada para el día a día sin resignar estilo.',
    price: '79.999',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    tagLabel: 'Colección 2025',
    features: [
      { name: 'Liviana',  sub: 'Uso diario' },
      { name: 'Versátil', sub: 'Estilo urbano' },
      { name: 'Brillante', sub: 'Acabado premium' }
    ],
    whatsappPhone: '5492993240971',
    colors: [
      {
        key: 'francia',
        label: 'FRANCIA',
        swatch: '#1f3a6b',
        model:  'model-pato-francia.png',
        mockup: 'mockup-pato-francia.png'
      },
      {
        key: 'onix',
        label: 'ONIX',
        swatch: '#1a1a1a',
        model:  'model-pato-onix.png',
        mockup: 'mockup-pato-onix.png'
      }
    ]
  },

  {
    id: 'aero',
    name: 'AERO',
    description: 'Bomber acolchada con acolchado tipo onda. Inspirada en el estilo militar clásico, reinterpretada en clave urbana. Liviana, abrigada y con caída perfecta sobre cualquier outfit.',
    price: '74.999',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    tagLabel: 'Colección 2025',
    features: [
      { name: 'Liviana',  sub: 'Estilo bomber' },
      { name: 'Abrigada', sub: 'Acolchado onda' },
      { name: 'Mate',     sub: 'Acabado militar' }
    ],
    whatsappPhone: '5492993240971',
    colors: [
      {
        key: 'oliva',
        label: 'OLIVA',
        swatch: '#7a7a4f',
        model:  'model-aero.png',
        mockup: 'mockup-aero.png'
      }
    ]
  },

  {
    id: 'roma',
    name: 'ROMA',
    description: 'Puffer abrigada con capucha desmontable. Diseñada para los días más fríos, su acolchado de alta densidad y tejido mate la convierten en una pieza esencial del invierno.',
    price: '99.999',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    tagLabel: 'Colección 2025',
    features: [
      { name: 'Capucha',     sub: 'Desmontable' },
      { name: 'Abrigada',    sub: 'Alta densidad' },
      { name: 'Mate',        sub: 'Acabado sobrio' }
    ],
    whatsappPhone: '5492993240971',
    colors: [
      {
        key: 'negro',
        label: 'NEGRO',
        swatch: '#1a1a1a',
        model:  'model-roma.png',
        mockup: 'mockup-roma.png'
      }
    ]
  },

  {
    id: 'tito',
    name: 'TITO',
    description: 'Bomber minimalista de corte recto y acabado mate. Sin capucha, sin logos visibles. La pieza que va con todo y no necesita pedir permiso.',
    price: '64.999',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    tagLabel: 'Colección 2025',
    features: [
      { name: 'Minimalista', sub: 'Sin detalles' },
      { name: 'Versátil',    sub: 'Va con todo' },
      { name: 'Mate',        sub: 'Acabado sobrio' }
    ],
    whatsappPhone: '5492993240971',
    colors: [
      {
        key: 'black',
        label: 'BLACK',
        swatch: '#1a1a1a',
        model:  'model-tito-black.png',
        mockup: 'mockup-tito-black.png'
      }
    ]
  },

  {
    id: 'marino',
    name: 'MARINO',
    description: 'Híbrida deportiva con frente acolchado y mangas en algodón. Capucha integrada y silueta ajustada. Pensada para moverte cómodo sin perder presencia.',
    price: '69.999',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    tagLabel: 'Colección 2025',
    features: [
      { name: 'Híbrida',   sub: 'Frente acolchado' },
      { name: 'Capucha',   sub: 'Integrada' },
      { name: 'Deportiva', sub: 'Caída ajustada' }
    ],
    whatsappPhone: '5492993240971',
    colors: [
      {
        key: 'davy',
        label: 'DAVY',
        swatch: '#7a7a7a',
        model:  'model-marino-davy.png',
        mockup: 'mockup-marino-davy.png'
      },
      {
        key: 'electrico',
        label: 'ELÉCTRICO',
        swatch: '#1f7fd8',
        model:  'model-marino-electrico.png',
        mockup: 'mockup-marino-electrico.png'
      }
    ]
  }
];

/* ════════════════════════════════════════════════════════════════════
   ESTADO
═════════════════════════════════════════════════════════════════════ */
let currentModelIdx = 0;
let currentColorIdx = 0;
let isAnimating = false;

/* ════════════════════════════════════════════════════════════════════
   REFERENCIAS DOM
═════════════════════════════════════════════════════════════════════ */
const els = {
  textPanel:      document.getElementById('textPanel'),
  productName:    document.getElementById('productName'),
  colorName:      document.getElementById('colorName'),
  productDesc:    document.getElementById('productDesc'),
  priceValue:     document.getElementById('priceValue'),
  sizes:          document.getElementById('sizes'),
  swatches:       document.getElementById('swatches'),
  mobileSwatches: document.getElementById('mobileSwatches'),
  features:       document.getElementById('features'),
  ctaWhatsapp:  document.getElementById('ctaWhatsapp'),
  ctaSecondary: document.getElementById('ctaSecondary'),
  modelImg:     document.getElementById('modelImg'),
  jacketImg:    document.getElementById('jacketImg'),
  jacket:       document.getElementById('jacket'),
  tagLabel:     document.getElementById('tagLabel'),
  prevBtn:      document.getElementById('prevBtn'),
  nextBtn:      document.getElementById('nextBtn'),
  dots:         document.getElementById('dots'),
  hero:         document.querySelector('.hero')
};

/* ════════════════════════════════════════════════════════════════════
   RENDER
═════════════════════════════════════════════════════════════════════ */
function buildSizes(model) {
  els.sizes.innerHTML = '';
  model.sizes.forEach(size => {
    const btn = document.createElement('button');
    btn.className = 'size-btn' + (size === model.defaultSize ? ' active' : '');
    btn.textContent = size;
    btn.addEventListener('click', () => {
      els.sizes.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
    els.sizes.appendChild(btn);
  });
}

function buildSwatches(model) {
  [els.swatches, els.mobileSwatches].forEach(container => {
    container.innerHTML = '';
    model.colors.forEach((color, i) => {
      const btn = document.createElement('button');
      btn.className = 'swatch' + (i === currentColorIdx ? ' active' : '');
      btn.style.background = color.swatch;
      btn.title = color.label;
      btn.addEventListener('click', () => selectColor(i));
      container.appendChild(btn);
    });
  });
}

function buildFeatures(model) {
  els.features.innerHTML = '';
  model.features.forEach(f => {
    const item = document.createElement('div');
    item.className = 'feature-item';
    item.innerHTML = `
      <span class="feature-name">${f.name}</span>
      <span class="feature-sub">${f.sub}</span>
    `;
    els.features.appendChild(item);
  });
}

function buildDots() {
  els.dots.innerHTML = '';
  MODELS.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === currentModelIdx ? ' active' : '');
    dot.addEventListener('click', () => goToModel(i));
    els.dots.appendChild(dot);
  });
}

function updateDots() {
  els.dots.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentModelIdx);
  });
}

let currentWaUrl = '#';

function buildWhatsappLinks(model, color) {
  const phone = model.whatsappPhone;
  const productLabel = `${model.name} ${color.label}`;
  const msgMain   = encodeURIComponent(`Hola! Me gustó la campera ${productLabel}, ¿tienen disponibilidad?`);
  const msgMore   = encodeURIComponent(`Hola! Quiero más información sobre la ${productLabel}.`);
  currentWaUrl = `https://wa.me/${phone}?text=${msgMain}`;
  els.ctaWhatsapp.href  = currentWaUrl;
  els.ctaSecondary.href = `https://wa.me/${phone}?text=${msgMore}`;
}

function renderModel(model, { fullRebuild = true } = {}) {
  const color = model.colors[currentColorIdx];

  els.productName.textContent = model.name;
  els.colorName.textContent   = color.label;
  els.productDesc.textContent = model.description;
  els.priceValue.textContent  = model.price;
  els.tagLabel.textContent    = model.tagLabel;
  els.modelImg.src            = color.model;
  els.jacketImg.src           = color.mockup;
  els.modelImg.alt            = `Modelo ${model.name} ${color.label}`;
  els.jacketImg.alt           = `${model.name} ${color.label}`;

  if (fullRebuild) {
    buildSizes(model);
    buildSwatches(model);
    buildFeatures(model);
  }

  buildWhatsappLinks(model, color);
}

/* ════════════════════════════════════════════════════════════════════
   CAMBIO DE COLOR (dentro del mismo modelo)
═════════════════════════════════════════════════════════════════════ */
function selectColor(colorIdx) {
  if (isAnimating || colorIdx === currentColorIdx) return;
  currentColorIdx = colorIdx;
  const model = MODELS[currentModelIdx];
  const color = model.colors[colorIdx];

  [els.swatches, els.mobileSwatches].forEach(container => {
    container.querySelectorAll('.swatch').forEach((s, i) => {
      s.classList.toggle('active', i === colorIdx);
    });
  });

  [els.modelImg, els.jacketImg, els.colorName].forEach(el => el.style.opacity = '0');

  setTimeout(() => {
    els.modelImg.src   = color.model;
    els.jacketImg.src  = color.mockup;
    els.colorName.textContent = color.label;
    [els.modelImg, els.jacketImg, els.colorName].forEach(el => el.style.opacity = '1');
    buildWhatsappLinks(model, color);
  }, 380);
}

/* ════════════════════════════════════════════════════════════════════
   NAVEGACIÓN ENTRE MODELOS (flechas)
═════════════════════════════════════════════════════════════════════ */
function goToModel(newIdx) {
  if (isAnimating || newIdx === currentModelIdx) return;
  if (newIdx < 0 || newIdx >= MODELS.length) return;

  isAnimating = true;
  els.prevBtn.classList.add('is-busy');
  els.nextBtn.classList.add('is-busy');

  const direction = newIdx > currentModelIdx ? 'left' : 'right';
  // direction = lado al que sale el contenido actual

  els.textPanel.classList.add(`swap-out-${direction}`);
  els.modelImg.classList.add(`swap-out-${direction}`);
  els.jacketImg.classList.add(`swap-out-${direction}`);

  setTimeout(() => {
    currentModelIdx = newIdx;
    currentColorIdx = 0;
    renderModel(MODELS[currentModelIdx]);
    updateDots();

    // Forzar a que el contenido entre desde el lado opuesto
    const opposite = direction === 'left' ? 'right' : 'left';
    els.textPanel.classList.remove(`swap-out-${direction}`);
    els.modelImg.classList.remove(`swap-out-${direction}`);
    els.jacketImg.classList.remove(`swap-out-${direction}`);

    els.textPanel.classList.add(`swap-out-${opposite}`);
    els.modelImg.classList.add(`swap-out-${opposite}`);
    els.jacketImg.classList.add(`swap-out-${opposite}`);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.textPanel.classList.remove(`swap-out-${opposite}`);
        els.modelImg.classList.remove(`swap-out-${opposite}`);
        els.jacketImg.classList.remove(`swap-out-${opposite}`);

        setTimeout(() => {
          isAnimating = false;
          els.prevBtn.classList.remove('is-busy');
          els.nextBtn.classList.remove('is-busy');
        }, 500);
      });
    });
  }, 450);
}

function nextModel() {
  const next = (currentModelIdx + 1) % MODELS.length;
  goToModel(next);
}
function prevModel() {
  const prev = (currentModelIdx - 1 + MODELS.length) % MODELS.length;
  goToModel(prev);
}

els.prevBtn.addEventListener('click', prevModel);
els.nextBtn.addEventListener('click', nextModel);

/* Click en el mockup flotante → WhatsApp */
els.jacket.addEventListener('click', () => {
  if (currentWaUrl !== '#') window.open(currentWaUrl, '_blank', 'noopener');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft')  prevModel();
  if (e.key === 'ArrowRight') nextModel();
});

/* ════════════════════════════════════════════════════════════════════
   PARALLAX SUTIL EN LA CAMPERA
═════════════════════════════════════════════════════════════════════ */
let raf;
els.hero.addEventListener('mousemove', e => {
  if (isAnimating) return;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const cx = window.innerWidth * 0.725;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / (window.innerWidth * 0.27);
    const dy = (e.clientY - cy) / (window.innerHeight * 0.5);
    els.jacket.style.transition = 'none';
    els.jacket.style.transform = `translateX(${dx * 8}px) translateY(${dy * 5}px)`;
  });
});
els.hero.addEventListener('mouseleave', () => {
  cancelAnimationFrame(raf);
  els.jacket.style.transition = 'transform 0.8s ease';
  els.jacket.style.transform = '';
});

/* ════════════════════════════════════════════════════════════════════
   INIT
═════════════════════════════════════════════════════════════════════ */
buildDots();
renderModel(MODELS[currentModelIdx]);
