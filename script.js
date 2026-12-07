/* ==========================================================
   BAD BOY - Empire Check Ban  |  Owner: Ghost  |  Dev: spider
   « Dans l'Empire, on ne meurt pas. On règne. »
   ========================================================== */

/* ---------------- CONFIG : à modifier ---------------- */
const CONFIG = {
  // Numéro WhatsApp de Ghost, format international SANS "+" (ex : 22997000000)
  ghostWhatsApp: "2290145084212",
  // Endpoint de vérification (fonction Netlify incluse). Ne pas changer sauf backend perso.
  apiEndpoint: "/.netlify/functions/check",
  // Délai max d'une vérification (ms)
  timeoutMs: 15000,
  // Pause entre deux numéros en mode "plusieurs" (ms) pour ne pas saturer le serveur
  multiDelayMs: 1200,
  siteUrl: location.origin,
};

/* ---------------- MESSAGES EMPIRE (exacts) ---------------- */
const VERDICTS = {
  alive: {
    title: "🟢 TOUJOURS PARMI LES VIVANTS",
    main: "Toujours parmi les vivants, sous la protection de l'Empire.",
    sub: "Ton âme est encore sous la bannière BAD BOY. L'Empire te protège. Personne ne peut te toucher. Continue de régner, Ghost te couvre.",
    badge: "PROTÉGÉ PAR L'EMPIRE 👑",
    pill: "VIVANT",
  },
  banned: {
    title: "🔴 TU ES TOMBÉ",
    main: "Tu es tombé. L'Empire t'a abandonné.",
    sub: "Ton numéro a été exilé du royaume des vivants. WhatsApp a scellé ton sort. Tu n'es plus sous la protection de l'Empire. Tu erres seul dans les ténèbres.",
    badge: "EXILÉ DE L'EMPIRE ☠️",
    pill: "TOMBÉ",
  },
  unknown: {
    title: "🟡 L'EMPIRE HÉSITE",
    main: "L'Empire n'arrive pas à lire ton sort. Réessaie, les ombres sont épaisses.",
    sub: "",
    badge: "",
    pill: "INCERTAIN",
  },
};

