/* app.js — PWA Efectivo Atrás · Mobile-First */
'use strict';

// ── Registrar Service Worker ───────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// ── Estado global ──────────────────────────────────────────────
const S = {
  tab: 'sim',
  sim: { flow:'qr', step:0, fb:true, sec:true, fr:false },
  exp: { dim:'all', pid:null },
};

// ── Helpers ────────────────────────────────────────────────────
const q  = s => document.querySelector(s);
const qq = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));

const DIM = {
  all:'Todas', utilidad:'Utilidad', confianza:'Confianza',
  seguridad:'Seguridad', friccion:'Fricción', comparacion:'vs Efectivo'
};
const DIM_COLOR = {
  utilidad:'#60a5fa', confianza:'#34d399', seguridad:'#c084fc',
  friccion:'#fbbf24', comparacion:'#f87171'
};
const DIM_BG = {
  utilidad:'#1e3a5f20', confianza:'#1a3a2e20', seguridad:'#3a1a3a20',
  friccion:'#3a2e1a20', comparacion:'#3a1a1a20'
};

// ── Render ─────────────────────────────────────────────────────
function render() {
  q('#screen').innerHTML =
    S.tab==='sim' ? renderSim() :
    S.tab==='exp' ? renderExp() :
                   renderMap();
  q('#screen').scrollTop = 0;
  bind();
}

// ════════════════════════════════════════════════════════════════
// PANTALLA 1 — SIMULADOR
// ════════════════════════════════════════════════════════════════
function simMetrics() {
  const flow = DATA.flows[S.sim.flow];
  const done = flow.pasos.slice(0, S.sim.step + 1);
  let t = 0, f = 0;
  done.forEach(p => {
    let pt = p.s;
    if (!S.sim.fb  && p.fb)  { pt += 1.5; f += 0.15; }
    if (!S.sim.sec && p.sec) { pt += 2;   f += 0.2;  }
    if (S.sim.fr)             { pt += p.fr * 2.5; f += p.fr * 0.8; }
    t += pt; f += p.fr;
  });
  const conf = clamp(100 - f*18 + (S.sim.fb?12:0) + (S.sim.sec?18:0), 0, 100);
  return { t:t.toFixed(1), f:clamp(f,0,10).toFixed(1), conf:Math.round(conf),
           done:done.length, total:flow.pasos.length };
}

