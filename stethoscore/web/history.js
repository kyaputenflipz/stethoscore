"use strict";
/* Evolução de um indicador: clicar no nome abre o gráfico e a tabela, mês a mês */

const IH = { code: null, doc: null };
const nameBtn = (code, name, printable) => printable ? `<span class="ind-name">${esc(name)}</span>`
  : `<button type="button" class="ind-name ind-open" data-hist="${esc(code)}" title="${esc(T("ih_open"))}">${esc(name)}</button>`;
/* O mesmo indicador noutro mês; o código pode mudar de versão entre anos (2013.261.01 → 2026.261.02) */
function itemIn(doc, code) {
  const id = biId(code);
  return doc?.items.find(i => i.ind.codigo === code) || (id === null ? null : doc?.items.find(i => biId(i.ind.codigo) === id)) || null;
}
/* Distância ao intervalo esperado: serve para dizer se a mudança foi boa ou má */
const distGoal = (ind, v) => v < +ind.min_esper ? +ind.min_esper - v : v > +ind.max_esper ? v - +ind.max_esper : 0;
/* Limites com significado (sem o 0 e o máximo teórico, que só fecham o intervalo) */
function realLimits(ind) {
  const [D, E, F, G] = [ind.min_aceit, ind.min_esper, ind.max_esper, ind.max_aceit].map(Number);
  return [...new Set([...(E > 0 ? [E] : []), ...(E > 0 && D > 0 ? [D] : []), ...(F < G ? [F, G] : [])])];
}
const valDec = max => max >= 1000 ? 0 : max >= 10 ? 1 : 2;

function histScale(vals, limits, cap) {
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const span = Math.max(hi - lo, Math.abs(hi) * 0.08, 0.04);
  // os limites entram no gráfico se não esmagarem a linha; a legenda diz sempre quais são
  [...limits].sort((a, b) => Math.max(lo - a, a - hi) - Math.max(lo - b, b - hi)).forEach(l => {
    const a = Math.min(lo, l), b = Math.max(hi, l);
    if (b - a <= span * 6) { lo = a; hi = b; }
  });
  const pad = Math.max((hi - lo) * 0.12, span * 0.25), min0 = lo >= 0;
  lo -= pad; hi += pad;
  const raw = (hi - lo) / 4, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find(k => k * p >= raw) * p;
  lo = Math.floor(lo / step + 1e-9) * step; hi = Math.ceil(hi / step - 1e-9) * step;
  if (min0) lo = Math.max(0, lo);
  const top = Math.max(...vals) <= cap ? cap : Infinity;     // não passar dos 100% (ou de 1 nos índices)
  return { lo, hi: Math.min(hi, top), step };
}

function indicatorHistory(code, raw) {
  const runs = trendRuns();
  const names = new Map();
  runs.forEach(r => r.docs.forEach(d => names.set(d.raw, d.name)));
  const items = r => new Map(r.docs.map(d => [d.raw, itemIn(d, code)]).filter(x => x[1]));
  const months = runs.map(r => {
    const its = items(r), any = [...its.values()][0] || null;
    const v = [...its.values()].map(i => i.value).filter(x => x !== null);
    return { period: r.period, year: r.rules.year, ind: any?.ind || null, its, median: median(v), same: v.length < 2 || v.every(x => x === v[0]) };
  });
  // valor igual em todos os médicos em todos os meses: é um indicador da unidade
  const unit = months.some(m => m.median !== null) && months.every(m => m.same) && names.size > 1;
  return { runs, months, unit, docs: [...names].map(([r, name]) => ({ raw: r, name })).sort((a, b) => a.name.localeCompare(b.name)), raw: unit || !names.has(raw) ? null : raw };
}

