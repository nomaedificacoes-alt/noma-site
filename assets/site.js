/* =========================================================
   CONFIGURAÇÃO DO SITE — edite só este bloco
   whatsapp : número com DDD, só números. Ex.: '48999999999'
   obraEtapa: etapa atual da Obra 01, de 1 a 7
              (1 Conversa · 2 Visita · 3 Projeto · 4 Aprovação · 5 Orçamento · 6 Obra · 7 Chave)
   ========================================================= */
const NOMA = {
  whatsapp: '',
  obraEtapa: 3,
};

/* ---------- daqui para baixo não precisa mexer ---------- */
function nomaStart(cfg) {
  Object.assign(NOMA, { whatsapp: cfg.whatsapp, obraEtapa: cfg.obraEtapa });
  const num = String(NOMA.whatsapp || '').replace(/\D/g, '').replace(/^55/, '');
  const base = num ? 'https://wa.me/55' + num : '#contato';
  const wa = (texto) => (num ? base + '?text=' + encodeURIComponent(texto) : '#contato');
  const $ = (s) => document.querySelector(s);
  const etapa = Math.max(1, Math.min(7, Number(NOMA.obraEtapa) || 3));
  const NOMES = ['Conversa', 'Visita', 'Projeto', 'Aprovação', 'Orçamento', 'Obra', 'Chave'];
  const ehObra = /obra(\.html)?$/.test(location.pathname);

  // menu do celular
  window.nmMenu = function (abrir) {
    const m = $('#nm-menu'), b = $('#nm-menu-btn');
    if (!m) return;
    const aberto = abrir === undefined ? m.hasAttribute('hidden') : abrir;
    if (aberto) m.removeAttribute('hidden'); else m.setAttribute('hidden', '');
    if (b) b.setAttribute('aria-expanded', String(aberto));
  };

  // links de WhatsApp
  function textoForm() {
    const v = (id) => ($('#' + id) ? $('#' + id).value.trim() : '');
    return 'Olá, Noma! Meu nome é ' + (v('nm-nome') || '[nome]') + '. Tenho interesse em: ' + v('nm-servico') +
      '. Terreno em: ' + v('nm-cidade') + '. ' + (v('nm-msg') ? 'Sobre a casa: ' + v('nm-msg') + ' ' : '') +
      (v('nm-tel') ? 'Meu WhatsApp: ' + v('nm-tel') : '');
  }
  function atualizaLinks() {
    document.querySelectorAll('[data-wa]').forEach((a) => {
      const t = a.dataset.wa;
      a.href = t === 'base' ? base
        : t === 'guia' ? wa('Olá, Noma! Quero receber o guia dos 7 passos para construir minha casa.')
        : t === 'obra' ? wa('Olá, Noma! Vi a página da obra no site e quero conversar sobre a minha casa.')
        : wa(textoForm());
      if (num) { a.target = '_blank'; a.rel = 'noopener'; }
    });
  }
  ['nm-nome', 'nm-tel', 'nm-cidade', 'nm-servico', 'nm-msg'].forEach((id) => {
    const el = $('#' + id); if (el) { el.addEventListener('input', atualizaLinks); el.addEventListener('change', atualizaLinks); }
  });
  const aceite = $('#nm-aceite');
  if (aceite) aceite.addEventListener('change', () => {
    $('#nm-enviar-on').hidden = !aceite.checked;
    $('#nm-enviar-off').hidden = aceite.checked;
  });
  atualizaLinks();

  // barra de etapas da obra
  document.querySelectorAll('[data-tick]').forEach((s) => {
    const i = Number(s.dataset.tick);
    s.style.background = ehObra ? (i < etapa ? '#6E2230' : i === etapa ? '#3672B5' : '#DED5C6') : (i <= etapa ? '#6E2230' : '#DED5C6');
  });
  document.querySelectorAll('[data-obra="num"]').forEach((s) => (s.textContent = etapa));
  document.querySelectorAll('[data-obra="nome"]').forEach((s) => (s.textContent = NOMES[etapa - 1]));
  document.querySelectorAll('[data-st-cor]').forEach((el) => {
    const i = Number(el.dataset.stCor);
    el.style.background = i < etapa ? '#6E2230' : i === etapa ? '#3672B5' : '#DED5C6';
  });
  document.querySelectorAll('[data-st-status]').forEach((el) => {
    const i = Number(el.dataset.stStatus);
    el.textContent = i < etapa ? 'Concluída' : i === etapa ? 'Agora' : 'Próxima';
  });
  document.querySelectorAll('[role="img"][aria-label*="etapa"]').forEach((el) =>
    el.setAttribute('aria-label', el.getAttribute('aria-label').replace(/\d+ de 7/, etapa + ' de 7')));

  // ---- textos e fotos vindos do painel (admin) ----
  const trocas = {
    '(48) [seu WhatsApp]': cfg.whatsapp_exibir || (num ? '(' + num.slice(0, 2) + ') ' + num.slice(2) : ''),
    '[seu e-mail]': cfg.email, '[horário]': cfg.horario, '[Bairro]': cfg.bairro, '[Cidade]': cfg.cidade,
    '[número]': cfg.cnpj, '[ano]': cfg.ano, '[Nome da obra]': cfg.obra_nome, '[Nome do projeto]': cfg.projeto_nome,
  };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) {
    let t = n.nodeValue;
    for (const k in trocas) if (trocas[k] && t.includes(k)) t = t.split(k).join(trocas[k]);
    if (t !== n.nodeValue) n.nodeValue = t;
  }
}