/* ---------------- TOUS LES PAYS : ISO|Nom|Indicatif ---------------- */
const COUNTRIES_RAW = `AF|Afghanistan|93;ZA|Afrique du Sud|27;AL|Albanie|355;DZ|Algérie|213;DE|Allemagne|49;AD|Andorre|376;AO|Angola|244;AI|Anguilla|1264;AG|Antigua-et-Barbuda|1268;SA|Arabie saoudite|966;AR|Argentine|54;AM|Arménie|374;AW|Aruba|297;AU|Australie|61;AT|Autriche|43;AZ|Azerbaïdjan|994;BS|Bahamas|1242;BH|Bahreïn|973;BD|Bangladesh|880;BB|Barbade|1246;BE|Belgique|32;BZ|Belize|501;BJ|Bénin|229;BM|Bermudes|1441;BT|Bhoutan|975;BY|Biélorussie|375;MM|Birmanie|95;BO|Bolivie|591;BA|Bosnie-Herzégovine|387;BW|Botswana|267;BR|Brésil|55;BN|Brunei|673;BG|Bulgarie|359;BF|Burkina Faso|226;BI|Burundi|257;KH|Cambodge|855;CM|Cameroun|237;CA|Canada|1;CV|Cap-Vert|238;CF|Centrafrique|236;CL|Chili|56;CN|Chine|86;CY|Chypre|357;CO|Colombie|57;KM|Comores|269;CG|Congo-Brazzaville|242;CD|RD Congo|243;KR|Corée du Sud|82;KP|Corée du Nord|850;CR|Costa Rica|506;CI|Côte d'Ivoire|225;HR|Croatie|385;CU|Cuba|53;CW|Curaçao|599;DK|Danemark|45;DJ|Djibouti|253;DM|Dominique|1767;DO|République dominicaine|1809;EG|Égypte|20;AE|Émirats arabes unis|971;EC|Équateur|593;ER|Érythrée|291;ES|Espagne|34;EE|Estonie|372;SZ|Eswatini|268;US|États-Unis|1;ET|Éthiopie|251;FJ|Fidji|679;FI|Finlande|358;FR|France|33;GA|Gabon|241;GM|Gambie|220;GE|Géorgie|995;GH|Ghana|233;GI|Gibraltar|350;GR|Grèce|30;GD|Grenade|1473;GL|Groenland|299;GP|Guadeloupe|590;GU|Guam|1671;GT|Guatemala|502;GN|Guinée|224;GQ|Guinée équatoriale|240;GW|Guinée-Bissau|245;GY|Guyana|592;GF|Guyane française|594;HT|Haïti|509;HN|Honduras|504;HK|Hong Kong|852;HU|Hongrie|36;KY|Îles Caïmans|1345;CK|Îles Cook|682;FO|Îles Féroé|298;SB|Îles Salomon|677;VG|Îles Vierges britanniques|1284;VI|Îles Vierges US|1340;IN|Inde|91;ID|Indonésie|62;IQ|Irak|964;IR|Iran|98;IE|Irlande|353;IS|Islande|354;IL|Israël|972;IT|Italie|39;JM|Jamaïque|1876;JP|Japon|81;JO|Jordanie|962;KZ|Kazakhstan|7;KE|Kenya|254;KG|Kirghizistan|996;KI|Kiribati|686;XK|Kosovo|383;KW|Koweït|965;LA|Laos|856;LS|Lesotho|266;LV|Lettonie|371;LB|Liban|961;LR|Liberia|231;LY|Libye|218;LI|Liechtenstein|423;LT|Lituanie|370;LU|Luxembourg|352;MO|Macao|853;MK|Macédoine du Nord|389;MG|Madagascar|261;MY|Malaisie|60;MW|Malawi|265;MV|Maldives|960;ML|Mali|223;MT|Malte|356;MA|Maroc|212;MH|Îles Marshall|692;MQ|Martinique|596;MU|Maurice|230;MR|Mauritanie|222;YT|Mayotte|262;MX|Mexique|52;FM|Micronésie|691;MD|Moldavie|373;MC|Monaco|377;MN|Mongolie|976;ME|Monténégro|382;MS|Montserrat|1664;MZ|Mozambique|258;NA|Namibie|264;NR|Nauru|674;NP|Népal|977;NI|Nicaragua|505;NE|Niger|227;NG|Nigeria|234;NO|Norvège|47;NC|Nouvelle-Calédonie|687;NZ|Nouvelle-Zélande|64;OM|Oman|968;UG|Ouganda|256;UZ|Ouzbékistan|998;PK|Pakistan|92;PW|Palaos|680;PS|Palestine|970;PA|Panama|507;PG|Papouasie-Nouvelle-Guinée|675;PY|Paraguay|595;NL|Pays-Bas|31;PE|Pérou|51;PH|Philippines|63;PL|Pologne|48;PF|Polynésie française|689;PR|Porto Rico|1787;PT|Portugal|351;QA|Qatar|974;RE|La Réunion|262;RO|Roumanie|40;GB|Royaume-Uni|44;RU|Russie|7;RW|Rwanda|250;KN|Saint-Kitts-et-Nevis|1869;SM|Saint-Marin|378;PM|Saint-Pierre-et-Miquelon|508;VC|Saint-Vincent-et-les-Grenadines|1784;LC|Sainte-Lucie|1758;SV|Salvador|503;WS|Samoa|685;ST|Sao Tomé-et-Principe|239;SN|Sénégal|221;RS|Serbie|381;SC|Seychelles|248;SL|Sierra Leone|232;SG|Singapour|65;SK|Slovaquie|421;SI|Slovénie|386;SO|Somalie|252;SD|Soudan|249;SS|Soudan du Sud|211;LK|Sri Lanka|94;SE|Suède|46;CH|Suisse|41;SR|Suriname|597;SY|Syrie|963;TJ|Tadjikistan|992;TW|Taïwan|886;TZ|Tanzanie|255;TD|Tchad|235;CZ|Tchéquie|420;TH|Thaïlande|66;TL|Timor oriental|670;TG|Togo|228;TO|Tonga|676;TT|Trinité-et-Tobago|1868;TN|Tunisie|216;TM|Turkménistan|993;TC|Îles Turques-et-Caïques|1649;TR|Turquie|90;TV|Tuvalu|688;UA|Ukraine|380;UY|Uruguay|598;VU|Vanuatu|678;VA|Vatican|379;VE|Venezuela|58;VN|Viêt Nam|84;WF|Wallis-et-Futuna|681;YE|Yémen|967;ZM|Zambie|260;ZW|Zimbabwe|263`;

