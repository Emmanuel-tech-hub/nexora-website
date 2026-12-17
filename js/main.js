(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  var CFG = window.NEXORA_CONFIG || {};

  /* ---------- French text (English lives in the HTML) ---------- */
  var FR = {
    "skip": "Aller au contenu",
    "nav.services": "Services", "nav.work": "Réalisations", "nav.process": "Méthode", "nav.about": "À propos", "nav.faq": "FAQ", "nav.contact": "Contact",
    "cta.talk": "Parlons-en", "cta.services": "Découvrir mes services", "cta.project": "Parlons de votre projet",

    "hero.eyebrow": "Automatisation IA &amp; systèmes d'entreprise · Anglais &amp; français",
    "hero.title": "Transformez plus de demandes en <span class=\"hl\">clients</span> grâce à l'IA et l'automatisation.",
    "hero.lead": "NEXORA construit les systèmes d'un service client rapide et fiable : chaque prospect capté et qualifié, des réponses envoyées en quelques secondes et des relances qui tournent seules. Votre équipe passe son temps à conclure, pas à courir après les prospects.",
    "hero.p1": "Certifié en IA vocale (Retell AI)", "hero.p2": "Construit avec n8n, Make &amp; Zapier", "hero.p3": "À distance, partout dans le monde",

    "eng.label": "Une nouvelle demande", "eng.tag": "Exemple", "eng.before": "Avant", "eng.after": "Avec NEXORA",
    "eng.k1": "Première réponse", "eng.k2": "Prospect classé", "eng.k3": "Enregistré au CRM", "eng.k4": "Relance",
    "eng.s1": "La demande arrive depuis votre site", "eng.s2": "Coordonnées vérifiées et enregistrées dans votre CRM",
    "eng.s3": "Classé CHAUD : budget prêt, veut avancer vite", "eng.s4": "Le client reçoit une réponse personnelle immédiate",
    "eng.s5": "Votre équipe commerciale est alertée avec un résumé",

    "problem.k": "Le vrai problème",
    "problem.title": "La plupart des entreprises n'ont pas un problème de trafic. Elles ont un problème de <span class=\"hl\">relance</span>.",
    "problem.1": "Les demandes attendent dans une boîte mail", "problem.1d": "Un formulaire arrive le soir ou le week-end. Quand quelqu'un répond enfin, le client est passé à autre chose.",
    "problem.2": "Les appels tombent sur la messagerie", "problem.2d": "Le téléphone sonne pendant que l'équipe est occupée. La plupart des gens ne laissent pas de message. Ils appellent l'entreprise suivante.",
    "problem.3": "La relance dépend de la mémoire", "problem.3d": "« Je le rappelle demain » devient la semaine prochaine. Le client achète chez celui qui a répondu en premier.",

    "services.k": "Services",
    "services.title": "Des systèmes qui répondent en premier et n'oublient jamais de relancer.",
    "services.aside": "Chaque service vise un seul résultat : plus de demandes deviennent des clients payants, avec moins de travail manuel pour votre équipe.",
    "lbl.problem": "Le problème", "lbl.build": "Ce que je construis", "lbl.result": "Pour votre entreprise",
    "sv1.t": "Capture &amp; qualification de prospects", "sv1.p": "Les prospects arrivent des formulaires, publicités et pages, et personne ne sait lesquels sont sérieux.", "sv1.b": "Des formulaires et flux qui vérifient chaque prospect, le classent chaud, tiède ou froid et l'enregistrent dans votre CRM.", "sv1.r": "Votre équipe appelle d'abord les meilleurs prospects, et aucun ne se perd.",
    "sv2.t": "Relance automatique des prospects", "sv2.p": "Les réponses sont lentes et la relance s'arrête après un message.", "sv2.b": "Des réponses personnelles immédiates et des relances programmées par e-mail ou WhatsApp, arrêtées dès que le prospect répond.", "sv2.r": "Vous répondez en premier, à chaque fois, même hors des heures de bureau.",
    "sv3.t": "Agents de support client WhatsApp", "sv3.p": "Les clients écrivent sur WhatsApp et attendent des heures pour des réponses simples.", "sv3.b": "Un assistant qui répond aux questions courantes à partir de vos propres informations et passe la main à une personne si besoin.", "sv3.r": "Des réponses plus rapides, moins de questions répétées pour votre équipe.",
    "sv4.t": "Assistants de chat IA", "sv4.p": "Les visiteurs du site repartent avec des questions sans réponse.", "sv4.b": "Un assistant de chat formé sur vos services, prix et conditions, qui recueille les coordonnées.", "sv4.r": "Plus de visiteurs deviennent des demandes, jour et nuit.",
    "sv5.t": "Agents vocaux IA", "sv5.p": "Un appel manqué, c'est un client manqué.", "sv5.b": "Des agents vocaux qui répondent 24h/24, posent les bonnes questions et prennent les rendez-vous dans votre agenda.", "sv5.r": "Chaque appel répondu, et les appelants qualifiés réservés automatiquement.",
    "sv6.t": "Automatisation des workflows", "sv6.p": "Votre équipe recopie des données entre outils et répète les mêmes tâches chaque jour.", "sv6.b": "Des workflows n8n, Make ou Zapier qui déplacent les données, envoient des alertes et créent des documents pour vous.", "sv6.r": "Des heures gagnées chaque semaine et moins d'erreurs de copier-coller.",
    "sv7.t": "CRM &amp; automatisation des processus", "sv7.p": "Les informations clients sont dispersées entre boîtes mail, tableurs et téléphones.", "sv7.b": "Un CRM clair (Google Sheets, Airtable ou HubSpot) qui se remplit seul, avec étapes, rappels et détection des doublons.", "sv7.r": "Une vue claire de chaque client et de la prochaine action.",
    "sv8.t": "Intégrations site web &amp; API", "sv8.p": "Votre site, vos outils de paiement, de réservation et de messagerie ne communiquent pas.", "sv8.b": "Des connexions par API et webhooks pour que les données circulent seules, avec erreurs enregistrées et signalées.", "sv8.r": "Des outils qui fonctionnent comme un seul système.",

    "results.k": "Résultats", "results.title": "Ce que ces systèmes ont accompli.",
    "res.1": "de ventes", "res.1d": "Agent de qualification &amp; relance immobilier · 100 % de précision de capture · 50 % de validation manuelle en moins",
    "res.2": "plus rapide", "res.2d": "Agent vocal 24h/24 pour l'assurance · 99,9 % de précision",
    "res.3": "automatisé", "res.3d": "Contrôles de conformité mobile money et synchronisation du registre en temps réel avec n8n et Make",

    "work.k": "Réalisations", "work.title": "Les systèmes que j'ai construits.",
    "work.aside": "Chaque projet est étiqueté honnêtement : démo, open source ou mon propre produit. Les projets open source sont consultables sur GitHub.",
    "lbl.demo": "Démo", "lbl.oss": "Open source", "lbl.own": "Mon produit", "lbl.gh": "Voir sur GitHub",
    "w1.t": "Capture &amp; qualification de prospects immobiliers",
    "w1.d": "Un système complet de demandes pour une agence immobilière. Un acheteur ou locataire remplit un court formulaire ; le workflow vérifie les informations, attribue une note claire sur 100, enregistre le prospect dans un CRM Google Sheets, repère les demandes répétées, répond au client et alerte le bon commercial avec un résumé. Les erreurs sont enregistrées et envoyées par e-mail : aucun prospect n'est perdu en silence.",
    "w1.l1": "Notation transparente : délai, budget, besoins, détails, contact", "w1.l2": "Les prospects CHAUDS, TIÈDES et FROIDS ont chacun leur prochaine étape", "w1.l3": "Détection des doublons qui n'écrase jamais les notes de l'équipe",
    "w1.cap": "Captures réelles du test, sur mobile (e-mail personnel flouté).",
    "w2.t": "Agent vocal : qualifier &amp; réserver", "w2.d": "Répond à l'appel, classe l'appelant chaud, tiède ou froid et réserve directement les prospects chauds dans l'agenda.",
    "w3.t": "Capture de prospects &amp; relance IA", "w3.d": "Un workflow n8n importable qui vérifie, enregistre et note chaque prospect par IA, répond immédiatement et relance le lendemain.",
    "w4.t": "Modèle d'audit de recherche IA", "w4.d": "L'audit que j'utilise pour vérifier si les assistants IA trouvent et recommandent une entreprise, avec un script qui teste 11 robots IA.",
    "w5.t": "SPARK, employé IA pour les réseaux sociaux", "w5.d": "Rédige les publications, surveille les commentaires et répond aux messages privés pour transformer les conversations en prospects. Vous validez avant toute publication.",
    "w6.t": "Jarvis, assistant vocal IA", "w6.d": "Un second cerveau à commande vocale qui répond à partir de vos notes et gère Gmail, Agenda, Sheets, Telegram et les appels de rappel, sur votre propre ordinateur.",

    "w7.t": "Votre système pourrait être le prochain.", "w7.d": "Un processus qui prend trop de temps à votre équipe, ou des prospects qui refroidissent ? Parlez-m'en et je vous dirai où l'automatisation aiderait le plus.",

    "process.k": "Méthode", "process.title": "Du premier appel à un système qui tourne seul.",
    "st1.t": "Comprendre", "st1.d": "Nous parlons de votre activité, de vos clients et de l'endroit où les demandes bloquent aujourd'hui.",
    "st2.t": "Trouver les opportunités", "st2.d": "Je cartographie le parcours de chaque prospect et vous montre ce qu'il faut automatiser en premier pour le meilleur gain.",
    "st3.t": "Concevoir &amp; construire", "st3.d": "Je construis avec vos outils actuels autant que possible, et vous tiens informé à chaque étape.",
    "st4.t": "Tester &amp; ajuster", "st4.d": "Tout est testé avec des prospects fictifs avant la mise en ligne, puis ajusté avec votre équipe.",
    "st5.t": "Accompagner &amp; faire évoluer", "st5.d": "Vous recevez une présentation et un guide court, et j'aide à améliorer le système à mesure que votre entreprise grandit.",

    "tools.k": "Outils &amp; technologies", "tools.title": "Les outils avec lesquels je construis.",
    "tools.aside": "Je choisis les outils selon le besoin et votre budget, et je travaille avec ceux que votre équipe utilise déjà quand c'est possible.",
    "tg.1": "Automatisation", "tg.2": "IA", "tg.3": "Voix &amp; messagerie", "tg.4": "Données &amp; CRM", "tg.api": "API &amp; webhooks",

    "about.k": "À propos", "about.title": "Bonjour, je suis Emmanuel, fondateur de NEXORA.",
    "about.p1": "J'ai commencé dans le marketing digital et la publicité Facebook, en aidant des entreprises à générer des demandes. Ce travail m'a appris une chose simple : obtenir des prospects n'est que la moitié du travail. Ce qui se passe dans les premières minutes après un contact décide souvent si la personne devient cliente.",
    "about.p2": "Je me suis donc tourné vers l'IA et l'automatisation, pour construire les systèmes qui captent chaque prospect, répondent immédiatement et maintiennent la relance. J'aime les systèmes pratiques qui fonctionnent : la demande arrive, la bonne personne est prévenue, et personne n'a à courir après.",
    "about.p3": "Je suis basé à Abidjan, en Côte d'Ivoire, et je travaille à distance avec des entreprises du monde entier, en anglais et en français. Je suis aussi Community Growth &amp; Engagement Lead chez AI Workshop, où j'aide les membres à mettre l'automatisation IA au service de leur entreprise.",
    "cert.k": "Certification", "cert.t": "Certification IA vocale", "cert.d": "AI Workshop × Retell AI · Délivrée le 13 juillet 2026 · ID RAI-AIW-250602-01",

    "faq.title": "Les questions des chefs d'entreprise.",
    "fq1.q": "Dois-je être technique ?", "fq1.a": "Non. J'explique tout simplement, je m'occupe de la mise en place et je vous remets un guide court pour utiliser le système au quotidien.",
    "fq2.q": "Est-ce compatible avec mes outils actuels ?", "fq2.a": "En général, oui. La plupart des systèmes se connectent à Gmail, Google Sheets, WhatsApp, HubSpot ou au formulaire de votre site. Si un outil a une API ou un webhook, on peut presque toujours le connecter.",
    "fq3.q": "Combien de temps dure un projet ?", "fq3.a": "Un système ciblé, comme la capture de prospects avec réponses instantanées, prend souvent une à deux semaines. Les projets plus grands sont découpés en étapes pour voir des résultats tôt. Vous recevez un calendrier clair avant de commencer.",
    "fq4.q": "L'IA répondra-t-elle à mes clients sans mon contrôle ?", "fq4.a": "Seulement comme vous l'approuvez. Les assistants répondent à partir de vos informations, suivent les règles convenues et passent la main à une personne dès qu'une question l'exige.",
    "fq5.q": "Que se passe-t-il en cas de panne ?", "fq5.a": "Les systèmes ont des alertes et des journaux d'erreurs : les problèmes sont repérés et signalés au lieu de perdre des prospects en silence. Je reste disponible pour corriger et améliorer après le lancement.",
    "fq6.q": "Travaillez-vous en français ?", "fq6.a": "Oui. Je travaille en anglais et en français, et je peux créer des assistants et des messages dans les deux langues.",

    "contact.k": "Contact", "contact.title": "Transformons plus de vos demandes en clients.",
    "contact.lead": "Parlez-moi un peu de votre entreprise et de ce que vous souhaitez améliorer. Je vous répondrai avec des idées honnêtes sur ce qui peut être automatisé et par où commencer.",
    "contact.fr": "I also reply in English.",
    "f.name": "Votre nom", "f.email": "E-mail", "f.biz": "Nom de l'entreprise", "f.service": "Service souhaité", "f.choose": "Choisissez", "f.unsure": "Je ne sais pas encore", "f.msg": "Parlez-moi de votre projet",

    "foot.desc": "NEXORA aide les entreprises à capter des prospects, automatiser leurs opérations et offrir une meilleure expérience client grâce à des solutions basées sur l'IA.",
    "foot.loc": "Abidjan · À distance partout dans le monde · Anglais &amp; français"
  };

  var UI = {
    en: {
      send: "Send message", sendLi: "Copy message & open LinkedIn", sending: "Sending…",
      sent: "Thank you, your message has been sent. I'll reply soon.",
      copied: "Your message is copied. LinkedIn is opening in a new tab: paste it into a message to Emmanuel.",
      copyFail: "LinkedIn is opening in a new tab. Please send your message there.",
      fail: "Sorry, the message could not be sent. Please message me on LinkedIn instead.",
      invalid: "Please fill in your name, a valid email, the service and your message."
    },
    fr: {
      send: "Envoyer le message", sendLi: "Copier le message et ouvrir LinkedIn", sending: "Envoi…",
      sent: "Merci, votre message a bien été envoyé. Je vous réponds rapidement.",
      copied: "Votre message est copié. LinkedIn s'ouvre dans un nouvel onglet : collez-le dans un message à Emmanuel.",
      copyFail: "LinkedIn s'ouvre dans un nouvel onglet. Envoyez-y votre message.",
      fail: "Désolé, le message n'a pas pu être envoyé. Écrivez-moi plutôt sur LinkedIn.",
      invalid: "Merci d'indiquer votre nom, un e-mail valide, le service et votre message."
    }
  };

  var lang = "en";
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  nodes.forEach(function (el) { el.setAttribute("data-en", el.innerHTML); });
  var metrics = Array.prototype.slice.call(document.querySelectorAll(".metric__v"));
  var engine = document.querySelector(".engine");
  var state = "after";

  function paintMetrics() {
    metrics.forEach(function (m) {
      var key = (lang === "fr" ? "data-fr-" : "data-") + state;
      m.textContent = m.getAttribute(key);
    });
  }
  function setLang(l) {
    lang = l;
    root.lang = l;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.innerHTML = (l === "fr" && FR[k]) ? FR[k] : el.getAttribute("data-en");
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
    paintMetrics();
    setSubmitLabel();
    try { localStorage.setItem("nx-lang", l); } catch (e) {}
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ---------- header ---------- */
  var top = document.querySelector(".top");
  var onScroll = function () { top.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var burger = document.querySelector(".burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); });
  });

  /* active nav link */
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) secIO.observe(s); });
  }

  /* ---------- reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  }

  /* ---------- hero engine: before / after + step animation ---------- */
  var steps = Array.prototype.slice.call(document.querySelectorAll(".flow li"));
  var timers = [];
  function runFlow() {
    timers.forEach(clearTimeout); timers = [];
    steps.forEach(function (s) { s.classList.remove("on"); });
    if (state !== "after") return;
    steps.forEach(function (s, i) { timers.push(setTimeout(function () { s.classList.add("on"); }, 400 + i * 650)); });
    timers.push(setTimeout(runFlow, 400 + steps.length * 650 + 3200));
  }
  document.querySelectorAll(".toggle button").forEach(function (b) {
    b.addEventListener("click", function () {
      state = b.getAttribute("data-state");
      document.querySelectorAll(".toggle button").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      engine.classList.toggle("is-before", state === "before");
      paintMetrics(); runFlow();
    });
  });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    steps.forEach(function (s) { s.classList.add("on"); });
  } else { runFlow(); }

  /* ---------- contact form ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var label = document.getElementById("form-submit-label");
  var btn = document.getElementById("form-submit");
  function setSubmitLabel() { label.textContent = CFG.formEndpoint ? UI[lang].send : UI[lang].sendLi; }

  function say(msg, cls) { status.textContent = msg; status.className = "form__status " + (cls || ""); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (form._gotcha && form._gotcha.value) return;
    var ok = true;
    ["name", "email", "service", "message"].forEach(function (n) {
      var f = form.elements[n];
      var bad = !f.value.trim() || (n === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { say(UI[lang].invalid, "err"); return; }

    var data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      business: form.elements.business.value.trim(),
      service: form.elements.service.options[form.elements.service.selectedIndex].text,
      message: form.elements.message.value.trim()
    };

    if (CFG.formEndpoint) {
      btn.disabled = true; say(UI[lang].sending);
      fetch(CFG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.assign({ _subject: "New NEXORA enquiry: " + data.service }, data))
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset(); say(UI[lang].sent, "ok");
      }).catch(function () { say(UI[lang].fail, "err"); })
        .then(function () { btn.disabled = false; });
      return;
    }

    /* No endpoint configured: hand the message over to LinkedIn, honestly. */
    var text = "Hi Emmanuel,\n\n" + data.message + "\n\n— " + data.name +
      (data.business ? " (" + data.business + ")" : "") + "\nService: " + data.service + "\nEmail: " + data.email;
    /* window.open with "noopener" always returns null, so its result is not checked. */
    window.open(CFG.linkedin, "_blank", "noopener");
    var done = function (copied) { say(copied ? UI[lang].copied : UI[lang].copyFail, "ok"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else { done(false); }
  });

  /* ---------- start ---------- */
  var saved = null;
  try { saved = localStorage.getItem("nx-lang"); } catch (e) {}
  if (!saved && /^fr\b/i.test(navigator.language || "")) saved = "fr";
  setLang(saved === "fr" ? "fr" : "en");
})();
