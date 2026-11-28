// ---------- Tutor data (sample) ----------
const tutors = [
  { id: "TB-1001", name: "Michael F. Stanton", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 38, img: "https://randomuser.me/api/portraits/men/32.jpg", premium: true, popular: 80,
    gender: "পুরুষ", experience: 4, students: 26, fee: "৬,০০০–৮,০০০", mode: ["বাসায় গিয়ে", "অনলাইন"], days: "শনি, সোম, বুধ",
    areas: ["সন্দ্বীপ পৌরসভা", "হারামিয়া", "মগধারা"], subjects: ["পদার্থবিজ্ঞান", "উচ্চতর গণিত", "রসায়ন"], classes: ["৯ম–১০ম", "একাদশ–দ্বাদশ"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত, ৩য় বর্ষ"], ["এইচএসসি, বিজ্ঞান", "সন্দ্বীপ সরকারি কলেজ", "জিপিএ ৫.০০"]],
    about: "পদার্থবিজ্ঞানের কঠিন অধ্যায়গুলো বাস্তব উদাহরণ দিয়ে সহজ করে বোঝাই। প্রতি সপ্তাহে ছোট পরীক্ষা নিয়ে অগ্রগতি দেখি।" },
  { id: "TB-1002", name: "Michael D.Jackson", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 52, img: "https://randomuser.me/api/portraits/men/75.jpg", premium: true, popular: 95,
    gender: "পুরুষ", experience: 6, students: 41, fee: "৮,০০০–১০,০০০", mode: ["বাসায় গিয়ে"], days: "রবি, মঙ্গল, বৃহস্পতি",
    areas: ["মুছাপুর", "সন্তোষপুর"], subjects: ["পদার্থবিজ্ঞান", "গণিত"], classes: ["একাদশ–দ্বাদশ", "ভর্তি প্রস্তুতি"],
    education: [["এমএসসি, পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত"], ["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "সিজিপিএ ৩.৬২"]],
    about: "এইচএসসি ও বিশ্ববিদ্যালয় ভর্তি পরীক্ষার প্রস্তুতিতে ছয় বছর ধরে পড়াচ্ছি। প্রশ্ন সমাধানের কৌশল আর সময় ব্যবস্থাপনায় জোর দিই।" },
  { id: "TB-1003", name: "Cindy T. Paddock", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 29, img: "https://randomuser.me/api/portraits/women/44.jpg", premium: true, popular: 70,
    gender: "মহিলা", experience: 3, students: 18, fee: "৫,০০০–৭,০০০", mode: ["বাসায় গিয়ে", "অনলাইন"], days: "শনি থেকে বুধ",
    areas: ["সন্দ্বীপ পৌরসভা", "গাছুয়া"], subjects: ["সাধারণ বিজ্ঞান", "পদার্থবিজ্ঞান", "ইংরেজি"], classes: ["৬ষ্ঠ–৮ম", "৯ম–১০ম"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত, ২য় বর্ষ"]],
    about: "ছোটদের ধৈর্য নিয়ে পড়াই। ছাত্রী ও ছোট ক্লাসের শিক্ষার্থীদের অভিভাবকরা বেশি পছন্দ করেন।" },
  { id: "TB-1004", name: "Michael F. Stanton", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 21, img: "https://randomuser.me/api/portraits/men/32.jpg", premium: true, popular: 60,
    gender: "পুরুষ", experience: 2, students: 12, fee: "৪,০০০–৬,০০০", mode: ["বাসায় গিয়ে"], days: "শুক্র, শনি",
    areas: ["বাউরিয়া", "কালাপানিয়া"], subjects: ["গণিত", "পদার্থবিজ্ঞান"], classes: ["৯ম–১০ম"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত, ১ম বর্ষ"]],
    about: "এসএসসি পরীক্ষার্থীদের গণিত আর পদার্থবিজ্ঞান পড়াই। ছুটির দিনে লম্বা সময় দিতে পারি।" },
  { id: "TB-1005", name: "Cindy T. Paddock", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 44, img: "https://randomuser.me/api/portraits/men/46.jpg", premium: true, popular: 88,
    gender: "পুরুষ", experience: 5, students: 33, fee: "৭,০০০–৯,০০০", mode: ["অনলাইন"], days: "প্রতিদিন সন্ধ্যা",
    areas: ["অনলাইন (সারা দেশ)"], subjects: ["পদার্থবিজ্ঞান", "আইসিটি"], classes: ["একাদশ–দ্বাদশ", "ও-লেভেল / এ-লেভেল"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "সিজিপিএ ৩.৭১"]],
    about: "অনলাইনে ডিজিটাল বোর্ড ব্যবহার করে পড়াই। প্রতিটি ক্লাসের রেকর্ডিং শিক্ষার্থীকে দিই।" },
  { id: "TB-1006", name: "Michael F. Stanton", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 17, img: "https://randomuser.me/api/portraits/men/32.jpg", premium: true, popular: 50,
    gender: "পুরুষ", experience: 2, students: 9, fee: "৪,০০০–৫,০০০", mode: ["বাসায় গিয়ে"], days: "রবি, মঙ্গল",
    areas: ["আমানউল্যাহ", "সারিকাইত"], subjects: ["বিজ্ঞান", "গণিত"], classes: ["৬ষ্ঠ–৮ম"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত"]],
    about: "মাধ্যমিকের ভিত্তি মজবুত করতে নিয়মিত হোমওয়ার্ক দেখি এবং অভিভাবককে মাসিক অগ্রগতি জানাই।" },
  { id: "TB-1007", name: "Michael D.Jackson", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 35, img: "https://randomuser.me/api/portraits/men/75.jpg", premium: true, popular: 77,
    gender: "পুরুষ", experience: 4, students: 24, fee: "৬,০০০–৮,০০০", mode: ["বাসায় গিয়ে", "অনলাইন"], days: "শনি, সোম, বুধ",
    areas: ["রহমতপুর", "মুছাপুর"], subjects: ["পদার্থবিজ্ঞান", "উচ্চতর গণিত"], classes: ["৯ম–১০ম", "একাদশ–দ্বাদশ"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত, ৪র্থ বর্ষ"]],
    about: "বোর্ড পরীক্ষার সৃজনশীল প্রশ্নের ধরন ধরে অধ্যায়ভিত্তিক নোট দিই।" },
  { id: "TB-1008", name: "Cindy T. Paddock", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 26, img: "https://randomuser.me/api/portraits/women/44.jpg", premium: true, popular: 66,
    gender: "মহিলা", experience: 3, students: 15, fee: "৫,০০০–৭,০০০", mode: ["বাসায় গিয়ে"], days: "রবি থেকে বৃহস্পতি",
    areas: ["সন্দ্বীপ পৌরসভা"], subjects: ["ইংরেজি", "বাংলা", "সাধারণ বিজ্ঞান"], classes: ["১ম–৫ম", "৬ষ্ঠ–৮ম"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত"]],
    about: "প্রাথমিক ও নিম্ন মাধ্যমিকের সব বিষয় পড়াই। হাতের লেখা আর ইংরেজি বলায় আলাদা যত্ন নিই।" },
  { id: "TB-1009", name: "Michael F. Stanton", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 19, img: "https://randomuser.me/api/portraits/men/32.jpg", premium: true, popular: 55,
    gender: "পুরুষ", experience: 3, students: 14, fee: "৫,০০০–৬,০০০", mode: ["অনলাইন"], days: "শুক্র, শনি",
    areas: ["অনলাইন (সারা দেশ)"], subjects: ["পদার্থবিজ্ঞান"], classes: ["একাদশ–দ্বাদশ"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "অধ্যয়নরত"]],
    about: "শুধু পদার্থবিজ্ঞান পড়াই, গাণিতিক সমস্যার ধাপে ধাপে সমাধানে জোর দিই।" },
  { id: "TB-1010", name: "Cindy T. Paddock", dept: "Physics", uni: "Dhaka University", rating: 4, reviews: 47, img: "https://randomuser.me/api/portraits/men/46.jpg", premium: true, popular: 91,
    gender: "পুরুষ", experience: 5, students: 37, fee: "৭,০০০–৯,০০০", mode: ["বাসায় গিয়ে"], days: "শনি, সোম, বুধ",
    areas: ["হারামিয়া", "সন্তোষপুর", "গাছুয়া"], subjects: ["পদার্থবিজ্ঞান", "রসায়ন", "গণিত"], classes: ["৯ম–১০ম", "একাদশ–দ্বাদশ"],
    education: [["বিএসসি (অনার্স), পদার্থবিজ্ঞান", "Dhaka University", "সিজিপিএ ৩.৫৫"]],
    about: "বিজ্ঞানের তিনটি বিষয় একসাথে পড়াতে পারি, তাই আলাদা আলাদা টিউটর লাগে না।" },
  { id: "TB-1011", name: "Rafiq Hasan", dept: "Mathematics", uni: "BUET", rating: 5, reviews: 61, img: "https://randomuser.me/api/portraits/men/12.jpg", premium: false, popular: 85,
    gender: "পুরুষ", experience: 5, students: 40, fee: "৬,০০০–৮,০০০", mode: ["বাসায় গিয়ে", "অনলাইন"], days: "রবি, মঙ্গল, বৃহস্পতি",
    areas: ["সন্দ্বীপ পৌরসভা", "মগধারা"], subjects: ["গণিত", "উচ্চতর গণিত"], classes: ["৯ম–১০ম", "একাদশ–দ্বাদশ", "ভর্তি প্রস্তুতি"],
    education: [["বিএসসি ইঞ্জিনিয়ারিং", "BUET", "অধ্যয়নরত, ৩য় বর্ষ"]],
    about: "প্রকৌশল ভর্তি পরীক্ষার গণিত প্রস্তুতিতে বিশেষ অভিজ্ঞতা আছে।" },
  { id: "TB-1012", name: "Nusrat Jahan", dept: "Chemistry", uni: "CUET", rating: 4, reviews: 23, img: "https://randomuser.me/api/portraits/women/65.jpg", premium: false, popular: 72,
    gender: "মহিলা", experience: 2, students: 11, fee: "৫,০০০–৬,০০০", mode: ["বাসায় গিয়ে"], days: "শনি থেকে বুধ",
    areas: ["মুছাপুর", "রহমতপুর"], subjects: ["রসায়ন", "জীববিজ্ঞান"], classes: ["৯ম–১০ম", "একাদশ–দ্বাদশ"],
    education: [["বিএসসি, কেমিক্যাল ইঞ্জিনিয়ারিং", "CUET", "অধ্যয়নরত"]],
    about: "রসায়নের বিক্রিয়া আর সমীকরণ মুখস্থ না করিয়ে বুঝিয়ে পড়াই।" },
  { id: "TB-1013", name: "Tanvir Ahmed", dept: "English", uni: "SUST", rating: 3, reviews: 9, img: "https://randomuser.me/api/portraits/men/22.jpg", premium: false, popular: 40,
    gender: "পুরুষ", experience: 1, students: 5, fee: "৩,০০০–৪,০০০", mode: ["অনলাইন"], days: "প্রতিদিন রাতে",
    areas: ["অনলাইন (সারা দেশ)"], subjects: ["ইংরেজি", "স্পোকেন ইংলিশ"], classes: ["৬ষ্ঠ–৮ম", "৯ম–১০ম"],
    education: [["বিএ (অনার্স), ইংরেজি", "SUST", "অধ্যয়নরত, ২য় বর্ষ"]],
    about: "ইংরেজি গ্রামার আর কথা বলার দক্ষতা বাড়াতে কাজ করি।" },
  { id: "TB-1014", name: "Sadia Islam", dept: "Mathematics", uni: "RUET", rating: 5, reviews: 55, img: "https://randomuser.me/api/portraits/women/68.jpg", premium: false, popular: 90,
    gender: "মহিলা", experience: 4, students: 30, fee: "৬,০০০–৭,০০০", mode: ["বাসায় গিয়ে", "অনলাইন"], days: "রবি থেকে বৃহস্পতি",
    areas: ["সন্দ্বীপ পৌরসভা", "বাউরিয়া"], subjects: ["গণিত", "পদার্থবিজ্ঞান"], classes: ["৬ষ্ঠ–৮ম", "৯ম–১০ম"],
    education: [["বিএসসি ইঞ্জিনিয়ারিং", "RUET", "অধ্যয়নরত, ৪র্থ বর্ষ"]],
    about: "গণিতে ভয় পাওয়া শিক্ষার্থীদের সাথে কাজ করতে ভালোবাসি।" },
  { id: "TB-1015", name: "Arif Chowdhury", dept: "Physics", uni: "DMC", rating: 4, reviews: 14, img: "https://randomuser.me/api/portraits/men/41.jpg", premium: false, popular: 64,
    gender: "পুরুষ", experience: 2, students: 8, fee: "৫,০০০–৭,০০০", mode: ["অনলাইন"], days: "শুক্র, শনি",
    areas: ["অনলাইন (সারা দেশ)"], subjects: ["জীববিজ্ঞান", "পদার্থবিজ্ঞান"], classes: ["একাদশ–দ্বাদশ", "ভর্তি প্রস্তুতি"],
    education: [["এমবিবিএস", "Dhaka Medical College", "অধ্যয়নরত, ৩য় বর্ষ"]],
    about: "মেডিকেল ভর্তি প্রস্তুতিতে জীববিজ্ঞান আর পদার্থবিজ্ঞান পড়াই।" },
];

// ---------- State ----------
const state = { tab: "newest", type: "premium", query: "", dept: "", minRating: 0 };

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");

// Placeholder avatar (used for new tutors and when a photo fails to load)
function initials(name) {
  return name.split(/[\s.]+/).filter(Boolean).slice(0, 2).map(w => [...w][0]).join("").toUpperCase();
}
function avatar(name) {
  const hues = [350, 210, 30, 160, 270];
  const h = hues[name.length % hues.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="hsl(${h},45%,88%)"/><circle cx="80" cy="64" r="28" fill="hsl(${h},35%,70%)"/><path d="M28 160c4-34 26-52 52-52s48 18 52 52z" fill="hsl(${h},35%,70%)"/><text x="80" y="72" text-anchor="middle" font-family="Inter,sans-serif" font-size="22" font-weight="700" fill="#fff">${initials(name)}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function stars(n) {
  let s = "";
  for (let i = 1; i <= 5; i++) s += `<span class="${i <= n ? "on" : "off"}">${i <= n ? "★" : "☆"}</span>`;
  return s;
}

function render() {
  const q = state.query.toLowerCase().trim();
  let list = tutors
    .map((t, i) => ({ ...t, order: i }))
    .filter(t => (state.type === "premium" ? t.premium : !t.premium))
    .filter(t => !q || `${t.name} ${t.dept} ${t.uni}`.toLowerCase().includes(q))
    .filter(t => !state.dept || t.dept === state.dept)
    .filter(t => t.rating >= state.minRating);

  if (state.tab === "popular") list.sort((a, b) => b.popular - a.popular);
  else list.sort((a, b) => a.order - b.order);

  grid.innerHTML = list.map(t => `
    <article class="card" data-id="${t.id}" tabindex="0" role="button" aria-label="${esc(t.name)}-এর বিস্তারিত দেখুন">
      <div class="card__img"><img src="${t.img}" alt="${esc(t.name)}" loading="lazy" onerror="this.onerror=null;this.src=avatar(this.alt)"></div>
      <h4 class="card__name">${esc(t.name)}${t.isNew ? '<span class="card__new">নতুন</span>' : ""}</h4>
      <p class="card__meta">Department of ${esc(t.dept)}<br>${esc(t.uni)}</p>
      <div class="stars">${stars(t.rating)}</div>
    </article>`).join("");

  empty.classList.toggle("show", list.length === 0);
}

// ---------- Tabs ----------
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.tab = btn.dataset.tab;
    render();
  });
});
document.querySelectorAll(".type").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".type").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.type = btn.dataset.type;
    render();
  });
});

