import fs from "node:fs";

const ARTIFACT_PATH =
  "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/22b0df16-012f-4fe6-9dae-bd51fac5dd86/edfwb_guide.html";
const OUT_PATH = "/home/antigravity/snell0804/edfwb-guide/index.html";

const src = fs.readFileSync(ARTIFACT_PATH, "utf8");

const metaAndFavicon = `  <meta name="description" content="圓滾滾地球變四方！？數位方塊地球防衛軍 (EDFWB) 中日文對照完全攻略：80名角色圖鑑、91系列455把武器（含LV4低難度刷關）、20系配件、推薦隊伍、刷裝甲計算機。" />
  <meta property="og:title" content="數位方塊地球防衛軍 EDFWB 中日文對照完全攻略網" />
  <meta property="og:description" content="80位角色、455把武器（含LV4低難度取得關卡）、20系配件、配隊模擬器與刷關小技巧完整中日文對照攻略。" />
  <meta property="og:type" content="website" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232563eb'/%3E%3Ctext x='32' y='30' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='18' fill='white'%3EEDF%3C/text%3E%3Ctext x='32' y='50' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='18' fill='%23fde047'%3EWB%3C/text%3E%3C/svg%3E" />`;

const themeCss = `    :root {
      --background: #f4f6f9;
      --card: #ffffff;
      --foreground: #0f172a;
      --muted-foreground: #475569;
      --border: #cbd5e1;
      --card-border: #e2e8f0;
      --placeholder: #94a3b8;
      --primary: #2563eb;
      --primary-foreground: #ffffff;
      --secondary: #e2e8f0;
      --secondary-foreground: #1e293b;
      --link: #2563eb;
      --error: #dc2626;
      --warning: #d97706;
      --success: #16a34a;
      --chart-1: #0284c7;
      --chart-2: #0d9488;
      --chart-3: #ea580c;
      --chart-4: #7c3aed;
      color-scheme: light;
    }
    :root[data-theme="dark"] {
      --background: #0b1120;
      --card: #111827;
      --foreground: #f1f5f9;
      --muted-foreground: #94a3b8;
      --border: #334155;
      --card-border: #1e293b;
      --placeholder: #64748b;
      --primary: #3b82f6;
      --primary-foreground: #ffffff;
      --secondary: #1e293b;
      --secondary-foreground: #e2e8f0;
      --link: #60a5fa;
      --error: #f87171;
      --warning: #fbbf24;
      --success: #4ade80;
      --chart-1: #38bdf8;
      --chart-2: #2dd4bf;
      --chart-3: #fb923c;
      --chart-4: #a78bfa;
      color-scheme: dark;
    }
`;

const themeInitScript = `  <script>
    (function () {
      try {
        var saved = localStorage.getItem("edfwb_theme");
        var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      } catch (e) {}
    })();
  </script>`;

const themeToggleButton = `          <button
            id="themeToggleBtn"
            type="button"
            onclick="toggleTheme()"
            title="切換深色／淺色主題"
            aria-label="切換深色／淺色主題"
            class="shrink-0 px-2.5 py-2 text-xs font-semibold rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] active:scale-95 transition"
          >
            🌙
          </button>`;

const themeToggleJs = `
// ==================== THEME TOGGLE (GitHub Pages Standalone) ====================
function syncThemeButton() {
  const btn = document.getElementById("themeToggleBtn");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "☀️" : "🌙";
  btn.title = isDark ? "切換為淺色模式" : "切換為深色模式";
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("edfwb_theme", next); } catch (e) {}
  syncThemeButton();
}
syncThemeButton();
`;

let out = src;

// 1. Replace internal Tailwind dev script with public Tailwind CDN + meta tags + early theme init
const oldTailwind = `  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>`;
if (!out.includes(oldTailwind)) {
  throw new Error("Could not find Tailwind script tag in artifact");
}
out = out.replace(
  oldTailwind,
  `${metaAndFavicon}\n${themeInitScript}\n  <script src="https://cdn.tailwindcss.com"></script>`
);

// 2. Inject :root light/dark CSS variables at top of <style>
const oldStyleOpen = `  <style>\n    * { box-sizing: border-box; }`;
if (!out.includes(oldStyleOpen)) {
  throw new Error("Could not find <style> opening block");
}
out = out.replace(oldStyleOpen, `  <style>\n${themeCss}    * { box-sizing: border-box; }`);

// 3. Inject theme toggle button in header search row
const searchBlockEnd = `            <button id="clearGlobalSearch" class="hidden absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] px-1" title="清除">✕</button>\n          </div>\n        </div>`;
if (!out.includes(searchBlockEnd)) {
  throw new Error("Could not find search block end");
}
out = out.replace(
  searchBlockEnd,
  `            <button id="clearGlobalSearch" class="hidden absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] px-1" title="清除">✕</button>\n          </div>\n${themeToggleButton}\n        </div>`
);

// 4. Append theme toggle JS before closing </script>
const lastScriptClose = out.lastIndexOf("</script>");
if (lastScriptClose === -1) {
  throw new Error("Could not find closing </script>");
}
out = out.slice(0, lastScriptClose) + themeToggleJs + "\n" + out.slice(lastScriptClose);

fs.writeFileSync(OUT_PATH, out, "utf8");
console.log("Built standalone GitHub Pages index.html:", OUT_PATH, "bytes:", out.length);