const COUNTRIES = COUNTRIES_RAW.split(";").map((s) => {
  const [iso, name, dial] = s.split("|");
  return { iso, name, dial, flag: flagOf(iso) };
}).sort((a, b) => a.name.localeCompare(b.name, "fr"));

// Indicatifs triés du plus long au plus court, pour reconnaître le pays d'un numéro complet
const DIALS_BY_LENGTH = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);

function flagOf(iso) {
  return iso.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

/* ---------------- STOCKAGE (illimité, localStorage) ---------------- */
const STORE_KEY = "badboy_empire_history_v1";
const store = {
  load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { return []; }
  },
  save(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) {
      // Si le stockage est plein, on garde quand même tout en mémoire pour la session
      console.warn("localStorage plein ou indisponible", e);
    }
  },
};
let HISTORY = store.load();

/* ---------------- DOM ---------------- */
const $ = (s) => document.querySelector(s);
const els = {
  country: $("#country"), search: $("#country-search"), prefix: $("#dial-prefix"),
  phone: $("#phone"), formSingle: $("#form-single"), formMulti: $("#form-multi"),
  btnCheck: $("#btn-check"), btnMulti: $("#btn-multi"), multiInput: $("#multi-input"),
  multiResults: $("#multi-results"), multiProgress: $("#multi-progress"),
  result: $("#result"), history: $("#history"), historyEmpty: $("#history-empty"),
  stTotal: $("#st-total"), stAlive: $("#st-alive"), stDead: $("#st-dead"),
  vsAlive: $("#vs-alive"), vsDead: $("#vs-dead"), vsAlivePct: $("#vs-alive-pct"), vsDeadPct: $("#vs-dead-pct"),
  globalNote: $("#global-note"), toast: $("#toast"), fx: $("#fx-layer"),
};

/* ---------------- PAYS ---------------- */
function renderCountries(filter = "") {
  const f = filter.trim().toLowerCase().replace(/^\+/, "");
  const current = els.country.value;
  const list = COUNTRIES.filter((c) =>
    !f || c.name.toLowerCase().includes(f) || c.dial.startsWith(f) || c.iso.toLowerCase() === f
  );
  els.country.innerHTML = list
    .map((c) => `<option value="${c.iso}">${c.flag} ${c.name} (+${c.dial})</option>`)
    .join("");
  if (list.some((c) => c.iso === current)) els.country.value = current;
  updatePrefix();
}
function selectedCountry() {
  return COUNTRIES.find((c) => c.iso === els.country.value) || COUNTRIES.find((c) => c.iso === "BJ");
}
function updatePrefix() {
  const c = selectedCountry();
  els.prefix.textContent = "+" + c.dial;
  try { localStorage.setItem("badboy_country", c.iso); } catch {}
}
function countryFromFull(digits) {
  return DIALS_BY_LENGTH.find((c) => digits.startsWith(c.dial));
}

/* ---------------- NUMÉROS ---------------- */
function normalizeSingle(raw, dial) {
  let d = String(raw).replace(/[^\d+]/g, "");
  if (d.startsWith("+")) return d.slice(1).replace(/\D/g, "");
  if (d.startsWith("00")) return d.slice(2);
  d = d.replace(/\D/g, "");
  if (d.startsWith(dial) && d.length > dial.length + 6) return d; // déjà avec indicatif
  if (dial === "229" && d.length === 8) d = "01" + d; // Bénin : ancien format 8 chiffres → 01 + 8 chiffres
  if (d.startsWith("0") && !["229", "225", "228", "39"].includes(dial)) d = d.slice(1); // 0 national (ex : FR 06…)
  return dial + d;
}
function normalizeFull(raw) {
  let d = String(raw).trim().replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("00")) d = d.slice(2);
  return d.replace(/\D/g, "");
}
function isPlausible(digits) {
  return /^\d{8,15}$/.test(digits);
}
function mask(digits) {
  const c = countryFromFull(digits);
  const cc = c ? c.dial : digits.slice(0, 3);
  return cc + "****" + digits.slice(-3);
}
function pretty(digits) {
  const c = countryFromFull(digits);
  if (!c) return "+" + digits;
  return "+" + c.dial + " " + digits.slice(c.dial.length).replace(/(\d{2})(?=\d)/g, "$1 ");
}

