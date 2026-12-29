/* =========================================================
   CARGA DINÁMICA DE CAPÍTULOS, ÍNDICE, BREADCRUMB Y ZOOM SVG
   Manual para Autoridades de Juzgamiento Contravencional (2026)
   ========================================================= */

const MANUAL_SECTIONS = [
  { id: 'presentacion-mpf', file: 'capitulos/presentacion-mpf.html', label: 'Presentación Ministerio Público Fiscal', num: '', subs: [] },
  { id: 'presentacion-mjt', file: 'capitulos/presentacion-mjt.html', label: 'Presentación Ministerio de Justicia y Trabajo', num: '', subs: [] },
  {
    id: 'cap-01', file: 'capitulos/cap-01.html',
    label: 'Actores en el procedimiento contravencional y normativa aplicable', num: '01',
    subs: [
      { id: 'cap-01-1', text: '1. Autoridad de juzgamiento' },
      { id: 'cap-01-2', text: '2. Juzgados de control y faltas' },
      { id: 'cap-01-3', text: '3. Policía de Córdoba' },
      { id: 'cap-01-4', text: '4. Colegio de Abogados' },
      { id: 'cap-01-5', text: '5. Ministerio Público Fiscal' },
      { id: 'cap-01-6', text: '6. Normativa aplicable' },
      { id: 'cap-01-6-1', text: '6.1 Leyes Provinciales', lvl: 2 },
      { id: 'cap-01-6-2', text: '6.2 Acuerdos del Tribunal Superior de Justicia', lvl: 2 },
      { id: 'cap-01-6-3', text: '6.3 Resoluciones del MPF', lvl: 2 }
    ]
  },
  {
    id: 'cap-02', file: 'capitulos/cap-02.html',
    label: 'Clasificación de casos contravencionales', num: '02',
    subs: [
      { id: 'cap-02-1', text: '1. Introducción y flujograma' },
      { id: 'cap-02-2', text: '2. Ingreso del caso' },
      { id: 'cap-02-2-1', text: '2.1 Por denuncia', lvl: 2 },
      { id: 'cap-02-2-2', text: '2.2 Por acta policial', lvl: 2 },
      { id: 'cap-02-2-3', text: '2.3 De oficio', lvl: 2 },
      { id: 'cap-02-3', text: '3. Realización de medidas urgentes' },
      { id: 'cap-02-4', text: '4. Análisis del ámbito de actuación material y territorial. Remisiones' },
      { id: 'cap-02-4-1', text: '4.1 Caza, pesca y faenamiento clandestino', lvl: 2 },
      { id: 'cap-02-4-2', text: '4.2 Al fuero penal', lvl: 2 },
      { id: 'cap-02-4-2-1', text: '4.2.1 El hecho configura solo delito/s', lvl: 3 },
      { id: 'cap-02-4-2-2', text: '4.2.2 Delitos y contravenciones', lvl: 3 },
      { id: 'cap-02-4-3', text: '4.3 Contravención municipal y provincial', lvl: 2 },
      { id: 'cap-02-4-4', text: '4.4 Por ámbito de actuación territorial', lvl: 2 },
      { id: 'cap-02-4-5', text: '4.5 Ley provincial de Tránsito', lvl: 2 },
      { id: 'cap-02-5', text: '5. Clasificación del caso' },
      { id: 'cap-02-5-1', text: '5.1 Salidas tempranas', lvl: 2 },
      { id: 'cap-02-5-2', text: '5.2 Caso potencial', lvl: 2 },
      { id: 'cap-02-6', text: '6. Remisión por presunción de pena de arresto' },
      { id: 'cap-02-7', text: '7. Resolución luego de la audiencia' },
      { id: 'cap-02-8', text: '8. Notificación a las partes' },
      { id: 'cap-02-9', text: '9. Ficha de clasificación' }
    ]
  },
  {
    id: 'cap-03', file: 'capitulos/cap-03.html',
    label: 'Conexidad entre contravención y delito', num: '03',
    subs: [
      { id: 'cap-03-1', text: '1. Diferentes hipótesis' },
      { id: 'cap-03-1-1', text: '1.1 Una acción se subsume simultáneamente en delito y contravención', lvl: 2 },
      { id: 'cap-03-1-1-1', text: '1.1.1 Algunos ejemplos', lvl: 3 },
      { id: 'cap-03-1-1-2', text: '1.1.2 El dictamen del abrazo. ¿Delito o contravención?', lvl: 3 },
      { id: 'cap-03-1-2', text: '1.2 Autores con acción penal y otros contravencional', lvl: 2 },
      { id: 'cap-03-1-3', text: '1.3 Un solo autor con hechos relacionados', lvl: 2 },
      { id: 'cap-03-1-4', text: '1.4 Un solo autor sin relación entre los hechos', lvl: 2 },
      { id: 'cap-03-2', text: '2. Resolución de conflictos de actuación' },
      { id: 'cap-03-2-1', text: '2.1 Introducción', lvl: 2 },
      { id: 'cap-03-2-2', text: '2.2 Entre Ayudantes Fiscales entre sí', lvl: 2 },
      { id: 'cap-03-2-3', text: '2.3 Entre Ayudante Fiscal y Fiscal de Instrucción', lvl: 2 },
      { id: 'cap-03-2-4', text: '2.4 Entre Jueces de Paz entre sí', lvl: 2 },
      { id: 'cap-03-2-5', text: '2.5 Entre Ayudante Fiscal y Juez de Paz', lvl: 2 }
    ]
  },
  {
    id: 'cap-04', file: 'capitulos/cap-04.html',
    label: 'El perdón judicial en el Código de Convivencia Ciudadana', num: '04',
    subs: [
      { id: 'cap-04-1', text: '1. Introducción' },
      { id: 'cap-04-2', text: '2. El perdón judicial es personal y por cada hecho' },
      { id: 'cap-04-3', text: '3. Momento del dictado y estándar probatorio' },
      { id: 'cap-04-4', text: '4. Requisitos del perdón judicial' },
      { id: 'cap-04-5', text: '5. Supuestos en los que procede' },
      { id: 'cap-04-5-1', text: '5.1 Insignificancia (Art. 25 inc. a)', lvl: 2 },
      { id: 'cap-04-5-2', text: '5.2 Reparación del daño (Art. 25 inc. b)', lvl: 2 },
      { id: 'cap-04-5-3', text: '5.3 El perdón de la víctima (Art. 25 inc. c)', lvl: 2 },
      { id: 'cap-04-6', text: '6. Un modelo racional para la aplicación del perdón judicial' },
      { id: 'cap-04-7', text: '7. Conclusión' }
    ]
  },
  {
    id: 'cap-05', file: 'capitulos/cap-05.html',
    label: 'Investigación de un caso contravencional', num: '05',
    subs: [
      { id: 'cap-05-1', text: '1. Denuncia' },
      { id: 'cap-05-2', text: '2. Declaración testimonial' },
      { id: 'cap-05-3', text: '3. Derecho a no declarar (art. 220 del CPP)' },
      { id: 'cap-05-3-1', text: '3.1 ¿Quiénes pueden abstenerse de declarar?', lvl: 2 },
      { id: 'cap-05-4', text: '4. Criterios generales de redacción' },
      { id: 'cap-05-5', text: '5. ¿Cómo redactar la denuncia y el testimonio?' },
      { id: 'cap-05-5-1', text: '5.1 ¿Qué y cómo ocurrió?', lvl: 2 },
      { id: 'cap-05-5-2', text: '5.2 ¿Cuándo ocurrió?', lvl: 2 },
      { id: 'cap-05-5-3', text: '5.3 ¿Dónde ocurrió?', lvl: 2 },
      { id: 'cap-05-5-4', text: '5.4 ¿Quién lo hizo?', lvl: 2 },
      { id: 'cap-05-5-5', text: '5.5 Preguntas a testigos sobre otros elementos probatorios', lvl: 2 },
      { id: 'cap-05-6', text: '6. Notificación de la contravención. Acta del art. 133' },
      { id: 'cap-05-7', text: '7. Fichado y comunicación de antecedentes' },
      { id: 'cap-05-8', text: '8. Derechos de la víctima' },
      { id: 'cap-05-9', text: '9. Derechos de la persona imputada' },
      { id: 'cap-05-10', text: '10. Contravenciones de instancia privada' },
      { id: 'cap-05-11', text: '11. Incomunicación' },
      { id: 'cap-05-12', text: '12. Otros elementos probatorios' },
      { id: 'cap-05-13', text: '13. Comunicación al Organismo de Control Disciplinario' },
      { id: 'cap-05-14', text: '14. Objetos secuestrados' }
    ]
  },
  {
    id: 'cap-06', file: 'capitulos/cap-06.html',
    label: 'Herramientas prácticas para la fijación del hecho contravencional', num: '06',
    subs: [
      { id: 'cap-06-1', text: '1. ¿Qué es?' },
      { id: 'cap-06-2', text: '2. ¿Qué no es?' },
      { id: 'cap-06-rec', text: 'Recomendaciones prácticas para fijar un hecho' },
      { id: 'cap-06-3', text: '3. Conclusión' }
    ]
  },
  {
    id: 'cap-07', file: 'capitulos/cap-07.html',
    label: 'Contravenciones en contexto de violencia de género', num: '07',
    subs: [
      { id: 'cap-07-1', text: '1. Concepto y marco normativo' },
      { id: 'cap-07-2', text: '2. La conceptualización de la violencia de género' },
      { id: 'cap-07-3', text: '3. Recepción de la denuncia' },
      { id: 'cap-07-4', text: '4. Doble análisis' },
      { id: 'cap-07-5', text: '5. El Principio de debida diligencia reforzada' },
      { id: 'cap-07-6', text: '6. Tratamiento del caso' },
      { id: 'cap-07-7', text: '7. Imputación' },
      { id: 'cap-07-8', text: '8. Unidad Contravencional de Violencia de Género' },
      { id: 'cap-07-9', text: '9. Algunos casos de la UCVG' },
      { id: 'cap-07-10', text: '10. Conexión entre delitos y contravenciones' },
      { id: 'cap-07-11', text: '11. Conclusión' }
    ]
  },
  {
    id: 'cap-08', file: 'capitulos/cap-08.html',
    label: 'Audiencias en materia contravencional', num: '08',
    subs: [
      { id: 'cap-08-1', text: '1. Procedimiento contravencional oral' },
      { id: 'cap-08-2', text: '2. Audiencias contravencionales' },
      { id: 'cap-08-3', text: '3. Funciones de las autoridades de juzgamiento' },
      { id: 'cap-08-4', text: '4. Revisión' },
      { id: 'cap-08-5', text: '5. Ejecución de la pena' },
      { id: 'cap-08-6', text: '6. Propuesta de ficha de notas / hoja de ruta' }
    ]
  },
  {
    id: 'cap-09', file: 'capitulos/cap-09.html',
    label: 'Jurisprudencia contravencional', num: '09',
    subs: [
      { id: 'cap-09-1', text: '1. Fallo Puebla Cocco (TSJ)' },
      { id: 'cap-09-2', text: '2. Fallo Ayerbe (TSJ)' },
      { id: 'cap-09-3', text: '3. Caso Cortez (TSJ)' },
      { id: 'cap-09-4', text: '4. Fallo Depetris (TSJ)' },
      { id: 'cap-09-5', text: '5. Resolución 1/21 DSAJ (MPF)' },
      { id: 'cap-09-6', text: '6. Caso Sánchez (TSJ)' },
      { id: 'cap-09-7', text: '7. Dictámenes 1/21 y 2/21 (FG)' },
      { id: 'cap-09-8', text: '8. Caso Cipolla Sánchez (TSJ)' },
      { id: 'cap-09-9', text: '9. Caso P.A.C. — Un abrazo (05/12/2022)' },
      { id: 'cap-09-10', text: '10. Dictamen N° 7/2023 (FG)' },
      { id: 'cap-09-11', text: '11. Fallo Luna (TSJ)' },
      { id: 'cap-09-12', text: '12. Ayudantes Fiscales móviles (TSJ, 2025)' }
    ]
  },
  { id: 'cap-10', file: 'capitulos/cap-10.html', label: 'Conclusión', num: '10', subs: [] },
  { id: 'cap-11', file: 'capitulos/cap-11.html', label: 'Bibliografía', num: '11', subs: [] }
];

