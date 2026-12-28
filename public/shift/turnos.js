import { semana } from './semana.js';

const { people, slots } = semana;
const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const shifts = {
  M: ['Mañana', '06:00', '14:00'],
  T: ['Tarde', '14:00', '22:00'],
  N: ['Noche', '22:00', '06:00'],
};
const names = {
  ana: 'Jefa de recepción',
  bruno: 'Recepcionista',
  carla: 'Recepcionista',
  diego: 'Recepcionista',
  eva: 'Recepcionista',
  fabio: 'Recepcionista',
  lucia: 'Recepcionista',
  saul: 'Recepcionista',
};
const findPerson = (id) => people.find((p) => p.id === id);
const first = (id) => findPerson(id).name.split(' ')[0];
const byId = (id) => document.getElementById(id);
const small = matchMedia('(max-width: 930px)');
const schedule = byId('schedule'),
  panel = byId('panel'),
  modal = byId('modal');
const paths = {
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0',
  moon: 'M20 14A9 9 0 0 1 10 4 9 9 0 1 0 20 14Z',
  reset: 'M4 4v6h6M4 10a8.3 8.3 0 1 1 .8 6',
  check: 'm4 12 5 5L20 6',
  right: 'M3 12h17m-7-7 7 7-7 7',
  left: 'M21 12H4m7-7-7 7 7 7',
  down: 'm6 9 6 6 6-6',
  close: 'm6 6 12 12M6 18 18 6',
  phone:
    'M7 2.5h10a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V4A1.5 1.5 0 0 1 7 2.5ZM11 18.5h2',
  clock: 'M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
  info: 'M12 11v5m0-9v.4m9 4.6a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
  send: 'M21 3 3 10.4l7.8 2.9L14 21l7-18Zm0 0L10.8 13.3',
  people:
    'M3 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1m-3-13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm4-3a3.5 3.5 0 0 1 0 6.5m1 4c2.3.8 3 2 3 5',
  undo: 'M9 5l-6 6 6 6m-6-6h12a6 6 0 0 1 6 6v2',
  swap: 'M3 7h17l-4-4m5 14H4l4 4',
};
function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>';
}
const av = (id) => '<span class="avatar ' + id + '" aria-hidden="true"></span>';
const typeName = (s) => shifts[s.type][0];
const timing = (s) => shifts[s.type][1] + '–' + shifts[s.type][2] + (s.type === 'N' ? '<sup>+1</sup>' : '');
const slotLabel = (s) => days[s.day] + ' ' + (s.day + 1) + ' · ' + typeName(s);
const toggleTheme = () => {
  const light = document.documentElement.dataset.theme === 'light';
  byId('theme').innerHTML = icon(light ? 'moon' : 'sun');
  byId('theme').title = light ? 'Modo oscuro' : 'Modo claro';
  byId('theme').setAttribute('aria-label', byId('theme').title);
  document.querySelector('meta[name=theme-color]').content = light ? '#f8f9fa' : '#101214';
};
const defaultSlot = slots.find((t) => t.id === 'r33');
let selected = defaultSlot,
  day = 5,
  mode = 'week',
  stage = 0,
  choice = null;