// ---------- Search ----------
const searchInput = document.getElementById("searchInput");
document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  state.query = searchInput.value;
  render();
  document.querySelector(".tutors").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", () => { state.query = searchInput.value; render(); });

// ---------- Top search chips ----------
const extraChips = ["kuet", "jnu", "ju", "ru", "cu", "iut", "nsu", "brac"];
function bindChip(chip) {
  chip.addEventListener("click", () => {
    searchInput.value = chip.textContent.trim();
    state.query = searchInput.value;
    render();
  });
}
document.querySelectorAll(".chip:not(.chip--more)").forEach(bindChip);
document.getElementById("moreChips").addEventListener("click", e => {
  const more = e.currentTarget;
  const icon = document.querySelector(".chip svg").outerHTML;
  extraChips.forEach(name => {
    const c = document.createElement("button");
    c.className = "chip";
    c.innerHTML = icon + name;
    bindChip(c);
    more.before(c);
  });
  more.remove();
});

// ---------- Location dropdown ----------
const locMenu = document.getElementById("locMenu");
document.getElementById("locBtn").addEventListener("click", e => {
  e.stopPropagation();
  locMenu.classList.toggle("open");
});
locMenu.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    document.getElementById("locLabel").textContent = li.textContent;
    locMenu.classList.remove("open");
  });
});

// ---------- Close location menu on outside click ----------
document.addEventListener("click", () => {
  locMenu.classList.remove("open");
});

// ---------- Mobile menu ----------
document.getElementById("burger").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

// ---------- Filter ----------
document.getElementById("filterBtn").addEventListener("click", () => {
  document.getElementById("filterPanel").classList.toggle("open");
});
document.getElementById("deptFilter").addEventListener("change", e => { state.dept = e.target.value; render(); });
document.getElementById("ratingFilter").addEventListener("change", e => { state.minRating = +e.target.value; render(); });

// ---------- Language toggle ----------
let lang = "bn";
document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "bn" ? "en" : "bn";
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang === "bn" ? "En" : "বাং";
  document.querySelectorAll("[data-bn]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  empty.textContent = lang === "bn" ? "কোনো টিউটর পাওয়া যায়নি" : "No tutors found";
});

// =====================================================
// Auth: registration & sign in (Student / Guardian / Tutor)
// NOTE: front-end demo. Accounts are kept in this browser's
// localStorage. A live site must do this on a server.
// =====================================================
const ROLES = {
  student:  { bn: "স্টুডেন্ট", en: "Student",  color: "#2f6fe4" },
  guardian: { bn: "অভিভাবক",  en: "Guardian", color: "#1f9d6b" },
  tutor:    { bn: "টিউটর",    en: "Tutor",    color: "#e8174a" },
};
const USERS_KEY = "tp_users";
const SESSION_KEY = "tp_session";

// --- safe storage helpers (storage can be blocked in private mode) ---
const safeStore = name => { try { const s = window[name]; s.getItem("x"); return s; } catch { return null; } };
const LS = safeStore("localStorage");
const SS = safeStore("sessionStorage");
const readJSON = (s, k, d) => { try { const v = s && s.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const writeJSON = (s, k, v) => { try { if (!s) return false; s.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const removeKey = (s, k) => { try { s && s.removeItem(k); } catch {} };

let memUsers = null, memSession = null;
const getUsers = () => memUsers ?? readJSON(LS, USERS_KEY, []);
const saveUsers = list => { if (!writeJSON(LS, USERS_KEY, list)) memUsers = list; };

// --- helpers ---
const bnDigits = s => s.replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));
const normPhone = v => bnDigits(v).replace(/[\s-]/g, "").replace(/^\+?88/, "");
const isPhone = v => /^01[3-9]\d{8}$/.test(v);
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

async function hashPass(pass) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("tp:" + pass));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  } catch { return "raw:" + btoa(unescape(encodeURIComponent(pass))); }
}

// --- session ---
function currentUser() {
  const id = memSession ?? readJSON(LS, SESSION_KEY, null) ?? readJSON(SS, SESSION_KEY, null);
  return id ? getUsers().find(u => u.id === id) || null : null;
}
function startSession(user, remember) {
  removeKey(LS, SESSION_KEY); removeKey(SS, SESSION_KEY);
  if (!writeJSON(remember ? LS : SS, SESSION_KEY, user.id)) memSession = user.id;
}
function endSession() { removeKey(LS, SESSION_KEY); removeKey(SS, SESSION_KEY); memSession = null; }

// --- toast ---
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg; toastEl.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (toastEl.hidden = true), 3200);
}

// --- header state ---
const loginBtn = document.getElementById("loginBtn");
const userBox = document.getElementById("userBox");
const userMenu = document.getElementById("userMenu");

function roleLabel(role) { return ROLES[role]?.[lang] || role; }
function paintBadge(el, role) { el.textContent = roleLabel(role); el.style.setProperty("--role", ROLES[role].color); }

function updateHeader() {
  const u = currentUser();
  loginBtn.hidden = !!u;
  userBox.hidden = !u;
  if (!u) return;
  const av = document.getElementById("userAvatar");
  setAvatar(av, u);
  document.getElementById("userName").textContent = u.name.split(" ")[0];
  document.getElementById("userFull").textContent = u.name;
  document.getElementById("userContact").textContent = u.phone + (u.email ? " · " + u.email : "");
  paintBadge(document.getElementById("userRole"), u.role);
}

