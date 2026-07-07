const fs = require("fs");
const path = require("path");

const outDir = path.join(process.cwd(), "outputs", "rox-portfolio-static", "images", "generated");
fs.mkdirSync(outDir, { recursive: true });

const projects = [
  ["paint-rush", "Paint Rush", ["#35f3ff", "#2275ff", "#8a5cff"]],
  ["ability-combat-system", "Ability Combat", ["#4cf5ff", "#2262ff", "#9b5cff"]],
  ["rpg-system", "RPG System", ["#8a5cff", "#2275ff", "#35f3ff"]],
  ["rng-game", "RNG Game", ["#35f3ff", "#2c7dff", "#c65cff"]],
  ["inventory-system", "Inventory", ["#5ee7ff", "#2275ff", "#0f172a"]],
  ["ui-framework", "UI Framework", ["#2275ff", "#35f3ff", "#f7fbff"]],
  ["vfx-showcase", "VFX Showcase", ["#8a5cff", "#2275ff", "#35f3ff"]],
  ["advanced-ability-effects", "Ability Effects", ["#35f3ff", "#2275ff", "#8a5cff"]]
];

function panelBars(seed, colors) {
  const rows = Array.from({ length: 5 }, (_, i) => {
    const y = 118 + i * 42;
    const w = 130 + ((seed * 31 + i * 47) % 180);
    const color = i % 2 ? colors[0] : "rgba(255,255,255,.32)";
    return `<rect x="60" y="${y}" width="${w}" height="12" rx="6" fill="${color}" opacity=".85"/>`;
  }).join("");
  return `${rows}<rect x="60" y="72" width="172" height="22" rx="11" fill="rgba(255,255,255,.78)"/>`;
}

function uiCards(seed, colors) {
  return Array.from({ length: 6 }, (_, i) => {
    const x = 52 + (i % 3) * 174;
    const y = 90 + Math.floor(i / 3) * 126;
    const hue = colors[i % colors.length];
    return `<rect x="${x}" y="${y}" width="138" height="88" rx="14" fill="rgba(7,12,22,.62)" stroke="${hue}" stroke-opacity=".55"/>
      <circle cx="${x + 30}" cy="${y + 30}" r="13" fill="${hue}" opacity=".8"/>
      <rect x="${x + 56}" y="${y + 24}" width="58" height="9" rx="4.5" fill="rgba(255,255,255,.74)"/>
      <rect x="${x + 24}" y="${y + 62}" width="86" height="8" rx="4" fill="rgba(255,255,255,.22)"/>`;
  }).join("");
}

function vfxBursts(seed, colors) {
  return Array.from({ length: 8 }, (_, i) => {
    const cx = 80 + ((seed * 71 + i * 101) % 480);
    const cy = 82 + ((seed * 53 + i * 83) % 260);
    const r = 18 + ((seed + i * 9) % 44);
    const color = colors[i % colors.length];
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity=".2"/>
      <circle cx="${cx}" cy="${cy}" r="${Math.max(6, r / 3)}" fill="${color}" opacity=".8"/>`;
  }).join("");
}

function svg(project, variant) {
  const [slug, title, colors] = project;
  const [a, b, c] = colors;
  const seed = slug.length + variant * 17;
  const scene = variant === 1 ? panelBars(seed, colors) : variant === 2 ? uiCards(seed, colors) : vfxBursts(seed, colors);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#05070d"/><stop offset=".45" stop-color="#0c1220"/><stop offset="1" stop-color="#020308"/>
      </linearGradient>
      <radialGradient id="glow" cx=".68" cy=".28" r=".7"><stop offset="0" stop-color="${a}" stop-opacity=".42"/><stop offset=".55" stop-color="${b}" stop-opacity=".12"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="20"/></filter>
    </defs>
    <rect width="1280" height="720" fill="url(#bg)"/>
    <rect width="1280" height="720" fill="url(#glow)"/>
    <g opacity=".16">${Array.from({ length: 18 }, (_, i) => `<path d="M0 ${i * 46}H1280" stroke="#fff"/><path d="M${i * 76} 0V720" stroke="#fff"/>`).join("")}</g>
    <rect x="56" y="54" width="1168" height="612" rx="28" fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.16)"/>
    <rect x="84" y="86" width="280" height="46" rx="23" fill="rgba(255,255,255,.09)" stroke="${a}" stroke-opacity=".45"/>
    <text x="112" y="116" fill="#f7fbff" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="800">${title}</text>
    <text x="1010" y="116" fill="${a}" font-family="Inter, Arial, sans-serif" font-size="19" font-weight="800">RoX LAB ${variant}</text>
    <g transform="translate(330 166) scale(1.08)">${scene}</g>
    <rect x="86" y="560" width="410" height="58" rx="18" fill="rgba(0,0,0,.28)" stroke="${a}" stroke-opacity=".35"/>
    <rect x="112" y="581" width="170" height="14" rx="7" fill="${a}" opacity=".78"/>
    <rect x="302" y="581" width="118" height="14" rx="7" fill="rgba(255,255,255,.34)"/>
    <circle cx="1078" cy="564" r="54" fill="${a}" opacity=".18" filter="url(#blur)"/>
    <circle cx="1078" cy="564" r="36" fill="none" stroke="${a}" stroke-width="3" opacity=".78"/>
    <path d="M1054 564h48M1078 540v48" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".86"/>
  </svg>`;
}

for (const project of projects) {
  for (let variant = 1; variant <= 3; variant += 1) {
    const file = path.join(outDir, `${project[0]}-${variant}.svg`);
    fs.writeFileSync(file, svg(project, variant), "utf8");
    console.log(file);
  }
}
