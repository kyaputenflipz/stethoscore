"use strict";
/* Perguntas ao Gemini (opcional). Duas formas:
   - "web": a app prepara a pergunta com os dados, copia-a e abre o gemini.google.com (sem chave)
   - "api": conversa dentro da app, com a chave de cada pessoa
   Os nomes dos médicos são sempre trocados por "Médico A", "Médico B"… antes de sair do computador. */

const AI_STR = {
  pt: {
    label: "Médico", or: "ou",
    btn: "Gemini", btn_t: "Fazer perguntas sobre os indicadores ao Google Gemini",
    promo_t: "Experimente com o Gemini", promo_d: "Faça perguntas sobre os seus indicadores.", promo_go: "Ver como funciona", promo_x: "Não mostrar",
    promo_gone: "Pode ligar o Gemini mais tarde, nas Definições.",
    // apresentação
    w_title: "Experimente o Stethoscore com o Gemini",
    w_intro: "O Gemini é o assistente de inteligência artificial do Google. Com ele pode fazer perguntas sobre o que está a ver na app, por exemplo:",
    w_ex: ["Onde ganho mais pontos com menos esforço?", "O que conta para o indicador do pé diabético?", "Prepara os pontos para a reunião da USF.", "Faz-me um quiz sobre os indicadores."],
    w_priv_t: "O que é enviado ao Google",
    w_priv: "A sua pergunta, os resultados do mês que está a ver e a evolução do IDE. Os nomes dos médicos são trocados por “Médico A”, “Médico B”, etc. A app não tem dados de utentes: não os escreva nas perguntas. O Google pode guardar as conversas, conforme as condições e as definições da sua conta.",
    w_choose: "Como quer usar?",
    w_web_t: "Sem chave", w_web_tag: "mais fácil", w_web_d: "Escolhe a pergunta, a app copia-a com os dados e abre o site do Gemini. Só tem de colar. É grátis e usa a sua conta Google.",
    w_web_go: "Usar assim",
    w_api_t: "Conversa dentro da app", w_api_d: "Pergunta e resposta ficam no Stethoscore. Precisa de uma chave do Google, que é paga: cartão e um carregamento inicial de cerca de 5 $.",
    w_api_go: "Configurar a minha chave", w_api_has: "Usar a chave que já guardei",
    // chave
    k_title: "Obter a sua chave do Gemini", k_intro: "Demora uns 5 minutos e só se faz uma vez neste computador.",
    k1_t: "Criar a chave", k1_d: "Abra a página do Google e entre com a sua conta. Se aparecerem condições, leia-as e aceite. Depois carregue em <b>Create API key</b> (Criar chave de API).", k1_go: "Abrir a página do Google",
    k2_t: "Ligar a faturação", k2_d: "Na mesma página, ao lado da chave, carregue em <b>Set up billing</b> (Configurar faturação) e siga os passos. Costuma pedir um cartão e um carregamento a partir de 5 $.",
    k2_why: "Porque é preciso pagar?", k2_why_d: "As condições do Google dizem que, na Europa, os programas que usam o Gemini só podem usar o serviço pago. A chave grátis não serve para isto. Se não quiser pagar, use a opção sem chave.", k2_terms: "Ver as condições do Google",
    k3_t: "Colar a chave", k3_d: "Copie a chave na página do Google (botão de copiar ao lado dela) e cole aqui.", k3_ph: "Cole aqui a chave", k3_show: "Mostrar",
    k3_check: "Liguei a faturação desta chave (passo 2)",
    k3_safe: "A chave é como uma password: é sua e não a deve partilhar. Fica cifrada neste computador, na sua conta do Windows, e nunca vai para a pasta partilhada.",
    k_back: "Voltar", k_go: "Testar e guardar", k_testing: "A testar…", k_ok: "Chave guardada. O Gemini está pronto.", k_need: "Cole a chave primeiro.", k_need_bill: "Confirme que ligou a faturação (passo 2).",
    k_use_web: "Usar antes a opção sem chave",
    // painel
    p_title: "Perguntar ao Gemini", p_new: "Nova", p_new_t: "Começar uma conversa nova", p_cfg: "Opções do Gemini", p_close: "Fechar",
    p_seeing: (v, p) => `A ver: ${v} · ${p}`, p_usf: "USF",
    p_hello: "O que quer saber?", p_hello_d: "Escolha uma sugestão ou escreva a sua pergunta. O Gemini recebe os números que está a ver.",
    p_hello_web: "Escolha uma sugestão ou escreva a sua pergunta. A app copia-a com os números que está a ver e abre o Gemini.",
    p_ph: "Escreva a sua pergunta…", p_send: "Perguntar", p_send_web: "Copiar e abrir o Gemini", p_stop: "Parar",
    p_foot: "O Gemini pode enganar-se: confirme os números na app. Não escreva dados de utentes nem o use para decisões clínicas.",
    p_thinking: "A pensar…", p_copy: "Copiar", p_copied: "Copiado", p_retry: "Tentar de novo", p_stopped: "Resposta parada.",
    p_more: "Perguntas seguintes",
    p_ids: "Isto parece um número de utente ou de telefone. Retire-o antes de perguntar.",
    p_nodata: "Obtenha primeiro os dados de um mês.",
    p_fail: "A app deixou de responder. Feche-a e volte a abrir.",
    web_ok: "Pergunta copiada", web_1: "No Gemini que abriu no browser, clique na caixa de texto.", web_2: "Carregue em <kbd>Ctrl</kbd> + <kbd>V</kbd> para colar e depois em <kbd>Enter</kbd>.", web_3: "Continue a conversa lá. Se mudar de mês ou de médico na app, volte a copiar daqui.",
    web_again: "Copiar outra vez", web_open: "Abrir o Gemini", web_other: "Fazer outra pergunta", web_nocopy: "Não foi possível copiar. Selecione o texto abaixo e copie-o com Ctrl + C.",
    who: "Quem é quem", who_d: "O Gemini só vê as letras.",
    ask_ind: "Perguntar ao Gemini sobre este indicador",
    // definições
    s_title: "Gemini (opcional)", s_off: "Desligado. Permite fazer perguntas sobre os indicadores ao assistente do Google.",
    s_web: "Ligado, sem chave: a app copia a pergunta e abre o site do Gemini.", s_api: "Ligado: conversa dentro da app com a sua chave.",
    s_on: "Experimentar o Gemini", s_change: "Mudar a forma de usar", s_disable: "Desligar", s_forget: "Apagar a minha chave", s_newkey: "Trocar a chave",
    s_forget_ask: "Apagar a chave guardada neste computador? Continua a existir na página do Google.", s_forgot: "Chave apagada deste computador.",
    s_model: "Respostas", s_smart: "Melhores", s_light: "Mais baratas", s_mine: "Estas opções são só suas, neste computador.",
    // sugestões
    sug: {
      focus: ["Onde pôr o esforço este mês", "Com base nestes resultados, em que 3 a 5 indicadores deve a USF concentrar-se este mês? Diz porquê, quantos pontos estão em jogo e um primeiro passo concreto para cada um."],
      changed: ["O que mudou desde o mês passado", "O que mudou na USF desde o mês guardado anterior? Destaca as subidas e descidas mais importantes e o que pode explicá-las, sem inventar causas."],
      meeting: ["Preparar a reunião da equipa", "Prepara os pontos para uma reunião de 15 minutos da USF sobre estes resultados: 2 boas notícias, 3 problemas a discutir e uma proposta de tarefas para médicos, enfermeiros e secretariado."],
      peers: ["Quem pode ajudar quem", "Que médicos têm melhores resultados em indicadores onde outros têm dificuldades? Sugere trocas de boas práticas, de forma construtiva e sem fazer um ranking."],
      explain: ["Explica-me o IDE", "Explica-me o que é o IDE e como é calculado, como se eu nunca tivesse ouvido falar, com um exemplo tirado destes dados."],
      quiz: ["Fazer um quiz", "Faz-me um quiz de 5 perguntas sobre estes indicadores (o que medem, limites e regras). Faz uma pergunta de cada vez com 4 opções, espera pela minha resposta e depois corrige."],
      easy: ["Mais pontos com menos esforço", "Neste médico, onde se ganham mais pontos de IDE com menos esforço? Usa os pontos por recuperar e o número de utentes em falta, e ordena por prioridade."],
      plan: ["Plano para 3 meses", "Faz um plano realista de 3 meses para este médico melhorar os indicadores, com tarefas por mês e o que pedir à enfermagem e ao secretariado."],
      dchanged: ["O que mudou desde o mês passado", "O que mudou neste médico desde o mês guardado anterior? Destaca o mais importante e diz se é preciso agir."],
      note: ["Mensagem para a equipa", "Escreve uma mensagem curta e simpática para a enfermagem e o secretariado a pedir ajuda com as listas de utentes a convocar, com base nas prioridades deste médico. Não uses nomes de utentes."],
      good: ["O que está a correr bem", "O que está a correr bem neste médico e vale a pena manter ou partilhar com os colegas?"],
      ind: (c, n) => `Explica o indicador ${c} (${n}): o que mede, quem conta no numerador e no denominador, os limites, como estão os resultados e o que fazer para melhorar.`,
    },
  },
  en: {
    label: "Doctor", or: "or",
    btn: "Gemini", btn_t: "Ask Google Gemini about the indicators",
    promo_t: "Try it with Gemini", promo_d: "Ask questions about your indicators.", promo_go: "See how it works", promo_x: "Don't show",
    promo_gone: "You can turn Gemini on later, in Settings.",
    w_title: "Try Stethoscore with Gemini",
    w_intro: "Gemini is Google's artificial intelligence assistant. You can ask it about what you're seeing in the app, for example:",
    w_ex: ["Where can I gain the most points with the least effort?", "What counts for the diabetic foot indicator?", "Prepare the agenda for the USF meeting.", "Quiz me on the indicators."],
    w_priv_t: "What is sent to Google",
    w_priv: "Your question, the results of the month you're viewing and the IDE over time. Doctors' names are replaced with “Doctor A”, “Doctor B”, etc. The app holds no patient data: don't type any in your questions. Google may keep the conversations, depending on its terms and your account settings.",
    w_choose: "How do you want to use it?",
    w_web_t: "Without a key", w_web_tag: "easiest", w_web_d: "Pick a question; the app copies it with the data and opens the Gemini website. You just paste it. It's free and uses your Google account.",
    w_web_go: "Use this way",
    w_api_t: "Chat inside the app", w_api_d: "Questions and answers stay in Stethoscore. It needs a Google key, which is paid: a card and a first top-up of about $5.",
    w_api_go: "Set up my key", w_api_has: "Use the key I already saved",
    k_title: "Get your Gemini key", k_intro: "It takes about 5 minutes, once per computer.",
    k1_t: "Create the key", k1_d: "Open the Google page and sign in. If terms appear, read and accept them. Then press <b>Create API key</b>.", k1_go: "Open the Google page",
    k2_t: "Turn on billing", k2_d: "On the same page, next to the key, press <b>Set up billing</b> and follow the steps. It usually asks for a card and a top-up from $5.",
    k2_why: "Why does it cost money?", k2_why_d: "Google's terms say that, in Europe, programs that use Gemini may only use the paid service. The free key isn't allowed for this. If you don't want to pay, use the option without a key.", k2_terms: "See Google's terms",
    k3_t: "Paste the key", k3_d: "Copy the key on the Google page (copy button next to it) and paste it here.", k3_ph: "Paste the key here", k3_show: "Show",
    k3_check: "I turned on billing for this key (step 2)",
    k3_safe: "The key is like a password: it's yours and shouldn't be shared. It's stored encrypted on this computer, in your Windows account, and never goes to the shared folder.",
    k_back: "Back", k_go: "Test and save", k_testing: "Testing…", k_ok: "Key saved. Gemini is ready.", k_need: "Paste the key first.", k_need_bill: "Confirm that you turned on billing (step 2).",
    k_use_web: "Use the option without a key instead",
    p_title: "Ask Gemini", p_new: "New", p_new_t: "Start a new chat", p_cfg: "Gemini options", p_close: "Close",
    p_seeing: (v, p) => `Viewing: ${v} · ${p}`, p_usf: "USF",
    p_hello: "What would you like to know?", p_hello_d: "Pick a suggestion or type your question. Gemini gets the numbers you're viewing.",
    p_hello_web: "Pick a suggestion or type your question. The app copies it with the numbers you're viewing and opens Gemini.",
    p_ph: "Type your question…", p_send: "Ask", p_send_web: "Copy and open Gemini", p_stop: "Stop",
    p_foot: "Gemini can make mistakes: check the numbers in the app. Don't type patient data or use it for clinical decisions.",
    p_thinking: "Thinking…", p_copy: "Copy", p_copied: "Copied", p_retry: "Try again", p_stopped: "Answer stopped.",
    p_more: "Next questions",
    p_ids: "This looks like a patient or phone number. Remove it before asking.",
    p_nodata: "Fetch a month's data first.",
    p_fail: "The app stopped responding. Close it and open it again.",
    web_ok: "Question copied", web_1: "In the Gemini page that opened in your browser, click the text box.", web_2: "Press <kbd>Ctrl</kbd> + <kbd>V</kbd> to paste, then <kbd>Enter</kbd>.", web_3: "Carry on the conversation there. If you change month or doctor in the app, copy again from here.",
    web_again: "Copy again", web_open: "Open Gemini", web_other: "Ask something else", web_nocopy: "Couldn't copy. Select the text below and copy it with Ctrl + C.",
    who: "Who's who", who_d: "Gemini only sees the letters.",
    ask_ind: "Ask Gemini about this indicator",
    s_title: "Gemini (optional)", s_off: "Off. Lets you ask Google's assistant about the indicators.",
    s_web: "On, without a key: the app copies the question and opens the Gemini website.", s_api: "On: chat inside the app with your key.",
    s_on: "Try Gemini", s_change: "Change how it's used", s_disable: "Turn off", s_forget: "Delete my key", s_newkey: "Replace the key",
    s_forget_ask: "Delete the key saved on this computer? It will still exist on the Google page.", s_forgot: "Key deleted from this computer.",
    s_model: "Answers", s_smart: "Better", s_light: "Cheaper", s_mine: "These options are only yours, on this computer.",
    sug: {
      focus: ["Where to focus this month", "Based on these results, which 3 to 5 indicators should the USF focus on this month? Say why, how many points are at stake and one concrete first step for each."],
      changed: ["What changed since last month", "What changed in the USF since the previous saved month? Highlight the most important rises and falls and what might explain them, without inventing causes."],
      meeting: ["Prepare the team meeting", "Prepare a 15-minute USF meeting about these results: 2 pieces of good news, 3 problems to discuss and suggested tasks for doctors, nurses and front desk."],
      peers: ["Who can help whom", "Which doctors do better on indicators where others struggle? Suggest ways to share good practice, constructively and without ranking people."],
      explain: ["Explain the IDE", "Explain what the IDE is and how it's calculated, as if I'd never heard of it, with an example from these data."],
      quiz: ["Take a quiz", "Give me a 5-question quiz about these indicators (what they measure, limits and rules). Ask one at a time with 4 options, wait for my answer, then correct it."],
      easy: ["Most points, least effort", "For this doctor, where can the most IDE points be gained with the least effort? Use the points to recover and the number of patients missing, in order of priority."],
      plan: ["3-month plan", "Make a realistic 3-month plan for this doctor to improve the indicators, with tasks per month and what to ask from nursing and the front desk."],
      dchanged: ["What changed since last month", "What changed for this doctor since the previous saved month? Highlight what matters and say whether action is needed."],
      note: ["Message to the team", "Write a short, friendly message to nursing and the front desk asking for help with lists of patients to call in, based on this doctor's priorities. Don't use patient names."],
      good: ["What's going well", "What's going well for this doctor and is worth keeping or sharing with colleagues?"],
      ind: (c, n) => `Explain indicator ${c} (${n}): what it measures, who counts in the numerator and denominator, the limits, how the results look and what to do to improve.`,
    },
  },
};
const A = (k, ...a) => { const v = AI_STR[window.I18N.lang][k]; return typeof v === "function" ? v(...a) : v; };
const AI = { open: false, msgs: [], busy: null, web: null, alias: new Map(), draft: "" };
const aiCfg = () => S.cfg.ai || { mode: "", has_key: false, kind: "smart", promo: true };
const CHAT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4zM8.5 9h7M8.5 12h4"/></svg>';