/* ---------------- VÉRIFICATION ---------------- */
async function checkNumber(digits) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), CONFIG.timeoutMs);
  try {
    const res = await fetch(CONFIG.apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ number: digits }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    const status = ["alive", "banned", "unknown"].includes(data.status) ? data.status : "unknown";
    return { status, reason: data.reason || null, global: data.global || null };
  } catch (e) {
    return { status: "unknown", reason: e.name === "AbortError" ? "timeout" : "network" };
  } finally {
    clearTimeout(t);
  }
}

function record(digits, status) {
  const c = countryFromFull(digits);
  const entry = { n: digits, s: status, t: Date.now(), iso: c ? c.iso : null };
  HISTORY.unshift(entry);
  store.save(HISTORY);
  renderHistory();
  renderStats(true);
  return entry;
}

/* ---------------- RENDU RÉSULTAT ---------------- */
function shareText(digits, status) {
  const v = VERDICTS[status];
  return `꧁•⊙ BAD BOY ⊙•꧂ — Empire Check Ban\n\n${v.title}\nNuméro : ${mask(digits)}\n« ${v.main} »${v.badge ? "\n" + v.badge : ""}\n\nDans l'Empire, on ne meurt pas. On règne.\n${CONFIG.siteUrl}`;
}
function waLink(text, phone = "") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function renderResult(digits, status, reason) {
  const v = VERDICTS[status];
  const r = els.result;
  r.className = "result " + status;
  let fx = "", actions = "";

  if (status === "alive") {
    fx = `<span class="crown">👑</span><div class="gold-sparks">${Array.from({ length: 18 }, () =>
      `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 2.6).toFixed(2)}s"></i>`).join("")}</div>`;
    actions = `
      <a class="btn gold" href="${waLink("Ghost, je veux rejoindre l'Empire BAD BOY 👑", CONFIG.ghostWhatsApp)}" target="_blank" rel="noopener">👑 Rejoindre l'Empire</a>`;
  } else if (status === "banned") {
    fx = `<div class="blood-drips">${Array.from({ length: 14 }, (_, i) =>
      `<span style="left:${(i * 7.3 + Math.random() * 4).toFixed(1)}%;--h:${(30 + Math.random() * 110).toFixed(0)}px;width:${(6 + Math.random() * 8).toFixed(0)}px;animation-delay:${(Math.random() * 0.8).toFixed(2)}s"></span>`).join("")}</div>
      <span class="skull">☠️</span>`;
    actions = `
      <a class="btn blood" href="https://www.whatsapp.com/contact/" target="_blank" rel="noopener">⚔️ Demander le retour dans l'Empire</a>
      <button class="btn" data-act="again">🔁 Vérifier un autre numéro</button>`;
  } else {
    actions = `<button class="btn" data-act="retry">🔁 Réessayer</button>`;
  }

  const reasonTxt = status === "banned" && reason === "not_registered"
    ? `<p class="micro">Ce numéro n'est pas actif sur WhatsApp : banni, supprimé ou jamais inscrit.</p>`
    : status === "unknown" && reason
    ? `<p class="micro">${{
        no_backend: "Le serveur de jugement n'est pas encore relié (voir README).",
        timeout: "Le serveur a mis trop de temps à répondre.",
        network: "Connexion perdue avec le serveur.",
        rate_limited: "WhatsApp freine les requêtes, patiente un peu.",
        invalid: "Ce numéro ne ressemble pas à un numéro valide.",
        server_offline: "Le serveur de jugement n'est pas connecté à WhatsApp pour le moment.",
        unauthorized: "Clé du serveur incorrecte (BAN_API_KEY ≠ API_KEY).",
      }[reason] || ""}</p>` : "";

  r.innerHTML = `
    ${fx}
    <div class="r-title">${v.title}</div>
    <div class="r-number">${pretty(digits)}</div>
    <p class="r-main">« ${v.main} »</p>
    ${v.sub ? `<p class="r-sub">${v.sub}</p>` : ""}
    ${v.badge ? `<div class="badge">${v.badge}</div>` : ""}
    ${reasonTxt}
    <div class="r-actions">
      ${actions}
      ${status !== "unknown" ? `
      <button class="btn" data-act="copy">📋 Copier le résultat</button>
      <a class="btn wa" href="${waLink(shareText(digits, status))}" target="_blank" rel="noopener">📤 Partager sur WhatsApp</a>` : ""}
    </div>`;

  r.querySelector('[data-act="copy"]')?.addEventListener("click", () => copy(shareText(digits, status)));
  r.querySelector('[data-act="again"]')?.addEventListener("click", resetForAnother);
  r.querySelector('[data-act="retry"]')?.addEventListener("click", () => els.formSingle.requestSubmit());

  els.fx.className = "";
  void els.fx.offsetWidth;
  if (status === "banned") els.fx.className = "flash-red";
  if (status === "alive") els.fx.className = "flash-gold";
  if (navigator.vibrate) navigator.vibrate(status === "banned" ? [120, 60, 220] : 40);

  r.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetForAnother() {
  els.result.classList.add("hidden");
  els.phone.value = "";
  els.phone.focus();
  window.scrollTo({ top: $("#check").offsetTop - 80, behavior: "smooth" });
}

