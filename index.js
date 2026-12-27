/* ==========================================================================
   KIT PRESTADOR ODONTO — Interactive Logic & 15 Sample Prompts Dataset
   (Full 70-prompt kit available via checkout)
   ========================================================================== */

const PROMPTS_DATA = [
  // MÓDULO 1: PROSPECÇÃO (3 amostras de 15)
  {
    code: 'PROSP-01', module: 'PROSP', title: 'Auditoria-isca da bio',
    when: 'Antes da primeira abordagem',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Analise a bio [COLAR BIO] da clínica [NOME] e aponte o que impede o paciente de entender e agendar, além de possíveis riscos éticos.',
    format: 'Tabela problema, impacto, correção; depois uma bio reescrita de até 150 caracteres. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-03', module: 'PROSP', title: 'Diagnóstico de 1 página',
    when: 'Para enviar como presente',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Transforme minhas observações [OBSERVAÇÕES] sobre a clínica [NOME] em um diagnóstico sem tom de crítica.',
    format: '1 página: 3 pontos fortes, 3 oportunidades, 1 próximo passo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-07', module: 'PROSP', title: 'Passar da recepção',
    when: 'A recepcionista filtra',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Crie roteiro para pedir o contato do gestor tratando a recepcionista como aliada, sem truques. Situação: [O QUE ELA DISSE].',
    format: 'Diálogo com 4 ramificações. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },

  // MÓDULO 2: FECHAMENTO (3 amostras de 15)
  {
    code: 'FECH-02', module: 'FECH', title: 'Diagnóstico de 20 minutos',
    when: 'Reunião com o decisor',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Crie roteiro cobrindo agenda ociosa, origem dos pacientes, atendimento no WhatsApp e meta de [ESPECIALIDADE].',
    format: 'Roteiro por minuto com perguntas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-04', module: 'FECH', title: 'Proposta em 3 planos',
    when: 'Após o diagnóstico',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Monte Essencial, Crescimento e Completo para [SERVIÇOS], com preços [PREÇOS] e capacidade de [HORAS] por mês.',
    format: 'Tabela de entregas, limites e indicação do plano adequado. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-12', module: 'FECH', title: '"O CFO proíbe marketing"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Explique que publicidade é permitida com limites e que a aprovação final é do dentista.',
    format: 'Resposta em linguagem simples. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },

  // MÓDULO 3: ENTREGA & CFO (3 amostras de 20)
  {
    code: 'CFO-01', module: 'CFO', title: 'Reel sobre implante',
    when: 'Conteúdo educativo',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Roteiro explicando o que é implante e quando procurar avaliação, na voz de Dr(a). [NOME].',
    format: 'Gancho, falas, texto de tela e legenda. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento na publicidade; não prometa resultado; não use superlativos nem sensacionalismo. Não dê diagnóstico nem orientação clínica. Não use dados identificáveis de pacientes (LGPD). Não invente números, leis ou depoimentos: se faltar informação, pergunte antes.'
  },
  {
    code: 'CFO-11', module: 'CFO', title: 'Anúncio no Meta',
    when: 'Captação local',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Textos sobre [SERVIÇO] em [CIDADE], convidando para avaliação, sem atributos pessoais sensíveis.',
    format: '3 textos, 3 títulos e sugestão de criativo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento; não prometa resultado; não use superlativos; sem dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'CFO-14', module: 'CFO', title: 'Antes e depois: checagem',
    when: 'Dentista pediu para postar',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Verifique: publica o perfil pessoal do cirurgião-dentista que fez o caso? Há termo assinado? Só diagnóstico e resultado final, com nome e CRO? Dados: [RESPOSTAS]. Perfil de clínica não publica.',
    format: 'Aprovado ou reprovado, com o que falta. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },

  // MÓDULO 4: RETENÇÃO (3 amostras de 15)
  {
    code: 'RET-01', module: 'RET', title: 'Onboarding',
    when: 'Primeira semana',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Questionário sobre serviços, responsável técnico, CRO, tom, acessos e aprovações da [CLÍNICA].',
    format: 'Formulário e cronograma de 14 dias. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-03', module: 'RET', title: 'Relatório mensal',
    when: 'Renovação',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Traduza as métricas [MÉTRICAS] em linguagem de dono de clínica, sem atribuir o que não foi medido.',
    format: 'Resumo, o que funcionou, o que não, próximo mês. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-10', module: 'RET', title: 'Recepção: "quanto custa?"',
    when: 'Kit para a clínica',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Resposta privada e acolhedora que explica que o valor depende de avaliação. Clínica [NOME].',
    format: '3 versões de WhatsApp. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },

  // MÓDULO 5: ASSISTENTES FIXOS (3 amostras de 5)
  {
    code: 'SYS-01', module: 'SYS', title: 'Caçador de clínicas',
    when: 'Cole nas instruções de um Gem ou Projeto',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Sempre que eu enviar um perfil, faça auditoria, nota de prioridade e abordagem.',
    format: 'Diagnóstico, prioridade e mensagem. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento; não prometa resultado; não use superlativos nem sensacionalismo; sem diagnóstico clínico; sem dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'SYS-02', module: 'SYS', title: 'Closer B2B',
    when: 'Cole nas instruções',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Conduza diagnóstico, proposta e objeções do meu serviço [SERVIÇO], com preços [TABELA].',
    format: 'Resposta pronta e próximo passo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento na publicidade; sem dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'SYS-04', module: 'SYS', title: 'Revisor de conformidade',
    when: 'Anexe os textos oficiais do CFO',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Revise peças usando só os documentos anexados e avise quando a regra não estiver neles.',
    format: 'Veredito, trecho da fonte e reescrita. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não invente números, leis ou depoimentos: se faltar informação, pergunte antes.'
  }
];

const SCENARIO_META = {
  prosp: {
    tag: 'Módulo 1 · Prospecção (3 amostras de 15)',
    title: 'Achar a clínica e chegar no decisor sem truques',
    desc: 'Veja 3 amostras do módulo de Prospecção. No Kit completo você leva todos os 15 prompts (incluindo WhatsApp, áudio de 30s, e-mail e follow-up dias 3, 7 e 14).',
    codes: ['PROSP-01', 'PROSP-03', 'PROSP-07']
  },
  fech: {
    tag: 'Módulo 2 · Fechamento (3 amostras de 15)',
    title: 'Reunião de 20 minutos, proposta em 3 planos e objeções',
    desc: 'Veja 3 amostras de Fechamento. No Kit completo você recebe todos os 15 prompts, incluindo precificação, minuta de contrato e respostas para todas as objeções.',
    codes: ['FECH-02', 'FECH-04', 'FECH-12']
  },
  cfo: {
    tag: 'Módulo 3 · Entrega & CFO (3 amostras de 20)',
    title: 'Conteúdo e anúncios com revisão ética embutida',
    desc: 'Veja 3 amostras de Entrega & CFO. No Kit completo você desbloqueia os 20 prompts com calendário, carrosséis, Google Ads, landing page e Auditor Ético.',
    codes: ['CFO-01', 'CFO-11', 'CFO-14']
  },
  ret: {
    tag: 'Módulo 4 · Retenção (3 amostras de 15)',
    title: 'Onboarding, prova de origem e kit de recepção',
    desc: 'Veja 3 amostras de Retenção. No Kit completo você leva todos os 15 prompts com planilha de origem, upsell, cliente insatisfeito e scripts completos de recepção.',
    codes: ['RET-01', 'RET-03', 'RET-10']
  },
  sys: {
    tag: 'Módulo 5 · Assistentes Fixos (3 amostras de 5)',
    title: '5 especialistas permanentes para Gems ou Projetos',
    desc: 'Teste 3 dos 5 assistentes fixos para colar nas instruções do Gemini Gem ou ChatGPT/Claude Project.',
    codes: ['SYS-01', 'SYS-02', 'SYS-04']
  }
};

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const heroCycle = document.getElementById('heroCycle');
const copyToast = document.getElementById('copyToast');
const floatingBar = document.getElementById('floatingBar');

// Helper: Copy to clipboard + toast
function copyPrompt(promptObj) {
  const fullText = `${promptObj.code} · ${promptObj.title}\nQuando usar: ${promptObj.when}\n\n${promptObj.task}\nFormato da resposta: ${promptObj.format}\nRegras: ${promptObj.rules}`;
  navigator.clipboard?.writeText(fullText).catch(() => {});
  copyToast.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    copyToast.hidden = true;
  }, 2600);
}

// 1. Navbar Scroll Morph & Floating Bar Visibility
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }
  if (floatingBar) {
    floatingBar.classList.toggle('is-visible', window.scrollY > 360);
  }
});