/* ------------------------------------------------------------ nomes ↔ letras */
const letters = n => (n >= 26 ? letters(Math.floor(n / 26) - 1) : "") + String.fromCharCode(65 + n % 26);
const fold = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/* A mesma pessoa fica com a mesma letra enquanto a app estiver aberta */
function aliasOf(raw) {
  if (!AI.alias.size) [...new Set(S.hist.flatMap(r => r.doctors.map(d => d.raw_name)))].sort((a, b) => a.localeCompare(b, "pt")).forEach(n => AI.alias.set(n, letters(AI.alias.size)));
  if (!AI.alias.has(raw)) AI.alias.set(raw, letters(AI.alias.size));
  return `${A("label")} ${AI.alias.get(raw)}`;
}
/* Troca nomes de médicos escritos à mão ("a Dra. Ana Silva") pela letra respetiva */
function hideNames(text) {
  const owners = new Map();
  AI.alias.forEach((_, raw) => `${raw} ${prettyName(raw)}`.split(/[^\p{L}]+/u).forEach(w => {
    const f = fold(w);
    if (f.length < 3 || PARTICLES.has(f) || ["medico", "medica", "doctor", "dra", "usf"].includes(f)) return;
    if (!owners.has(f)) owners.set(f, new Set());
    owners.get(f).add(raw);
  }));
  const words = [...text.matchAll(/\p{L}+/gu)].map(m => ({ t: m[0], i: m.index, e: m.index + m[0].length, own: owners.get(fold(m[0])) }));
  let out = "", pos = 0;
  for (let k = 0; k < words.length; k++) {
    const w = words[k];
    if (!w.own) continue;
    let set = new Set(w.own), last = k, n = 1;
    for (let j = k + 1; j < words.length; j++) {
      if (!/^[\s\-]+$/.test(text.slice(words[j - 1].e, words[j].i))) break;
      if (!words[j].own) { if (PARTICLES.has(fold(words[j].t))) continue; break; }
      const both = new Set([...set].filter(r => words[j].own.has(r)));
      if (!both.size) break;
      set = both; last = j; n++;
    }
    // uma palavra sozinha só conta se vier com maiúscula ("Rosa", e não "rosa")
    if (n === 1 && w.t[0] === w.t[0].toLowerCase()) continue;
    let start = w.i;
    const dr = /(?:\bdr\.?ª?|\bdra\.?|\bdoutora?)\s+$/i.exec(text.slice(pos, start));
    if (dr) start -= dr[0].length;
    out += text.slice(pos, start) + [...set].map(aliasOf).join(` ${A("or")} `);
    pos = words[last].e; k = last;
  }
  return out + text.slice(pos);
}
function showNames(text) {
  const back = new Map([...AI.alias].map(([raw, l]) => [l, prettyName(raw)]));
  return text.replace(/(?<!\p{L})(?:M[ée]dic[oa]|Doctor) ([A-Z]{1,2})(?!\p{L})/gu, (m, l) => back.get(l) || m);
}
const hasIdNumber = t => /(?<!\d)\d{3}[ .\-]?\d{3}[ .\-]?\d{3}(?!\d)/.test(t);