/* ---------------- STATS & HISTORIQUE ---------------- */
let lastGlobal = null;
function renderStats(bump = false) {
  const alive = HISTORY.filter((h) => h.s === "alive").length;
  const dead = HISTORY.filter((h) => h.s === "banned").length;
  const total = HISTORY.length;
  animateNum(els.stTotal, total, bump);
  animateNum(els.stAlive, alive, bump);
  animateNum(els.stDead, dead, bump);
  const judged = alive + dead;
  const pa = judged ? Math.round((alive / judged) * 100) : 50;
  els.vsAlive.style.width = pa + "%";
  els.vsDead.style.width = 100 - pa + "%";
  els.vsAlivePct.textContent = `${judged ? pa : 0}% vivants`;
  els.vsDeadPct.textContent = `${judged ? 100 - pa : 0}% tombés`;
  els.globalNote.textContent = lastGlobal
    ? `Empire entier : ${lastGlobal.total} jugés · ${lastGlobal.alive} vivants · ${lastGlobal.banned} tombés`
    : "Statistiques de tes jugements, enregistrées sur cet appareil.";
}
function animateNum(el, to, bump) {
  const from = parseInt(el.textContent.replace(/\D/g, ""), 10) || 0;
  if (from === to) return;
  const start = performance.now(), dur = 600;
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = Math.round(from + (to - from) * p).toLocaleString("fr-FR");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
}
function renderHistory() {
  els.historyEmpty.classList.toggle("hidden", HISTORY.length > 0);
  els.history.innerHTML = HISTORY.slice(0, 300).map((h) => `
    <li class="${h.s}">
      <span class="h-flag">${h.iso ? flagOf(h.iso) : "🏴"}</span>
      <div><div class="h-num">${mask(h.n)}</div><div class="h-date">${new Date(h.t).toLocaleString("fr-FR")}</div></div>
      <span class="pill ${h.s}">${VERDICTS[h.s].pill}</span>
    </li>`).join("");
}

/* ---------------- UTILS ---------------- */
async function copy(text) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  toast("📋 Résultat copié. Le sort est scellé.");
}
let toastT;
function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => els.toast.classList.remove("show"), 2600);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function setLoading(btn, on) { btn.disabled = on; btn.classList.toggle("loading", on); }

/* ---------------- ÉVÉNEMENTS ---------------- */
els.search.addEventListener("input", (e) => renderCountries(e.target.value));
els.country.addEventListener("change", updatePrefix);

document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    const multi = tab.dataset.mode === "multi";
    els.formSingle.classList.toggle("active", !multi);
    els.formMulti.classList.toggle("active", multi);
    els.result.classList.add("hidden");
  })
);

els.formSingle.addEventListener("submit", async (e) => {
  e.preventDefault();
  const digits = normalizeSingle(els.phone.value, selectedCountry().dial);
  if (!isPlausible(digits) || digits.length <= selectedCountry().dial.length + 5) {
    toast("⚠️ Numéro invalide. Vérifie l'indicatif et le numéro.");
    els.phone.focus();
    return;
  }
  setLoading(els.btnCheck, true);
  els.result.classList.add("hidden");
  const { status, reason, global } = await checkNumber(digits);
  if (global) lastGlobal = global;
  if (status !== "unknown") record(digits, status);
  els.result.classList.remove("hidden");
  renderResult(digits, status, reason);
  setLoading(els.btnCheck, false);
});

