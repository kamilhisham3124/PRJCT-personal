export interface OfficialEntity {
  id: string;
  label: string;
  href: string;
}

interface EntityRule {
  pattern: RegExp;
  entity: OfficialEntity;
}

const ENTITIES = {
  clovion: { id: "clovion", label: "Clovion Tech Solutions", href: "https://www.clovion.org/" },
  pantech: { id: "pantech", label: "Pantech eLearning", href: "https://pantechelearning.com/" },
  annaUniv: { id: "anna-university", label: "Anna University Chennai", href: "https://www.annauniv.edu/" },
  // Direct link times out as of 2026-12-01 audit. Archive link used to preserve verifiability.
  petEngg: { id: "pet-engineering", label: "PET Engineering College", href: "https://web.archive.org/web/2024*/https://www.petengg.ac.in/" },
  python: { id: "python", label: "Python", href: "https://www.python.org/" },
  drf: { id: "drf", label: "Django REST Framework", href: "https://www.django-rest-framework.org/" },
  django: { id: "django", label: "Django", href: "https://www.djangoproject.com/" },
  postgres: { id: "postgres", label: "PostgreSQL", href: "https://www.postgresql.org/" },
  mysql: { id: "mysql", label: "MySQL", href: "https://www.mysql.com/" },
  sqlite: { id: "sqlite", label: "SQLite", href: "https://www.sqlite.org/" },
  nextjs: { id: "nextjs", label: "Next.js", href: "https://nextjs.org/" },
  react: { id: "react", label: "React", href: "https://react.dev/" },
  typescript: { id: "typescript", label: "TypeScript", href: "https://www.typescriptlang.org/" },
  javascript: { id: "javascript", label: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  html: { id: "html", label: "HTML", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  css: { id: "css", label: "CSS", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  docker: { id: "docker", label: "Docker", href: "https://www.docker.com/" },
  redis: { id: "redis", label: "Redis", href: "https://redis.io/" },
  supabase: { id: "supabase", label: "Supabase", href: "https://supabase.com/" },
  vercel: { id: "vercel", label: "Vercel", href: "https://vercel.com/" },
  git: { id: "git", label: "Git", href: "https://git-scm.com/" },
  postman: { id: "postman", label: "Postman", href: "https://www.postman.com/" },
  zustand: { id: "zustand", label: "Zustand", href: "https://zustand.docs.pmnd.rs/" },
  zod: { id: "zod", label: "Zod", href: "https://zod.dev/" },
} as const satisfies Record<string, OfficialEntity>;

const ENTITY_RULES: readonly EntityRule[] = [
  { pattern: /\bClovion Tech Solutions Pvt\. Ltd\./g, entity: ENTITIES.clovion },
  { pattern: /\bClovion Tech Solutions\b/g, entity: ENTITIES.clovion },
  { pattern: /\bPantech eLearning\b/g, entity: ENTITIES.pantech },
  { pattern: /\bAnna University,?\s*Chennai\b/g, entity: ENTITIES.annaUniv },
  { pattern: /\bPET Engineering College\b/g, entity: ENTITIES.petEngg },
  { pattern: /\bDjango REST Framework \(DRF\)/g, entity: ENTITIES.drf },
  { pattern: /\bDjango REST Framework\b/g, entity: ENTITIES.drf },
  { pattern: /\bDjango REST\b/g, entity: ENTITIES.drf },
  { pattern: /\bDRF\b/g, entity: ENTITIES.drf },
  { pattern: /\bDjango(?:\s+(?:MVC|ORM|\d+\.x))?\b/g, entity: ENTITIES.django },
  { pattern: /\bPython(?:\s+\d+\.\d+)?\b/g, entity: ENTITIES.python },
  { pattern: /\bPostgreSQL\b/g, entity: ENTITIES.postgres },
  { pattern: /\bMySQL\b/g, entity: ENTITIES.mysql },
  { pattern: /\bSQLite\b/g, entity: ENTITIES.sqlite },
  { pattern: /\bNext\.js(?:\s+\d+)?\b/g, entity: ENTITIES.nextjs },
  { pattern: /\bReact(?:\s+\d+)?\b/g, entity: ENTITIES.react },
  { pattern: /\bTypeScript\b/g, entity: ENTITIES.typescript },
  { pattern: /\bJavaScript\b/g, entity: ENTITIES.javascript },
  { pattern: /\bHTML\b/g, entity: ENTITIES.html },
  { pattern: /\bCSS\b/g, entity: ENTITIES.css },
  { pattern: /\bDocker\b/g, entity: ENTITIES.docker },
  { pattern: /\bRedis\b/g, entity: ENTITIES.redis },
  { pattern: /\bSupabase\b/g, entity: ENTITIES.supabase },
  { pattern: /\bVercel\b/g, entity: ENTITIES.vercel },
  { pattern: /\bGit\b/g, entity: ENTITIES.git },
  { pattern: /\bPostman\b/g, entity: ENTITIES.postman },
  { pattern: /\bZustand\b/g, entity: ENTITIES.zustand },
  { pattern: /\bZod\b/g, entity: ENTITIES.zod },
];

export interface TextSegment {
  text: string;
  entity?: OfficialEntity;
}

export function resolveBadgeEntity(label: string): OfficialEntity | null {
  const n = label.trim().toLowerCase();
  if (n === "python") return ENTITIES.python;
  if (n.startsWith("django rest") || n.includes("(drf)")) return ENTITIES.drf;
  if (n === "django") return ENTITIES.django;
  if (n === "postgresql") return ENTITIES.postgres;
  if (n === "mysql") return ENTITIES.mysql;
  if (n === "sqlite") return ENTITIES.sqlite;
  if (n.startsWith("next.js")) return ENTITIES.nextjs;
  if (n === "typescript") return ENTITIES.typescript;
  if (n === "javascript") return ENTITIES.javascript;
  if (n === "html") return ENTITIES.html;
  if (n === "css") return ENTITIES.css;
  if (n === "docker") return ENTITIES.docker;
  if (n === "redis") return ENTITIES.redis;
  if (n === "supabase") return ENTITIES.supabase;
  if (n === "vercel") return ENTITIES.vercel;
  if (n === "git" || n === "git version control") return ENTITIES.git;
  if (n.startsWith("postman")) return ENTITIES.postman;
  return null;
}

export function tokenizeEntityText(input: string): TextSegment[] {
  const matches: Array<{ start: number; end: number; entity: OfficialEntity }> = [];
  for (const rule of ENTITY_RULES) {
    rule.pattern.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.pattern.exec(input)) !== null) {
      const start = m.index;
      const end = start + m[0].length;
      const overlaps = matches.some((ex) => start < ex.end && end > ex.start);
      if (!overlaps) matches.push({ start, end, entity: rule.entity });
    }
  }
  matches.sort((a, b) => a.start - b.start);
  const out: TextSegment[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start > cursor) out.push({ text: input.slice(cursor, m.start) });
    out.push({ text: input.slice(m.start, m.end), entity: m.entity });
    cursor = m.end;
  }
  if (cursor < input.length) out.push({ text: input.slice(cursor) });
  return out;
}