function histChart(h, W) {
  const { runs, months } = h;
  const of = raw => months.map(m => m.its.get(raw)?.value ?? null);
  const med = months.map(m => m.median);
  const series = h.unit ? [{ cls: "main", label: T("tr_usf"), vals: med }]
    : h.raw ? [{ cls: "usf", label: T("ih_median"), vals: med }, { cls: "main", label: shortName(prettyName(h.raw)), vals: of(h.raw) }]
      : [...h.docs.map(d => ({ cls: "other", vals: of(d.raw) })), { cls: "main", label: T("ih_median"), vals: med }];
  const vals = series.flatMap(s => s.vals).filter(v => v !== null);
  if (!vals.length) return null;
  const last = [...months].reverse().find(m => m.ind);
  const scale = histScale(vals, realLimits(last.ind), +last.ind.max_aceit);
  const dec = valDec(Math.max(...vals.map(Math.abs)));
  const bands = months.map(m => m.ind && ["min_aceit", "min_esper", "max_esper", "max_aceit"].map(k => +m.ind[k]));
  const tickDec = Math.max(0, Math.min(3, -Math.floor(Math.log10(scale.step) + 1e-9) + (/^25/.test(String(scale.step).replace(/[0.]/g, "")) ? 1 : 0)));
  return { ...trendSVG(runs, series, { W, H: 270, right: 150, left: 52, scale, bands, dec, tickDec, aria: T("ih_aria") }), dec };
}

function histSummary(h) {
  const pts = h.months.map(m => ({ m, v: h.raw ? m.its.get(h.raw)?.value ?? null : m.median })).filter(p => p.v !== null);
  if (pts.length < 2) return "";
  const a = pts[0], b = pts.at(-1), dec = valDec(Math.max(Math.abs(a.v), Math.abs(b.v)));
  const diff = +b.v.toFixed(dec) - +a.v.toFixed(dec);     // a conta bate certo com os valores mostrados
  const closer = distGoal(b.m.ind, a.v) - distGoal(b.m.ind, b.v);
  const cls = Math.abs(closer) < 1e-9 ? "" : closer > 0 ? "pos" : "neg";
  const arrow = +diff.toFixed(dec) === 0 ? "=" : `${diff > 0 ? "▲ +" : "▼ −"}${fmt(Math.abs(diff), dec)}`;
  return `<p class="ih-sum"><b>${esc(h.unit ? T("tr_usf") : h.raw ? prettyName(h.raw) : T("ih_median"))}</b>: ${T("ih_from", fmt(a.v, dec), esc(periodLabel(a.m.period)), fmt(b.v, dec), esc(periodLabel(b.m.period)))} <span class="delta ${cls}">${arrow}</span>${cls ? ` <span class="muted">${T(cls === "pos" ? "ih_closer" : "ih_farther")}</span>` : ""}</p>`;
}

function histTable(h) {
  const rows = [...h.months].reverse();
  const short = v => v === null || v === undefined ? "—" : fmt(v, valDec(Math.abs(v)));
  if (h.raw || h.unit) {
    const it = m => h.raw ? m.its.get(h.raw) : [...m.its.values()][0];
    const nd = i => i?.source === "portal" && i.row?.num != null && i.row?.den ? `${fmt(i.row.num, 0)} / ${fmt(i.row.den, 0)}` : "—";
    return `<table><thead><tr><th>${T("ih_month")}</th><th class="num">${T("th_result")}</th><th class="num">${T("ih_numden")}</th>${h.unit ? "" : `<th class="num">${T("ih_median")}</th>`}<th>${T("th_expected")}</th><th class="num">${T("th_points")}</th></tr></thead><tbody>${rows.map(m => {
      const i = it(m);
      return `<tr><td>${esc(periodLabel(m.period))}</td><td class="num"><span class="chip ${i?.status || "none"}">${i && i.value !== null ? fmt(i.value) : T("no_value")}</span>${i?.source === "manual" ? ` <span class="tag-manual">${T("tag_manual")}</span>` : ""}${i?.row?.unidade && i.source !== "manual" && i.row.periodo ? `<span class="unit-note">${esc(T("unit_note", i.row.periodo))}</span>` : ""}</td>
        <td class="num">${nd(i)}</td>${h.unit ? "" : `<td class="num">${short(m.median)}</td>`}<td class="range">${m.ind ? rangeExpected(m.ind) : "—"}</td><td class="num">${i ? `${fmt(i.points, 2)} / ${fmt(+i.ind.peso)}` : "—"}</td></tr>`;
    }).join("")}</tbody></table>`;
  }
  return `<table class="heat"><thead><tr><th>${T("ih_month")}</th>${h.docs.map(d => `<th class="doc">${esc(shortName(d.name))}</th>`).join("")}<th class="doc">${T("ih_median")}</th></tr></thead><tbody>${rows.map(m =>
    `<tr><td>${esc(periodLabel(m.period))}</td>${h.docs.map(d => { const i = m.its.get(d.raw); return `<td class="cell ${i?.status || "none"}">${short(i?.value)}</td>`; }).join("")}<td class="cell none">${short(m.median)}</td></tr>`).join("")}</tbody></table>`;
}