els.formMulti.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nums = [...new Set(
    els.multiInput.value.split(/[\n,;]+/).map(normalizeFull).filter(Boolean)
  )];
  if (!nums.length) { toast("⚠️ Ajoute au moins un numéro, format +22997000000"); return; }

  setLoading(els.btnMulti, true);
  els.multiProgress.classList.remove("hidden");
  const bar = els.multiProgress.querySelector(".bar");
  const txt = els.multiProgress.querySelector(".txt");
  els.multiResults.innerHTML = nums.map((n, i) =>
    `<li id="m-${i}"><span>${isPlausible(n) ? pretty(n) : "+" + n}</span><span class="pill pending">EN ATTENTE…</span></li>`).join("");

  let alive = 0, dead = 0;
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];
    const pill = document.querySelector(`#m-${i} .pill`);
    let status = "unknown";
    if (isPlausible(n)) {
      pill.textContent = "JUGEMENT…";
      const r = await checkNumber(n);
      if (r.global) lastGlobal = r.global;
      status = r.status;
      if (status !== "unknown") record(n, status);
    }
    if (status === "alive") alive++;
    if (status === "banned") dead++;
    pill.className = "pill " + status;
    pill.textContent = VERDICTS[status].pill;
    bar.style.width = ((i + 1) / nums.length) * 100 + "%";
    txt.textContent = `${i + 1} / ${nums.length} jugés`;
    if (i < nums.length - 1) await sleep(CONFIG.multiDelayMs);
  }
  setLoading(els.btnMulti, false);
  toast(`⚖️ Jugement terminé : ${alive} vivants · ${dead} tombés`);
});

$("#btn-clear").addEventListener("click", () => {
  if (!HISTORY.length) return;
  if (!confirm("Effacer tout l'historique de l'Empire sur cet appareil ?")) return;
  HISTORY = [];
  store.save(HISTORY);
  renderHistory();
  renderStats();
  toast("🗑 Historique effacé.");
});
$("#btn-export").addEventListener("click", () => {
  if (!HISTORY.length) { toast("Rien à exporter."); return; }
  const csv = "numero_masque,verdict,date\n" + HISTORY.map((h) =>
    `${mask(h.n)},${VERDICTS[h.s].pill},${new Date(h.t).toISOString()}`).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "badboy-empire-jugements.csv";
  a.click();
  URL.revokeObjectURL(a.href);
});

$("#btn-ghost").href = waLink("Salut Ghost, je viens de l'Empire BAD BOY 👑", CONFIG.ghostWhatsApp);
$("#year").textContent = new Date().getFullYear();

/* ---------------- FUMÉE (canvas) ---------------- */
(function smoke() {
  const cv = document.getElementById("smoke");
  const ctx = cv.getContext("2d");
  let W, H, parts = [];
  const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  addEventListener("resize", resize); resize();
  const N = innerWidth < 640 ? 22 : 40;
  const spawn = (init) => ({
    x: Math.random() * W,
    y: init ? Math.random() * H : H + 120,
    r: 80 + Math.random() * 160,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -(0.15 + Math.random() * 0.45),
    a: 0.03 + Math.random() * 0.06,
    red: Math.random() < 0.35,
  });
  for (let i = 0; i < N; i++) parts.push(spawn(true));
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.r += 0.08;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      const col = p.red ? "139,0,0" : "120,120,120";
      g.addColorStop(0, `rgba(${col},${p.a})`);
      g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      if (p.y + p.r < -50) Object.assign(p, spawn(false));
    }
    requestAnimationFrame(loop);
  })();
})();

/* ---------------- INIT ---------------- */
(function init() {
  renderCountries();
  let saved = null;
  try { saved = localStorage.getItem("badboy_country"); } catch {}
  els.country.value = saved && COUNTRIES.some((c) => c.iso === saved) ? saved : "BJ";
  updatePrefix();
  renderHistory();
  renderStats();
})();