/* ------------------------------------------------------------ dados que acompanham a pergunta */
const stWord = it => ({ good: "esperado", warn: "aceitável", bad: "fora", none: "sem valor" }[it.status]);
function aiContext(question, full) {
  const docs = computeAll();
  const focus = S.view === "overview" ? null : docs.find(d => d.raw === S.view);
  const runs = trendRuns();
  const r = S.rules, L = [];
  const num = c => biId(c);
  const row = a => a.join(" | ");
  L.push(`MÊS: ${periodLabel(S.period)} (relatório FLUTUANTE: últimos 12 meses). Regras de ${r.year}.`);
  L.push(`A PESSOA ESTÁ A VER: ${focus ? aliasOf(focus.raw) : "visão geral da USF"}.`);
  L.push("", "COMO SE CALCULA",
    "Cada indicador vale o seu peso × nota (0 a 1): dentro do intervalo esperado = 1; no intervalo aceitável = proporcional; fora do aceitável ou sem valor = 0. O IDE de um médico é a soma dos pontos (máximo 100). O IDE da USF nesta app é a média dos médicos.",
    `Incentivo mensal, a partir do IDE da USF: abaixo de 50 = 0; de 50 a 90 = máximo × (IDE−50)/40; 90 ou mais = máximo × IDE/100. Máximos: médico ${money(r.incentives.medicos)}, enfermeiro ${money(r.incentives.enfermeiros)}, administrativo ${money(r.incentives.administrativos)}.`);
  L.push("", "RESUMO DA USF",
    `IDE ${fmt(S.usf.ide, 1)}; mediana ${fmt(S.usf.median, 1)}; se os indicadores manuais por preencher fossem ignorados ${fmt(S.usf.ideAdj, 1)}. Incentivo estimado: médico ${money(S.usf.inc.medicos)}, enfermeiro ${money(S.usf.inc.enfermeiros)}, administrativo ${money(S.usf.inc.administrativos)}.`,
    row(["Médico", "IDE", "no esperado", "no aceitável", "fora", "sem valor"]),
    ...docs.map(d => row([aliasOf(d.raw), fmt(d.ide, 1), d.counts.good, d.counts.warn, d.counts.bad, d.counts.none])));
  if (runs.length > 1) {
    const who = focus && !full ? [focus.raw] : docs.map(d => d.raw);
    L.push("", "IDE POR MÊS", row(["Mês", "USF", ...who.map(aliasOf)]),
      ...runs.map(x => row([x.period, fmt(x.usf.ide, 1), ...who.map(raw => { const d = x.docs.find(y => y.raw === raw); return d ? fmt(d.ide, 1) : "—"; })])));
  }
  if (!focus || full) {
    L.push("", "INDICADORES DE TODOS OS MÉDICOS (E = esperado, A = aceitável, F = fora do aceitável)",
      row(["N.º", "Indicador", "peso", "esperado", "aceitável", ...docs.map(d => aliasOf(d.raw)), "pontos perdidos em média"]));
    r.indicators.forEach((ind, k) => {
      const its = docs.map(d => d.items[k]);
      L.push(row([num(ind.codigo) || ind.codigo, its[0].name, fmt(+ind.peso), rangeExpected(ind), rangeAccepted(ind),
        ...its.map(i => i.value === null ? "—" : `${fmt(i.value, Math.abs(i.value) >= 10 ? 1 : 2)} ${{ good: "E", warn: "A", bad: "F" }[i.status]}`), fmt(its.reduce((s, i) => s + i.lost, 0) / its.length, 2)]));
    });
  }
  const chLines = (d, who) => {
    const ch = changesSince(d, runs);
    if (!ch) return;
    const f = c => `${biId(c.it.ind.codigo) || ""} ${c.it.name}: ${c.from === null ? "—" : fmt(c.from, 2)} → ${c.it.value === null ? "—" : fmt(c.it.value, 2)} (${c.diff > 0 ? "+" : "−"}${fmt(Math.abs(c.diff), 2)} pts)`;
    L.push("", `MUDANÇAS — ${who}, desde ${periodLabel(ch.prev)}: IDE ${ch.ide >= 0 ? "+" : "−"}${fmt(Math.abs(ch.ide), 1)}${ch.rules ? ` (as regras mudaram de ${ch.rules[0]} para ${ch.rules[1]})` : ""}`,
      ...[...ch.up.slice(0, 6), ...ch.down.slice(0, 6)].map(f));
  };
  if (focus) {
    L.push("", `DETALHE — ${aliasOf(focus.raw)}: IDE ${fmt(focus.ide, 1)}, ${focus.rank}.º de ${focus.n}`,
      row(["N.º", "Indicador", "resultado", "num./den.", "estado", "esperado", "aceitável", "pontos/peso", "mediana USF", "o que falta"]),
      ...focus.items.map(i => row([num(i.ind.codigo) || i.ind.codigo, i.name, i.value === null ? "—" : fmt(i.value, 2), i.source === "manual" ? "manual" : i.row?.num != null && i.row?.den ? `${fmt(i.row.num, 0)}/${fmt(i.row.den, 0)}` : "—",
        stWord(i), rangeExpected(i.ind), rangeAccepted(i.ind), `${fmt(i.points, 2)}/${fmt(+i.ind.peso)}`, fmt(focus.medians[i.ind.codigo], 2), gapText(i) || "—"])));
    chLines(focus, aliasOf(focus.raw));
  } else if (runs.length > 1) {
    const prev = runs.at(-2);
    const diffs = r.indicators.map((ind, k) => {
      const id = biId(ind.codigo);
      const both = docs.map(d => [d.items[k], prev.docs.find(x => x.raw === d.raw)?.items.find(x => biId(x.ind.codigo) === id)]).filter(x => x[1] && id !== null);
      return { id, name: docs[0].items[k].name, d: both.length ? both.reduce((s, [a, b]) => s + a.points - b.points, 0) / both.length : 0 };
    }).filter(x => Math.abs(x.d) >= 0.02).sort((a, b) => b.d - a.d);
    L.push("", `MUDANÇAS — USF, desde ${periodLabel(prev.period)}${prev.rules.year !== r.year ? ` (as regras mudaram de ${prev.rules.year} para ${r.year})` : ""}: IDE ${S.usf.ide >= prev.usf.ide ? "+" : "−"}${fmt(Math.abs(S.usf.ide - prev.usf.ide), 1)}. Pontos ganhos ou perdidos, em média por médico:`,
      ...[...new Set([...diffs.slice(0, 6), ...diffs.slice(-6)])].map(x => `${x.id} ${x.name}: ${x.d > 0 ? "+" : "−"}${fmt(Math.abs(x.d), 2)}`));
  }
  // definições: todas na conversa dentro da app; ao colar no site, só as mais úteis para a pergunta
  const q = fold(question);
  const lost = k => (focus ? focus.items[k].lost : docs.reduce((s, d) => s + d.items[k].lost, 0) / docs.length);
  const order = r.indicators.map((ind, k) => ({ ind, k, id: biId(ind.codigo), l: lost(k) })).filter(x => window.IDE_DEFS[x.id]);
  const asked = order.filter(x => new RegExp(`(^|\\D)0*${x.id}(\\D|$)`).test(q));
  const top = [...order].sort((a, b) => b.l - a.l);
  const defs = full ? order : [...new Set([...asked, ...top.slice(0, asked.length ? 0 : 6)])];
  L.push("", "O QUE MEDE CADA INDICADOR (Bilhete de Identidade dos Indicadores, SDM)", ...defs.map(x => `${x.id}: ${window.IDE_DEFS[x.id].join(". ")}`));
  const tips = [...new Set([...asked, ...top.filter(x => x.l > 0).slice(0, full ? 12 : asked.length ? 0 : 6)])].filter(x => window.IDE_TIPS[x.ind.codigo]);
  if (tips.length) L.push("", "SUGESTÕES DE MELHORIA DA APP", ...tips.map(x => `${x.id}: ${window.IDE_TIPS[x.ind.codigo].tips.join(" ")}`));
  return L.join("\n");
}
function aiRules(chat) {
  const en = window.I18N.lang === "en";
  return [
    "És o assistente do Stethoscore, uma app que calcula o IDE (Índice de Desempenho da Equipa) dos médicos de família de uma USF em Portugal.",
    en ? "Answer in British English, keeping Portuguese indicator names." : "Responde em português de Portugal (pt-PT), de forma simples e direta, para profissionais de saúde que não são técnicos de informática.",
    "Usa apenas os dados abaixo para falar de resultados. Não inventes números, causas nem regras: se algo não estiver nos dados, diz que não sabes e sugere confirmar no Bilhete de Identidade do indicador.",
    "Refere os indicadores pelo nome e pelo número. Quando fizeres contas, mostra-as em poucas palavras.",
    `Os médicos aparecem como “${A("label")} A”, “${A("label")} B”, etc. para proteger os nomes. Escreve sempre a designação completa de cada um, tal e qual e sem artigo antes (“${A("label")} A tem…”, “os resultados de ${A("label")} A”), porque a app volta a pôr lá o nome. Não tentes adivinhar quem são. Fala deles com respeito e de forma construtiva.`,
    "Sugere só melhorias reais dos cuidados e do registo; nunca maneiras de manipular registos.",
    "Não dês conselhos clínicos sobre doentes concretos e não peças dados de utentes. Se aparecerem, pede para os retirar.",
    "Sê breve: no máximo cerca de 250 palavras, salvo se pedirem mais. Usa listas curtas; tabelas só quando ajudam.",
    ...(chat ? ["No fim de cada resposta (menos durante um quiz) acrescenta 2 ou 3 perguntas curtas que a pessoa possa querer fazer a seguir, cada uma numa linha a começar por “>>> ”."] : []),
  ].join("\n");
}