document.getElementById("userBtn").addEventListener("click", e => { e.stopPropagation(); userMenu.classList.toggle("open"); });
document.addEventListener("click", e => { if (!userBox.contains(e.target)) userMenu.classList.remove("open"); });

// --- modal ---
const authModal = document.getElementById("authModal");
const profileModal = document.getElementById("profileModal");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
let lastFocus = null;

function openModal(m) {
  lastFocus = document.activeElement;
  m.hidden = false; document.body.classList.add("modal-open");
  setTimeout(() => m.querySelector("input:not([type=radio]):not([type=checkbox]), button")?.focus(), 30);
}
function closeModal(m) {
  m.hidden = true;
  if (!document.querySelector(".modal:not([hidden])")) document.body.classList.remove("modal-open");
  lastFocus?.focus?.();
}
function showView(view) {
  document.querySelectorAll(".auth-tab").forEach(t => t.classList.toggle("active", t.dataset.view === view));
  loginForm.hidden = view !== "login";
  registerForm.hidden = view !== "register";
  const f = view === "login" ? loginForm : registerForm;
  f.querySelector("input:not([type=radio])")?.focus();
}
function openAuth(view = "login") { openModal(authModal); showView(view); }

[authModal, profileModal].forEach(m => m.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", () => closeModal(m))));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!profileModal.hidden) closeModal(profileModal);
  else if (!authModal.hidden) closeModal(authModal);
});
document.querySelectorAll(".auth-tab").forEach(t => t.addEventListener("click", () => showView(t.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); showView(a.dataset.goto); }));
loginBtn.addEventListener("click", e => { e.preventDefault(); openAuth("login"); });

// show / hide password
document.querySelectorAll(".pass__toggle").forEach(btn => btn.addEventListener("click", () => {
  const input = btn.previousElementSibling;
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? (lang === "bn" ? "লুকান" : "Hide") : (lang === "bn" ? "দেখুন" : "Show");
}));

// role switch: show only that role's fields
function selectedRole() { return registerForm.querySelector("input[name=role]:checked").value; }
function syncRoleFields() {
  const role = selectedRole();
  registerForm.querySelectorAll(".role-fields").forEach(g => (g.hidden = g.dataset.for !== role));
}
registerForm.querySelectorAll("input[name=role]").forEach(r => r.addEventListener("change", syncRoleFields));

// --- validation helpers ---
function setErr(input, msg) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", !!msg);
  field.querySelector(".err").textContent = msg || "";
}
function clearErrs(form) {
  form.querySelectorAll(".field").forEach(f => { f.classList.remove("invalid"); f.querySelector(".err").textContent = ""; });
  form.querySelector(".form-msg").hidden = true;
}
function formMsg(form, msg) { const m = form.querySelector(".form-msg"); m.textContent = msg; m.hidden = false; }
const visible = el => !el.closest("[hidden]");
const T = (bn, en) => (lang === "bn" ? bn : en);

// clear a field's error as the user types
document.querySelectorAll(".auth-form input, .auth-form select").forEach(el =>
  el.addEventListener("input", () => el.closest(".field") && setErr(el, "")));

// --- register ---
registerForm.addEventListener("submit", async e => {
  e.preventDefault();
  clearErrs(registerForm);
  const $ = id => document.getElementById(id);
  const role = selectedRole();
  let ok = true;
  const fail = (el, msg) => { if (ok) el.focus(); setErr(el, msg); ok = false; };

  registerForm.querySelectorAll("[data-req]").forEach(el => {
    if (visible(el) && !el.value.trim()) fail(el, T("এই ঘরটি পূরণ করুন", "This field is required"));
  });

  const phone = normPhone($("regPhone").value);
  const email = $("regEmail").value.trim().toLowerCase();
  const pass = $("regPass").value;
  const users = getUsers();

  if ($("regPhone").value.trim() && !isPhone(phone)) fail($("regPhone"), T("সঠিক ১১ সংখ্যার নম্বর দিন (01XXXXXXXXX)", "Enter a valid 11-digit number (01XXXXXXXXX)"));
  else if (phone && users.some(u => u.phone === phone)) fail($("regPhone"), T("এই নম্বরে আগেই অ্যাকাউন্ট আছে। সাইন ইন করুন।", "An account already uses this number. Please sign in."));
  if (email && !isEmail(email)) fail($("regEmail"), T("সঠিক ইমেইল দিন", "Enter a valid email"));
  else if (email && users.some(u => u.email === email)) fail($("regEmail"), T("এই ইমেইলে আগেই অ্যাকাউন্ট আছে", "An account already uses this email"));
  if (pass && pass.length < 6) fail($("regPass"), T("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে", "Password must be at least 6 characters"));
  if ($("regPass2").value && $("regPass2").value !== pass) fail($("regPass2"), T("দুটি পাসওয়ার্ড মেলেনি", "Passwords do not match"));
  if (!$("regTerms").checked) fail($("regTerms"), T("রেজিস্ট্রেশনের জন্য শর্তাবলিতে সম্মতি দিন", "Please accept the terms to register"));

  if (!ok) return;

  const user = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    role, name: $("regName").value.trim(), phone, email, area: $("regArea").value,
    passHash: await hashPass(pass), createdAt: new Date().toISOString(),
  };
  if (role === "student") Object.assign(user, { level: $("stClass").value, school: $("stSchool").value.trim() });
  if (role === "guardian") Object.assign(user, { childName: $("gdChild").value.trim(), childClass: $("gdClass").value, relation: $("gdRelation").value });
  if (role === "tutor") Object.assign(user, { uni: $("tuUni").value.trim(), dept: $("tuDept").value.trim(), gender: $("tuGender").value, subjects: $("tuSubjects").value.trim() });

  saveUsers([...users, user]);
  startSession(user, true);
  registerForm.reset(); syncRoleFields();
  closeModal(authModal);
  updateHeader();
  resumePendingTutor();
  if (role === "tutor") { addRegisteredTutors(); render(); }
  toast(T(`স্বাগতম, ${user.name}! ${ROLES[role].bn} হিসেবে আপনার অ্যাকাউন্ট খোলা হয়েছে।`, `Welcome, ${user.name}! Your ${ROLES[role].en} account is ready.`));
});

// --- sign in ---
loginForm.addEventListener("submit", async e => {
  e.preventDefault();
  clearErrs(loginForm);
  const idEl = document.getElementById("loginId");
  const passEl = document.getElementById("loginPass");
  const raw = idEl.value.trim();
  let ok = true;
  if (!raw) { setErr(idEl, T("মোবাইল নম্বর বা ইমেইল দিন", "Enter your mobile number or email")); ok = false; }
  if (!passEl.value) { setErr(passEl, T("পাসওয়ার্ড দিন", "Enter your password")); ok = false; }
  if (!ok) return;

  const key = raw.includes("@") ? raw.toLowerCase() : normPhone(raw);
  const user = getUsers().find(u => u.phone === key || (u.email && u.email === key));
  if (!user || user.passHash !== (await hashPass(passEl.value))) {
    formMsg(loginForm, T("নম্বর/ইমেইল অথবা পাসওয়ার্ড মেলেনি। আবার চেষ্টা করুন।", "Number/email or password is incorrect. Try again."));
    passEl.value = ""; passEl.focus();
    return;
  }
  startSession(user, document.getElementById("remember").checked);
  loginForm.reset(); document.getElementById("remember").checked = true;
  closeModal(authModal);
  updateHeader();
  resumePendingTutor();
  toast(T(`সাইন ইন হয়েছে। স্বাগতম, ${user.name}!`, `Signed in. Welcome, ${user.name}!`));
});

// --- logout & profile ---
document.getElementById("logoutBtn").addEventListener("click", () => {
  endSession(); userMenu.classList.remove("open"); updateHeader();
  toast(T("আপনি লগ আউট করেছেন", "You have logged out"));
});

// --- avatar (photo or initials) ---
function setAvatar(el, u) {
  el.style.background = ROLES[u.role].color;
  if (u.photo) { const img = document.createElement("img"); img.src = u.photo; img.alt = ""; el.replaceChildren(img); }
  else el.textContent = initials(u.name);
}
function updateUser(id, patch) {
  const list = getUsers().map(x => (x.id === id ? { ...x, ...patch } : x));
  const ok = writeJSON(LS, USERS_KEY, list);
  memUsers = ok ? null : list;
  return ok;
}

document.getElementById("profileBtn").addEventListener("click", () => {
  if (!currentUser()) return;
  userMenu.classList.remove("open");
  photoErr.hidden = true;
  renderProfile();
  openModal(profileModal);
});

function renderProfile() {
  const u = currentUser(); if (!u) return;
  setAvatar(document.getElementById("profileAvatar"), u);
  document.getElementById("profilePhotoChange").textContent = u.photo ? "ছবি পরিবর্তন করুন" : "ছবি যোগ করুন";
  document.getElementById("profilePhotoRemove").hidden = !u.photo;
  document.getElementById("profileHeading").textContent = u.name;
  paintBadge(document.getElementById("profileRole"), u.role);
  const rows = [
    [T("মোবাইল", "Mobile"), u.phone],
    [T("ইমেইল", "Email"), u.email],
    [T("এলাকা", "Area"), u.area],
    [T("শ্রেণি", "Class"), u.level],
    [T("প্রতিষ্ঠান", "Institution"), u.school],
    [T("সন্তানের নাম", "Child"), u.childName],
    [T("সন্তানের শ্রেণি", "Child's class"), u.childClass],
    [T("সম্পর্ক", "Relation"), u.relation],
    [T("বিশ্ববিদ্যালয়", "University"), u.uni],
    [T("বিভাগ", "Department"), u.dept],
    [T("বিষয়", "Subjects"), u.subjects],
    [T("যোগদান", "Joined"), new Date(u.createdAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric" })],
  ].filter(r => r[1]);
  const dl = document.getElementById("profileList");
  dl.replaceChildren(...rows.flatMap(([k, v]) => { const dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; return [dt, dd]; }));
}

// --- change / remove profile photo ---
const photoInput = document.getElementById("profilePhotoInput");
const photoErr = document.getElementById("profilePhotoErr");
const showPhotoErr = msg => { photoErr.textContent = msg; photoErr.hidden = false; };
["profilePhotoCam", "profilePhotoChange"].forEach(id => document.getElementById(id).addEventListener("click", () => photoInput.click()));

function applyPhoto(photo) {
  const u = currentUser(); if (!u) return;
  const saved = updateUser(u.id, { photo });
  const t = tutors.find(x => x.userId === u.id);
  if (t) t.img = photo || avatar(u.name);
  renderProfile();
  updateHeader();
  render();
  if (!saved) toast("ছবিটা এই ব্রাউজারে সেভ করা যায়নি, পেজ বন্ধ করলে মুছে যাবে।");
  else toast(photo ? "প্রোফাইল ছবি পরিবর্তন হয়েছে" : "প্রোফাইল ছবি সরানো হয়েছে");
}

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  photoInput.value = "";
  photoErr.hidden = true;
  if (!file) return;
  if (!file.type.startsWith("image/")) { showPhotoErr("শুধু ছবি ফাইল দিন (JPG বা PNG)।"); return; }
  if (file.size > 15 * 1024 * 1024) { showPhotoErr("ছবিটা ১৫ MB-এর চেয়ে বড়, ছোট ছবি দিন।"); return; }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    // crop to a centred square and shrink to 256 × 256
    const side = Math.min(img.width, img.height), size = 256;
    const c = document.createElement("canvas"); c.width = c.height = size;
    c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
    URL.revokeObjectURL(url);
    applyPhoto(c.toDataURL("image/jpeg", 0.82));
  };
  img.onerror = () => { URL.revokeObjectURL(url); showPhotoErr("ছবিটা খোলা যাচ্ছে না, অন্য ছবি দিন।"); };
  img.src = url;
});

