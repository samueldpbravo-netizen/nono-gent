/* nono: uitnodiging voor vrienden, Nederlands en Engels */
(function () {
  "use strict";
  var K = window.Kit, $ = K.$, $$ = K.$$, d = document;

  /* laadscherm: het logo wordt geschreven en schuift daarna naar zijn plaats op de muur in de foto */
  Laad({ duur: 1800, weg: 1500,
    teken: function (v, s, b) { var w = [[0, .1], [.09, .4], [.38, .56], [.54, .63], [.62, .86], [.84, 1]]; $$("[data-haal]", b).forEach(function (h, i) { var q = Laad.deel(v, w[i][0], w[i][1]); h.style.strokeDashoffset = 1 - q; h.style.opacity = q > 0 ? 1 : 0; }); },
    open: function (b) { var a = $(".schrijf", b), r = a.getBoundingClientRect(), z = $(".muurlogo").getBoundingClientRect(), k = z.width / (r.width * 1823.2 / 1890); a.style.transform = "translate(" + (z.left - r.left - r.width * 29.54 / 1890 * k) + "px," + (z.top - r.top - r.height * 24.18 / 450 * k) + "px) scale(" + k + ")"; } });

  /* taal */
  var taal = "nl", knop = d.createElement("button"); knop.type = "button"; knop.className = "taal"; knop.textContent = "EN"; knop.setAttribute("aria-label", "Read this page in English"); $(".top .rij").appendChild(knop);
  knop.addEventListener("click", function () { taal = taal === "nl" ? "en" : "nl"; $$("[data-en]").forEach(function (e) { if (!e.dataset.nl) e.dataset.nl = e.textContent; e.textContent = e.dataset[taal]; }); d.documentElement.lang = taal === "nl" ? "nl-BE" : "en"; knop.textContent = taal === "nl" ? "EN" : "NL"; knop.setAttribute("aria-label", taal === "nl" ? "Read this page in English" : "Lees deze pagina in het Nederlands"); maakDagen(); teken(); vertaalUren(); });
  var DE = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], ME = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], GN = ["", "", "met ons tweeën", "met ons drieën", "met ons vieren", "met ons vijven", "met ons zessen", "met ons zevenen", "met ons achten"];
  function vertaalUren() {
    $$("[data-uren] tr").forEach(function (r, i) { r.firstChild.textContent = taal === "en" ? DE[i] : K.dagen[i].charAt(0).toUpperCase() + K.dagen[i].slice(1); var c = r.lastChild; if (!c.dataset.nl) c.dataset.nl = c.innerHTML; c.innerHTML = taal === "en" ? c.dataset.nl.replace(/ tot /g, " to ").replace("Bel even", "Please call").replace("Gesloten", "Closed") : c.dataset.nl; });
    var s = K.status(); $$("[data-status]").forEach(function (e) { e.textContent = taal === "en" ? s.tekst.replace("Nu open tot", "Open until").replace("Nu dicht", "Closed now").replace("open morgen om", "open tomorrow at").replace(" om ", " at ").replace("Bel even of we open zijn", "Please call to check if we are open").replace("Feestdag, bel even", "Holiday, please call").replace(/maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag/, function (x) { return DE[K.dagen.indexOf(x)]; }) : s.tekst; });
  }

  /* uitnodiging */
  var dagen = [], dag = null, uur = "", n = 4, dv = $("[data-dagen]"), uv = $("[data-uren2]");
  function naam(x) { return taal === "en" ? (x.na === 0 ? "today" : x.na === 1 ? "tomorrow" : DE[x.dag]) : x.naam; }
  function maakDagen() {
    var nu = K.nu(); dagen = K.komend(9).filter(function (x) { var b = K.blokken(x.dag); return b && b.length && !(x.na === 0 && b[0][1] - 90 < nu.min); }).slice(0, 6);
    if (!dag) dag = dagen.filter(function (x) { return x.dag === 5; })[0] || dagen[0];
    dv.innerHTML = dagen.map(function (x, i) { return '<button type="button" data-w="' + i + '" aria-pressed="' + (x.d === dag.d) + '">' + naam(x) + "</button>"; }).join(""); maakUren();
  }
  function maakUren() { var b = K.blokken(dag.dag)[0], nu = K.nu(), l = []; for (var m = b[0]; m <= b[1] - 60; m += 60) if (dag.na > 0 || m > nu.min) l.push(K.klok(m)); if (l.indexOf(uur) < 0) uur = l.indexOf("11:00") >= 0 ? "11:00" : l[0]; uv.innerHTML = l.map(function (x) { return '<button type="button" data-w="' + x + '" aria-pressed="' + (x === uur) + '">' + x + "</button>"; }).join(""); }
  function tekst() { return taal === "en" ? "Brunch at nono, " + DE[dag.dag] + " " + dag.d + " " + ME[dag.m] + " at " + uur + ".\nTable for " + n + ". Lange Violettestraat 42, Ghent.\nAre you in?" : "Brunch bij nono, " + dag.vol + " om " + uur + ".\nWe zijn " + GN[n] + ". Lange Violettestraat 42 in Gent.\nKom je mee?"; }
  function teken() {
    $("[data-dagnr]").textContent = dag.d; $("[data-maand]").textContent = taal === "en" ? DE[dag.dag] + ", " + ME[dag.m] : K.dagen[dag.dag] + ", " + K.maanden[dag.m]; $("[data-aantal]").textContent = n; $("[data-tekst]").textContent = tekst();
    var s = $("[data-stoelen]"); while (s.children.length > n) s.lastChild.remove(); while (s.children.length < n) s.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 132 268"><use href="#stoel"/></svg>');
  }
  K.keuze(dv, function (w) { dag = dagen[+w]; maakUren(); teken(); }); K.keuze(uv, function (w) { uur = w; teken(); });
  $(".tel").addEventListener("click", function (e) { var b = e.target.closest("[data-d]"); if (b) { n = Math.max(2, Math.min(8, n + +b.dataset.d)); teken(); } });
  $("[data-deel]").addEventListener("click", function () { var t = tekst() + "\n\n" + (taal === "en" ? "Book: " : "Reserveren: ") + "https://explore.zenchef.com/en/restaurant/nono-0f3cc16e-2a45-43ee-9258-622262090a69"; K.bericht({ kop: taal === "en" ? "Your invitation" : "Je uitnodiging", tekst: t, link: "https://wa.me/?text=" + encodeURIComponent(t), linktekst: taal === "en" ? "Open WhatsApp" : "Open WhatsApp", uitleg: taal === "en" ? "You choose who gets it. Nothing is sent to the business." : "Jij kiest wie het krijgt. Naar de zaak wordt niets verstuurd." }); });
  maakDagen(); teken();
})();
