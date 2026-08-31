import { useState, useEffect, useMemo, useRef } from "react";

/* ---------- tokens ---------- */
const T = {
  bg: "#15171A",
  panel: "#1F2225",
  panel2: "#2A2E31",
  panel3: "#34383B",
  line: "#3A3F42",
  text: "#EDEAE2",
  dim: "#93989C",
  accent: "#F0A93C",
  accentDim: "#8A6A2E",
  danger: "#C1483A",
  ok: "#5C9B78",
};

const T_LIGHT = {
  bg: "#F6F7F9",
  panel: "#FFFFFF",
  panel2: "#F2F4F6",
  panel3: "#E9EBEE",
  line: "#E0E4E8",
  text: "#111315",
  dim: "#6B7176",
  accent: "#F0A93C",
  accentDim: "#8A6A2E",
  danger: "#C1483A",
  ok: "#2F7A56",
};

const QATORLAR = [1, 2, 3, 4];
const QAVATLAR = [4, 3, 2, 1]; // top -> bottom, physical stacking
const JOYLAR = [1, 2, 3, 4, 5, 6, 7, 8];

const slotKey = (q, l, j) => `${q}-${l}-${j}`;

/* ---------- translations ---------- */
const STR = {
  uz: {
    title: "Zapchast ombori — joylashuv xaritasi",
    addProduct: "+ Mahsulot qo'shish",
    subtitle: "Qaysi zapchast qaysi qatorda, qavatda va joyda turganini toping. 4 qator · har birida 4 qavat · har qavatda 8 joy.",
    searchPlaceholder: "Mahsulot nomini qidiring, masalan: tormoz kolodkasi",
    all: "Barchasi",
    statTypes: "Mahsulot turi",
    statUnits: "Jami dona",
    statSlots: "Band joylar",
    resultsCount: (n) => `${n} ta natija`,
    searchHint: "Xarita bo'ylab qidiring yoki kategoriya tanlang",
    loading: "Yuklanmoqda…",
    noResults: "Hech narsa topilmadi. Nomni tekshirib qayta urinib ko'ring yoki yangi mahsulot qo'shing.",
    resetDemo: "Demo ma'lumotlarni tiklash",
    qatorLabel: (n) => `${n}-qator`,
    mapNote: "Har ustunda yuqoridan pastga: 4, 3, 2, 1-qavat. Raqam ostidagi belgi — shu ustundagi joy raqami. Katakdagi son — shu joydagi mahsulot turlari soni.",
    slotTitle: (q, l, j) => `${q}-qator · ${l}-qavat · ${j}-joy`,
    slotEmpty: "Bu joy hozircha bo'sh.",
    addHere: "Shu joyga mahsulot qo'shish",
    addMoreHere: "+ Shu joyga yana mahsulot qo'shish",
    unitShort: "dona",
    newProductTitle: "Yangi mahsulot qo'shish",
    fieldName: "Mahsulot nomi",
    fieldCategory: "Kategoriya",
    fieldQator: "Qator",
    fieldQavat: "Qavat",
    fieldJoy: "Joy",
    fieldQty: "Miqdori (dona)",
    namePlaceholder: "masalan: Havo filtri",
    categoryPlaceholder: "masalan: Filtrlar",
    cancel: "Bekor qilish",
    save: "Saqlash",
    toastRemoved: "Mahsulot o'chirildi",
    toastAdded: (name, q, l, j) => `"${name}" qo'shildi — ${q}-qator, ${l}-qavat, ${j}-joy`,
    toastReset: "Demo ma'lumotlar tiklandi",
    saveError: "Saqlashda xatolik yuz berdi. O'zgarishlar vaqtinchalik bo'lishi mumkin.",
    editProductTitle: "Mahsulotni tahrirlash",
    toastEdited: (name, q, l, j) => `"${name}" yangilandi — ${q}-qator, ${l}-qavat, ${j}-joy`,
    defaultCategory: "Boshqa",
  },
  ru: {
    title: "Склад автозапчастей — карта расположения",
    addProduct: "+ Добавить товар",
    subtitle: "Найдите, в каком ряду, на каком ярусе и месте находится нужная деталь. 4 ряда · в каждом 4 яруса · на каждом ярусе 8 мест.",
    searchPlaceholder: "Введите название товара, например: тормозные колодки",
    all: "Все",
    statTypes: "Видов товара",
    statUnits: "Всего штук",
    statSlots: "Занято мест",
    resultsCount: (n) => `${n} результатов`,
    searchHint: "Ищите по карте или выберите категорию",
    loading: "Загрузка…",
    noResults: "Ничего не найдено. Проверьте название или добавьте новый товар.",
    resetDemo: "Сбросить демо-данные",
    qatorLabel: (n) => `Ряд ${n}`,
    mapNote: "В каждой колонке сверху вниз: ярус 4, 3, 2, 1. Число под колонкой — номер места в ряду. Число в ячейке — количество видов товара на этом месте.",
    slotTitle: (q, l, j) => `Ряд ${q} · Ярус ${l} · Место ${j}`,
    slotEmpty: "Это место пока пустое.",
    addHere: "Добавить товар сюда",
    addMoreHere: "+ Добавить ещё товар сюда",
    unitShort: "шт.",
    newProductTitle: "Добавить новый товар",
    fieldName: "Название товара",
    fieldCategory: "Категория",
    fieldQator: "Ряд",
    fieldQavat: "Ярус",
    fieldJoy: "Место",
    fieldQty: "Количество (шт.)",
    namePlaceholder: "например: Воздушный фильтр",
    categoryPlaceholder: "например: Фильтры",
    cancel: "Отмена",
    save: "Сохранить",
    toastRemoved: "Товар удалён",
    toastAdded: (name, q, l, j) => `«${name}» добавлен — ряд ${q}, ярус ${l}, место ${j}`,
    toastReset: "Демо-данные восстановлены",
    saveError: "Ошибка при сохранении. Изменения могут быть временными.",
    editProductTitle: "Редактировать товар",
    toastEdited: (name, q, l, j) => `«${name}» обновлён — ряд ${q}, ярус ${l}, место ${j}`,
    defaultCategory: "Другое",
  },
  en: {
    title: "Auto Parts Warehouse — location map",
    addProduct: "+ Add product",
    subtitle: "Find which row, level, and slot a part is stored in. 4 rows · 4 levels each · 8 slots per level.",
    searchPlaceholder: "Search for a product, e.g. brake pads",
    all: "All",
    statTypes: "Product types",
    statUnits: "Total units",
    statSlots: "Slots in use",
    resultsCount: (n) => `${n} results`,
    searchHint: "Search the map or pick a category",
    loading: "Loading…",
    noResults: "No results. Check the spelling or add a new product.",
    resetDemo: "Reset demo data",
    qatorLabel: (n) => `Row ${n}`,
    mapNote: "Each column, top to bottom: level 4, 3, 2, 1. The number below a column is its slot number. The number in a cell is how many product types sit there.",
    slotTitle: (q, l, j) => `Row ${q} · Level ${l} · Slot ${j}`,
    slotEmpty: "This slot is empty.",
    addHere: "Add a product here",
    addMoreHere: "+ Add another product here",
    unitShort: "units",
    newProductTitle: "Add a new product",
    fieldName: "Product name",
    fieldCategory: "Category",
    fieldQator: "Row",
    fieldQavat: "Level",
    fieldJoy: "Slot",
    fieldQty: "Quantity (units)",
    namePlaceholder: "e.g. Air filter",
    categoryPlaceholder: "e.g. Filters",
    cancel: "Cancel",
    save: "Save",
    toastRemoved: "Product removed",
    toastAdded: (name, q, l, j) => `"${name}" added — row ${q}, level ${l}, slot ${j}`,
    toastReset: "Demo data restored",
    saveError: "Couldn't save. Changes may not persist.",
    editProductTitle: "Edit product",
    toastEdited: (name, q, l, j) => `"${name}" updated — row ${q}, level ${l}, slot ${j}`,
    defaultCategory: "Other",
  },
};