document.getElementById("profilePhotoRemove").addEventListener("click", e => {
  const btn = e.currentTarget;
  if (!btn.dataset.armed) {
    btn.dataset.armed = "1"; btn.textContent = "নিশ্চিত? আবার চাপুন";
    setTimeout(() => { delete btn.dataset.armed; btn.textContent = "ছবি সরান"; }, 3500);
    return;
  }
  delete btn.dataset.armed; btn.textContent = "ছবি সরান";
  applyPhoto("");
});

// --- registered tutors appear in the "সাধারণ" list ---
function addRegisteredTutors() {
  getUsers().filter(u => u.role === "tutor").forEach(u => {
    if (tutors.some(t => t.userId === u.id)) return;
    tutors.push({
      userId: u.id, id: "TB-N" + u.id.slice(-4).toUpperCase(), name: u.name, dept: u.dept, uni: u.uni,
      rating: 0, reviews: 0, img: u.photo || avatar(u.name), premium: false, popular: 0, isNew: true,
      gender: u.gender, experience: null, students: 0, fee: "", mode: ["বাসায় গিয়ে"], days: "",
      areas: [u.area].filter(Boolean), subjects: (u.subjects || "").split(/[,،]/).map(s => s.trim()).filter(Boolean),
      classes: [], education: [[u.dept, u.uni, ""]], about: "",
    });
  });
}

// keep role badges in step with the language toggle
document.getElementById("langBtn").addEventListener("click", updateHeader);

addRegisteredTutors();
updateHeader();

// =====================================================
// Tutor detail
// =====================================================
const tutorModal = document.getElementById("tutorModal");
let pendingTutorId = null;
const bnNum = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const chips = (box, list, extra) => {
  box.className = "td__chips" + (extra ? " " + extra : "");
  box.replaceChildren(...(list && list.length ? list : ["তথ্য দেওয়া হয়নি"]).map(x => el("span", "td__chip", x)));
};

function openTutor(id) {
  const t = tutors.find(x => x.id === id);
  if (!t) return;
  const photo = document.getElementById("tdPhoto");
  photo.onerror = () => { photo.onerror = null; photo.src = avatar(t.name); };
  photo.src = t.img; photo.alt = t.name;

  const tags = document.getElementById("tdTags");
  tags.replaceChildren();
  if (t.isNew) tags.append(el("span", "td__tag td__tag--new", "নতুন টিউটর"));
  tags.append(el("span", "td__tag", "আইডি " + t.id));
  if (t.gender) tags.append(el("span", "td__tag", t.gender));

  document.getElementById("tdName").textContent = t.name;
  document.getElementById("tdMeta").textContent = `Department of ${t.dept || "—"} · ${t.uni || "—"}`;
  const rating = document.getElementById("tdRating");
  rating.innerHTML = t.reviews ? `<div class="stars">${stars(t.rating)}</div>` : "";
  rating.append(el("span", null, t.reviews ? `${bnNum(t.rating)}.০ · ${bnNum(t.reviews)}টি রিভিউ` : "এখনো কোনো রিভিউ নেই"));

  const stats = [
    [t.experience != null ? bnNum(t.experience) + " বছর" : "নতুন", "অভিজ্ঞতা"],
    [bnNum(t.students || 0) + " জন", "শিক্ষার্থী পড়িয়েছেন"],
    [t.reviews ? bnNum(t.rating) + "/৫" : "—", "রেটিং"],
    [(t.mode || []).length > 1 ? "দুই ধরনেই" : (t.mode || ["—"])[0], "পড়ানোর ধরন"],
  ];
  document.getElementById("tdStats").replaceChildren(...stats.map(([v, k]) => { const d = el("div", "td__stat"); d.append(el("b", null, v), el("span", null, k)); return d; }));

  document.getElementById("tdAbout").textContent = t.about || "এই টিউটর এখনো নিজের সম্পর্কে কিছু লেখেননি।";
  chips(document.getElementById("tdSubjects"), t.subjects, "td__chips--subject");
  chips(document.getElementById("tdClasses"), t.classes);
  chips(document.getElementById("tdAreas"), t.areas);

  const sched = [["ধরন", (t.mode || []).join(", ") || "—"], ["সময়", t.days || "আলোচনা সাপেক্ষে"]];
  document.getElementById("tdSchedule").replaceChildren(...sched.flatMap(([k, v]) => [el("dt", null, k), el("dd", null, v)]));

  const edu = document.getElementById("tdEdu");
  edu.replaceChildren(...(t.education && t.education.length ? t.education : [[`${t.dept || ""}`.trim() || "তথ্য দেওয়া হয়নি", t.uni || "", ""]]).map(([deg, inst, res]) => {
    const li = el("li"); const div = el("div"); div.append(el("b", null, deg), el("span", null, [inst, res].filter(Boolean).join(" · "))); li.append(div); return li;
  }));

  renderTutorCta(t);
  if (tutorModal.hidden) openModal(tutorModal);
  tutorModal.querySelector(".modal__box").scrollTop = 0;
}

function renderTutorCta(t) {
  const cta = document.getElementById("tdCta");
  cta.replaceChildren();
  const fee = el("div", "td__fee");
  fee.append(el("small", null, "প্রত্যাশিত বেতন"), el("b", null, t.fee ? `৳ ${t.fee} / মাস` : "আলোচনা সাপেক্ষে"));
  cta.append(fee);

  const u = currentUser();
  if (!u) {
    const b = el("button", "btn btn--primary", "এই টিউটর পেতে সাইন ইন করুন");
    b.type = "button";
    b.addEventListener("click", () => { pendingTutorId = t.id; closeModal(tutorModal); openAuth("login"); });
    cta.append(b);
    return;
  }
  if (u.role === "tutor") {
    cta.append(el("p", "td__note", "টিউটর নিতে স্টুডেন্ট বা অভিভাবক অ্যাকাউন্ট দিয়ে সাইন ইন করুন।"));
    return;
  }
  const box = el("div", "td__book");
  const p = el("p", null, "এই টিউটরকে পেতে আমাদের হটলাইনে কল করুন:");
  const hot = el("a", "hot", "16910"); hot.href = "tel:16910";
  const row = el("div", "td__idrow");
  const code = el("code", null, t.id);
  const copy = el("button", "td__copy", "কপি"); copy.type = "button";
  copy.addEventListener("click", () => {
    const done = () => { copy.textContent = "কপি হয়েছে"; setTimeout(() => (copy.textContent = "কপি"), 1600); };
    navigator.clipboard?.writeText(t.id).then(done, () => { getSelection().selectAllChildren(code); });
  });
  row.append(el("span", null, "কলে এই টিউটর আইডি বলুন:"), code, copy);
  box.append(p, hot, row);
  cta.append(box);
}

// After sign in / registration, reopen the tutor the visitor was looking at
function resumePendingTutor() {
  if (!pendingTutorId) return;
  const id = pendingTutorId; pendingTutorId = null;
  setTimeout(() => openTutor(id), 150);
}

grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openTutor(c.dataset.id); });
grid.addEventListener("keydown", e => {
  const c = e.target.closest(".card");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openTutor(c.dataset.id); }
});
tutorModal.querySelectorAll("[data-close]").forEach(x => x.addEventListener("click", () => closeModal(tutorModal)));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !tutorModal.hidden && authModal.hidden && profileModal.hidden) closeModal(tutorModal); });
authModal.querySelectorAll("[data-close]").forEach(x => x.addEventListener("click", () => { pendingTutorId = null; }));

// =====================================================
// Inner pages: shared helpers
// =====================================================
const AREAS = ["সন্দ্বীপ পৌরসভা", "আমানউল্যাহ", "গাছুয়া", "সন্তোষপুর", "দীর্ঘাপাড়", "কালাপানিয়া", "হরিশপুর", "বাউরিয়া", "মুছাপুর", "রহমতপুর", "আজিমপুর", "মাইটভাঙা", "সারিকাইত", "মগধারা", "হারামিয়া", "অনলাইন (সারা দেশ)"];
const CLASSES = ["১ম–৫ম", "৬ষ্ঠ–৮ম", "৯ম–১০ম", "একাদশ–দ্বাদশ", "ও-লেভেল / এ-লেভেল", "ভর্তি প্রস্তুতি"];
const SUBJECTS = ["বাংলা", "ইংরেজি", "গণিত", "উচ্চতর গণিত", "সাধারণ বিজ্ঞান", "পদার্থবিজ্ঞান", "রসায়ন", "জীববিজ্ঞান", "আইসিটি", "হিসাববিজ্ঞান", "স্পোকেন ইংলিশ"];
const BOOK_CATS = ["পাঠ্যবই", "গাইড বই", "পুরো সেট", "ভর্তি প্রস্তুতি", "গল্প / অন্যান্য"];
const CONDITIONS = ["প্রায় নতুন", "ভালো", "মোটামুটি"];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const toNum = s => { const n = parseInt(bnDigits(String(s ?? "")).replace(/[^\d]/g, ""), 10); return isNaN(n) ? null : n; };
const money = n => Number(n).toLocaleString("bn-BD");
const joinBn = list => list.length <= 1 ? (list[0] || "") : list.slice(0, -1).join(", ") + " ও " + list[list.length - 1];
const hoursAgo = h => new Date(Date.now() - h * 3600e3).toISOString();
function timeAgo(iso) {
  const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 3600) return bnNum(Math.max(1, Math.floor(s / 60))) + " মিনিট আগে";
  if (s < 86400) return bnNum(Math.floor(s / 3600)) + " ঘণ্টা আগে";
  if (s < 86400 * 30) return bnNum(Math.floor(s / 86400)) + " দিন আগে";
  return new Date(iso).toLocaleDateString("bn-BD", { day: "numeric", month: "long" });
}
function fillSelect(sel, list, first) {
  const s = typeof sel === "string" ? document.getElementById(sel) : sel;
  s.innerHTML = (first != null ? `<option value="">${esc(first)}</option>` : "") + list.map(x => `<option>${esc(x)}</option>`).join("");
}
const radioVal = name => (document.querySelector(`input[name="${name}"]:checked`) || {}).value || "";
const ICON = {
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  cap: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>',
  user: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
};

