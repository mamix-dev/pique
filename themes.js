// Pique color themes. Each person picks one on the Me tab; it saves with their account.
// Fields: id, name, mode (light/dark/auto), then colors: bg, card, ink, muted, line, accent (main color), accentDark (button shadow), gold, green.
window.PIQUE_THEMES = [
  {id: "pique", name: "Pique", mode: "auto", note: "Follows your phone's light or dark mode"},
  {id: "noche", name: "Pique Noche", mode: "dark", bg: "#170c0e", card: "#24151a", ink: "#fbeee8", muted: "#b39a97", line: "#3a2529", accent: "#d61f3c", accentDark: "#8f0b22", gold: "#f1b400", green: "#2fbf71"},
  {id: "mar", name: "Mar", mode: "light", bg: "#eef7fb", card: "#ffffff", ink: "#0d2a3a", muted: "#5d7b8a", line: "#d3e6ef", accent: "#0077b6", accentDark: "#005a8c", gold: "#ffb703", green: "#1e9e5a"},
  {id: "selva", name: "Selva", mode: "light", bg: "#f1f7ee", card: "#ffffff", ink: "#16301c", muted: "#5f7a64", line: "#d7e7d0", accent: "#2d8a4e", accentDark: "#1f6638", gold: "#f4c430", green: "#2d8a4e"},
  {id: "atardecer", name: "Atardecer", mode: "light", bg: "#fff3ea", card: "#ffffff", ink: "#3a1a10", muted: "#94705f", line: "#f6dccb", accent: "#d04c06", accentDark: "#b84508", gold: "#ffb000", green: "#1e9e5a"},
  {id: "lavanda", name: "Lavanda", mode: "light", bg: "#f6f2fc", card: "#ffffff", ink: "#2c1f45", muted: "#7d6f96", line: "#e5dcf5", accent: "#7b4fd6", accentDark: "#5c36ae", gold: "#f2b705", green: "#1e9e5a"},
  {id: "sakura", name: "Sakura", mode: "light", bg: "#fff2f6", card: "#ffffff", ink: "#3d1527", muted: "#9b6b7e", line: "#f8d9e4", accent: "#d6336c", accentDark: "#a8264f", gold: "#f7b500", green: "#1e9e5a"},
  {id: "cafe", name: "Café", mode: "light", bg: "#f5efe6", card: "#fffaf3", ink: "#2f2018", muted: "#85715f", line: "#e6d9c6", accent: "#8b5a2b", accentDark: "#6b4320", gold: "#e0a526", green: "#3f8f4f"},
  {id: "menta", name: "Menta", mode: "light", bg: "#effaf6", card: "#ffffff", ink: "#10342a", muted: "#5b8478", line: "#d2efe5", accent: "#0b8468", accentDark: "#0b7a5e", gold: "#ffbe3d", green: "#0f9d7a"},
  {id: "arena", name: "Arena", mode: "light", bg: "#faf6ef", card: "#ffffff", ink: "#2b2620", muted: "#8a8173", line: "#ece4d6", accent: "#ad612c", accentDark: "#96582b", gold: "#e9b949", green: "#4f9a55"},
  {id: "cielo", name: "Cielo", mode: "light", bg: "#f0f6ff", card: "#ffffff", ink: "#14284b", muted: "#6a7fa3", line: "#d9e6fb", accent: "#3a76f0", accentDark: "#2559c7", gold: "#ffbe0b", green: "#1e9e5a"},
  {id: "mango", name: "Mango", mode: "light", bg: "#fff8d6", card: "#ffffff", ink: "#3b2a00", muted: "#8a7640", line: "#f5e7a3", accent: "#cf5a00", accentDark: "#b35300", gold: "#ffcf00", green: "#3d9a3d"},
  {id: "papel", name: "Papel", mode: "light", bg: "#ffffff", card: "#ffffff", ink: "#111111", muted: "#666666", line: "#e4e4e4", accent: "#151515", accentDark: "#000000", gold: "#ffd400", green: "#18a058"},
  {id: "solar", name: "Solarizado", mode: "light", bg: "#fdf6e3", card: "#fffbef", ink: "#073642", muted: "#657b83", line: "#eee8d5", accent: "#d33682", accentDark: "#a12a65", gold: "#b58900", green: "#6f8a00"},
  {id: "medianoche", name: "Medianoche", mode: "dark", bg: "#0b1226", card: "#131c36", ink: "#e8edff", muted: "#8e9bc2", line: "#24305a", accent: "#4f7dff", accentDark: "#2f5be0", gold: "#ffcc33", green: "#33c27f"},
  {id: "neon", name: "Neón", mode: "dark", bg: "#0a0a0f", card: "#15151f", ink: "#f5f5ff", muted: "#9a9ab5", line: "#2a2a3d", accent: "#ff2e88", accentDark: "#b8005a", gold: "#00e5ff", green: "#39ff8f"},
  {id: "grafito", name: "Grafito", mode: "dark", bg: "#121314", card: "#1c1e20", ink: "#ececec", muted: "#9a9fa5", line: "#2e3134", accent: "#e94f37", accentDark: "#b63a27", gold: "#f1b400", green: "#2fbf71"},
  {id: "bosque", name: "Bosque", mode: "dark", bg: "#0e1a14", card: "#16261d", ink: "#e6f4ea", muted: "#8fb39b", line: "#23382b", accent: "#238a52", accentDark: "#1f7a49", gold: "#f4c430", green: "#2fbf71"},
  {id: "vino", name: "Vino", mode: "dark", bg: "#1a0b10", card: "#2a121a", ink: "#fbe9ee", muted: "#c29aa6", line: "#44202b", accent: "#d02a56", accentDark: "#8a1030", gold: "#e8b04b", green: "#3ac27a"},
  {id: "galaxia", name: "Galaxia", mode: "dark", bg: "#120b24", card: "#1d1336", ink: "#f1ebff", muted: "#a596cc", line: "#2f2352", accent: "#9b5cff", accentDark: "#6c2ee0", gold: "#ffd166", green: "#3ddc97"}
];
(function () {
  const rules = window.PIQUE_THEMES.filter(t => t.mode !== "auto").map(t =>
    `:root[data-pt="${t.id}"]{color-scheme:${t.mode};--bg:${t.bg};--card:${t.card};--ink:${t.ink};--muted:${t.muted};--line:${t.line};--red:${t.accent};--redd:${t.accentDark};--gold:${t.gold};--green:${t.green}}`).join("\n");
  let fb = "";
  try { if (!(window.CSS && CSS.supports && CSS.supports("color", "light-dark(#000, #fff)"))) fb = ":root{--bg:#fff8ee;--card:#ffffff;--ink:#2a1215;--muted:#8d7270;--line:#f0e1d2;--redd:#a00d25;--goldd:#a87800}@media(prefers-color-scheme:dark){:root{--bg:#170c0e;--card:#24151a;--ink:#fbeee8;--muted:#b39a97;--line:#3a2529;--redd:#e2354f;--goldd:#ffcd3a}}\n"; } catch (e) {}
  const st = document.createElement("style"); st.id = "pique-themes"; st.textContent = fb + rules;
  document.head.appendChild(st);
  window.applyPiqueTheme = function (id) {
    const t = window.PIQUE_THEMES.find(x => x.id === id) || window.PIQUE_THEMES[0];
    if (t.id === "pique") delete document.documentElement.dataset.pt; else document.documentElement.dataset.pt = t.id;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t.accent || "#c8102e";
    try { localStorage.setItem("pique-theme", t.id); } catch (e) {}
    return t.id;
  };
  let saved = null; try { saved = localStorage.getItem("pique-theme"); } catch (e) {}
  if (saved) window.applyPiqueTheme(saved);
})();