/* ------------------------------------------------------------ Markdown simples → HTML (sempre com escape) */
function mdHTML(src) {
  const inline = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*(?!\s)([^*]+?)\*(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>");
  const out = []; let list = null, para = [], table = null;
  const flush = () => {
    if (para.length) { out.push(`<p>${para.map(inline).join("<br>")}</p>`); para = []; }
    if (list) { out.push(`<${list.t}${list.t === "ol" && list.start > 1 ? ` start="${list.start}"` : ""}>${list.i.map(x => `<li>${inline(x.s)}${x.sub.length ? `<ul>${x.sub.map(y => `<li>${inline(y)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</${list.t}>`); list = null; }
    if (table) {
      const [head, ...body] = table;
      out.push(`<div class="table-wrap"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      table = null;
    }
  };
  for (const line of src.split("\n")) {
    const l = line.trimEnd(); let m;
    if (!l.trim() || /^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { if (!list || l.trim()) flush(); else list.gap = true; continue; }
    if (/^\s*\|.*\|\s*$/.test(l)) {
      const cells = l.trim().slice(1, -1).split("|").map(c => c.trim());
      if (cells.every(c => /^:?-+:?$/.test(c))) continue;
      if (!table) { flush(); table = []; }
      table.push(cells); continue;
    }
    if ((m = /^\s*#{1,6}\s+(.*)$/.exec(l))) { flush(); out.push(`<h4>${inline(m[1])}</h4>`); continue; }
    if ((m = /^(\s*)(?:[-*•]|(\d+)[.)])\s+(.*)$/.exec(l))) {
      const t = m[2] ? "ol" : "ul";
      if (list && m[1].length >= 2 && list.i.length) { list.i.at(-1).sub.push(m[3]); continue; }
      if (!list || list.t !== t) { flush(); list = { t, start: +m[2] || 1, i: [] }; }
      list.i.push({ s: m[3], sub: [] }); list.gap = false; continue;
    }
    if (list && !list.gap && /^\s/.test(line)) { list.i.at(-1).s += " " + l.trim(); continue; }
    if (list || table) flush();
    para.push(l.trim());
  }
  flush();
  return out.join("");
}
function splitNext(text) {
  const next = [], keep = [];
  text.split("\n").forEach(l => { const m = /^\s*(?:[-*]\s*)?>>>\s*(.+)$/.exec(l); if (m) next.push(m[1].replace(/^["“]|["”]$/g, "").trim()); else if (!/^\s*>{1,3}\s*$/.test(l)) keep.push(l); });
  return { body: keep.join("\n").trim(), next: next.slice(0, 3) };
}

/* ------------------------------------------------------------ painel */
function suggestions() {
  const s = A("sug"), many = trendRuns().length > 1;
  const keys = S.view === "overview" ? ["focus", many && "changed", "meeting", "peers", "explain", "quiz"] : ["easy", many && "dchanged", "plan", "good", "note", "quiz"];
  return keys.filter(Boolean).map(k => s[k]);
}
function whoHTML() {
  const docs = (S.run?.doctors || []).map(d => d.raw_name).sort((a, b) => a.localeCompare(b, "pt"));
  return `<details class="ai-who"><summary>${A("who")}</summary><p class="muted">${A("who_d")}</p><ul>${docs.map(r => `<li><b>${esc(aliasOf(r))}</b> ${esc(prettyName(r))}</li>`).join("")}</ul></details>`;
}
function renderAi() {
  const on = !!aiCfg().mode;
  if (!on) AI.open = false;
  $("#btnAi").classList.toggle("hidden", !on);
  $("#btnAi").title = A("btn_t"); $("#btnAi").setAttribute("aria-pressed", AI.open);
  const promo = $("#aiPromo"), show = !on && aiCfg().promo;
  promo.classList.toggle("hidden", !show);
  if (show) {
    promo.innerHTML = `<button class="ai-x" id="promoX" title="${A("promo_x")}" aria-label="${A("promo_x")}">×</button><b>${A("promo_t")}</b><span>${A("promo_d")}</span><button class="btn small primary" id="promoGo">${A("promo_go")}</button>`;
    $("#promoGo").onclick = () => openAiSetup();
    $("#promoX").onclick = async () => { await aiSetup({ promo: false }); toast(A("promo_gone"), 4500); };
  }
  const el = $("#aiPanel");
  el.classList.toggle("hidden", !AI.open);
  $(".layout").classList.toggle("ai-open", AI.open);
  if (!AI.open) { el.innerHTML = ""; return; }
  const web = aiCfg().mode === "web", docs = S.run?.doctors?.length;
  const seeing = S.view === "overview" ? A("p_usf") : prettyName(S.view);
  const old = $("#aiText"); if (old) AI.draft = old.value;
  const focused = document.activeElement === old && old;
  el.innerHTML = `
    <div class="ai-head"><div><h2>${A("p_title")}</h2><div class="muted ai-see">${esc(A("p_seeing", seeing, periodLabel(S.period)))}</div></div>
      ${AI.msgs.length || AI.web ? `<button class="btn small" id="aiNew" title="${A("p_new_t")}">${A("p_new")}</button>` : ""}
      <button class="icon-btn" id="aiCfgBtn" title="${A("p_cfg")}" aria-label="${A("p_cfg")}"><svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg></button>
      <button class="icon-btn" id="aiClose" title="${A("p_close")}" aria-label="${A("p_close")}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div class="ai-body" id="aiBody"></div>
    <form class="ai-form" id="aiForm">
      <textarea id="aiText" rows="2" placeholder="${A("p_ph")}" aria-label="${A("p_ph")}" ${docs ? "" : "disabled"}>${esc(AI.draft)}</textarea>
      <p id="aiErr" class="error hidden"></p>
      <div class="ai-send">${AI.busy ? `<button type="button" class="btn" id="aiStop">${A("p_stop")}</button>` : `<button class="btn primary" id="aiSend" ${docs ? "" : "disabled"}>${web ? A("p_send_web") : A("p_send")}</button>`}</div>
      <p class="muted ai-foot">${A("p_foot")}</p>
    </form>`;
  $("#aiClose").onclick = () => { AI.open = false; renderAi(); $("#btnAi").focus(); };
  $("#aiCfgBtn").onclick = () => openAiSetup();
  $("#aiNew")?.addEventListener("click", aiReset);
  $("#aiStop")?.addEventListener("click", () => AI.busy?.abort());
  $("#aiForm").onsubmit = e => { e.preventDefault(); ask($("#aiText").value, true); };
  $("#aiText").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!AI.busy) ask($("#aiText").value, true); } };
  renderAiBody(true);
  if (focused) { const t = $("#aiText"); t.focus(); t.selectionStart = t.value.length; }
}
function renderAiBody(jump) {
  const b = $("#aiBody"); if (!b) return;
  const stick = jump || b.scrollHeight - b.scrollTop - b.clientHeight < 60;
  if (!S.run?.doctors?.length) { b.innerHTML = `<p class="muted">${A("p_nodata")}</p>`; return; }
  const web = aiCfg().mode === "web";
  if (web && AI.web) b.innerHTML = webHTML();
  else if (!AI.msgs.length) {
    b.innerHTML = `<h3>${A("p_hello")}</h3><p class="muted">${web ? A("p_hello_web") : A("p_hello_d")}</p>
      <div class="ai-sugs">${suggestions().map((s, i) => `<button type="button" class="ai-sug" data-sug="${i}">${esc(s[0])}</button>`).join("")}</div>${web ? whoHTML() : ""}`;
  } else {
    b.innerHTML = AI.msgs.map((m, i) => {
      if (m.role === "user") return `<div class="ai-q">${esc(m.shown)}</div>`;
      const { body, next } = splitNext(m.text), last = i === AI.msgs.length - 1, live = last && AI.busy;
      return `<div class="ai-a" ${live ? 'aria-busy="true"' : ""}>${body ? mdHTML(showNames(body)) : ""}${live && !body ? `<p class="muted ai-think">${A("p_thinking")}</p>` : ""}
        ${m.error ? `<p class="${m.stopped ? "muted" : "error"}">${esc(m.error)}</p>` : ""}
        ${live ? "" : `<div class="ai-acts">${body ? `<button type="button" class="author-link" data-copy="${i}">${A("p_copy")}</button>` : ""}${last && m.error ? `<button type="button" class="author-link" id="aiRetry">${A("p_retry")}</button>` : ""}</div>`}
        ${last && !live && next.length ? `<div class="ai-next"><span class="muted">${A("p_more")}</span>${next.map(n => `<button type="button" class="ai-sug" data-next="${esc(showNames(n))}">${esc(showNames(n))}</button>`).join("")}</div>` : ""}</div>`;
    }).join("");
  }
  $$("[data-sug]", b).forEach(x => x.onclick = () => { const s = suggestions()[+x.dataset.sug]; ask(s[1], false, s[0]); });
  $$("[data-next]", b).forEach(x => x.onclick = () => ask(x.dataset.next));
  $$("[data-copy]", b).forEach(x => x.onclick = async () => { if (await copyText(showNames(splitNext(AI.msgs[+x.dataset.copy].text).body))) toast(A("p_copied")); });
  $("#aiRetry")?.addEventListener("click", () => { AI.msgs.pop(); const u = AI.msgs.pop(); ask(u.asked, false, u.shown); });
  bindWeb();
  b.scrollTop = web && AI.web ? 0 : stick ? b.scrollHeight : b.scrollTop;
}
function aiReset() {
  AI.busy?.abort(); AI.msgs = []; AI.web = null; AI.draft = ""; const t = $("#aiText"); if (t) t.value = "";
  renderAi(); $("#aiText")?.focus();
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* tenta da forma antiga */ }
  const t = document.createElement("textarea"); t.value = text; t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* sem permissão */ }
  t.remove(); return ok;
}
function aiErr(msg) { const e = $("#aiErr"); if (e) { e.textContent = msg; e.classList.remove("hidden"); } }

/* Enviar uma pergunta (escrita ou sugerida) */
async function ask(text, typed, title) {
  text = String(text || "").trim();
  if (AI.busy || !S.run?.doctors?.length) return;
  if (!text) { $("#aiText")?.focus(); return; }
  if (hasIdNumber(text)) return aiErr(A("p_ids"));
  if (typed) { AI.draft = ""; $("#aiText").value = ""; }
  S.run.doctors.forEach(d => aliasOf(d.raw_name));
  const hidden = hideNames(text);
  if (aiCfg().mode === "web") {
    const pack = `${aiRules(false)}\n\nPERGUNTA: ${hidden}\n\n--- DADOS DO STETHOSCORE ---\n${aiContext(hidden, false)}\n--- FIM DOS DADOS ---\n\nResponde agora à pergunta: ${hidden}`;
    AI.web = { title: title || text, pack, copied: await copyText(pack) };
    renderAi();
    if (AI.web.copied) api("/api/open_link", { key: "gemini" }).catch(() => {});
    return;
  }
  AI.msgs.push({ role: "user", text: hidden, shown: title || text, asked: text });
  const ans = { role: "model", text: "" };
  const contents = AI.msgs.filter(m => m.text).map(m => ({ role: m.role, text: m.text }));
  AI.msgs.push(ans);
  const ctl = AI.busy = new AbortController();
  renderAi();
  try {
    const r = await fetch("/api/ai/chat", { method: "POST", signal: ctl.signal, headers: { "X-Token": window.IDE_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify({ system: `${aiRules(true)}\n\n--- DADOS DO STETHOSCORE ---\n${aiContext(hidden, true)}`, contents }) });
    if (!r.ok) throw Object.assign(new Error((await r.json().catch(() => ({}))).error || T("err_status", r.status)), { shown: true });
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = "", done = false;
    const line = l => { if (!l.trim()) return; const o = JSON.parse(l); if (o.t) ans.text += o.t; if (o.error) ans.error = o.error; if (o.done || o.error) done = true; };
    for (;;) {
      const { value, done: end } = await rd.read();
      if (end) break;
      buf += dec.decode(value, { stream: true });
      const ls = buf.split("\n"); buf = ls.pop(); ls.forEach(line); renderAiBody();
    }
    line(buf);
    if (!done) ans.error = A("p_fail");
  } catch (e) {
    if (e.name === "AbortError") { ans.error = A("p_stopped"); ans.stopped = true; } else ans.error = e.shown ? e.message : A("p_fail");
  }
  if (AI.busy === ctl) { AI.busy = null; renderAi(); }
}
function webHTML() {
  const w = AI.web;
  return `<div class="ai-q">${esc(w.title)}</div>
    ${w.copied ? `<h3 class="ai-ok">${A("web_ok")}</h3><ol class="ai-steps"><li>${A("web_1")}</li><li>${A("web_2")}</li><li>${A("web_3")}</li></ol>`
      : `<p class="error">${A("web_nocopy")}</p><textarea class="ai-pack" readonly>${esc(w.pack)}</textarea>`}
    <div class="ai-row"><button type="button" class="btn small" id="webAgain">${A("web_again")}</button><button type="button" class="btn small" id="webOpen">${A("web_open")}</button><button type="button" class="btn small" id="webOther">${A("web_other")}</button></div>${whoHTML()}`;
}
function bindWeb() {
  $("#webAgain")?.addEventListener("click", async () => { AI.web.copied = await copyText(AI.web.pack); if (AI.web.copied) toast(A("web_ok")); renderAiBody(true); });
  $("#webOpen")?.addEventListener("click", () => api("/api/open_link", { key: "gemini" }).catch(() => {}));
  $("#webOther")?.addEventListener("click", aiReset);
}

/* ------------------------------------------------------------ apresentação e chave */
async function aiSetup(body) {
  const r = await api("/api/ai/setup", body);
  S.cfg.ai = r.ai; renderAi();
  return r.ai;
}
function openAiSetup(step = "intro") {
  const dlg = $("#dlgAi"), body = $("#aiSetupBody"), has = aiCfg().has_key;
  const start = async mode => { try { await aiSetup({ mode }); } catch (e) { toast(e.message, 5000); return; } if (dlg.open) dlg.close(); if ($("#dlgSettings").open) $("#dlgSettings").close(); AI.web = null; AI.open = true; renderAi(); $("#aiText")?.focus(); };
  if (step === "intro") {
    body.innerHTML = `<h2>${A("w_title")}</h2><p>${A("w_intro")}</p><ul class="ai-ex">${A("w_ex").map(x => `<li>${x}</li>`).join("")}</ul>
      <div class="ai-priv"><b>${A("w_priv_t")}</b><p>${A("w_priv")}</p></div>
      <h3>${A("w_choose")}</h3>
      <div class="ai-opts">
        <div class="ai-opt best"><h4>${A("w_web_t")} <span class="tag-manual">${A("w_web_tag")}</span></h4><p>${A("w_web_d")}</p><button class="btn primary" id="aiWeb">${A("w_web_go")}</button></div>
        <div class="ai-opt"><h4>${A("w_api_t")}</h4><p>${A("w_api_d")}</p><button class="btn" id="aiApi">${has ? A("w_api_has") : A("w_api_go")}</button></div>
      </div>
      <div class="dlg-actions"><button class="btn" id="aiCancel">${T("close")}</button></div>`;
    $("#aiWeb").onclick = () => start("web");
    $("#aiApi").onclick = () => (has ? start("api") : openAiSetup("key"));
    $("#aiCancel").onclick = () => dlg.close();
  } else {
    body.innerHTML = `<h2>${A("k_title")}</h2><p class="muted">${A("k_intro")}</p>
      <ol class="ai-wiz">
        <li><h4>${A("k1_t")}</h4><p>${A("k1_d")}</p><button type="button" class="btn small" data-ai-link="ai_key">${A("k1_go")}</button></li>
        <li><h4>${A("k2_t")}</h4><p>${A("k2_d")}</p><details><summary>${A("k2_why")}</summary><p>${A("k2_why_d")}</p><button type="button" class="author-link" data-ai-link="ai_terms">${A("k2_terms")}</button></details></li>
        <li><h4>${A("k3_t")}</h4><p>${A("k3_d")}</p>
          <form id="aiKeyForm"><input id="aiKey" type="password" autocomplete="off" spellcheck="false" placeholder="${A("k3_ph")}" aria-label="${A("k3_ph")}">
          <label class="check"><input type="checkbox" id="aiShow"> <span>${A("k3_show")}</span></label>
          <label class="check"><input type="checkbox" id="aiBill"> <span>${A("k3_check")}</span></label></form>
          <p class="note">${A("k3_safe")}</p></li>
      </ol>
      <p id="aiKeyErr" class="error hidden"></p>
      <div class="dlg-actions"><button class="btn" id="aiBack">${A("k_back")}</button><button class="btn" id="aiUseWeb">${A("k_use_web")}</button><button class="btn primary" id="aiSave" form="aiKeyForm">${A("k_go")}</button></div>`;
    $$("[data-ai-link]", body).forEach(b => b.onclick = () => api("/api/open_link", { key: b.dataset.aiLink }).catch(() => {}));
    $("#aiShow").onchange = e => { $("#aiKey").type = e.target.checked ? "text" : "password"; };
    $("#aiBack").onclick = () => openAiSetup();
    $("#aiUseWeb").onclick = () => start("web");
    $("#aiKeyForm").onsubmit = async e => {
      e.preventDefault();
      const er = $("#aiKeyErr"), sv = $("#aiSave"), fail = m => { er.textContent = m; er.classList.remove("hidden"); er.scrollIntoView({ block: "nearest" }); };
      er.classList.add("hidden");
      if (!$("#aiKey").value.trim()) return fail(A("k_need"));
      if (!$("#aiBill").checked) return fail(A("k_need_bill"));
      sv.disabled = true; sv.textContent = A("k_testing");
      try { await aiSetup({ key: $("#aiKey").value }); toast(A("k_ok"), 4000); await start("api"); }
      catch (ex) { fail(ex.message); }
      finally { sv.disabled = false; sv.textContent = A("k_go"); }
    };
  }
  if (!dlg.open) dlg.showModal();
  body.parentElement.scrollTop = 0;
}

/* Bloco nas Definições (não precisa da palavra-passe: é de cada pessoa) */
function aiSettingsHTML() {
  const c = aiCfg();
  return `<div id="aiSet"><h3 style="margin-top:10px">${A("s_title")}</h3><p class="muted" style="margin:4px 0 10px">${c.mode === "api" ? A("s_api") : c.mode === "web" ? A("s_web") : A("s_off")} ${A("s_mine")}</p>
    ${c.mode === "api" ? `<div class="theme-opts" role="group" aria-label="${A("s_model")}" style="margin-bottom:10px">${["smart", "light"].map(k => `<button type="button" class="theme-opt ${c.kind === k ? "active" : ""}" data-ai-kind="${k}">${A("s_model")}: ${A("s_" + k).toLowerCase()}</button>`).join("")}</div>` : ""}
    <div class="ai-row"><button type="button" class="btn small ${c.mode ? "" : "primary"}" data-ai-act="setup">${c.mode ? A("s_change") : A("s_on")}</button>
      ${c.has_key ? `<button type="button" class="btn small" data-ai-act="key">${A("s_newkey")}</button><button type="button" class="btn small danger" data-ai-act="forget">${A("s_forget")}</button>` : ""}
      ${c.mode ? `<button type="button" class="btn small" data-ai-act="off">${A("s_disable")}</button>` : ""}</div></div>`;
}
function bindAiSettings() {
  const redo = () => { const el = $("#aiSet"); if (el) { el.outerHTML = aiSettingsHTML(); bindAiSettings(); } };
  $$("[data-ai-kind]").forEach(b => b.onclick = async () => { await aiSetup({ kind: b.dataset.aiKind }); redo(); });
  $$("[data-ai-act]").forEach(b => b.onclick = async () => {
    const a = b.dataset.aiAct;
    if (a === "setup") return openAiSetup();
    if (a === "key") return openAiSetup("key");
    if (a === "off") { AI.busy?.abort(); await aiSetup({ mode: "", promo: false }); }
    if (a === "forget") { if (!confirm(A("s_forget_ask"))) return; AI.busy?.abort(); await aiSetup({ forget: true, ...(aiCfg().mode === "api" ? { mode: "" } : {}), promo: false }); toast(A("s_forgot")); }
    redo();
  });
}
function askIndicator(code) {
  const it = computeAll()[0]?.items.find(i => i.ind.codigo === code);
  if (!it) return;
  AI.open = true; renderAi();
  ask(A("sug").ind(biId(code) || code, it.name), false, `${biId(code) || ""} · ${it.name}`);
}
function initAi() {
  $("#btnAi").onclick = () => { AI.open = !AI.open; renderAi(); if (AI.open) $("#aiText")?.focus(); };
  document.addEventListener("click", ev => {
    const b = ev.target.closest?.("[data-ask]");
    if (b) { ev.preventDefault(); ev.stopPropagation(); askIndicator(b.dataset.ask); }
  });
  renderAi();
}