function renderIndicatorHistory() {
  const h = indicatorHistory(IH.code, IH.doc), body = $("#histBody");
  const now = h.months.at(-1), cur = now && [...now.its.values()][0];
  if (!cur) return $("#dlgHist").close();
  const chart = h.runs.length > 1 ? histChart(h, 860) : null;
  body.innerHTML = `<div class="ih-head"><div>${codeHTML(cur.ind.codigo, false)}<h2>${esc(cur.name)}</h2></div>
      <button class="icon-btn" id="histClose" title="${T("close")}" aria-label="${T("close")}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    ${h.unit ? `<p class="muted">${T("ih_unit")}</p>` : `<div class="hl-row"><span class="muted">${T("ih_see")}</span><button type="button" class="hl-chip" data-ih="" aria-pressed="${!h.raw}">${T("ih_all")}</button>${h.docs.map(d =>
      `<button type="button" class="hl-chip" data-ih="${esc(d.raw)}" aria-pressed="${h.raw === d.raw}">${esc(shortName(d.name))}</button>`).join("")}</div>`}
    ${chart ? `<div class="chart" id="histChart">${chart.svg}</div>
      <div class="legend ih-legend"><span><i class="g"></i>${T("ih_exp", rangeExpected(cur.ind))}</span><span><i class="y"></i>${T("ih_acc", rangeAccepted(cur.ind))}</span></div>${histSummary(h)}`
      : `<p class="muted">${h.runs.length > 1 ? T("ih_none") : T("tr_need")}</p>`}
    <div class="table-wrap ih-table">${histTable(h)}</div>
    ${/ FX$/.test(cur.ind.codigo) ? "" : `<p class="muted ih-note">${T("ih_note")}</p>`}`;
  $("#histClose").onclick = () => $("#dlgHist").close();
  $$("[data-ih]", body).forEach(b => b.onclick = () => {
    IH.doc = b.dataset.ih || null; renderIndicatorHistory();
    $$("[data-ih]", body).find(x => x.dataset.ih === (IH.doc || ""))?.focus();
  });
  if (chart) bindTrendTips($("#histChart"), chart, h.runs, r => {
    const m = h.months.find(x => x.period === r.period), v = d => m.its.get(d.raw)?.value ?? null;
    if (h.unit) return [[T("tr_usf"), m.median, true]];
    if (h.raw) return [[prettyName(h.raw), v(h), true], [T("ih_median"), m.median, false]];
    return [[T("ih_median"), m.median, true], ...h.docs.map(d => [d.name, v(d), false]).sort((a, b) => (b[1] ?? -1e9) - (a[1] ?? -1e9))];
  }, chart.dec);
}
async function openIndicatorHistory(code) {
  await S.histReady;
  IH.code = code; IH.doc = S.view === "overview" ? null : S.view;
  const dlg = $("#dlgHist");
  renderIndicatorHistory();
  if (!dlg.open) { dlg.showModal(); $("#histBody").focus(); }
  dlg.scrollTop = 0;
}
function initHistory() {
  const dlg = $("#dlgHist"), tip = $("#tip");
  document.addEventListener("click", e => {
    const b = e.target.closest?.("[data-hist]");
    if (b) openIndicatorHistory(b.dataset.hist);
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });       // clicar fora fecha
  dlg.addEventListener("close", () => { tip.classList.add("hidden"); document.body.append(tip); });
}