function renderTOCs() {
  const pageGrid = document.getElementById('page-toc-grid');
  const drawerNav = document.getElementById('drawer-toc-links');

  MANUAL_SECTIONS.forEach((sec) => {
    const card = document.createElement('div');
    card.className = 'toc-card';
    const titlePrefix = sec.num ? `<span class="font-montserrat font-bold text-brandblue mr-2">${sec.num}</span>` : '';
    let subsHtml = '';
    if (sec.subs.length) {
      subsHtml = '<ul class="mt-3 space-y-1.5 text-xs text-slate-700">' +
        sec.subs.map((s) => {
          const indent = s.lvl === 3 ? 'pl-8 text-slate-500' : (s.lvl === 2 ? 'pl-4 text-slate-600' : 'font-medium');
          return `<li class="${indent}"><a href="#${s.id}" class="hover:underline">${s.text}</a></li>`;
        }).join('') + '</ul>';
    }
    card.innerHTML = `<a href="#${sec.id}" class="block font-bold text-[15px] text-ink leading-snug">${titlePrefix}${sec.label}</a>${subsHtml}`;
    pageGrid.appendChild(card);

    const link = document.createElement('a');
    link.href = `#${sec.id}`;
    link.dataset.sectionId = sec.id;
    link.className = 'block px-3 py-2 rounded-md text-ink hover:bg-brandbluesoft transition-colors leading-snug';
    link.innerHTML = sec.num
      ? `<span class="font-montserrat font-bold text-brandred mr-1.5 text-xs">${sec.num}</span>${sec.label}`
      : `<span class="font-semibold">${sec.label}</span>`;
    link.addEventListener('click', () => closeDrawer());
    drawerNav.appendChild(link);
  });

  const credLink = document.createElement('a');
  credLink.href = '#creditos';
  credLink.dataset.sectionId = 'creditos';
  credLink.className = 'block px-3 py-2 rounded-md text-ink hover:bg-brandbluesoft transition-colors font-semibold border-t border-slate-200 mt-2 pt-3';
  credLink.textContent = 'Créditos y licencia';
  credLink.addEventListener('click', () => closeDrawer());
  drawerNav.appendChild(credLink);
}