(function () {
  const fotos = {};
  const carregaFotos = (cfg) => document.querySelectorAll('img[data-foto]').forEach((img) => {
    const nome = img.dataset.foto;
    img.src = (cfg.fotos && cfg.fotos[nome.replace(/-/g, '_')]) || 'img/' + nome + '.jpg';
  });
  const aplicaTextos = (tx) => document.querySelectorAll('[data-t]').forEach((el) => {
    const [sec, k] = el.dataset.t.split('.');
    const v = tx && tx[sec] && tx[sec][k];
    if (typeof v !== 'string' || !v.trim()) return;
    const atual = el.textContent;
    const ini = atual.slice(0, atual.length - atual.trimStart().length);
    const fim = atual.slice(atual.trimEnd().length);
    el.textContent = ini + v.trim() + fim;
  });
  // lista de responsáveis técnicos (faixa "Responsabilidade técnica")
  const aplicaResp = (tx) => {
    const lista = tx && tx.i_pessoas && tx.i_pessoas.responsaveis;
    const box = document.querySelector('[data-resp]');
    if (!box || !Array.isArray(lista) || !lista.length) return;
    const modelo = box.firstElementChild; if (!modelo) return;
    const itens = lista.filter((r) => r && String(r.nome || '').trim());
    if (!itens.length) return;
    box.textContent = '';
    itens.forEach((r) => {
      const el = modelo.cloneNode(false);
      const crt = String(r.crt || '').trim();
      el.textContent = String(r.nome).trim() + ' · CRT nº ' + (crt || '[ ]');
      box.appendChild(el);
    });
  };
  // galeria única da obra: lista do painel + fotos já enviadas nos campos antigos
  const montaGaleria = (cfg) => {
    const box = document.querySelector('[data-galeria]');
    if (!box) return;
    const f = cfg.fotos || {};
    const antigas = ['obra-do-canteiro', 'obra-detalhe-da-obra', 'obra-equipe-no-canteiro', 'obra-material',
      ...[1, 2, 3, 4, 5, 6, 7].map((i) => 'obra-da-etapa-0' + i)]
      .map((n) => f[n.replace(/-/g, '_')] || 'img/' + n + '.jpg');
    const novas = [].concat(cfg.galeria_obra || []).map((x) => (typeof x === 'string' ? x : x && (x.src || x.foto || x.image)));
    const vazio = box.querySelector('[data-galeria-vazia]');
    [...new Set([...antigas, ...novas].filter(Boolean))].forEach((src) => {
      const img = document.createElement('img');
      img.alt = 'Foto da obra';
      img.style.cssText = 'display:block;width:100%;aspect-ratio:4/3;object-fit:cover';
      img.onload = () => { if (vazio) vazio.hidden = true; };
      img.onerror = () => img.remove();
      img.src = src;
      box.appendChild(img);
    });
  };
  const iniciar = (cfg, tx) => { cfg = cfg || {}; cfg.whatsapp = cfg.whatsapp || NOMA.whatsapp; cfg.obraEtapa = cfg.obraEtapa || NOMA.obraEtapa; carregaFotos(cfg); montaGaleria(cfg); aplicaTextos(tx); aplicaResp(tx); nomaStart(cfg); };
  const le = (u) => fetch(u, { cache: 'no-cache' }).then((r) => r.json()).catch(() => ({}));
  Promise.all([le('data/site.json'), le('data/textos.json')]).then(([c, t]) => iniciar(c, t));
})();