const LANG_LABELS = { uz: "UZ", ru: "RU", en: "EN" };

const SEED_NAMES = [
  ["Tormoz kolodkasi (oldi)", "Tormoz tizimi"],
  ["Tormoz kolodkasi (orqa)", "Tormoz tizimi"],
  ["Tormoz diski, oldi", "Tormoz tizimi"],
  ["Tormoz diski, orqa", "Tormoz tizimi"],
  ["Tormoz shlangi", "Tormoz tizimi"],
  ["Tormoz suyuqligi DOT-4", "Tormoz tizimi"],
  ["Moy filtri", "Filtrlar"],
  ["Havo filtri", "Filtrlar"],
  ["Yoqilg'i filtri", "Filtrlar"],
  ["Salon filtri", "Filtrlar"],
  ["Salon filtri, karbonli", "Filtrlar"],
  ["Amortizator, oldi", "Osma tizimi"],
  ["Amortizator, orqa", "Osma tizimi"],
  ["Stойka stabilizatori", "Osma tizimi"],
  ["Втулка stabilizatori", "Osma tizimi"],
  ["Rychag oldi", "Osma tizimi"],
  ["Shar opora (шаровая)", "Osma tizimi"],
  ["Podshipnik, g'ildirak", "Osma tizimi"],
  ["Rulevoy nakonechnik", "Osma tizimi"],
  ["Rulevaya reyka", "Osma tizimi"],
  ["Porshen", "Dvigatel"],
  ["Porshen halqasi", "Dvigatel"],
  ["Prokladka golovka bloka", "Dvigatel"],
  ["Termostat", "Dvigatel"],
  ["Suv pompasi", "Dvigatel"],
  ["Radiator", "Dvigatel"],
  ["Ventilyator, radiator", "Dvigatel"],
  ["Dvigatel yostiqchasi", "Dvigatel"],
  ["Remen GRM", "Dvigatel"],
  ["Remen generatora", "Dvigatel"],
  ["Svecha (uchqun sham)", "Elektr"],
  ["Alternator (generator)", "Elektr"],
  ["Starter", "Elektr"],
  ["Akkumulyator 60Ah", "Elektr"],
  ["Farа, oldi", "Elektr"],
  ["Zadniy fonar", "Elektr"],
  ["Signal (gudok)", "Elektr"],
  ["Dvorniklar", "Elektr"],
  ["Oyna ko'targich", "Kuzov"],
  ["Bamper, oldi", "Kuzov"],
  ["Bamper, orqa", "Kuzov"],
  ["Kapot", "Kuzov"],
  ["Eshik qulfi", "Kuzov"],
  ["Katalizator", "Vixlop tizimi"],
  ["Glushitel", "Vixlop tizimi"],
  ["Motor moyi 5W-30, 4L", "Moylash"],
  ["Motor moyi 10W-40, 4L", "Moylash"],
  ["Antifriz, 5L", "Moylash"],
  ["Rezina g'ildirak 195/65 R15", "G'ildiraklar"],
  ["Disk g'ildirak R15", "G'ildiraklar"],
];