let compare = false;
const options = () => selected.options.filter((o) => !o.reasons.length);
const published = () => stage === 3;
const candidate = () => choice && options().find((o) => o.person === choice);
const covered = () => stage !== 1;
function workerFor(s) {
  if (s !== selected || stage === 0 || (stage === 2 && compare)) return s.person;
  if (stage === 1) return null;
  return choice;
}
const hours = (id) => slots.filter((s) => workerFor(s) === id).length * 8;
function cell(s, id, d) {
  const special = s === selected;
  const empty = !s && stage === 1 && id === selected.person && d === selected.day;
  const offer = !s && stage === 1 && id === choice && d === selected.day;
  if (empty) return '<div class="vacancy">Vacante<small>' + timing(selected) + '</small></div>';
  if (offer) return '<div class="suggestion">' + icon('check') + 'Relevo</div>';
  if (!s) return '<span class="off" aria-label="Libre">–</span>';
  const type = s.type;
  const state = special ? (stage >= 2 && !compare ? ' assigned' : ' target') : '';
  const label =
    findPerson(id).name +
    ', ' +
    slotLabel(s) +
    ', ' +
    shifts[type][1] +
    ' a ' +
    shifts[type][2] +
    (type === 'N' ? ' del día siguiente' : '');
  return `<button class="slot ${type}${state}" data-act="slot" data-id="${s.id}" ${stage === 0 ? 'aria-pressed="' + special + '"' : ''} title="${label}">
    <span class="type">${typeName(s)}<i class="bars"></i></span>
    <span class="time">${timing(s)}</span>
    <span class="short-time">${shifts[type][1].slice(0, 2)}–${shifts[type][2].slice(0, 2)}${type === 'N' ? '<sup>+1</sup>' : ''}</span><span class="visually-hidden">${findPerson(id).name}, ${days[d]} ${d + 1}${type === 'N' ? ', termina al día siguiente' : ''}</span></button>`;
}
function weekGrid() {
  const columns = days
    .map(
      (name, i) =>
        `<div class="column ${i === selected.day ? 'focus-col' : ''}"><button data-act="day" data-id="${i}"><b>0${i + 1}</b><span>${name.slice(0, 3)}<small>${i === selected.day && !covered() ? 4 : 5}/5</small></span><span class="visually-hidden">Ver ${name} ${i + 1}</span></button></div>`,
    )
    .join('');
  return `<div class="board" role="group" aria-label="Cuadrante de personal">
    <div class="week-row top-row"><div class="team">Equipo · 8 <small>Horas</small></div>${columns}</div>
    ${people
      .map((p) => {
        const active = stage === 1 ? choice === p.id : workerFor(selected) === p.id;
        const label = p.name + ' · ' + hours(p.id) + ' horas';
        return `<div class="week-row ${active ? 'active' : ''}"><button class="who" data-act="person" data-id="${p.id}" title="Ver semana de ${p.name}">
        ${av(p.id)}<span>${p.name}<small>${names[p.id]}</small></span><span class="hours" title="${label}">${hours(p.id)}<small>/${p.max}</small></span><span class="visually-hidden">Ver semana</span></button>
        ${days
          .map(
            (_, d) =>
              `<div class="tile ${d === selected.day ? 'focus-col' : ''}">${cell(
                slots.find((s) => s.day === d && workerFor(s) === p.id),
                p.id,
                d,
              )}</div>`,
          )
          .join('')}</div>`;
      })
      .join('')}</div>`;
}
function dayGrid() {
  return `<div class="day-tabs" role="group" aria-label="Día de la semana">
    ${days.map((n, d) => `<button data-act="day" data-id="${d}" aria-pressed="${day === d}">${n.slice(0, 3)}<b>0${d + 1}</b><span class="visually-hidden">${n} ${d + 1}</span></button>`).join('')}
    </div><div class="agenda">${slots
      .filter((s) => s.day === day)
      .map((s) => {
        const id = workerFor(s);
        return `<button class="line ${s.type} ${s === selected ? 'spot' : ''}" data-act="slot" data-id="${s.id}">
        <i class="bars"></i><span>${timing(s)}<small>${typeName(s)}</small></span>
        ${id ? av(id) : icon('clock')}<b>${id ? findPerson(id).name : 'Vacante'}</b>
      </button>`;
      })
      .join('')}</div>`;
}
function showSchedule() {
  const week = !small.matches && mode === 'week';
  const status = ['Publicada · v1', 'Borrador', 'Vista previa', 'Publicada · v2'][stage];
  const count = covered() ? 35 : 34;
  schedule.innerHTML = `
    <div class="hotel"><span class="hotel-mark" aria-hidden="true"></span>Hotel Nácar <span>/</span> Recepción <span class="version v${stage}">${stage === 1 ? icon('clock') : icon('check')}${stage === 2 && compare ? 'Publicada · v1' : status}</span></div>
    <div class="subbar"><h1>1–7 de febrero <span>2027</span></h1>
      ${small.matches ? '' : `<div class="switch" aria-label="Vista" role="group"><button aria-pressed="${week}" data-act="week">Semana</button><button aria-pressed="${!week}" data-act="daily">Día</button></div>`}
    </div>
    ${week ? weekGrid() : dayGrid()}
    <div class="stats"><span class="${covered() ? '' : 'warning'}">${icon(covered() ? 'check' : 'info')}<b>${count}/35</b> plazas</span><span>${icon('clock')}<b>${count * 8} h</b> asignadas</span>
      <small>Hora de Canarias <span>·</span> +1 día siguiente</small></div>
    <p class="hint">${stage === 0 ? 'Elige cualquier turno para simular una ausencia.' : stage === 1 ? 'La plantilla sigue viendo la versión 1.' : stage === 2 ? 'Compara ambas versiones antes de publicar.' : 'La versión 2 solo existe en esta demo.'}</p>`;
}
function banner(s) {
  return `<div class="scene ${s.type}"><div><span>${slotLabel(s)}</span>
    <strong>${timing(s)}</strong><small>Recepción · Tenerife</small></div></div>`;
}
const button = (act, txt, ic = 'right') =>
  `<button class="primary" data-act="${act}">${txt}${icon(ic)}</button>`;
