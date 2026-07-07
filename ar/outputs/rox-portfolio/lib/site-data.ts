import {
  Blocks,
  Bot,
  Clapperboard,
  Code2,
  Cpu,
  Gamepad2,
  Layers3,
  Paintbrush,
  Sparkles,
  Users
} from "lucide-react";

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" }
];

export const skills = [
  { name: "Roblox Lua", level: 94, icon: Code2 },
  { name: "Scripting", level: 96, icon: Bot },
  { name: "Game Design", level: 91, icon: Gamepad2 },
  { name: "UI Design", level: 88, icon: Paintbrush },
  { name: "Building", level: 84, icon: Blocks },
  { name: "Systems Design", level: 93, icon: Layers3 },
  { name: "Optimization", level: 89, icon: Cpu },
  { name: "Video Editing", level: 82, icon: Clapperboard },
  { name: "Problem Solving", level: 97, icon: Sparkles },
  { name: "Team Collaboration", level: 90, icon: Users }
];

export const projects = [
  {
    slug: "paint-rush",
    title: "Paint Rush",
    category: "Arcade Multiplayer",
    summary: "A fast, vivid territory-control concept with responsive painting, round logic, and reward loops.",
    color: "from-cyan-400 via-blue-500 to-violet-500",
    features: ["Round-based territory system", "Fluid team scoring", "Polished lobby flow", "Mobile-ready input"],
    technologies: ["Roblox Lua", "CollectionService", "TweenService", "DataStore"],
    process: "Built around quick readability, reliable server authority, and high-energy feedback loops.",
    challenges: "Kept paint-state replication efficient while preserving an instant-feeling client response.",
    future: "Seasonal maps, cosmetics, quests, and ranked party matchmaking."
  },
  {
    slug: "ability-combat-system",
    title: "Ability Combat System",
    category: "Combat Framework",
    summary: "A modular combat stack for cooldowns, hit validation, camera impact, status effects, and combos.",
    color: "from-blue-400 via-sky-500 to-cyan-300",
    features: ["Server-authoritative hits", "Cooldown manager", "Combo windows", "Reusable ability modules"],
    technologies: ["Roblox Lua", "RemoteEvents", "Raycasting", "ModuleScripts"],
    process: "Designed abilities as independent modules with shared timing, targeting, and replication patterns.",
    challenges: "Balanced responsive local effects with anti-exploit server verification.",
    future: "Ability editor, replayable hit logs, and PvP analytics."
  },
  {
    slug: "rpg-system",
    title: "RPG System",
    category: "Progression Design",
    summary: "Questing, leveling, inventory, enemy scaling, and reward systems built for long-term play.",
    color: "from-violet-400 via-blue-500 to-cyan-400",
    features: ["XP and level curves", "Quest tracker", "NPC interaction", "Loot tables"],
    technologies: ["Roblox Lua", "ProfileService", "Pathfinding", "UI Components"],
    process: "Mapped the core loop first, then created reusable systems that can scale across zones.",
    challenges: "Designed data structures that stay readable while supporting expansion.",
    future: "Dungeon modifiers, guild systems, and crafting progression."
  },
  {
    slug: "rng-game",
    title: "RNG Game",
    category: "Collection Loop",
    summary: "A high-retention collection experience with rarity reveals, inventory sorting, and upgrades.",
    color: "from-cyan-300 via-blue-600 to-purple-500",
    features: ["Weighted rolls", "Rarity effects", "Collection index", "Upgrade economy"],
    technologies: ["Roblox Lua", "DataStore", "UI Animation", "Sound Design"],
    process: "Focused on anticipation, reveal polish, and clear progression feedback.",
    challenges: "Prevented reward fatigue by varying pacing, effects, and milestones.",
    future: "Trading, limited-time drops, and clan leaderboards."
  },
  {
    slug: "inventory-system",
    title: "Inventory System",
    category: "Reusable Tooling",
    summary: "A clean inventory architecture for stacking, equipping, filtering, searching, and saving items.",
    color: "from-sky-300 via-cyan-500 to-blue-700",
    features: ["Item definitions", "Stack handling", "Equip slots", "Search and filters"],
    technologies: ["Roblox Lua", "Roact-style UI", "ProfileService", "Signals"],
    process: "Separated item data, player state, and presentation for easy reuse across games.",
    challenges: "Kept UI state synchronized with server updates without jarring visual jumps.",
    future: "Drag-and-drop layouts, loadouts, and item comparison."
  },
  {
    slug: "ui-framework",
    title: "UI Framework",
    category: "Interface System",
    summary: "A polished UI kit with animated panels, reusable controls, modal flows, and responsive scaling.",
    color: "from-blue-500 via-cyan-400 to-slate-100",
    features: ["Responsive scaling", "Reusable panels", "Animated modals", "Input states"],
    technologies: ["Roblox Lua", "TweenService", "UIGridLayout", "Design Tokens"],
    process: "Built from consistent spacing, states, typography, and motion primitives.",
    challenges: "Made interfaces feel premium across desktop, tablet, and phone layouts.",
    future: "Theme editor, accessibility presets, and localization tools."
  },
  {
    slug: "vfx-showcase",
    title: "VFX Showcase",
    category: "Visual Effects",
    summary: "A library of impact flashes, trails, shockwaves, particles, and cinematic ability moments.",
    color: "from-purple-400 via-blue-500 to-cyan-300",
    features: ["Particle bursts", "Beam effects", "Camera shake", "Impact timing"],
    technologies: ["ParticleEmitters", "Beams", "TweenService", "Lighting"],
    process: "Layered timing, color, scale, and camera feedback for effects with readable silhouettes.",
    challenges: "Maintained visual punch without overwhelming gameplay clarity.",
    future: "Elemental effect packs and per-device quality scaling."
  },
  {
    slug: "advanced-ability-effects",
    title: "Advanced Ability Effects",
    category: "Cinematic Abilities",
    summary: "High-impact ability visuals with charging, release, hit confirms, and environmental feedback.",
    color: "from-cyan-200 via-blue-500 to-violet-600",
    features: ["Charge states", "Projectile trails", "Area indicators", "Hit feedback"],
    technologies: ["Roblox Lua", "Particles", "Raycasting", "Camera FX"],
    process: "Created each ability as a readable sequence: anticipation, action, impact, and recovery.",
    challenges: "Synced effects across network conditions while keeping gameplay timing consistent.",
    future: "Boss attacks, cinematic ultimates, and ability skin variants."
  }
];

export const services = [
  "Roblox Development",
  "Scripting",
  "Game Design",
  "UI",
  "Building",
  "Video Editing",
  "Consultation"
];

export const stats = [
  { label: "Projects Completed", value: 24 },
  { label: "Systems Built", value: 68 },
  { label: "Happy Clients", value: 17 },
  { label: "Years Learning", value: 5 }
];

export const testimonials = [
  {
    quote: "RoX translated a rough idea into a polished, playable system with clean communication and strong game feel.",
    name: "Studio Client",
    role: "Roblox Founder"
  },
  {
    quote: "The scripting quality, UI polish, and attention to performance made the whole project feel more professional.",
    name: "Creative Lead",
    role: "Indie Team"
  },
  {
    quote: "Reliable, inventive, and detail-driven. RoX thinks like a designer and builds like an engineer.",
    name: "Project Partner",
    role: "Game Designer"
  }
];
