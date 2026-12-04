// Highlights /keelokit:<skill> wherever it appears in a sentence.
export const cmd = (s: string) => s.replace(/\/keelokit(:([a-z][a-z-]*[a-z]))?/g, (_m: string, _c: string, name?: string) =>
  `<span class="cmd"><span class="cmd-ns">/keelokit</span>${name ? `:<span class="cmd-name">${name}</span>` : ''}</span>`);
// Real output formats of verify, doctor and the guard (Keelokit 0.5.0's template/scripts/verify.sh,
// .keelokit/bin/doctor.py and guard.py); verify runs with an API and a web app, the doctor lines
// are an example project. Check them against the template when a release changes those scripts.
export type Line = [cls: string, text: string];
export const VERIFY: Line[] = [
  ['cmdline', 'pnpm verify --all'], ['step', '▶ Up to date with origin/main (GIT-1)'],
  ['step', '▶ Secret scan (gitleaks)'], ['step', '▶ Prisma client'], ['step', '▶ Format'],
  ['step', '▶ Lint'], ['step', '▶ Typecheck'], ['step', '▶ Harness doctor'],
  ['ok', '  ✔ harness healthy'], ['step', '▶ Unit tests'],
  ['step', '▶ Throwaway PostgreSQL (migrated, seeded)'], ['step', '▶ Integration tests (real PostgreSQL)'],
  ['step', '▶ Build'], ['step', '▶ End-to-end journeys'],
  ['step', '▶ End-to-end on the real stack (./apps/web)'], ['step', '▶ Dependency audit'],
  ['ok', '✔ verify passed'],
];
export const DOCTOR: Line[] = [
  ['cmdline', 'pnpm doctor'], ['', 'Keelokit doctor'],
  ['', '  Gates: intake ✓ → product ✓ → stack ✓ → skeleton ✓ → backlog ✓'],
  ['', '  Rules: 34 · Context gaps: 2 (0 blocking)'],
  ['', '  Invariants: 6 · Critical areas: 1 · Escapes logged: 2'],
  ['', '  Backlog: 4/11 done · next: AUTH-005, PAY-001'],
  ['warn', '  warn  exception for UI-1 until 2026-12-01: map SDK needs a literal colour'],
  ['err', "  ERROR rule QA-1: CI job 'unit' has continue-on-error"],
];
export const GUARD: Line[] = [
  ['agentline', 'git commit -m "wip" --no-verify'], ['err', 'Blocked by Keelokit — QA-2: never bypass git hooks'],
  ['', ' '],
  ['agentline', 'echo "API_KEY=…" > apps/api/.env'],
  ['err', "Blocked by Keelokit — SEC-2: don't write .env files from the shell;"],
  ['err', 'edit .env.example, real values go in the secret store'],
];

// An example of .keelokit/bin/run-local.sh (Keelokit 0.9.0) on a Mac that is missing the JDK, with a
// phone over USB and the app already installed. Check it against the script when it changes.
export const LOCAL: Line[] = [
  ['cmdline', 'pnpm run:local android'],
  ['step', '▶ Diagnosis'], ['ok', '  ✓ Node v22.12.0'], ['ok', '  ✓ pnpm 10.33.0'], ['ok', '  ✓ Docker running'],
  ['warn', '  ! JDK 17'],
  ['step', '▶ I am going to install/configure:'], ['', '    JDK 17 (brew install --cask zulu@17)   [y/N] y'],
  ['step', '▶ Database and API'], ['ok', '  ✓ database on port 5432'], ['ok', '  ✓ API on port 3000 (log: .local-dev/logs/api.log)'],
  ['step', '▶ Android: Galaxy S20 (USB)'], ['ok', '  ✓ already installed, nothing native changed: no rebuild'],
  ['ok', '  ✓ Metro running, app opened'],
];

// The file tree is written with box-drawing prefixes for readability; the page draws it with CSS
// (indent guides), because many monospace fonts lack those glyphs and stretch the lines.
export const treeRows = (rows: string[][]) =>
  rows.map(([path, note]) => {
    const prefix = path.match(/^[│├└─\s]*/)![0];
    return { name: path.slice(prefix.length), note, depth: Math.round(prefix.length / 3) };
  });
// `ledger.py show` for a story a swarm helped build (Keelokit 0.17.0's .keelokit/bin/ledger.py, `card()`):
// an example project, one delivery already on the trunk and one sailing in an open Harbor convoy.
export const LEDGER_SHOW: Record<'en' | 'es', Line[]> = {
  en: [
    ['cmdline', 'python3 .keelokit/bin/ledger.py show PAY-012'],
    ['', 'PAY-012 — Refunds keep the order total'],
    ['', 'state: in-progress since 2026-11-19 (exact)'],
    ['', 'swarm deliveries:'],
    ['ok', '  t-8f2c · on-trunk · by tomas'],
    ['warn', '  t-91aa · in-progress · swarm/t-91aa@4c1d2e9 · convoy 8 · by lucia'],
    ['', 'file: backlog/stories/PAY-012-refunds.md'],
    ['', 'commits:'],
    ['step', '  3f9a1c2 2026-11-19 merge on trunk: Convoy 7: PAY-012 refund rule'],
    ['step', '    swarm: t-8f2c · tomas'],
  ],
  es: [
    ['cmdline', 'python3 .keelokit/bin/ledger.py show PAY-012'],
    ['', 'PAY-012 — Los reembolsos mantienen el total del pedido'],
    ['', 'estado: en curso desde 2026-11-19 (exacta)'],
    ['', 'entregas del enjambre:'],
    ['ok', '  t-8f2c · en trunk · de tomas'],
    ['warn', '  t-91aa · en curso · swarm/t-91aa@4c1d2e9 · convoy 8 · de lucia'],
    ['', 'archivo: backlog/stories/PAY-012-reembolsos.md'],
    ['', 'commits:'],
    ['step', '  3f9a1c2 2026-11-19 merge en trunk: Convoy 7: PAY-012 regla de reembolso'],
    ['step', '    swarm: t-8f2c · tomas'],
  ],
};