function renderSim() {
  const { flow, step, fb, sec, fr } = S.sim;
  const fd = DATA.flows[flow];
  const m  = simMetrics();
  const cur = fd.pasos[step];
  const finished = step >= fd.pasos.length;

  const confColor = m.conf>=70?'#10b981':m.conf>=40?'#f59e0b':'#ef4444';

  // Chips de métodos
  const methodChips = Object.entries(DATA.flows).map(([k,v]) =>
    `<button class="chip ${flow===k?'chip-on':''}" data-method="${k}">${v.emoji} ${v.nombre}</button>`
  ).join('');

  // Track de pasos
  const track = fd.pasos.map((p,i) => {
    const cls = i < step ? 'done' : i === step ? 'active' : 'pending';
    return `<div class="step-wrap">
      <div class="step-dot ${cls}">${i<step?'✓':i+1}</div>
      <div class="step-name">${esc(p.n)}</div>
    </div>${i<fd.pasos.length-1?`<div class="step-line ${i<step?'done':''}"></div>`:''}`;
  }).join('');

  // Tarjeta de paso actual
  const stepCard = finished
    ? `<div class="result-card">
        <div class="result-icon">✅</div>
        <div class="result-title">Pago completado</div>
        <div class="result-sub">${esc(fd.nombre)} · ${m.t}s · Confianza ${m.conf}%</div>
       </div>`
    : `<div class="step-card">
        <div class="step-num">Paso ${step+1} de ${m.total}</div>
        <div class="step-title">${esc(cur.n)}</div>
        <div class="step-desc">${esc(cur.desc)}</div>
        ${!fb && cur.fb  ? '<div class="warn-tag">⚠ Sin retroalimentación visual — el usuario no sabe si el pago pasó</div>' : ''}
        ${!sec && cur.sec? '<div class="warn-tag amber">⚠ Sin señal de seguridad — incertidumbre sobre el respaldo institucional</div>' : ''}
       </div>`;

  return `
<div class="screen-pad">
  <div class="screen-title">🎮 Simulador de Pago</div>
  <div class="screen-sub">Activa o desactiva señales del marco teórico y observa el impacto en tiempo real.</div>

  <!-- Selector de método -->
  <div class="chip-row">${methodChips}</div>

  <!-- Métricas -->
  <div class="metric-strip">
    <div class="metric-box">
      <div class="metric-val" style="color:#818cf8">${m.t}s</div>
      <div class="metric-lbl">⏱ Tiempo</div>
    </div>
    <div class="metric-box">
      <div class="metric-val" style="color:${m.f>3?'#ef4444':m.f>1.5?'#f59e0b':'#10b981'}">${m.f}</div>
      <div class="metric-lbl">⚡ Fricción</div>
    </div>
    <div class="metric-box">
      <div class="metric-val" style="color:${confColor}">${m.conf}%</div>
      <div class="metric-lbl">🛡 Confianza</div>
    </div>
  </div>

  <!-- Barra de confianza -->
  <div class="prog-wrap">
    <div class="prog-label"><span>Confianza percibida</span><span>${m.conf}%</span></div>
    <div class="prog-track"><div class="prog-fill" style="width:${m.conf}%;background:${confColor}"></div></div>
  </div>

  <!-- Track visual -->
  <div class="track-scroll">${track}</div>

  <!-- Tarjeta del paso -->
  ${stepCard}

  <!-- Controles de navegación -->
  <div class="nav-controls">
    <button class="ctrl-btn" id="sim-prev" ${step===0?'disabled':''}>← Anterior</button>
    <button class="ctrl-btn ghost" id="sim-reset">↺ Reiniciar</button>
    <button class="ctrl-btn" id="sim-next" ${finished?'disabled':''}>Siguiente →</button>
  </div>

  <!-- Toggles del marco teórico -->
  <div class="toggle-section">
    <div class="toggle-title">Marco teórico — activar / desactivar</div>
    ${toggleRow('fb', fb, 'Retroalimentación visual inmediata', 'Allums — feedback del pago móvil')}
    ${toggleRow('sec', sec, 'Señales de seguridad institucional', 'Sharp et al. — confianza e imagen')}
    ${toggleRow('fr', fr, 'Fricción adicional activada', 'Allums — carga cognitiva y pasos extra')}
  </div>
</div>`;
}