const drawer = document.getElementById('toc-drawer');
const backdrop = document.getElementById('toc-backdrop');
const btnOpen = document.getElementById('btn-open-toc');
const btnClose = document.getElementById('btn-close-toc');

function openDrawer() {
  backdrop.classList.remove('hidden');
  requestAnimationFrame(() => backdrop.classList.remove('opacity-0'));
  drawer.classList.remove('-translate-x-full');
  btnOpen.setAttribute('aria-expanded', 'true');
}

function closeDrawer() {
  drawer.classList.add('-translate-x-full');
  backdrop.classList.add('opacity-0');
  setTimeout(() => backdrop.classList.add('hidden'), 200);
  btnOpen.setAttribute('aria-expanded', 'false');
}

btnOpen.addEventListener('click', openDrawer);
btnClose.addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);

async function loadAllChapters() {
  const container = document.getElementById('capitulos-container');
  if (window.location.protocol === 'file:') {
    document.getElementById('file-protocol-warning').classList.remove('hidden');
  }

  const slots = MANUAL_SECTIONS.map((sec) => {
    const slot = document.createElement('div');
    slot.id = `slot-${sec.id}`;
    slot.innerHTML = `<section id="${sec.id}" data-breadcrumb="${sec.num ? sec.num + ' · ' : ''}${sec.label}" class="chapter-section"><p class="text-sm text-slate-400">Cargando capítulo…</p></section>`;
    container.appendChild(slot);
    return { sec, slot };
  });

  await Promise.all(
    slots.map(async ({ sec, slot }) => {
      try {
        const res = await fetch(sec.file, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        slot.innerHTML = await res.text();
      } catch (err) {
        slot.innerHTML = `<section id="${sec.id}" data-breadcrumb="${sec.label}" class="chapter-section">
          <div class="p-4 rounded-lg bg-slate-50 border border-slate-300 text-slate-700 text-sm">
            Capítulo pendiente de incorporación o error al cargar <code>${sec.file}</code>.
          </div>
        </section>`;
      }
    })
  );

  setupBreadcrumbObserver();
  setupFlujogramaZoom();

  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setupBreadcrumbObserver() {
  const breadcrumbEl = document.getElementById('breadcrumb-current');
  const sections = document.querySelectorAll('section[id][data-breadcrumb]');
  const drawerLinks = document.querySelectorAll('#drawer-toc-links a[data-section-id]');

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = visible.target.id;
      breadcrumbEl.textContent = visible.target.dataset.breadcrumb || 'Manual';
      drawerLinks.forEach((a) => a.classList.toggle('drawer-link-active', a.dataset.sectionId === id));
    },
    { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.25, 0.5] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function setupFlujogramaZoom() {
  const trigger = document.getElementById('btn-expand-flujograma');
  const inlineSvg = document.getElementById('flujograma-svg-inline');
  const modal = document.getElementById('flujo-modal');
  const stage = document.getElementById('flujo-modal-stage');
  const btnCloseModal = document.getElementById('flujo-modal-close');
  const btnIn = document.getElementById('flujo-zoom-in');
  const btnOut = document.getElementById('flujo-zoom-out');
  const btnReset = document.getElementById('flujo-zoom-reset');
  const label = document.getElementById('flujo-zoom-label');

  if (!trigger || !inlineSvg) return;

  let zoom = 1;
  const applyZoom = () => {
    stage.style.width = `${Math.round(1150 * zoom)}px`;
    label.textContent = `${Math.round(zoom * 100)}%`;
  };

  trigger.addEventListener('click', () => {
    stage.innerHTML = inlineSvg.outerHTML;
    const cloned = stage.querySelector('svg');
    if (cloned) cloned.removeAttribute('id');
    zoom = 1;
    applyZoom();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });

  const hideModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  btnCloseModal.addEventListener('click', hideModal);
  btnIn.addEventListener('click', () => { zoom = Math.min(2.5, zoom + 0.25); applyZoom(); });
  btnOut.addEventListener('click', () => { zoom = Math.max(0.6, zoom - 0.25); applyZoom(); });
  btnReset.addEventListener('click', () => { zoom = 1; applyZoom(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) hideModal();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTOCs();
  loadAllChapters();
});