// local "database" for posts (demo — a live site needs a server)
let memStore = {};
const dbGet = (key, seed) => memStore[key] ?? readJSON(LS, key, null) ?? seed;
const dbSet = (key, val) => { memStore[key] = val; return writeJSON(LS, key, val); };

// two-step delete button (browser confirm() is not used)
function armButton(btn, label, onYes) {
  if (btn.dataset.armed) { onYes(); return; }
  const old = btn.textContent;
  btn.dataset.armed = "1"; btn.textContent = label; btn.classList.add("armed");
  setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = old; btn.classList.remove("armed"); } }, 3500);
}

// run an action after the visitor signs in
let pendingAction = null;
function requireLogin(action, msg) {
  if (currentUser()) { action(); return; }
  pendingAction = action;
  closeAllModals();
  openAuth("login");
  if (msg) toast(msg);
}
function closeAllModals() { document.querySelectorAll(".modal:not([hidden])").forEach(m => closeModal(m)); }
authModal.querySelectorAll("[data-close]").forEach(x => x.addEventListener("click", () => { pendingAction = null; }));

// mobile filter drawer
const sideBackdrop = document.getElementById("sideBackdrop");
function closeSides() { document.querySelectorAll(".side.open").forEach(s => s.classList.remove("open")); sideBackdrop.hidden = true; }
document.querySelectorAll(".side-open").forEach(b => b.addEventListener("click", () => {
  document.getElementById(b.dataset.side).classList.add("open"); sideBackdrop.hidden = false;
}));
document.querySelectorAll("[data-close-side]").forEach(b => b.addEventListener("click", closeSides));
sideBackdrop.addEventListener("click", closeSides);

// generic form helpers (reuse auth styles)
function validateRequired(form) {
  let first = null;
  form.querySelectorAll("[data-req]").forEach(el => {
    if (!el.closest("[hidden]") && !el.value.trim()) { setErr(el, "এই ঘরটি পূরণ করুন"); first = first || el; }
  });
  return first;
}
function resetForm(form) { form.reset(); clearErrs(form); }

// =====================================================
// TUTORS PAGE
// =====================================================
fillSelect("tfSubject", SUBJECTS, "সব বিষয়");
fillSelect("tfClass", CLASSES, "সব শ্রেণি");
fillSelect("tfArea", AREAS, "সব এলাকা");
const feeMin = t => (t.fee ? toNum(t.fee.split(/[–-]/)[0]) : null);