function toggleRow(key, val, label, sub) {
  return `<div class="toggle-row">
    <div class="toggle-txt">
      <div class="toggle-lbl">${label}</div>
      <div class="toggle-sub">${sub}</div>
    </div>
    <label class="sw"><input type="checkbox" data-tog="${key}" ${val?'checked':''}><span class="sw-track"></span></label>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
// PANTALLA 2 — EXPLORADOR DE PARTICIPANTES
// ════════════════════════════════════════════════════════════════
function renderExp() {
  const { dim, pid } = S.exp;

  // Si hay participante seleccionado → vista detalle
  if (pid) return renderPidDetail(pid);

  // Filtro de dimensiones
  const dimChips = Object.entries(DIM).map(([k,v]) =>
    `<button class="chip ${dim===k?'chip-on':''}" data-dim="${k}">${v}</button>`
  ).join('');

  // Hallazgos filtrados
  const filtered = dim==='all' ? DATA.findings : DATA.findings.filter(f=>f.dim===dim);

  // Agrupar por participante
  const byPid = {};
  DATA.participants.forEach(p => { byPid[p.id] = { p, findings:[] }; });
  filtered.forEach(f => { if(byPid[f.pid]) byPid[f.pid].findings.push(f); });

  const cards = DATA.participants.map(p => {
    const pf = byPid[p.id].findings;
    if (pf.length === 0 && dim !== 'all') return '';
    const dimCounts = {};
    pf.forEach(f => { dimCounts[f.dim] = (dimCounts[f.dim]||0)+1; });
    const dimDots = Object.entries(dimCounts).map(([d,n]) =>
      `<span class="dim-dot" style="background:${DIM_COLOR[d]}20;color:${DIM_COLOR[d]}">${DIM[d]} ${n}</span>`
    ).join('');

    return `<div class="p-card" data-pid="${p.id}">
      <div class="p-card-top">
        <div class="p-avatar">${p.id}</div>
        <div class="p-info">
          <div class="p-uni">${p.uni} · ${p.ciudad}</div>
          <div class="p-meta">${p.edad} años · ${p.genero==='F'?'Femenino':'Masculino'}</div>
        </div>
        <div class="p-count">${pf.length}<div class="p-count-lbl">relatos</div></div>
      </div>
      <div class="p-apps">${p.apps.map(a=>`<span class="app-tag">${esc(a)}</span>`).join('')}</div>
      ${dimDots?`<div class="dim-dots">${dimDots}</div>`:''}
    </div>`;
  }).join('');

  return `
<div class="screen-pad">
  <div class="screen-title">👥 Explorador de Participantes</div>
  <div class="screen-sub">P01–P12 · Toca cualquier tarjeta para ver los relatos originales con trazabilidad.</div>
  <div class="chip-row">${dimChips}</div>
  <div class="p-grid">${cards || '<div class="empty">Sin hallazgos para este filtro</div>'}</div>
</div>`;
}

function renderPidDetail(pid) {
  const p = DATA.participants.find(x=>x.id===pid);
  const findings = DATA.findings.filter(f=>f.pid===pid);
  const cards = findings.map(f => `
    <div class="finding-card" style="border-color:${DIM_COLOR[f.dim]}40">
      <div class="finding-dim" style="color:${DIM_COLOR[f.dim]}">${DIM[f.dim]}</div>
      <div class="finding-quote">"${esc(f.texto)}"</div>
      <div class="finding-src">📄 ${esc(f.fuente)} · ${f.fecha}</div>
    </div>`).join('');

  return `
<div class="screen-pad">
  <button class="back-btn" data-back="exp">← Participantes</button>
  <div class="detail-header">
    <div class="detail-avatar">${pid}</div>
    <div>
      <div class="detail-uni">${p.uni} · ${p.ciudad}</div>
      <div class="detail-meta">${p.edad} años · ${p.genero==='F'?'Femenino':'Masculino'}</div>
      <div class="p-apps" style="margin-top:.4rem">${p.apps.map(a=>`<span class="app-tag">${esc(a)}</span>`).join('')}</div>
    </div>
  </div>
  <div class="findings-count">${findings.length} relato${findings.length!==1?'s':''} registrado${findings.length!==1?'s':''}</div>
  <div>${cards || '<div class="empty">Sin relatos registrados</div>'}</div>
</div>`;
}

// ════════════════════════════════════════════════════════════════
// PANTALLA 3 — MAPA DE FRICCIONES
// ════════════════════════════════════════════════════════════════
function renderMap() {
  const dig = DATA.frictions.filter(f=>f.digital);
  const efe = DATA.frictions.filter(f=>!f.digital);
  const impColor = i => i===3?'#ef4444':i===2?'#f59e0b':'#10b981';
  const impLabel = i => i===3?'crítico':i===2?'alto':'medio';

  const frCard = f => `
    <div class="fr-card" style="border-color:${impColor(f.impacto)}">
      <div class="fr-top">
        <span class="fr-tag">${esc(f.tag)}</span>
        <span class="fr-imp" style="color:${impColor(f.impacto)}">${impLabel(f.impacto)}</span>
      </div>
      <div class="fr-desc">${esc(f.desc)}</div>
      <div class="fr-pid">👤 ${f.pid}</div>
    </div>`;

  const recCard = r => `
    <div class="rec-card">
      <div class="rec-p" style="color:${r.p==='alta'?'#f59e0b':'#10b981'}">${r.p}</div>
      <div class="rec-title">${esc(r.titulo)}</div>
      <div class="rec-desc">${esc(r.desc)}</div>
      <div class="rec-marco">📚 ${esc(r.marco)}</div>
    </div>`;

  const critN = DATA.frictions.filter(f=>f.impacto===3).length;
  const altoN = DATA.frictions.filter(f=>f.impacto===2).length;

  return `
<div class="screen-pad">
  <div class="screen-title">🗺️ Mapa de Fricciones</div>
  <div class="screen-sub">Puntos de dolor digitales vs. efectivo y criterios de diseño accionables.</div>

  <div class="stat-row">
    <div class="stat-box" style="border-color:#ef4444">
      <div class="stat-val" style="color:#ef4444">${critN}</div>
      <div class="stat-lbl">Críticas</div>
    </div>
    <div class="stat-box" style="border-color:#f59e0b">
      <div class="stat-val" style="color:#f59e0b">${altoN}</div>
      <div class="stat-lbl">Altas</div>
    </div>
    <div class="stat-box" style="border-color:#6366f1">
      <div class="stat-val" style="color:#818cf8">${DATA.recs.length}</div>
      <div class="stat-lbl">Criterios</div>
    </div>
  </div>

  <div class="section-label">📱 Fricciones · Pago Digital</div>
  <div>${dig.map(frCard).join('')}</div>

  <div class="section-label" style="margin-top:1.25rem">💵 Fricciones · Efectivo</div>
  <div>${efe.map(frCard).join('')}</div>

  <div class="section-label" style="margin-top:1.25rem">✅ Recomendaciones de diseño</div>
  <div class="screen-sub" style="margin-bottom:.75rem">Marco: Allums + Sharp, Preece & Rogers</div>
  <div>${DATA.recs.map(recCard).join('')}</div>
</div>`;
}

// ── Bind events ────────────────────────────────────────────────
function bind() {
  // Toggles del simulador
  qq('[data-tog]').forEach(el => el.addEventListener('change', () => {
    S.sim[el.dataset.tog] = el.checked;
    render();
  }));
  // Selector de método
  qq('[data-method]').forEach(el => el.addEventListener('click', () => {
    S.sim.flow = el.dataset.method; S.sim.step = 0; render();
  }));
  // Controles paso
  q('#sim-next')?.addEventListener('click', () => {
    if (S.sim.step < DATA.flows[S.sim.flow].pasos.length) { S.sim.step++; render(); }
  });
  q('#sim-prev')?.addEventListener('click', () => {
    if (S.sim.step > 0) { S.sim.step--; render(); }
  });
  q('#sim-reset')?.addEventListener('click', () => { S.sim.step = 0; render(); });

  // Filtro dimensión explorador
  qq('[data-dim]').forEach(el => el.addEventListener('click', () => {
    S.exp.dim = el.dataset.dim; render();
  }));
  // Tarjeta participante → detalle
  qq('[data-pid]').forEach(el => el.addEventListener('click', () => {
    S.exp.pid = el.dataset.pid; render();
  }));
  // Botón volver
  q('[data-back]')?.addEventListener('click', () => {
    S.exp.pid = null; render();
  });
}

// ── Tab bar ────────────────────────────────────────────────────
qq('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
  S.tab = btn.dataset.tab;
  qq('.tab-btn').forEach(b => b.classList.toggle('tab-on', b.dataset.tab === S.tab));
  render();
}));

// ── Init ───────────────────────────────────────────────────────
render();