const textButton = (act, txt, ic = 'left') =>
  `<button class="subtle" data-act="${act}">${icon(ic)}${txt}</button>`;
function selection() {
  const p = findPerson(selected.person);
  return `<div class="intro">${banner(selected)}
    <div class="personline">${av(p.id)}<span>${p.name}<small>${names[p.id]}</small></span><button class="link" data-act="picker">Cambiar turno</button></div>
    <h2 tabindex="-1">${first(p.id)} no puede venir.</h2>
    <p>Busca quién puede cubrir ${selected.type === 'N' ? 'la noche' : selected.type === 'T' ? 'la tarde' : 'la mañana'} del ${days[selected.day].toLowerCase()} sin cambiar los otros 34 turnos.</p>
    ${button('simulate', 'Simular ausencia')}
    <details class="rules" ${matchMedia('(min-width:721px)').matches ? 'open' : ''}><summary>Reglas de este equipo ${icon('down')}</summary>
      <dl><div><dt>Descanso mínimo</dt><dd>12 h</dd></div><div><dt>Noches consecutivas</dt><dd>Máximo 2</dd></div><div><dt>Duración del turno</dt><dd>8 h</dd></div></dl>
    </details></div>`;
}
function compactSlot() {
  return `<div class="compact ${selected.type}">${av(selected.person)}<div><span>${findPerson(selected.person).name}</span><small>${days[selected.day]} ${selected.day + 1} · ${timing(selected)}</small></div><i class="bars"></i></div>`;
}
function candidates() {
  const valid = options();
  const rejected = selected.options.filter((o) => o.reasons.length);
  return `${compactSlot()}
    <h2 tabindex="-1">${valid.length ? 'Elige el relevo.' : 'Sin relevo directo.'}</h2>
    <p>${valid.length ? (valid.length === 1 ? 'Solo una persona cumple todas las reglas.' : 'Dos personas cumplen todas las reglas. Compara sus descansos.') : 'Nadie puede cubrir estas ocho horas sin cambiar otros turnos. La versión publicada queda intacta.'}</p>
    ${
      valid.length
        ? `<div class="choices" role="group" aria-label="Personas disponibles">${valid
            .map((c, index) => {
              const p = findPerson(c.person);
              const rest =
                c.prev !== null
                  ? c.prev + ' h de descanso previo'
                  : c.next !== null
                    ? c.next + ' h de descanso posterior'
                    : 'Sin turnos contiguos';
              return `<button data-act="pick" data-id="${p.id}" aria-pressed="${p.id === choice}" class="choice">
       <span class="radio"></span>${av(p.id)}
       <span>${p.name} ${!index ? '<small class="recommend">Sugerido</small>' : ''}
       <small>${rest}</small></span>
       <b>${c.before} → ${c.after} h</b></button>`;
            })
            .join('')}</div>
    ${selected === defaultSlot ? `<p class="reason">${choice === 'saul' ? 'Saúl llega a su objetivo de 24 h sin encadenar noches.' : 'Ana llega a 40 h y trabajaría dos noches seguidas, el máximo permitido.'}</p>` : ''}
    ${button('review', 'Revisar cambio')}`
        : button('different', 'Elegir otro turno', 'swap')
    }
    ${textButton('undo', 'Deshacer ausencia', 'undo')}
    <details class="rejects" ${!valid.length ? 'open' : ''}><summary>Descartes · ${rejected.length}${icon('down')}</summary>
      ${rejected.map((c) => `<div>${av(c.person)}<span>${findPerson(c.person).name}<small>${c.reasons.join(' ')}</small></span></div>`).join('')}
    </details>`;
}
function transfer() {
  const c = candidate();
  const original = hoursBefore(selected.person);
  return `<div class="transfer ${compare ? 'original' : ''}">
  <div>${av(selected.person)}<span>${findPerson(selected.person).name}<small>${compare ? 'Turno original' : 'Ausencia'}</small></span><b>${compare ? original : original + ' → ' + (original - 8)} h</b></div>
  <div>${av(choice)}<span>${findPerson(choice).name}<small>${compare ? 'Día libre' : 'Relevo'}</small></span><b>${compare ? c.before : c.before + ' → ' + c.after} h</b></div>
  </div>`;
}
const hoursBefore = (id) => slots.filter((s) => s.person === id).length * 8;
function review() {
  return `${banner(selected)}
    <h2 tabindex="-1">${compare ? 'Semana original.' : 'Un único cambio.'}</h2><p>${compare ? first(selected.person) + ' tiene asignado el turno. ' + first(choice) + ' libra ese día en la versión publicada.' : first(choice) + ' cubre el turno de ' + first(selected.person) + '. Las otras 34 asignaciones se mantienen.'}</p>
    ${transfer()}
    <div class="switch compare" role="group" aria-label="Comparar versiones">
      <button data-act="before" aria-pressed="${compare}">Original · v1</button>
      <button data-act="after" aria-pressed="${!compare}">Propuesta</button>
    </div>
    <div class="checks">${icon('check')}35 de 35 plazas · 280 h de servicio</div>
    ${compare ? button('after', 'Ver propuesta') : button('publish', 'Publicar versión 2', 'send')}
    ${textButton('return', 'Volver a los relevos')}`;
}
function result() {
  return `<div class="done">${icon('check')}</div>
    <h2 tabindex="-1">Turno cubierto.</h2>
    <p>La versión 2 ya está en el cuadrante de ejemplo. ${first(choice)} entra el ${days[selected.day].toLowerCase()} a las ${shifts[selected.type][1]}.</p>
    ${transfer()}
    <dl><div><dt>Plazas cubiertas</dt><dd>35 / 35</dd></div><div><dt>Horas recuperadas</dt><dd>+8 h</dd></div><div><dt>Otros turnos modificados</dt><dd>0</dd></div></dl>
    ${button('employee', 'Ver semana de ' + first(choice), 'phone')}
    ${textButton('reset', 'Probar otra ausencia', 'reset')}`;
}
function showPanel() {
  panel.innerHTML = `<div class="guide-head">
    <strong>Resolver una ausencia</strong>
    <button class="restart" data-act="reset">${icon('reset')}Reiniciar</button>
    </div>
    <div class="steps" role="progressbar" aria-label="Resolución de la ausencia" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${stage + 1}">${[0, 1, 2, 3].map((n) => `<i class="${n <= stage ? 'reached' : ''}"></i>`).join('')}</div>
    <div class="content">${[selection, candidates, review, result][stage]()}</div>
    <div class="demo-note">${icon('info')}<span>Simulación con datos ficticios. Los cambios solo se ven aquí.</span></div>`;
}
function draw(message, focus) {
  showSchedule();
  showPanel();
  if (message) byId('announcement').textContent = message;
  if (focus) {
    const target = document.querySelector(focus);
    target?.focus({ preventScroll: true });
  }
}
function next(step, msg = '') {
  stage = step;
  day = selected.day;
  compare = false;
  if (stage === 0) {
    choice = null;
  }
  draw(msg, '#panel h2');
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function reset() {
  selected = defaultSlot;
  mode = 'week';
  if (location.hash === '#ana') history.replaceState(null, '', location.pathname);
  next(0, 'Demo reiniciada. Semana original publicada.');
}
function dialog(title, body) {
  modal.innerHTML = `<div class="dialog-top"><h2 id="modal-heading">${title}</h2>
    <button class="icon-btn" type="button" aria-label="Cerrar" data-act="close" autofocus>${icon('close')}</button></div>${body}`;
  if (!modal.open) modal.showModal();
  else modal.querySelector('[data-act=close]').focus({ preventScroll: true });
  modal.scrollTop = 0;
}
function personal(id) {
  const p = findPerson(id);
  const items = days
    .map((name, d) => {
      const s = slots.find((t) => t.day === d && workerFor(t) === id);
      return `<div class="personal-row ${s?.type || ''} ${s && s === selected ? 'spot' : ''}"><span>${name} ${d + 1}</span>${s ? `<i class="bars"></i>${typeName(s)}<b>${timing(s)}</b>` : '<small>Libre</small>'}</div>`;
    })
    .join('');
  dialog(
    'Semana de ' + first(id),
    `<div class="compact employee">${av(id)}<div>${p.name}<small>${stage === 0 ? 'Publicada · v1' : published() ? 'Publicada · v2' : compare ? 'Original · v1' : 'Borrador'} · 1–7 feb 2027</small></div><b>${hours(id)} h</b></div>${items}
    <p>Hora de Canarias · +1 indica el día siguiente.</p>`,
  );
}
function picker(d = selected.day) {
  dialog(
    'Elige un turno',
    `<p>Selecciona el día y la persona que va a faltar. Cada escenario empieza con las 35 plazas cubiertas.</p>
   <div class="day-tabs" role="group" aria-label="Elegir día">${days.map((name, i) => `<button data-act="pickday" data-id="${i}" aria-pressed="${i === d}">${name.slice(0, 3)}<b>0${i + 1}</b><span class="visually-hidden">${name} ${i + 1}</span></button>`).join('')}</div>
   <div class="agenda">${slots
     .filter((s) => s.day === d)
     .map(
       (s) =>
         `<button class="line ${s.type} ${s === selected ? 'spot' : ''}" data-act="select" data-id="${s.id}"><i class="bars"></i><span>${timing(s)}<small>${typeName(s)}</small></span>${av(s.person)}<b>${findPerson(s.person).name}</b></button>`,
     )
     .join('')}</div>`,
  );
}
function openShift(s) {
  const id = workerFor(s);
  dialog(
    slotLabel(s),
    `${banner(s)}<div class="compact">${av(id || selected.person)}<div>${id ? findPerson(id).name : 'Vacante'}<small>${id ? 'Recepción · ' + hours(id) + ' h esta semana' : 'Sin asignar'}</small></div></div>
    ${id ? button('roster', 'Ver semana de ' + first(id), 'phone') : ''}
    ${s !== selected ? textButton('fresh', 'Iniciar otro ejemplo con este turno', 'reset') : ''}`,
  );
  modal.dataset.slot = s.id;
}
function setSlot(id) {
  modal.close();
  selected = slots.find((s) => s.id === id);
  next(0, 'Seleccionado ' + slotLabel(selected) + ' de ' + findPerson(selected.person).name);
}
function interact(action, id) {
  switch (action) {
    case 'skip':
      return panel.querySelector('h2').focus();
    case 'reset':
      return reset();
    case 'simulate':
      choice = options()[0]?.person;
      return next(1, options().length + ' relevos disponibles');
    case 'pick':
      choice = id;
      return draw('Relevo seleccionado: ' + findPerson(id).name, '[data-act="pick"][aria-pressed=true]');
    case 'undo':
      return next(0, 'Se ha restaurado el turno.');
    case 'return':
      return next(1);
    case 'review':
      if (candidate()) return next(2);
      break;
    case 'before':
    case 'after':
      compare = action === 'before';
      day = selected.day;
      return draw(
        'Cuadrante de ' + (compare ? 'la versión original' : 'la propuesta'),
        '.compare [aria-pressed=true]',
      );
    case 'publish':
      if (stage === 2 && candidate()) return next(3, 'Publicación simulada. Versión 2.');
      break;
    case 'employee':
      return personal(choice);
    case 'person':
      return personal(id);
    case 'slot':
      if (stage !== 0) return openShift(slots.find((s) => s.id === id));
      return setSlot(id);
    case 'week':
      mode = 'week';
      showSchedule();
      return schedule.querySelector('[data-act=week]').focus({ preventScroll: true });
    case 'daily':
    case 'day':
      day = action === 'daily' ? selected.day : Number(id);
      mode = 'day';
      showSchedule();
      return schedule.querySelector('[data-act=day][aria-pressed=true]').focus({ preventScroll: true });
    case 'select':
      return setSlot(id);
    case 'different':
    case 'picker':
      return picker();
    case 'pickday':
      picker(Number(id));
      return modal.querySelector('[data-act=pickday][aria-pressed=true]').focus({ preventScroll: true });
    case 'fresh':
      return setSlot(modal.dataset.slot);
    case 'roster':
      return personal(workerFor(slots.find((s) => s.id === modal.dataset.slot)));
    case 'close':
      return modal.close();
  }
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-act]');
  if (btn) interact(btn.dataset.act, btn.dataset.id);
});
modal.addEventListener('click', (event) => {
  if (event.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
    modal.close();
});
byId('theme').onclick = () => {
  document.documentElement.dataset.theme =
    document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  toggleTheme();
};
function route() {
  const story = location.hash === '#caso';
  if (modal.open) modal.close();
  byId('demo').hidden = story;
  byId('case').hidden = !story;
  byId('story').textContent = story ? 'Probar demo' : 'Caso de estudio';
  byId('story').href = story ? '#demo' : '#caso';
  document.title = story ? 'Shift · Caso de estudio — JMDCore' : 'Shift · Demo interactiva — JMDCore';
  if (story) byId('case').querySelector('h1').focus({ preventScroll: true });
  else if (location.hash === '#ana') {
    selected = defaultSlot;
    choice = 'ana';
    next(1);
  } else if (document.activeElement === byId('story') || location.hash === '#demo')
    panel.querySelector('h2').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
small.addEventListener('change', () => showSchedule());
toggleTheme();
draw();
route();