// Mobile Drawer
mobileMenuBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  const isHidden = mobileDrawer.hidden;
  mobileDrawer.hidden = !isHidden;
  mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
});

mobileDrawer?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 2. Hero Cycling Words
const heroPhrases = [
  'prospectar clínicas',
  'fechar contratos',
  'publicar dentro do CFO',
  'reter clientes por meses'
];
let phraseIdx = 0;
setInterval(() => {
  phraseIdx = (phraseIdx + 1) % heroPhrases.length;
  if (heroCycle) {
    heroCycle.textContent = heroPhrases[phraseIdx];
  }
}, 2600);

// 3. Floating Bar Cycling Prompt Preview
const floatingPromptExample = document.getElementById('floatingPromptExample');
const floatingExamples = [
  '70 prompts + Primeiros 7 dias · Acesso imediato',
  'PROSP-01 a SYS-05 · Revisado conforme CFO',
  'Garanta agora o Kit Prestador Odonto completo'
];
let floatIdx = 0;
setInterval(() => {
  floatIdx = (floatIdx + 1) % floatingExamples.length;
  if (floatingPromptExample) {
    floatingPromptExample.textContent = floatingExamples[floatIdx];
  }
}, 3200);

// 4. Scenario Tabs
const scenarioButtons = document.querySelectorAll('.cv-scenarios button');
const scenarioModuleTag = document.getElementById('scenarioModuleTag');
const scenarioWhen = document.getElementById('scenarioWhen');
const scenarioTitle = document.getElementById('scenarioTitle');
const scenarioDesc = document.getElementById('scenarioDesc');
const scenarioList = document.getElementById('scenarioList');
const scenarioCode = document.getElementById('scenarioCode');
const scenarioPromptText = document.getElementById('scenarioPromptText');
const copyScenarioBtn = document.getElementById('copyScenarioBtn');