function renderTutorPage() {
  const q = document.getElementById("tfSearch").value.trim().toLowerCase();
  const subj = tfSubject.value, cls = tfClass.value, area = tfArea.value, mode = tfMode.value;
  const gender = radioVal("tfGender"), minR = +tfRating.value;
  const [fLo, fHi] = tfFee.value ? tfFee.value.split("-").map(Number) : [null, null];

  let list = tutors.filter(t =>
    (!q || `${t.name} ${t.uni} ${t.dept} ${t.id}`.toLowerCase().includes(q)) &&
    (!subj || (t.subjects || []).includes(subj)) &&
    (!cls || (t.classes || []).some(c => c.startsWith(cls.split(" ")[0]))) &&
    (!area || (t.areas || []).includes(area)) &&
    (!gender || t.gender === gender) &&
    (!mode || (t.mode || []).includes(mode)) &&
    (fLo == null || (feeMin(t) != null && feeMin(t) >= fLo && feeMin(t) < fHi)) &&
    (t.rating || 0) >= minR);

  const sort = tfSort.value;
  const by = {
    popular: (a, b) => b.popular - a.popular,
    rating: (a, b) => (b.rating - a.rating) || (b.reviews - a.reviews),
    exp: (a, b) => (b.experience ?? -1) - (a.experience ?? -1),
    feeLow: (a, b) => (feeMin(a) ?? 1e9) - (feeMin(b) ?? 1e9),
    new: (a, b) => (b.isNew === true) - (a.isNew === true) || b.id.localeCompare(a.id),
  }[sort];
  list = list.slice().sort(by);

  document.getElementById("tfCount").innerHTML = `<b>${bnNum(list.length)}</b> জন টিউটর পাওয়া গেছে`;
  document.getElementById("tfEmpty").hidden = list.length > 0;
  document.getElementById("tfList").innerHTML = list.map(t => `
    <article class="tcard" data-id="${esc(t.id)}" tabindex="0" role="button" aria-label="${esc(t.name)}-এর বিস্তারিত দেখুন">
      <img class="tcard__photo" src="${esc(t.img)}" alt="" loading="lazy" onerror="this.onerror=null;this.src=avatar('${esc(t.name).replace(/'/g, "")}')" />
      <div class="tcard__main">
        <h3 class="tcard__name">${esc(t.name)}${t.isNew ? ' <span class="card__new">নতুন</span>' : ""}</h3>
        <p class="tcard__meta">Department of ${esc(t.dept || "—")} · ${esc(t.uni || "—")}</p>
        <div class="tcard__rate">${t.reviews ? `<div class="stars">${stars(t.rating)}</div><span>${bnNum(t.reviews)}টি রিভিউ</span>` : "<span>এখনো কোনো রিভিউ নেই</span>"}</div>
        <div class="td__chips td__chips--subject">${(t.subjects || []).slice(0, 4).map(s => `<span class="td__chip">${esc(s)}</span>`).join("")}</div>
        <ul class="tcard__facts">
          <li class="ico">${ICON.pin}${esc((t.areas || []).slice(0, 2).join(", ") || "এলাকা জানানো হয়নি")}</li>
          <li class="ico">${ICON.cap}${esc((t.classes || []).join(", ") || "সব শ্রেণি")}</li>
          <li class="ico">${ICON.user}${esc((t.mode || []).join(" / "))}</li>
        </ul>
      </div>
      <div class="tcard__side">
        <div><small>প্রত্যাশিত বেতন</small><br /><b>${t.fee ? "৳ " + esc(t.fee) : "আলোচনা সাপেক্ষে"}</b></div>
        <small>${t.experience != null ? bnNum(t.experience) + " বছরের অভিজ্ঞতা" : "নতুন টিউটর"}</small>
        <span class="btn btn--outline btn--sm">বিস্তারিত দেখুন</span>
      </div>
    </article>`).join("");
}
const tfList = document.getElementById("tfList");
tfList.addEventListener("click", e => { const c = e.target.closest(".tcard"); if (c) openTutor(c.dataset.id); });
tfList.addEventListener("keydown", e => { const c = e.target.closest(".tcard"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openTutor(c.dataset.id); } });
document.getElementById("tfSide").addEventListener("input", renderTutorPage);
document.getElementById("tfSide").addEventListener("change", renderTutorPage);
tfSort.addEventListener("change", renderTutorPage);
document.getElementById("tfReset").addEventListener("click", () => {
  document.querySelectorAll("#tfSide input[type=search], #tfSide select").forEach(x => (x.value = x.tagName === "SELECT" ? x.options[0].value : ""));
  document.querySelector('input[name="tfGender"][value=""]').checked = true;
  renderTutorPage();
});
document.querySelectorAll("[data-reset]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.reset).click()));

// =====================================================
// TUITIONS PAGE
// =====================================================
const SEED_JOBS = [
  { id: "TJ-2009", cls: "৯ম–১০ম", subjects: ["গণিত", "পদার্থবিজ্ঞান"], area: "হারামিয়া", days: 4, time: "বিকাল ৪টা–৫টা", salary: 5000, tutorGender: "যেকোনো", student: "ছাত্র", medium: "বাংলা ভার্সন", mode: "বাসায় গিয়ে", note: "এসএসসি ২০২৭ পরীক্ষার্থী। গণিতে দুর্বল, নিয়মিত পরীক্ষা নিতে পারেন এমন টিউটর চাই।", applicants: 6, createdAt: hoursAgo(2) },
  { id: "TJ-2008", cls: "১ম–৫ম", subjects: ["বাংলা", "ইংরেজি", "গণিত"], area: "সন্দ্বীপ পৌরসভা", days: 5, time: "সন্ধ্যা ৬টা–৭:৩০", salary: 3500, tutorGender: "মহিলা", student: "ছাত্রী", medium: "বাংলা ভার্সন", mode: "বাসায় গিয়ে", note: "৪র্থ শ্রেণির ছাত্রী। সব বিষয় দেখিয়ে দিতে হবে।", applicants: 11, createdAt: hoursAgo(5) },
  { id: "TJ-2007", cls: "একাদশ–দ্বাদশ", subjects: ["রসায়ন", "জীববিজ্ঞান"], area: "মগধারা", days: 3, time: "সকাল ৭টা–৮টা", salary: 7000, tutorGender: "যেকোনো", student: "ছাত্রী", medium: "বাংলা ভার্সন", mode: "বাসায় গিয়ে", note: "মেডিকেল ভর্তির লক্ষ্য আছে, অভিজ্ঞ টিউটর হলে ভালো।", applicants: 4, createdAt: hoursAgo(9) },
  { id: "TJ-2006", cls: "৬ষ্ঠ–৮ম", subjects: ["ইংরেজি", "গণিত"], area: "মুছাপুর", days: 3, time: "বিকাল ৩টা–৪টা", salary: 3000, tutorGender: "পুরুষ", student: "ছাত্র", medium: "বাংলা ভার্সন", mode: "বাসায় গিয়ে", note: "", applicants: 8, createdAt: hoursAgo(20) },
  { id: "TJ-2005", cls: "ভর্তি প্রস্তুতি", subjects: ["উচ্চতর গণিত", "পদার্থবিজ্ঞান"], area: "অনলাইন (সারা দেশ)", days: 6, time: "রাত ৯টা–১০টা", salary: 9000, tutorGender: "যেকোনো", student: "ছাত্র", medium: "বাংলা ভার্সন", mode: "অনলাইন", note: "বুয়েট / প্রকৌশল ভর্তি প্রস্তুতি। প্রশ্ন সমাধানে দক্ষ টিউটর চাই।", applicants: 15, createdAt: hoursAgo(30) },
  { id: "TJ-2004", cls: "৯ম–১০ম", subjects: ["হিসাববিজ্ঞান"], area: "সন্তোষপুর", days: 3, time: "বিকাল ৫টা–৬টা", salary: 4000, tutorGender: "যেকোনো", student: "ছাত্রী", medium: "বাংলা ভার্সন", mode: "বাসায় গিয়ে", note: "ব্যবসায় শিক্ষা বিভাগ।", applicants: 2, createdAt: hoursAgo(52) },
  { id: "TJ-2003", cls: "ও-লেভেল / এ-লেভেল", subjects: ["গণিত", "পদার্থবিজ্ঞান"], area: "অনলাইন (সারা দেশ)", days: 2, time: "শুক্র ও শনি সকাল", salary: 10000, tutorGender: "যেকোনো", student: "ছাত্র", medium: "ইংলিশ মিডিয়াম", mode: "অনলাইন", note: "Cambridge সিলেবাস জানা টিউটর চাই।", applicants: 3, createdAt: hoursAgo(75) },
  { id: "TJ-2002", cls: "৬ষ্ঠ–৮ম", subjects: ["সাধারণ বিজ্ঞান", "আইসিটি"], area: "গাছুয়া", days: 4, time: "সন্ধ্যা ৭টা–৮টা", salary: 3500, tutorGender: "মহিলা", student: "ছাত্রী", medium: "বাংলা ভার্সন", mode: "বাসায় গিয়ে", note: "", applicants: 5, createdAt: hoursAgo(120) },
];
const JOBS_KEY = "tp_tuitions", APPS_KEY = "tp_applications";
let jobs = dbGet(JOBS_KEY, SEED_JOBS);
let jobTab = "all";
const saveJobs = () => { if (!dbSet(JOBS_KEY, jobs)) toast("এই ব্রাউজারে সেভ করা যাচ্ছে না, পেজ বন্ধ করলে পোস্ট মুছে যাবে।"); };
const getApps = () => dbGet(APPS_KEY, {});
const myApps = () => { const u = currentUser(); return u ? getApps()[u.id] || [] : []; };
function setMyApps(list) { const u = currentUser(); if (!u) return; const all = getApps(); all[u.id] = list; dbSet(APPS_KEY, all); }

fillSelect("jfClass", CLASSES, "সব শ্রেণি");
fillSelect("jfSubject", SUBJECTS, "সব বিষয়");
fillSelect("jfArea", AREAS, "সব এলাকা");

function jobTitle(j) { return `${joinBn(j.subjects)} পড়ানোর জন্য টিউটর চাই`; }

function renderJobTabs() {
  const u = currentUser(), tabs = document.getElementById("jfTabs");
  if (!u) { tabs.innerHTML = ""; jobTab = "all"; return; }
  const extra = u.role === "tutor"
    ? { key: "applied", label: "আমার আবেদন", n: myApps().length }
    : { key: "mine", label: "আমার পোস্ট", n: jobs.filter(j => j.ownerId === u.id).length };
  if (jobTab !== "all" && jobTab !== extra.key) jobTab = "all";
  tabs.innerHTML = `<button type="button" class="ptab ${jobTab === "all" ? "active" : ""}" data-tab="all">সব টিউশন</button>
    <button type="button" class="ptab ${jobTab === extra.key ? "active" : ""}" data-tab="${extra.key}">${extra.label}</button>`;
}
document.getElementById("jfTabs").addEventListener("click", e => { const b = e.target.closest(".ptab"); if (b) { jobTab = b.dataset.tab; renderJobsPage(); } });

function renderJobsPage() {
  renderJobTabs();
  const u = currentUser(), applied = myApps();
  const q = jfSearch.value.trim().toLowerCase();
  const cls = jfClass.value, subj = jfSubject.value, area = jfArea.value, mode = jfMode.value;
  const g = radioVal("jfGender"), minS = +jfSalary.value;
  let list = jobs.filter(j =>
    (jobTab !== "mine" || (u && j.ownerId === u.id)) &&
    (jobTab !== "applied" || applied.includes(j.id)) &&
    (!q || `${j.id} ${j.subjects.join(" ")} ${j.area} ${j.cls} ${j.note}`.toLowerCase().includes(q)) &&
    (!cls || j.cls === cls) && (!subj || j.subjects.includes(subj)) && (!area || j.area === area) &&
    (!mode || j.mode === mode) && (!g || j.tutorGender === g || j.tutorGender === "যেকোনো") && j.salary >= minS);
  const sort = jfSort.value;
  list = list.slice().sort(sort === "salaryHigh" ? (a, b) => b.salary - a.salary : sort === "salaryLow" ? (a, b) => a.salary - b.salary : (a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  document.getElementById("jfCount").innerHTML = `<b>${bnNum(list.length)}</b>টি টিউশন`;
  const empty = document.getElementById("jfEmpty");
  empty.hidden = list.length > 0;
  if (!list.length) {
    document.getElementById("jfEmptyTitle").textContent = jobTab === "mine" ? "আপনি এখনো কোনো টিউশন পোস্ট করেননি" : jobTab === "applied" ? "আপনি এখনো কোনো টিউশনে আবেদন করেননি" : "এই ফিল্টারে কোনো টিউশন পাওয়া যায়নি";
    document.getElementById("jfEmptyText").textContent = jobTab === "mine" ? "উপরের \"টিউশন পোস্ট করুন\" বাটনে চাপ দিয়ে প্রথম পোস্ট দিন।" : jobTab === "applied" ? "\"সব টিউশন\" থেকে পছন্দের টিউশনে আবেদন করুন।" : "কয়েকটি ফিল্টার সরিয়ে আবার দেখুন।";
  }

  document.getElementById("jfList").innerHTML = list.map(j => {
    const mine = u && j.ownerId === u.id, did = applied.includes(j.id);
    const count = (j.applicants || 0) + (did ? 1 : 0);
    let actions;
    if (mine) actions = `<button type="button" class="btn btn--ghost btn--sm" data-act="delete" data-id="${j.id}">পোস্ট মুছুন</button>`;
    else if (!u || u.role === "tutor") actions = did
      ? `<span class="pill pill--applied">✓ আবেদন করা হয়েছে</span><button type="button" class="btn btn--ghost btn--sm" data-act="withdraw" data-id="${j.id}">আবেদন বাতিল</button>`
      : `<button type="button" class="btn btn--primary btn--sm" data-act="apply" data-id="${j.id}">আবেদন করুন</button>`;
    else actions = `<span class="job__hint">শুধু টিউটররা আবেদন করতে পারবেন</span>`;
    const facts = [["শ্রেণি", j.cls], ["এলাকা", j.area], ["সপ্তাহে", bnNum(j.days) + " দিন"], ["সময়", j.time], ["শিক্ষার্থী", j.student], ["মাধ্যম", j.medium], ["টিউটর চাই", j.tutorGender], ["ধরন", j.mode]];
    return `<article class="job ${mine ? "job--mine" : ""}">
      <div class="job__top"><span class="job__id">${esc(j.id)}</span><span class="ico">${ICON.clock}${timeAgo(j.createdAt)}</span>${mine ? '<span class="pill pill--mine">আপনার পোস্ট</span>' : ""}</div>
      <div class="job__row">
        <h3 class="job__title">${esc(jobTitle(j))}</h3>
        <div class="job__salary"><b>৳ ${money(j.salary)}</b><small>প্রতি মাস</small></div>
      </div>
      <dl class="job__facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${j.note ? `<p class="job__note">${esc(j.note)}</p>` : ""}
      <div class="job__foot"><span class="job__apps">${count ? bnNum(count) + " জন টিউটর আবেদন করেছেন" : "এখনো কেউ আবেদন করেননি"}</span><div class="job__actions">${actions}</div></div>
    </article>`;
  }).join("");
}

function applyToJob(id) {
  const u = currentUser();
  if (!u) return;
  if (u.role !== "tutor") { toast("আবেদন করতে টিউটর অ্যাকাউন্ট দিয়ে সাইন ইন করুন।"); renderJobsPage(); return; }
  const list = myApps();
  if (!list.includes(id)) setMyApps([...list, id]);
  renderJobsPage();
  toast(`${id} টিউশনে আপনার আবেদন জমা হয়েছে। অভিভাবক রাজি হলে আমাদের পক্ষ থেকে আপনাকে ফোন করা হবে।`);
}
document.getElementById("jfList").addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id;
  if (b.dataset.act === "apply") requireLogin(() => applyToJob(id), "আবেদন করতে টিউটর অ্যাকাউন্ট দিয়ে সাইন ইন করুন");
  if (b.dataset.act === "withdraw") { setMyApps(myApps().filter(x => x !== id)); renderJobsPage(); toast("আবেদন বাতিল করা হয়েছে"); }
  if (b.dataset.act === "delete") armButton(b, "নিশ্চিত? আবার চাপুন", () => { jobs = jobs.filter(j => j.id !== id); saveJobs(); renderJobsPage(); toast("পোস্টটি মুছে ফেলা হয়েছে"); });
});
document.getElementById("jfSide").addEventListener("input", renderJobsPage);
document.getElementById("jfSide").addEventListener("change", renderJobsPage);
jfSort.addEventListener("change", renderJobsPage);
document.getElementById("jfReset").addEventListener("click", () => {
  document.querySelectorAll("#jfSide input[type=search], #jfSide select").forEach(x => (x.value = x.tagName === "SELECT" ? x.options[0].value : ""));
  document.querySelector('input[name="jfGender"][value=""]').checked = true;
  renderJobsPage();
});

// post tuition
const postModal = document.getElementById("postModal"), postForm = document.getElementById("postForm");
fillSelect("ptClass", CLASSES, "বাছাই করুন");
fillSelect("ptArea", AREAS, "বাছাই করুন");
document.getElementById("ptSubjects").innerHTML = SUBJECTS.map(s => `<label><input type="checkbox" name="ptSub" value="${esc(s)}" /><span>${esc(s)}</span></label>`).join("");
function openPostForm() {
  const u = currentUser();
  if (u.role === "tutor") { toast("টিউশন পোস্ট করতে স্টুডেন্ট বা অভিভাবক অ্যাকাউন্ট লাগবে।"); return; }
  resetForm(postForm);
  if (u.area && AREAS.includes(u.area)) ptArea.value = u.area;
  openModal(postModal);
}
document.getElementById("postTuitionBtn").addEventListener("click", () =>
  requireLogin(openPostForm, "টিউশন পোস্ট করতে স্টুডেন্ট বা অভিভাবক অ্যাকাউন্ট দিয়ে সাইন ইন করুন"));
postForm.addEventListener("change", e => { if (e.target.name === "ptSub") setErr(document.getElementById("ptSubjects"), ""); });
postForm.addEventListener("submit", e => {
  e.preventDefault(); clearErrs(postForm);
  let first = validateRequired(postForm);
  const subs = [...postForm.querySelectorAll('input[name="ptSub"]:checked')].map(x => x.value);
  if (!subs.length) { setErr(document.getElementById("ptSubjects"), "কমপক্ষে একটি বিষয় বাছাই করুন"); first = first || postForm.querySelector('input[name="ptSub"]'); }
  const salary = toNum(ptSalary.value);
  if (ptSalary.value.trim() && (!salary || salary < 500)) { setErr(ptSalary, "সঠিক বেতন লিখুন (কমপক্ষে ৫০০ টাকা)"); first = first || ptSalary; }
  if (first) { first.focus(); return; }
  const u = currentUser();
  const nextId = "TJ-" + (Math.max(2000, ...jobs.map(j => +j.id.split("-")[1] || 0)) + 1);
  jobs.unshift({ id: nextId, cls: ptClass.value, subjects: subs, area: ptArea.value, days: +ptDays.value, time: ptTime.value.trim(), salary,
    tutorGender: ptTutorGender.value, student: ptStudent.value, medium: ptMedium.value, mode: ptMode.value, note: ptNote.value.trim(),
    applicants: 0, createdAt: new Date().toISOString(), ownerId: u.id });
  saveJobs(); closeModal(postModal);
  jobTab = "mine"; renderJobsPage();
  toast(`আপনার টিউশন পোস্ট (${nextId}) প্রকাশ হয়েছে।`);
});

// =====================================================
// OLD BOOKS PAGE
// =====================================================
const SEED_BOOKS = [
  { id: "OB-3010", title: "এসএসসি বিজ্ঞান বিভাগের পুরো বোর্ড বইয়ের সেট (১৪টি বই)", cls: "৯ম–১০ম", cat: "পুরো সেট", condition: "ভালো", type: "sell", price: 900, orig: 2400, area: "সন্দ্বীপ পৌরসভা", seller: "রাশেদ", desc: "২০২৫ সালের সংস্করণ। কয়েকটি বইয়ে পেন্সিলে দাগ আছে, ছেঁড়া পাতা নেই।", createdAt: hoursAgo(3) },
  { id: "OB-3009", title: "এইচএসসি পদার্থবিজ্ঞান ১ম ও ২য় পত্র", cls: "একাদশ–দ্বাদশ", cat: "পাঠ্যবই", condition: "প্রায় নতুন", type: "sell", price: 350, orig: 700, area: "মগধারা", seller: "তানিয়া", desc: "প্রায় ব্যবহার হয়নি। দুটি বই একসাথে বিক্রি।", createdAt: hoursAgo(8) },
  { id: "OB-3008", title: "৫ম শ্রেণির সব বিষয়ের বই", cls: "১ম–৫ম", cat: "পুরো সেট", condition: "মোটামুটি", type: "free", price: 0, orig: 0, area: "হারামিয়া", seller: "নাসরিন", desc: "ছোট ভাই পাশ করেছে, যার দরকার বিনামূল্যে নিয়ে যান।", createdAt: hoursAgo(14) },
  { id: "OB-3007", title: "বুয়েট ভর্তি প্রশ্নব্যাংক (গণিত ও পদার্থ)", cls: "ভর্তি প্রস্তুতি", cat: "ভর্তি প্রস্তুতি", condition: "ভালো", type: "sell", price: 280, orig: 550, area: "অনলাইন (সারা দেশ)", seller: "ফাহিম", desc: "কুরিয়ারে পাঠাতে পারব, খরচ ক্রেতার।", createdAt: hoursAgo(26) },
  { id: "OB-3006", title: "৮ম শ্রেণির ইংরেজি গ্রামার গাইড", cls: "৬ষ্ঠ–৮ম", cat: "গাইড বই", condition: "ভালো", type: "sell", price: 120, orig: 280, area: "মুছাপুর", seller: "সুমাইয়া", desc: "", createdAt: hoursAgo(40) },
  { id: "OB-3005", title: "এইচএসসি রসায়ন ১ম পত্র", cls: "একাদশ–দ্বাদশ", cat: "পাঠ্যবই", condition: "মোটামুটি", type: "sell", price: 150, orig: 380, area: "সন্তোষপুর", seller: "আরিফ", desc: "মলাট একটু নষ্ট, ভেতরে সব পাতা ঠিক আছে।", createdAt: hoursAgo(55) },
  { id: "OB-3004", title: "এসএসসি গণিত টেস্ট পেপার", cls: "৯ম–১০ম", cat: "গাইড বই", condition: "প্রায় নতুন", type: "sell", price: 180, orig: 360, area: "গাছুয়া", seller: "মাহিন", desc: "একটিও প্রশ্ন সমাধান করা হয়নি।", createdAt: hoursAgo(70), sold: true },
  { id: "OB-3003", title: "ঠাকুরমার ঝুলি ও তিনটি গল্পের বই", cls: "১ম–৫ম", cat: "গল্প / অন্যান্য", condition: "ভালো", type: "free", price: 0, orig: 0, area: "বাউরিয়া", seller: "রুমানা", desc: "ছোটদের জন্য। পাঠাগারে বা কোনো শিশুকে দিতে চাই।", createdAt: hoursAgo(96) },
  { id: "OB-3002", title: "৭ম শ্রেণির বিজ্ঞান ও গণিত", cls: "৬ষ্ঠ–৮ম", cat: "পাঠ্যবই", condition: "ভালো", type: "sell", price: 100, orig: 0, area: "সারিকাইত", seller: "জুবায়ের", desc: "", createdAt: hoursAgo(130) },
  { id: "OB-3001", title: "মেডিকেল ভর্তি গাইড (জীববিজ্ঞান)", cls: "ভর্তি প্রস্তুতি", cat: "ভর্তি প্রস্তুতি", condition: "মোটামুটি", type: "sell", price: 300, orig: 750, area: "সন্দ্বীপ পৌরসভা", seller: "নাদিয়া", desc: "গুরুত্বপূর্ণ জায়গায় হাইলাইট করা আছে, পড়তে সুবিধা হবে।", createdAt: hoursAgo(170) },
];
const BOOKS_KEY = "tp_books";
let books = dbGet(BOOKS_KEY, SEED_BOOKS);
let bookTab = "all";
const saveBooks = () => dbSet(BOOKS_KEY, books);

fillSelect("bfClass", [...CLASSES, "অন্যান্য"], "সব শ্রেণি");
fillSelect("bfCat", BOOK_CATS, "সব ধরন");
fillSelect("bfCond", CONDITIONS, "যেকোনো");
fillSelect("bfArea", AREAS, "সব এলাকা");

const coverClass = b => "cover--" + (1 + (b.id.split("").reduce((s, c) => s + c.charCodeAt(0), 0) % 6));
const coverHTML = b => b.photo
  ? `<img src="${esc(b.photo)}" alt="${esc(b.title)}" loading="lazy" />`
  : `<div class="cover ${coverClass(b)}" aria-hidden="true"><span class="cover__cls">${esc(b.cls)}</span><span class="cover__title">${esc(b.title)}</span><span class="cover__cat">${esc(b.cat)}</span></div>`;
const priceHTML = b => b.type === "free" ? `<b class="free">বিনামূল্যে</b>` : `<b>৳ ${money(b.price)}</b>${b.orig > b.price ? `<s>৳ ${money(b.orig)}</s>` : ""}`;

function renderBookTabs() {
  const u = currentUser(), tabs = document.getElementById("bfTabs");
  if (!u) { tabs.innerHTML = ""; bookTab = "all"; return; }
  const n = books.filter(b => b.ownerId === u.id).length;
  tabs.innerHTML = `<button type="button" class="ptab ${bookTab === "all" ? "active" : ""}" data-tab="all">সব বই</button>
    <button type="button" class="ptab ${bookTab === "mine" ? "active" : ""}" data-tab="mine">আমার পোস্ট</button>`;
}
document.getElementById("bfTabs").addEventListener("click", e => { const b = e.target.closest(".ptab"); if (b) { bookTab = b.dataset.tab; renderBooksPage(); } });

function renderBooksPage() {
  renderBookTabs();
  const u = currentUser();
  const q = bfSearch.value.trim().toLowerCase(), type = radioVal("bfType");
  const cls = bfClass.value, cat = bfCat.value, cond = bfCond.value, area = bfArea.value;
  const maxP = bfPrice.value ? +bfPrice.value : null, hideSold = bfHideSold.checked;
  let list = books.filter(b =>
    (bookTab !== "mine" || (u && b.ownerId === u.id)) &&
    (!q || `${b.title} ${b.id} ${b.desc}`.toLowerCase().includes(q)) &&
    (!type || b.type === type) && (!cls || b.cls === cls) && (!cat || b.cat === cat) &&
    (!cond || b.condition === cond) && (!area || b.area === area) &&
    (maxP == null || b.type === "free" || b.price <= maxP) &&
    (!hideSold || !b.sold || bookTab === "mine"));
  const sort = bfSort.value;
  const pr = b => (b.type === "free" ? 0 : b.price);
  list = list.slice().sort(sort === "priceLow" ? (a, b) => pr(a) - pr(b) : sort === "priceHigh" ? (a, b) => pr(b) - pr(a) : (a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  document.getElementById("bfCount").innerHTML = `<b>${bnNum(list.length)}</b>টি বই`;
  document.getElementById("bfEmpty").hidden = list.length > 0;
  document.getElementById("bfEmptyTitle").textContent = bookTab === "mine" ? "আপনি এখনো কোনো বই পোস্ট করেননি" : "এই ফিল্টারে কোনো বই পাওয়া যায়নি";
  document.getElementById("bfEmptyText").textContent = bookTab === "mine" ? "উপরের \"বই বিক্রি / দান করুন\" বাটনে চাপ দিয়ে প্রথম বই পোস্ট করুন।" : "কয়েকটি ফিল্টার সরিয়ে আবার দেখুন।";
  document.getElementById("bfList").innerHTML = list.map(b => `
    <article class="book ${b.sold ? "book--sold" : ""}" data-id="${esc(b.id)}" tabindex="0" role="button" aria-label="${esc(b.title)}">
      <div class="book__media">${coverHTML(b)}</div>
      <div class="book__badges">${b.sold ? '<span class="pill pill--sold">বিক্রি হয়ে গেছে</span>' : b.type === "free" ? '<span class="pill pill--free">দান</span>' : ""}${u && b.ownerId === u.id ? '<span class="pill pill--mine">আপনার</span>' : ""}</div>
      <div class="book__body">
        <h3 class="book__title">${esc(b.title)}</h3>
        <p class="book__meta">${esc(b.cls)} · ${esc(b.condition)}</p>
        <div class="book__price">${priceHTML(b)}</div>
        <p class="book__loc ico">${ICON.pin}${esc(b.area)} · ${timeAgo(b.createdAt)}</p>
      </div>
    </article>`).join("");
}
const bfList = document.getElementById("bfList");
bfList.addEventListener("click", e => { const c = e.target.closest(".book"); if (c) openBook(c.dataset.id); });
bfList.addEventListener("keydown", e => { const c = e.target.closest(".book"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openBook(c.dataset.id); } });
document.getElementById("bfSide").addEventListener("input", renderBooksPage);
document.getElementById("bfSide").addEventListener("change", renderBooksPage);
bfSort.addEventListener("change", renderBooksPage);
document.getElementById("bfReset").addEventListener("click", () => {
  document.querySelectorAll("#bfSide input[type=search], #bfSide select").forEach(x => (x.value = x.tagName === "SELECT" ? x.options[0].value : ""));
  document.querySelector('input[name="bfType"][value=""]').checked = true;
  bfHideSold.checked = true;
  renderBooksPage();
});

// book detail
const bookModal = document.getElementById("bookModal");
function openBook(id) {
  const b = books.find(x => x.id === id); if (!b) return;
  const u = currentUser(), mine = u && b.ownerId === u.id;
  document.getElementById("bdCover").innerHTML = coverHTML(b);
  document.getElementById("bdTags").innerHTML = [
    b.sold ? '<span class="pill pill--sold">বিক্রি হয়ে গেছে</span>' : "",
    b.type === "free" ? '<span class="td__tag td__tag--new">বিনামূল্যে দান</span>' : "",
    `<span class="td__tag">আইডি ${esc(b.id)}</span>`, `<span class="td__tag">${esc(b.cat)}</span>`].join("");
  document.getElementById("bdTitle").textContent = b.title;
  const save = b.type !== "free" && b.orig > b.price ? `<span class="save">${bnNum(Math.round((1 - b.price / b.orig) * 100))}% কম</span>` : "";
  document.getElementById("bdPrice").innerHTML = priceHTML(b) + save;
  const facts = [["শ্রেণি", b.cls], ["অবস্থা", b.condition], ["এলাকা", b.area], ["বিক্রেতা", b.seller], ["পোস্ট", timeAgo(b.createdAt)]];
  document.getElementById("bdFacts").innerHTML = facts.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  document.getElementById("bdDesc").textContent = b.desc || "বিক্রেতা কোনো বিবরণ দেননি।";

  const cta = document.getElementById("bdCta");
  cta.innerHTML = `<div class="td__fee"><small>${b.type === "free" ? "দাম" : "বিক্রির দাম"}</small><b>${b.type === "free" ? "বিনামূল্যে" : "৳ " + money(b.price)}</b></div>`;
  if (mine) {
    const box = document.createElement("div"); box.className = "td__owner";
    box.innerHTML = `<button type="button" class="btn btn--outline btn--sm" data-own="sold">${b.sold ? "আবার বিক্রির জন্য দিন" : "বিক্রি হয়ে গেছে চিহ্নিত করুন"}</button>
      <button type="button" class="btn btn--ghost btn--sm" data-own="delete">পোস্ট মুছুন</button>`;
    box.addEventListener("click", e => {
      const btn = e.target.closest("[data-own]"); if (!btn) return;
      if (btn.dataset.own === "sold") { b.sold = !b.sold; saveBooks(); renderBooksPage(); openBook(b.id); toast(b.sold ? "বইটি বিক্রি হয়ে গেছে হিসেবে চিহ্নিত হয়েছে" : "বইটি আবার বিক্রির তালিকায় দেখাবে"); }
      if (btn.dataset.own === "delete") armButton(btn, "নিশ্চিত? আবার চাপুন", () => { books = books.filter(x => x.id !== b.id); saveBooks(); closeModal(bookModal); renderBooksPage(); toast("পোস্টটি মুছে ফেলা হয়েছে"); });
    });
    cta.append(box);
  } else if (b.sold) {
    cta.insertAdjacentHTML("beforeend", `<p class="td__note">এই বইটি বিক্রি হয়ে গেছে।</p>`);
  } else if (!u) {
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn btn--primary";
    btn.textContent = b.type === "free" ? "বইটি নিতে সাইন ইন করুন" : "বইটি কিনতে সাইন ইন করুন";
    btn.addEventListener("click", () => requireLogin(() => openBook(b.id)));
    cta.append(btn);
  } else {
    cta.insertAdjacentHTML("beforeend", `<div class="td__book">
      ${b.phone ? `<p>বিক্রেতার নম্বর:</p><a class="hot" href="tel:${esc(b.phone)}">${esc(b.phone)}</a><div class="td__idrow"><span>অথবা হটলাইন <b>16910</b>, বই আইডি:</span><code>${esc(b.id)}</code></div>`
        : `<p>বইটি ${b.type === "free" ? "নিতে" : "কিনতে"} আমাদের হটলাইনে কল করুন:</p><a class="hot" href="tel:16910">16910</a><div class="td__idrow"><span>কলে এই বই আইডি বলুন:</span><code>${esc(b.id)}</code></div>`}
    </div>`);
  }
  if (bookModal.hidden) openModal(bookModal);
  bookModal.querySelector(".modal__box").scrollTop = 0;
}

// sell / donate a book
const sellModal = document.getElementById("sellModal"), sellForm = document.getElementById("sellForm");
fillSelect("sbClass", [...CLASSES, "অন্যান্য"], "বাছাই করুন");
fillSelect("sbCat", BOOK_CATS, "বাছাই করুন");
fillSelect("sbArea", AREAS, "বাছাই করুন");
document.getElementById("sbCondWrap").innerHTML = CONDITIONS.map((c, i) => `<label><input type="radio" name="sbCond" value="${esc(c)}" ${i === 1 ? "checked" : ""} /><span>${esc(c)}</span></label>`).join("");
let sbPhotoData = "";
function syncSellType() { document.getElementById("sbPriceRow").hidden = radioVal("sbType") === "free"; }
sellForm.querySelectorAll('input[name="sbType"]').forEach(r => r.addEventListener("change", syncSellType));
function resetPhoto() {
  sbPhotoData = ""; sbPhotoPreview.hidden = true; sbPhotoPreview.removeAttribute("src");
  sbPhotoText.innerHTML = "<b>ছবি বাছাই করুন</b><small>JPG বা PNG, ছবিটা ছোট করে রাখা হবে</small>";
}
sbPhoto.addEventListener("change", () => {
  const file = sbPhoto.files[0]; if (!file) return;
  setErr(sbPhoto, "");
  if (!file.type.startsWith("image/")) { setErr(sbPhoto, "শুধু ছবি ফাইল দিন (JPG বা PNG)"); return; }
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const max = 480, scale = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas"); c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    sbPhotoData = c.toDataURL("image/jpeg", 0.78); URL.revokeObjectURL(url);
    sbPhotoPreview.src = sbPhotoData; sbPhotoPreview.hidden = false;
    sbPhotoText.innerHTML = `<b>${esc(file.name)}</b><small>অন্য ছবি দিতে আবার চাপুন</small>`;
  };
  img.onerror = () => { setErr(sbPhoto, "ছবিটা খোলা যাচ্ছে না, অন্য ছবি দিন"); URL.revokeObjectURL(url); };
  img.src = url;
});
function openSellForm() { resetForm(sellForm); resetPhoto(); syncSellType(); const u = currentUser(); if (u.area && AREAS.includes(u.area)) sbArea.value = u.area; openModal(sellModal); }
document.getElementById("sellBookBtn").addEventListener("click", () => requireLogin(openSellForm, "বই পোস্ট করতে সাইন ইন করুন"));
sellForm.addEventListener("submit", e => {
  e.preventDefault(); clearErrs(sellForm);
  let first = validateRequired(sellForm);
  const type = radioVal("sbType");
  const price = toNum(sbPrice.value), orig = toNum(sbOrig.value) || 0;
  if (type === "sell" && sbPrice.value.trim() && (!price || price < 10)) { setErr(sbPrice, "সঠিক দাম লিখুন"); first = first || sbPrice; }
  if (first) { first.focus(); return; }
  const u = currentUser();
  const nextId = "OB-" + (Math.max(3000, ...books.map(b => +b.id.split("-")[1] || 0)) + 1);
  const book = { id: nextId, title: sbTitle.value.trim(), cls: sbClass.value, cat: sbCat.value, condition: radioVal("sbCond"), type,
    price: type === "free" ? 0 : price, orig: type === "free" ? 0 : orig, area: sbArea.value, seller: u.name, phone: u.phone,
    desc: sbDesc.value.trim(), photo: sbPhotoData, createdAt: new Date().toISOString(), ownerId: u.id };
  books.unshift(book);
  if (!saveBooks() && book.photo) { book.photo = ""; saveBooks(); toast("ছবিটা অনেক বড় ছিল, তাই ছবি ছাড়া পোস্ট সেভ হয়েছে।"); }
  else toast(`আপনার বই (${nextId}) পোস্ট হয়েছে।`);
  closeModal(sellModal);
  bookTab = "mine"; renderBooksPage();
});

// close page modals
[postModal, sellModal, bookModal].forEach(m => m.querySelectorAll("[data-close]").forEach(x => x.addEventListener("click", () => closeModal(m))));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (document.querySelector(".side.open")) { closeSides(); return; }
  [postModal, sellModal, bookModal].forEach(m => { if (!m.hidden && authModal.hidden) closeModal(m); });
});

// =====================================================
// Router: #home, #tutors, #tuitions, #books
// =====================================================
const VIEWS = { home: "view-home", tutors: "view-tutors", tuitions: "view-tuitions", books: "view-books" };
const VIEW_RENDER = { tutors: renderTutorPage, tuitions: renderJobsPage, books: renderBooksPage };
let currentView = "home";
function route() {
  const key = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : "home";
  const changed = key !== currentView;
  currentView = key;
  Object.entries(VIEWS).forEach(([k, id]) => (document.getElementById(id).hidden = k !== key));
  document.querySelectorAll(".nav__link").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + key));
  document.getElementById("nav").classList.remove("open");
  closeSides();
  VIEW_RENDER[key]?.();
  if (changed) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

// refresh pages and finish pending actions when sign-in state changes
const baseUpdateHeader = updateHeader;
updateHeader = function () {
  baseUpdateHeader();
  VIEW_RENDER[currentView]?.();
  if (currentUser() && pendingAction) { const f = pendingAction; pendingAction = null; setTimeout(f, 150); }
};
route();

render();