function makeSeedProducts() {
  const used = new Set();
  return SEED_NAMES.map(([name, category], i) => {
    let q, l, j, key;
    do {
      q = QATORLAR[Math.floor(Math.random() * 4)];
      l = QAVATLAR[Math.floor(Math.random() * 4)];
      j = JOYLAR[Math.floor(Math.random() * 8)];
      key = slotKey(q, l, j);
    } while (used.has(key) && used.size < 128);
    used.add(key);
    return {
      id: `p${i}-${Date.now()}`,
      name,
      category,
      qator: q,
      qavat: l,
      joy: j,
      soni: 2 + Math.floor(Math.random() * 30),
    };
  });
}

export default function OmborNavigatori() {
  const [lang, setLang] = useState("uz");
  const [products, setProducts] = useState(null);
  const [loadErr, setLoadErr] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(null); // null = "all", set per-language below
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const [theme, setTheme] = useState("dark");

  const t = STR[lang];

  const [form, setForm] = useState({
    name: "",
    category: "",
    qator: 1,
    qavat: 1,
    joy: 1,
    soni: 1,
  });

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("ombor-lang");
      if (savedLang && STR[savedLang]) setLang(savedLang);
    } catch {}
    try {
      const raw = localStorage.getItem("ombor-products");
      if (raw) {
        setProducts(JSON.parse(raw));
      } else {
        const seed = makeSeedProducts();
        localStorage.setItem("ombor-products", JSON.stringify(seed));
        setProducts(seed);
      }
    } catch {
      setProducts(makeSeedProducts());
      setLoadErr(true);
    }
    try {
      const savedTheme = localStorage.getItem("ombor-theme");
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    } catch {}
  }, []);

  useEffect(() => {
    const tokens = theme === "light" ? T_LIGHT : T;
    const root = document.documentElement;
    Object.entries(tokens).forEach(([k, v]) => root.style.setProperty(`--${k}`, v));
    try {
      localStorage.setItem("ombor-theme", theme);
    } catch {}
  }, [theme]);

  const changeLang = (l) => {
    setLang(l);
    try {
      localStorage.setItem("ombor-lang", l);
    } catch {}
  };

  const persist = (next) => {
    setProducts(next);
    try {
      localStorage.setItem("ombor-products", JSON.stringify(next));
    } catch {
      setLoadErr(true);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  const categories = useMemo(() => {
    if (!products) return [];
    return Array.from(new Set(products.map((p) => p.category))).sort();
  }, [products]);

  // normalize text: lowercase, trim, remove diacritics
  const normalizeText = (s) => (s || "").toString().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();

  // simple Levenshtein distance
  const levenshtein = (a, b) => {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (al === 0) return bl;
    if (bl === 0) return al;
    const v0 = new Array(bl + 1);
    const v1 = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) v0[j] = j;
    for (let i = 0; i < al; i++) {
      v1[0] = i + 1;
      for (let j = 0; j < bl; j++) {
        const cost = a[i] === b[j] ? 0 : 1;
        v1[j + 1] = Math.min(v1[j] + 1, v0[j + 1] + 1, v0[j] + cost);
      }
      for (let j = 0; j <= bl; j++) v0[j] = v1[j];
    }
    return v1[bl];
  };

  // returns true if query fuzzy-matches target (allows minor typos)
  const fuzzyMatch = (query, target) => {
    if (!query) return true;
    const q = normalizeText(query);
    const t = normalizeText(target);
    if (!t) return false;
    // exact substring quick path
    if (t.includes(q)) return true;
    // compare against words in target, take best distance
    const words = t.split(/\s+/).filter(Boolean);
    let best = Infinity;
    for (const w of words) {
      const d = levenshtein(q, w);
      if (d < best) best = d;
      if (best === 0) break;
    }
    // also compare full target
    best = Math.min(best, levenshtein(q, t));
    // threshold: allow up to 25% of length (min 1)
    const thresh = Math.max(1, Math.floor(Math.min(Math.max(q.length, 1), Math.max(t.length, 1)) * 0.25));
    return best <= thresh;
  };

  const q = query.trim();
  const matches = useMemo(() => {
    if (!products) return [];
    if (!q && !activeCategory) return products;
    return products.filter((p) => {
      const inCat = !activeCategory || p.category === activeCategory;
      if (!inCat) return false;
      if (!q) return true;
      // fuzzy match tokens
      const tokens = q.split(/\s+/).filter(Boolean);
      for (const token of tokens) {
        if (fuzzyMatch(token, p.name) || fuzzyMatch(token, p.category)) return true;
      }
      return false;
    });
  }, [products, q, activeCategory]);

  const highlighted = useMemo(() => {
    const s = new Set();
    if (q || activeCategory) {
      matches.forEach((p) => s.add(slotKey(p.qator, p.qavat, p.joy)));
    }
    return s;
  }, [matches, q, activeCategory]);

  const slotProducts = (qq, l, j) =>
    products ? products.filter((p) => p.qator === qq && p.qavat === l && p.joy === j) : [];

  const totalUnits = products ? products.reduce((a, p) => a + p.soni, 0) : 0;
  const usedSlots = products ? new Set(products.map((p) => slotKey(p.qator, p.qavat, p.joy))).size : 0;

  const removeProduct = (id) => {
    persist(products.filter((p) => p.id !== id));
    showToast(t.toastRemoved);
  };

  const startEdit = (p) => {
    setForm({
      id: p.id,
      name: p.name,
      category: p.category,
      qator: p.qator,
      qavat: p.qavat,
      joy: p.joy,
      soni: p.soni,
    });
    setShowAdd(true);
  };

  const changeQty = (id, delta) => {
    persist(products.map((p) => (p.id === id ? { ...p, soni: Math.max(0, p.soni + delta) } : p)));
  };

  const submitAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const prepared = {
      id: form.id || `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: form.name.trim(),
      category: (form.category || "").trim() || t.defaultCategory,
      qator: Number(form.qator),
      qavat: Number(form.qavat),
      joy: Number(form.joy),
      soni: Math.max(0, Number(form.soni) || 0),
    };

    if (form.id) {
      // edit existing
      persist((products || []).map((p) => (p.id === form.id ? prepared : p)));
      setSelectedSlot({ q: prepared.qator, l: prepared.qavat, j: prepared.joy });
      setShowAdd(false);
      showToast(t.toastEdited(prepared.name, prepared.qator, prepared.qavat, prepared.joy));
      setForm({ name: "", category: "", qator: 1, qavat: 1, joy: 1, soni: 1 });
    } else {
      // add new
      persist([...(products || []), prepared]);
      setSelectedSlot({ q: prepared.qator, l: prepared.qavat, j: prepared.joy });
      setShowAdd(false);
      showToast(t.toastAdded(prepared.name, prepared.qator, prepared.qavat, prepared.joy));
      setForm({ name: "", category: prepared.category, qator: 1, qavat: 1, joy: 1, soni: 1 });
    }
  };

  const resetDemo = () => {
    const seed = makeSeedProducts();
    persist(seed);
    setSelectedSlot(null);
    showToast(t.toastReset);
  };

  return (
    <div
      style={{
        background: "var(--bg)",
        color: "var(--text)",
        fontFamily: "'Manrope', 'Inter', system-ui, sans-serif",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .on-scrollbar::-webkit-scrollbar { height: 8px; }
        .on-scrollbar::-webkit-scrollbar-thumb { background: var(--panel3); border-radius: 4px; }
        @keyframes onPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(240,169,60,0.55); }
          50% { box-shadow: 0 0 0 6px rgba(240,169,60,0); }
        }
        .on-cell-highlight { animation: onPulse 1.4s ease-in-out infinite; border-color: var(--accent) !important; }
        .on-fadein { animation: onFadeIn 0.35s ease both; }
        @keyframes onFadeIn { from { opacity:0; transform: translateY(4px);} to { opacity:1; transform: translateY(0);} }
        .on-btn { transition: filter .15s ease, transform .1s ease; }
        .on-btn:hover { filter: brightness(1.12); }
        .on-btn:active { transform: scale(0.97); }
        .on-input:focus, .on-select:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
        .on-lang { transition: background .15s ease, color .15s ease; }
      `}</style>

      {/* header */}
      <header
        style={{
          borderBottom: `1px solid var(--line)`,
          padding: "20px 20px 18px",
          position: "sticky",
          top: 0,
          background: "var(--bg)",
          zIndex: 20,
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <h1
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: "0.01em",
                margin: 0,
              }}
            >
              {t.title}
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  display: "flex",
                  border: `1px solid var(--line)`,
                  borderRadius: 8,
                  overflow: "hidden",
                }}
              >
                {Object.keys(STR).map((l) => (
                  <button
                    key={l}
                    onClick={() => changeLang(l)}
                    className="on-lang"
                    style={{
                      border: "none",
                      padding: "7px 11px",
                      fontSize: 12,
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: lang === l ? "var(--accent)" : "transparent",
                      color: lang === l ? "#241a06" : "var(--dim)",
                    }}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                title={theme === "dark" ? "Switch to light" : "Switch to dark"}
                style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 18, padding: "6px" }}
              >
                {theme === "dark" ? "🌙" : "☀️"}
              </button>

              <button
                className="on-btn"
                onClick={() => setShowAdd(true)}
                style={{
                  background: "var(--accent)",
                  color: "#241a06",
                  border: "none",
                  borderRadius: 8,
                  padding: "9px 16px",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {t.addProduct}
              </button>
            </div>
          </div>
          <p style={{ color: "var(--dim)", fontSize: 14, margin: "6px 0 16px", maxWidth: 640 }}>{t.subtitle}</p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              className="on-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              style={{
                flex: "1 1 320px",
                background: "var(--panel)",
                border: "1px solid var(--line)",
                borderRadius: 8,
                padding: "12px 14px",
                color: "var(--text)",
                fontSize: 15,
              }}
            />
            <select
              className="on-select"
              value={activeCategory || ""}
              onChange={(e) => setActiveCategory(e.target.value || null)}
              style={{
                background: "var(--panel)",
                border: "1px solid var(--line)",
                borderRadius: 8,
                padding: "12px 12px",
                color: "var(--text)",
                fontSize: 14,
              }}
            >
              <option value="">{t.all}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* body */}
      <main style={{ maxWidth: 1180, margin: "0 auto", padding: "20px", display: "grid", gridTemplateColumns: "minmax(0,320px) 1fr", gap: 20 }}>
        {/* results / stats column */}
        <section style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
          <div
            style={{
              background: "var(--panel)",
              border: "1px solid var(--line)",
              borderRadius: 10,
              padding: 14,
              display: "flex",
              gap: 18,
            }}
          >
            <Stat label={t.statTypes} value={products ? products.length : "…"} />
            <Stat label={t.statUnits} value={products ? totalUnits : "…"} />
            <Stat label={t.statSlots} value={products ? `${usedSlots}/128` : "…"} />
          </div>

          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--dim)", letterSpacing: "0.02em" }}>
            {q || activeCategory ? t.resultsCount(matches.length) : t.searchHint}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 560, overflowY: "auto", paddingRight: 4 }}>
            {products === null && <div style={{ color: "var(--dim)", fontSize: 14 }}>{t.loading}</div>}
            {products &&
              (q || activeCategory) &&
              matches.slice(0, 60).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedSlot({ q: p.qator, l: p.qavat, j: p.joy })}
                  className="on-btn on-fadein"
                  style={{
                    textAlign: "left",
                    background: "var(--panel)",
                    border: "1px solid var(--line)",
                    borderRadius: 8,
                    padding: "10px 12px",
                    cursor: "pointer",
                    color: "var(--text)",
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                    <span style={{ fontSize: 12, color: "var(--dim)" }}>{p.category}</span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--accent)" }}>
                      {p.qator}-{p.qavat}-{p.joy} · {p.soni} {t.unitShort}
                    </span>
                  </div>
                </button>
              ))}
            {products && (q || activeCategory) && matches.length === 0 && (
              <div style={{ color: "var(--dim)", fontSize: 14, padding: "8px 2px" }}>{t.noResults}</div>
            )}
          </div>

          <button
            onClick={resetDemo}
            style={{
              marginTop: "auto",
              background: "transparent",
              border: "none",
              color: "var(--dim)",
              fontSize: 12,
              cursor: "pointer",
              textAlign: "left",
              padding: 0,
            }}
          >
            {t.resetDemo}
          </button>
        </section>

        {/* warehouse map */}
        <section style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          {QATORLAR.map((qr) => (
            <div key={qr} style={{ background: "var(--panel)", border: `1px solid var(--line)`, borderRadius: 10, padding: 14 }}>
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  color: "var(--dim)",
                  marginBottom: 10,
                }}
              >
                {t.qatorLabel(qr)}
              </div>
              <div className="on-scrollbar" style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
                {JOYLAR.map((j) => (
                  <div key={j} style={{ display: "flex", flexDirection: "column", gap: 5, flex: "0 0 auto" }}>
                    {QAVATLAR.map((l) => {
                      const key = slotKey(qr, l, j);
                      const items = slotProducts(qr, l, j);
                      const isHighlighted = highlighted.has(key);
                      const isSelected = selectedSlot && selectedSlot.q === qr && selectedSlot.l === l && selectedSlot.j === j;
                      const occupied = items.length > 0;
                      return (
                        <button
                          key={key}
                          onClick={() => setSelectedSlot({ q: qr, l, j })}
                          className={`on-btn ${isHighlighted ? "on-cell-highlight" : ""}`}
                          title={t.slotTitle(qr, l, j)}
                          style={{
                            width: 46,
                            height: 34,
                            borderRadius: 6,
                            border: isSelected ? `1px solid var(--accent)` : `1px solid var(--line)`,
                            background: occupied ? "var(--panel2)" : "transparent",
                            color: occupied ? "var(--text)" : "var(--dim)",
                            fontFamily: "'IBM Plex Mono', monospace",
                            fontSize: 11,
                            cursor: "pointer",
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {occupied ? items.length : ""}
                          {occupied && items.some((it) => it.soni <= 5) && (
                            <span
                              style={{
                                position: "absolute",
                                top: -3,
                                right: -3,
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                background: "var(--danger)",
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
                    <div style={{ textAlign: "center", fontSize: 10, color: "var(--dim)", fontFamily: "'IBM Plex Mono', monospace" }}>{j}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p style={{ color: "var(--dim)", fontSize: 12, margin: "2px 4px 0" }}>{t.mapNote}</p>
        </section>
      </main>

      {/* slot detail panel */}
      {selectedSlot && (
        <div
          onClick={() => setSelectedSlot(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            zIndex: 40,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="on-fadein"
            style={{
              background: "var(--panel)",
              border: "1px solid var(--line)",
              borderRadius: "14px 14px 0 0",
              padding: 20,
              width: "100%",
              maxWidth: 620,
              maxHeight: "70vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div>
                <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 18 }}>
                  {t.slotTitle(selectedSlot.q, selectedSlot.l, selectedSlot.j)}
                </div>
                <div style={{ color: "var(--dim)", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace" }}>
                  {slotKey(selectedSlot.q, selectedSlot.l, selectedSlot.j)}
                </div>
              </div>
              <button
                onClick={() => setSelectedSlot(null)}
                style={{ background: "transparent", border: "none", color: "var(--dim)", fontSize: 22, cursor: "pointer", lineHeight: 1 }}
              >
                ×
              </button>
            </div>

            {slotProducts(selectedSlot.q, selectedSlot.l, selectedSlot.j).length === 0 ? (
              <div style={{ color: "var(--dim)", fontSize: 14, padding: "10px 0" }}>
                {t.slotEmpty}{" "}
                <button
                  onClick={() => {
                    setForm((f) => ({ ...f, qator: selectedSlot.q, qavat: selectedSlot.l, joy: selectedSlot.j }));
                    setShowAdd(true);
                  }}
                  style={{ color: "var(--accent)", background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit", textDecoration: "underline" }}
                >
                  {t.addHere}
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {slotProducts(selectedSlot.q, selectedSlot.l, selectedSlot.j).map((p) => (
                  <div
                    key={p.id}
                    style={{
                      background: "var(--panel2)",
                      borderRadius: 8,
                      padding: "10px 12px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: "var(--dim)" }}>{p.category}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button onClick={() => changeQty(p.id, -1)} style={qtyBtnStyle}>
                        −
                      </button>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, minWidth: 26, textAlign: "center" }}>{p.soni}</span>
                      <button onClick={() => changeQty(p.id, 1)} style={qtyBtnStyle}>
                        +
                      </button>
                      <button
                        onClick={() => startEdit(p)}
                        style={{ ...qtyBtnStyle, color: "var(--accent)", marginLeft: 4 }}
                        title={t.editProductTitle}
                      >
                        ✎
                      </button>
                      <button
                        onClick={() => removeProduct(p.id)}
                        style={{ ...qtyBtnStyle, color: "var(--danger)", marginLeft: 4 }}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setForm((f) => ({ ...f, qator: selectedSlot.q, qavat: selectedSlot.l, joy: selectedSlot.j }));
                    setShowAdd(true);
                  }}
                  style={{ alignSelf: "flex-start", background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 13, marginTop: 4, padding: 0 }}
                >
                  {t.addMoreHere}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* add product form */}
      {showAdd && (
        <div
          onClick={() => setShowAdd(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 16 }}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={submitAdd}
            className="on-fadein"
            style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 12, padding: 22, width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 18, marginBottom: 4 }}>{form.id ? t.editProductTitle : t.newProductTitle}</div>

            <Field label={t.fieldName}>
              <input
                className="on-input"
                autoFocus
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t.namePlaceholder}
                style={inputStyle}
                required
              />
            </Field>

            <Field label={t.fieldCategory}>
              <input
                className="on-input"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder={t.categoryPlaceholder}
                style={inputStyle}
              />
            </Field>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              <Field label={t.fieldQator}>
                <select className="on-select" value={form.qator} onChange={(e) => setForm({ ...form, qator: e.target.value })} style={inputStyle}>
                  {QATORLAR.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.fieldQavat}>
                <select className="on-select" value={form.qavat} onChange={(e) => setForm({ ...form, qavat: e.target.value })} style={inputStyle}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.fieldJoy}>
                <select className="on-select" value={form.joy} onChange={(e) => setForm({ ...form, joy: e.target.value })} style={inputStyle}>
                  {JOYLAR.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label={t.fieldQty}>
              <input
                className="on-input"
                type="number"
                min="0"
                value={form.soni}
                onChange={(e) => setForm({ ...form, soni: e.target.value })}
                style={inputStyle}
              />
            </Field>

            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                style={{ flex: 1, background: "transparent", border: `1px solid var(--line)`, color: "var(--text)", borderRadius: 8, padding: "10px 0", cursor: "pointer" }}
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="on-btn"
                style={{ flex: 1, background: "var(--accent)", color: "#241a06", border: "none", borderRadius: 8, padding: "10px 0", fontWeight: 700, cursor: "pointer" }}
              >
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* toast + load error */}
      {toast && (
        <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "var(--panel3)", color: "var(--text)", padding: "10px 16px", borderRadius: 8, fontSize: 13, zIndex: 60, border: `1px solid var(--line)` }}>
          {toast}
        </div>
      )}
      {loadErr && (
        <div style={{ position: "fixed", bottom: 20, right: 20, background: "var(--danger)", color: "#fff", padding: "8px 14px", borderRadius: 8, fontSize: 12, zIndex: 60 }}>
          {t.saveError}
        </div>
      )}

      <style>{`
        @media (max-width: 760px) {
          main { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 20, fontWeight: 600 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#93989C" }}>{label}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12, color: "#93989C" }}>
      {label}
      {children}
    </label>
  );
}

const inputStyle = {
  background: "var(--panel2)",
  border: "1px solid var(--line)",
  borderRadius: 7,
  padding: "9px 10px",
  color: "var(--text)",
  fontSize: 14,
};

const qtyBtnStyle = {
  width: 26,
  height: 26,
  borderRadius: 6,
  border: "1px solid var(--line)",
  background: "var(--panel3)",
  color: "var(--text)",
  cursor: "pointer",
  fontSize: 14,
  lineHeight: 1,
};