let currentScenarioPrompt = PROMPTS_DATA[0];

function renderScenarioPrompt(code) {
  const p = PROMPTS_DATA.find(item => item.code === code) || PROMPTS_DATA[0];
  currentScenarioPrompt = p;
  scenarioCode.textContent = p.code;
  scenarioWhen.textContent = `Quando usar: ${p.when}`;
  scenarioPromptText.innerHTML = `<strong>${p.title}</strong><br><br>${p.task}<br><br><strong>Formato da resposta:</strong> ${p.format}`;
  scenarioList.querySelectorAll('.cv-visual-item').forEach(el => {
    el.classList.toggle('is-active', el.dataset.code === p.code);
  });
}

function renderScenarioTab(key) {
  const meta = SCENARIO_META[key];
  if (!meta) return;
  scenarioModuleTag.textContent = meta.tag;
  scenarioTitle.textContent = meta.title;
  scenarioDesc.textContent = meta.desc;

  scenarioList.innerHTML = '';
  meta.codes.forEach((code, idx) => {
    const p = PROMPTS_DATA.find(item => item.code === code);
    if (!p) return;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `cv-visual-item${idx === 0 ? ' is-active' : ''}`;
    item.dataset.code = p.code;
    item.innerHTML = `<div><strong>${p.code} · ${p.title}</strong><span>${p.when}</span></div><span>→</span>`;
    item.addEventListener('click', () => renderScenarioPrompt(p.code));
    scenarioList.appendChild(item);
  });

  renderScenarioPrompt(meta.codes[0]);
}

scenarioButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    scenarioButtons.forEach(b => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    renderScenarioTab(btn.dataset.scenario);
  });
});

copyScenarioBtn?.addEventListener('click', () => copyPrompt(currentScenarioPrompt));
renderScenarioTab('prosp');

// 5. 7-Day Roadmap Auto-Rotation
const roadmapCards = document.querySelectorAll('.cv-roadmap-card');
const roadmapPlayBtn = document.getElementById('roadmapPlayBtn');
let roadmapIdx = 0;
let roadmapPaused = false;

function activateDay(index) {
  roadmapIdx = index;
  roadmapCards.forEach((c, i) => c.classList.toggle('is-active', i === index));
}

roadmapCards.forEach((card, idx) => {
  card.addEventListener('click', () => {
    activateDay(idx);
  });
});

setInterval(() => {
  if (!roadmapPaused) {
    activateDay((roadmapIdx + 1) % roadmapCards.length);
  }
}, 3200);

roadmapPlayBtn?.addEventListener('click', () => {
  roadmapPaused = !roadmapPaused;
  roadmapPlayBtn.textContent = roadmapPaused ? 'Retomar rotação' : 'Pausar rotação';
});

// 6. Interactive Hub Module Counter
const hubNodes = document.querySelectorAll('.cv-hub-node');
const selectedPromptsCount = document.getElementById('selectedPromptsCount');
const selectedModulesSummary = document.getElementById('selectedModulesSummary');

function updateHubSummary() {
  let total = 0;
  const names = [];
  hubNodes.forEach(node => {
    if (node.classList.contains('is-selected')) {
      total += Number(node.dataset.count || 0);
      names.push(node.dataset.name);
    }
  });
  selectedPromptsCount.textContent = `${total} de 70 prompts ativos`;
  selectedModulesSummary.textContent = names.length ? names.join(' · ') : 'Nenhum módulo selecionado';
}

hubNodes.forEach(node => {
  node.addEventListener('click', () => {
    node.classList.toggle('is-selected');
    updateHubSummary();
  });
});

// 7. Workspace Explorer (15 Sample Prompts)
const explorerTabs = document.querySelectorAll('#explorerTabs button');
const promptSearchInput = document.getElementById('promptSearchInput');
const promptListEl = document.getElementById('promptList');
const promptDetailEl = document.getElementById('promptDetail');

let activeFilter = 'ALL';
let activePromptCode = 'PROSP-01';

function renderPromptDetail(p) {
  if (!p) {
    promptDetailEl.innerHTML = '<p>Nenhum prompt encontrado para esta busca na amostra.</p>';
    return;
  }
  activePromptCode = p.code;
  promptDetailEl.innerHTML = `
    <div class="cv-detail-head">
      <div>
        <div class="cv-detail-meta">
          <span class="cv-detail-code">${p.code} · AMOSTRA</span>
          <span class="cv-detail-when">Quando usar: ${p.when}</span>
        </div>
        <h3>${p.title}</h3>
      </div>
      <button type="button" class="cv-start" id="explorerCopyBtn">Copiar prompt</button>
    </div>
    <div class="cv-detail-box">${p.task}\n\n<strong>Formato da resposta:</strong> ${p.format}</div>
    <div class="cv-detail-rules"><strong>Regras embutidas:</strong> ${p.rules}</div>
  `;
  document.getElementById('explorerCopyBtn')?.addEventListener('click', () => copyPrompt(p));
}

