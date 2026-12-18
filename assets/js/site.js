/* I CIIN Ódio · comportamento do site (sem dependências) · PT-BR e ES */
(function () {
  "use strict";
  var CFG = window.ICIIN || {};
  var ABERTURA = new Date("2027-05-12T08:00:00-03:00");
  var L = (document.documentElement.lang || "pt").toLowerCase().indexOf("es") === 0 ? "es" : "pt";

  /* ---------- Textos da interface ---------- */
  var T = {
    pt: {
      h1: "(Des)construção do ódio",
      comecou: "O colóquio começou. Bom evento!",
      ultimoDia: "Último dia", faltam: function (n) { return "Faltam " + n + " dias"; },
      lerMais: "Ler o texto completo", lerMenos: "Mostrar menos",
      taxaOuvinte: "Ouvintes pagam a taxa única. A organização envia os dados para pagamento por e-mail.",
      taxaCategoria: "Taxa da sua categoria. Pague só depois da carta de aceite, até 10/03/2027.",
      taxaEscolha: "Escolha sua categoria para ver a taxa.",
      taxaAcademica: "Para apresentar trabalho, escolha a categoria acadêmica que corresponde à sua formação.",
      marque: "Marque para continuar.", preencha: "Preencha este campo.", email: "Confira o e-mail.", link: "Cole o link completo, começando com http.",
      faltamCampos: "Faltam alguns campos. Eles estão marcados em vermelho.",
      enviando: "Enviando…", falha: "Falha no envio",
      erroEnvio: function (m) { return "Não conseguimos enviar agora (" + m + "). Tente de novo em instantes ou escreva para <a href='mailto:iciin.odio@gmail.com'>iciin.odio@gmail.com</a>."; },
      inscRecebida: "Inscrição recebida", ate: "ATÉ MAIO!", ateDestaque: [0, 6], ateSr: "Até maio!",
      obrigado: function (n) { return "Obrigado, " + n + ". Guarde o seu número de inscrição:"; },
      confirmacao: function (e) { return "Mandamos a confirmação para <strong>" + e + "</strong>. Se não chegar em alguns minutos, olhe a caixa de spam."; },
      semEmail: "Versão de demonstração: a inscrição foi registrada, mas o e-mail de confirmação ainda não está ativo.",
      posOuvinte: "Os dados para pagamento da taxa chegam por e-mail.",
      posTrabalho: "Não esqueça de enviar a proposta no prazo da sua modalidade. O pagamento só é feito depois da carta de aceite.",
      msgEnviada: "Mensagem enviada",
      demo: "Este é o site de demonstração: o formulário funciona, mas ainda não está ligado à planilha da organização, então nada foi enviado. Para falar com a organização agora, escreva para <a href='mailto:iciin.odio@gmail.com'>iciin.odio@gmail.com</a>.",
      msgObrigado: function (n, e) { return "Obrigado, " + n + ". A organização responde no e-mail <strong>" + e + "</strong>."; },
      cortina: "PORTUGUÊS", cortinaDestaque: [0, 4],
    },
    es: {
      h1: "(Des)construcción del odio",
      comecou: "El coloquio ya comenzó. ¡Buen evento!",
      ultimoDia: "Último día", faltam: function (n) { return "Faltan " + n + " días"; },
      lerMais: "Leer el texto completo", lerMenos: "Mostrar menos",
      taxaOuvinte: "Los oyentes pagan una cuota única. La organización enviará por correo los datos para el pago.",
      taxaCategoria: "Cuota de tu categoría. Paga solo después de recibir la carta de aceptación, hasta el 10/03/2027.",
      taxaEscolha: "Elige tu categoría para ver la cuota.",
      taxaAcademica: "Para presentar un trabajo, elige la categoría académica que corresponde a tu formación.",
      marque: "Marca la casilla para continuar.", preencha: "Completa este campo.", email: "Revisa el correo electrónico.", link: "Pega el enlace completo, empezando por http.",
      faltamCampos: "Faltan algunos campos. Están marcados en rojo.",
      enviando: "Enviando…", falha: "Error de envío",
      erroEnvio: function (m) { return "No pudimos enviar ahora (" + m + "). Inténtalo de nuevo en unos instantes o escribe a <a href='mailto:iciin.odio@gmail.com'>iciin.odio@gmail.com</a>."; },
      inscRecebida: "Inscripción recibida", ate: "¡HASTA MAYO!", ateDestaque: [1, 8], ateSr: "¡Hasta mayo!",
      obrigado: function (n) { return "Gracias, " + n + ". Guarda tu número de inscripción:"; },
      confirmacao: function (e) { return "Enviamos la confirmación a <strong>" + e + "</strong>. Si no llega en unos minutos, revisa la carpeta de spam."; },
      semEmail: "Versión de demostración: la inscripción fue registrada, pero el correo de confirmación todavía no está activo.",
      posOuvinte: "Los datos para el pago de la cuota llegarán por correo electrónico.",
      posTrabalho: "No olvides enviar tu propuesta dentro del plazo de tu modalidad. El pago se hace solo después de la carta de aceptación.",
      msgEnviada: "Mensaje enviado",
      demo: "Este es el sitio de demostración: el formulario funciona, pero todavía no está conectado a la planilla de la organización, así que no se envió nada. Para hablar con la organización ahora, escribe a <a href='mailto:iciin.odio@gmail.com'>iciin.odio@gmail.com</a>.",
      msgObrigado: function (n, e) { return "Gracias, " + n + ". La organización responderá al correo <strong>" + e + "</strong>."; },
      cortina: "ESPAÑOL", cortinaDestaque: [0, 4],
    },
  }[L];

  /* ---------- Tipos móveis: quebra títulos em blocos ---------- */
  // pseudo-aleatório determinístico: o mesmo título sempre sai com a mesma "composição"
  function semente(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function gerador(s) { return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function srOnly(txt) { var sr = document.createElement("span"); sr.className = "sr-only"; sr.textContent = txt; return sr; }

  // monta os blocos dentro de "el"
  function montaTipos(el, texto, destaque, contador) {
    var rnd = gerador(semente(texto)), idx = 0;
    el.textContent = "";
    texto.split(" ").forEach(function (palavra) {
      var p = document.createElement("span");
      p.className = "palavra"; p.setAttribute("aria-hidden", "true");
      Array.from(palavra).forEach(function (ch) {
        var t = document.createElement("span");
        t.className = "tipo"; t.textContent = ch;
        var r = rnd();
        t.style.setProperty("--rot", ((rnd() - 0.5) * 5).toFixed(2) + "deg");
        t.style.setProperty("--dy", ((r - 0.5) * 0.14).toFixed(3) + "em");
        if (r > 0.82) t.classList.add("alto");
        if (destaque.indexOf(idx) > -1) t.classList.add("destaque");
        if (contador) t.style.setProperty("--i", contador.n++);
        p.appendChild(t); idx++;
      });
      idx++; // o espaço conta como posição
      el.appendChild(p);
    });
  }

  /* ---------- Botões que levam ao Google Forms (links em config.js) ---------- */
  document.querySelectorAll("a[data-forms]").forEach(function (a) {
    var url = (CFG.formularios || {})[a.getAttribute("data-forms")];
    if (url) a.href = url; // sem link configurado, o botão continua abrindo o e-mail do evento
  });

  var contadorH1 = { n: 0 };
  document.querySelectorAll("[data-tipos]").forEach(function (el) {
    var texto = el.getAttribute("data-tipos");
    var destaque = (el.getAttribute("data-destaque") || "").split(",").filter(Boolean).map(Number);
    var noH1 = !!el.closest("h1");
    montaTipos(el, texto, destaque, noH1 ? contadorH1 : null);
    if (!noH1) el.appendChild(srOnly(texto.charAt(0) + texto.slice(1).toLowerCase()));
  });
  var h1 = document.querySelector("h1.tipos-h1");
  if (h1) h1.appendChild(srOnly(T.h1));

  // "8h30": a Bebas Neue não tem minúsculas, então o "h" sai na fonte do texto
  document.querySelectorAll(".agenda time").forEach(function (t) {
    t.innerHTML = t.textContent.replace(/h/, '<span class="h">h</span>');
  });

  /* ---------- Seletor de idioma ---------- */
  var idioma = document.querySelector(".idioma");
  function posicionaCursor() {
    if (!idioma) return;
    var ativo = idioma.querySelector('[aria-current="true"]');
    var links = idioma.querySelectorAll("a");
    idioma.style.setProperty("--x", ativo.offsetLeft + "px");
    idioma.style.setProperty("--w", ativo.offsetWidth + "px");
    // para que lado fica o outro idioma (o cursor "espia" nessa direção)
    idioma.style.setProperty("--para", ativo === links[0] ? 1 : -1);
  }
  if (idioma) {
    posicionaCursor();
    window.addEventListener("resize", posicionaCursor);
    // só anima o cursor depois que a fonte carregou (antes disso a largura das siglas muda)
    var pronto = function () { posicionaCursor(); requestAnimationFrame(function () { idioma.classList.add("pronto"); }); };
    if (document.fonts) document.fonts.ready.then(pronto); else pronto();
    idioma.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (a.getAttribute("aria-current") === "true") { e.preventDefault(); return; }
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        idioma.classList.remove("convite");
        idioma.querySelectorAll("a").forEach(function (x) { x.removeAttribute("aria-current"); });
        a.setAttribute("aria-current", "true");
        posicionaCursor();
        // leva a pessoa para a mesma seção na outra língua
        var secao = "";
        document.querySelectorAll("main section[id]").forEach(function (s) { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) secao = s.id; });
        var destino = a.getAttribute("href") + (secao && secao !== "inicio" ? "#" + secao : "");
        var paraEs = a.getAttribute("hreflang") === "es";
        try { sessionStorage.setItem("iciin-troca", paraEs ? "es" : "pt"); } catch (_) {}
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { location.href = destino; return; }
        var c = document.createElement("div");
        c.className = "cortina"; c.setAttribute("aria-hidden", "true");
        var tit = document.createElement("div"); tit.className = "tipos";
        montaTipos(tit, paraEs ? "ESPAÑOL" : "PORTUGUÊS", [0, 4]);
        c.appendChild(tit); document.body.appendChild(c);
        setTimeout(function () { c.classList.add("dentro"); }, 380);
        setTimeout(function () { location.href = destino; }, 380 + 650);
      });
    });
    idioma.addEventListener("animationend", function () { idioma.classList.remove("convite"); });
  }
  // chegada depois de trocar de idioma: a cortina sai pela esquerda
  (function () {
    var veio = null;
    try { veio = sessionStorage.getItem("iciin-troca"); sessionStorage.removeItem("iciin-troca"); } catch (_) {}
    if (!veio) return;
    if (idioma) idioma.classList.remove("convite");
    var c = document.createElement("div");
    c.className = "cortina dentro"; c.setAttribute("aria-hidden", "true");
    var tit = document.createElement("div"); tit.className = "tipos";
    montaTipos(tit, T.cortina, T.cortinaDestaque);
    c.appendChild(tit); document.body.appendChild(c);
    document.documentElement.classList.add("troca-fim");
    setTimeout(function () { c.classList.add("saindo"); }, 350);
    setTimeout(function () { c.remove(); document.documentElement.classList.remove("troca", "troca-fim"); }, 1000);
  })();

  /* ---------- Cabeçalho, menu e botão flutuante ---------- */
  var topo = document.getElementById("topo");
  var flut = document.getElementById("flutuante");
  var insc = document.getElementById("inscricao");
  function aoRolar() {
    var y = window.scrollY;
    topo.classList.toggle("rolou", y > 40);
    if (flut && insc) {
      var r = insc.getBoundingClientRect();
      var naInscricao = r.top < window.innerHeight && r.bottom > 0;
      flut.classList.toggle("visivel", y > window.innerHeight * 0.8 && !naInscricao);
    }
  }
  window.addEventListener("scroll", aoRolar, { passive: true }); aoRolar();

  var menuBtn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  function fechaMenu() { nav.classList.remove("aberta"); menuBtn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }
  menuBtn.addEventListener("click", function () {
    var abrir = !nav.classList.contains("aberta");
    nav.classList.toggle("aberta", abrir); menuBtn.setAttribute("aria-expanded", String(abrir));
    document.body.style.overflow = abrir ? "hidden" : "";
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fechaMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fechaMenu(); });

  // link ativo no menu e entrada das seções
  var secoes = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window) {
    var obsNav = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        nav.querySelectorAll("a").forEach(function (a) { a.removeAttribute("aria-current"); });
        var a = nav.querySelector('a[href="#' + en.target.id + '"]');
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach(function (s) { obsNav.observe(s); });

    var obsRev = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visto"); obsRev.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".revela").forEach(function (el) { obsRev.observe(el); });
  } else {
    document.querySelectorAll(".revela").forEach(function (el) { el.classList.add("visto"); });
  }

  /* ---------- Contagem regressiva ---------- */
  var cont = document.getElementById("contagem");
  function contar() {
    var ms = ABERTURA - new Date();
    if (ms <= 0) { cont.innerHTML = "<p style='margin:0;text-align:left'>" + T.comecou + "</p>"; return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    cont.querySelector('[data-c="dias"]').textContent = d;
    cont.querySelector('[data-c="horas"]').textContent = String(h).padStart(2, "0");
    cont.querySelector('[data-c="min"]').textContent = String(m).padStart(2, "0");
  }
  if (cont) { contar(); setInterval(contar, 30000); }

  /* ---------- Prazos: marca o que passou e o próximo ---------- */
  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  var proximoMarcado = false;
  document.querySelectorAll("#prazos li").forEach(function (li) {
    var d = new Date(li.getAttribute("data-data") + "T23:59:59-03:00");
    if (d < hoje) { li.classList.add("passou"); return; }
    if (!proximoMarcado) {
      proximoMarcado = true; li.classList.add("proximo");
      var dias = Math.ceil((d - new Date()) / 864e5);
      var selo = document.createElement("span"); selo.className = "selo";
      selo.textContent = dias <= 1 ? T.ultimoDia : T.faltam(dias);
      li.appendChild(selo);
    }
  });

  /* ---------- Abas acessíveis ---------- */
  document.querySelectorAll('[role="tablist"]').forEach(function (lista) {
    var abas = Array.from(lista.querySelectorAll('[role="tab"]'));
    function ativa(aba, foco) {
      abas.forEach(function (a) {
        var sel = a === aba;
        a.setAttribute("aria-selected", String(sel)); a.tabIndex = sel ? 0 : -1;
        document.getElementById(a.getAttribute("aria-controls")).hidden = !sel;
      });
      if (foco) aba.focus();
    }
    abas.forEach(function (a, i) {
      a.addEventListener("click", function () { ativa(a); });
      a.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (n) { e.preventDefault(); ativa(abas[(i + n + abas.length) % abas.length], true); }
      });
    });
  });
  // durante o evento, abre a programação no dia corrente
  var diaEvento = { "2027-05-13": "aba-d2", "2027-05-14": "aba-d3" }[new Date().toISOString().slice(0, 10)];
  if (diaEvento) document.getElementById(diaEvento).click();

  /* ---------- "Ler o texto completo" ---------- */
  var lerMais = document.querySelector(".ler-mais");
  if (lerMais) lerMais.addEventListener("click", function () {
    var box = document.getElementById("texto-sobre"), aberto = box.classList.toggle("aberto");
    lerMais.setAttribute("aria-expanded", String(aberto));
    lerMais.textContent = aberto ? T.lerMenos : T.lerMais;
  });

  /* ---------- Formulário de inscrição: taxa e campos condicionais ---------- */
  // os "value" dos campos ficam sempre em português, para a planilha não misturar idiomas
  var TAXAS = { "Doutor(a)": 250, "Doutorando(a)": 150, "Mestrando(a)": 100, "Graduando(a)": 50 };
  var fi = document.getElementById("form-inscricao");
  function atualizaTaxa() {
    var mod = (fi.querySelector('[name="modalidade"]:checked') || {}).value;
    var cat = fi.categoria.value;
    var valor = document.getElementById("taxa-valor"), txt = document.getElementById("taxa-texto");
    var apresenta = mod && mod !== "Ouvinte";
    document.getElementById("extra-trabalho").hidden = !apresenta || mod === "Coordenação de simpósio";
    if (!apresenta) { valor.textContent = "R$ 50"; txt.textContent = T.taxaOuvinte; return; }
    var v = TAXAS[cat];
    valor.textContent = v ? "R$ " + v : "—";
    txt.textContent = v ? T.taxaCategoria : (cat ? T.taxaAcademica : T.taxaEscolha);
  }
  if (fi) { fi.addEventListener("change", atualizaTaxa); atualizaTaxa(); }

  /* ---------- Envio dos formulários ---------- */
  function marcaErro(campo, msg) {
    var box = campo.closest(".campo, .check");
    if (!box) return;
    box.classList.add("erro");
    if (box.classList.contains("campo") && !box.querySelector(".msg-erro")) {
      var p = document.createElement("p"); p.className = "msg-erro"; p.textContent = msg; box.appendChild(p);
    }
  }
  function limpaErros(form) {
    form.querySelectorAll(".campo.erro, .check.erro").forEach(function (e) { e.classList.remove("erro"); });
    form.querySelectorAll(".msg-erro").forEach(function (e) { e.remove(); });
  }
  function valida(form) {
    limpaErros(form);
    var primeiro = null;
    form.querySelectorAll("[required]").forEach(function (c) {
      if (c.type === "radio") return;
      var vazio = c.type === "checkbox" ? !c.checked : !c.value.trim();
      var msg = null;
      if (vazio) msg = c.type === "checkbox" ? T.marque : T.preencha;
      else if (c.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value.trim())) msg = T.email;
      if (msg) { marcaErro(c, msg); primeiro = primeiro || c; }
    });
    var url = form.querySelector('input[type="url"]');
    if (url && url.value.trim() && !/^https?:\/\/\S+\.\S+/.test(url.value.trim())) { marcaErro(url, T.link); primeiro = primeiro || url; }
    if (primeiro) primeiro.focus();
    return !primeiro;
  }

  function envia(form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      status.className = "form-status"; status.textContent = "";
      if (!valida(form)) { status.classList.add("erro"); status.textContent = T.faltamCampos; return; }

      var dados = { tipo: form.getAttribute("data-tipo"), enviadoEm: new Date().toISOString(), pagina: location.href };
      new FormData(form).forEach(function (v, k) { dados[k] = typeof v === "string" ? v.trim() : v; });
      if (dados.tipo === "inscricao") dados.taxa = document.getElementById("taxa-valor").textContent;

      var botao = form.querySelector('button[type="submit"]'), rotulo = botao.textContent;
      botao.disabled = true; botao.textContent = T.enviando;

      // text/plain evita a verificação CORS prévia: funciona com o servidor local, a Vercel e o Google Apps Script
      // modo demonstração (link público sem planilha ligada): não envia nada e avisa na tela
      var pedido = CFG.demo
        ? new Promise(function (ok) { setTimeout(function () { ok({ ok: true, demo: true, emailEnviado: false, protocolo: "DEMO-" + Math.random().toString(16).slice(2, 8).toUpperCase() }); }, 700); })
        : fetch(CFG.endpoint || "/api", { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(dados) })
        .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); });
      pedido
        .then(function (res) {
          if (!res || !res.ok) throw new Error((res && res.erro) || T.falha);
          sucesso(form, dados, res);
        })
        .catch(function (err) {
          botao.disabled = false; botao.textContent = rotulo;
          status.classList.add("erro");
          status.innerHTML = T.erroEnvio(escapa(err.message || T.falha));
        });
    });
  }

  function sucesso(form, dados, res) {
    var primeiro = escapa((dados.nome || "").split(" ")[0]), email = escapa(dados.email);
    var box = document.createElement("div");
    box.className = "sucesso"; box.setAttribute("tabindex", "-1");
    if (dados.tipo === "inscricao") {
      box.innerHTML =
        '<p class="sobretitulo">' + T.inscRecebida + "</p>" +
        '<h3 class="tipos" style="font-size:clamp(34px,5vw,54px);margin-bottom:16px"></h3>' +
        "<p>" + T.obrigado(primeiro) + "</p>" +
        '<span class="protocolo">' + escapa(res.protocolo || "—") + "</span>" +
        (res.demo ? "" : "<p>" + (res.emailEnviado === false ? T.semEmail : T.confirmacao(email)) + "</p>") +
        "<p>" + (dados.modalidade === "Ouvinte" ? T.posOuvinte : T.posTrabalho) + "</p>";
      var tit = box.querySelector("h3");
      montaTipos(tit, T.ate, T.ateDestaque);
      tit.appendChild(srOnly(T.ateSr));
    } else {
      box.innerHTML = '<p class="sobretitulo">' + T.msgEnviada + '</p><p style="font-size:20px">' + T.msgObrigado(primeiro, email) + "</p>";
    }
    if (res.demo) { var aviso = document.createElement("p"); aviso.className = "aviso-demo"; aviso.innerHTML = T.demo; box.appendChild(aviso); }
    form.innerHTML = ""; form.appendChild(box);
    box.focus();
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function escapa(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  document.querySelectorAll("form[data-tipo]").forEach(envia);
})();