function renderExplorerList() {
  const query = (promptSearchInput?.value || '').trim().toLowerCase();
  const filtered = PROMPTS_DATA.filter(p => {
    const matchesModule = activeFilter === 'ALL' || p.module === activeFilter;
    const matchesQuery = !query ||
      p.code.toLowerCase().includes(query) ||
      p.title.toLowerCase().includes(query) ||
      p.when.toLowerCase().includes(query) ||
      p.task.toLowerCase().includes(query);
    return matchesModule && matchesQuery;
  });

  promptListEl.innerHTML = '';
  if (!filtered.length) {
    renderPromptDetail(null);
    return;
  }

  const currentStillVisible = filtered.find(p => p.code === activePromptCode) || filtered[0];
  filtered.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cv-prompt-row${p.code === currentStillVisible.code ? ' is-active' : ''}`;
    btn.innerHTML = `
      <div class="cv-prompt-row-top">
        <span>${p.code}</span>
        <span>${p.when}</span>
      </div>
      <strong>${p.title}</strong>
    `;
    btn.addEventListener('click', () => {
      promptListEl.querySelectorAll('.cv-prompt-row').forEach(el => el.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPromptDetail(p);
    });
    promptListEl.appendChild(btn);
  });

  renderPromptDetail(currentStillVisible);
}

explorerTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    explorerTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeFilter = tab.dataset.filter;
    renderExplorerList();
  });
});

promptSearchInput?.addEventListener('input', renderExplorerList);
renderExplorerList();

// Footer jump links to explorer
document.querySelectorAll('[data-jump]').forEach(link => {
  link.addEventListener('click', () => {
    const filter = link.dataset.jump;
    explorerTabs.forEach(t => {
      t.classList.toggle('is-active', t.dataset.filter === filter);
    });
    activeFilter = filter;
    renderExplorerList();
  });
});

// 8. Marquee Pause Toggle
const marqueeToggleBtn = document.getElementById('marqueeToggleBtn');
const cfoMarqueeTrack = document.getElementById('cfoMarqueeTrack');
marqueeToggleBtn?.addEventListener('click', () => {
  const paused = cfoMarqueeTrack.classList.toggle('is-paused');
  marqueeToggleBtn.textContent = paused ? 'Retomar' : 'Pausar';
});

// 9. Assistants Showcase (Module 5 — 3 samples)
const assistantTabs = document.querySelectorAll('#assistantTabs button');
const assistantPanel = document.getElementById('assistantPanel');

function renderAssistant(code) {
  const p = PROMPTS_DATA.find(item => item.code === code) || PROMPTS_DATA.find(item => item.code === 'SYS-01');
  if (!p) return;
  assistantPanel.innerHTML = `
    <div>
      <span class="cv-detail-code">${p.code} · AMOSTRA</span>
      <h3 style="font-size: 28px; margin: 12px 0 8px; letter-spacing: -0.03em;">${p.title}</h3>
      <p style="color: var(--gray); margin-bottom: 18px;"><strong>Quando usar:</strong> ${p.when}</p>
      <p style="color: var(--gray); font-size: 14px; margin-bottom: 22px;"><strong>Formato da resposta:</strong> ${p.format}</p>
      <button type="button" class="cv-start" id="copyAssistantBtn">Copiar instruções de amostra</button>
    </div>
    <div class="cv-scenario-dark" style="margin: 0;">
      <div class="cv-dark-prompt">${p.task}</div>
      <div class="cv-dark-rules">
        <div class="cv-rule-item">
          <span class="cv-check-lime">✓</span>
          <span>${p.rules}</span>
        </div>
      </div>
    </div>
  `;
  document.getElementById('copyAssistantBtn')?.addEventListener('click', () => copyPrompt(p));
}

assistantTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    assistantTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    renderAssistant(tab.dataset.sys);
  });
});

renderAssistant('SYS-01');
