// The copy of the home page. Keelokit is the base: the complete engineering process, from an idea to a
// product in production. Harbor and Swarm take that process to more sessions and more people.
// Marks: `code` and **bold** (see lib/rich.ts).
import { keelokit } from './keelokit';

export const home = {
  en: {
    title: 'Keelokit · from idea to production, with real software engineering, for Claude Code',
    description:
      'Keelokit gives your coding agents a complete software engineering process: from a concept to a PRD and a backlog, every story built, tested and attacked by separate agents, bug bashes and security reviews, and production ready to operate. Harbor and Swarm take it to many sessions and to your whole team. By Leopoldo Simini.',
    ogAlt: 'The Keelokit icon, a hydrofoil board flying over the water, next to the name Keelokit.',
    hero: {
      eyebrow: 'Open source · for Claude Code',
      title: ['From idea to production.', 'Engineered, not improvised.'],
      lead: 'Keelokit gives your coding agents a complete software engineering process: it turns a concept into a PRD and a backlog, builds every story with separate agents that test, review and try to break it, checks quality and security, and takes the product to production ready to operate.',
      lead2: 'Harbor and Swarm take the same process further: to many sessions of yours, and to your whole team.',
      doors: [
        ['Start here', 'Install Keelokit', 'From scratch or on the repo you have.'],
        ['Six stages', 'See the process', 'What happens, and what you get.'],
      ] as [string, string, string][],
      shot: 'The Keelokit dashboard of a sample project: the stages as a stepper, the next step with its command, and the decisions waiting for a person.',
      cap: 'the dashboard of a sample project',
    },
    process: {
      eyebrow: 'Keelokit · the process',
      title: 'Six stages, from a concept to a product people use.',
      lead: 'Each stage leaves something you can read in your repo. You choose how much to step in: stage by stage, or automatic, stopping only where a person is needed: questions only you can answer, the PRD, accounts, production, money, legal.',
      leaves: 'You get',
      stages: [
        { name: 'Idea', text: 'An interview that reads what you already have and asks only what is missing, then a short PRD you approve. What nobody knows yet is written down as an open question, not guessed.', leaves: 'Product context · a short PRD · the stack', cmds: '`project-new` · `plan-intake`' },
        { name: 'Plan', text: 'A generated skeleton with CI and checks, green before the first feature. Then epics and stories with acceptance scenarios and the rules they must keep, in waves so parallel work never touches the same files.', leaves: 'A monorepo with CI · a backlog in waves', cmds: '`project-new` · `plan-backlog`' },
        { name: 'Build', text: 'Every story goes through four agents: one writes the acceptance tests first, one makes them pass, one reviews the diff cold, one tries to break it. Money, permissions and quotas always get the full process.', leaves: 'Code on `main` with tests that prove what matters', cmds: '`build-story`' },
        { name: 'Check', text: 'Bug bashes across data, API, UX, accessibility, i18n and security, where every bug that got through leaves a check for its whole class. A security and privacy review maps personal data, each market’s law and the threats.', leaves: 'Findings with decisions · a check per class of bug', cmds: '`check-bugbash` · `check-security` · `check-health`' },
        { name: 'Ship', text: 'Staging and production, guided for people who have never deployed, each step verified. A version with release notes, and production only after a person approves it in GitHub.', leaves: 'Environments · a `vX.Y.Z` release', cmds: '`ship-setup` · `ship-release`' },
        { name: 'Operate', text: 'Ready to run from day one: error reports in Sentry, JSON logs with a request id, a `/health` endpoint, database backups. A live dashboard says where the project is and what waits for you.', leaves: 'Knowing what broke, and where', cmds: '`project-dashboard` · `project-report`' },
      ],
      start: ['Start where you are.', 'From an empty folder with `/keelokit:project-new`, or on a repo you already have with `/keelokit:project-adopt`: it maps the checks your repo already has to the rules, and lists the rest as dated exceptions.'],
      more: 'Keelokit, in plain words',
      tech: 'How it’s built',
    },
    keel: {
      eyebrow: 'The keel',
      title: 'What keeps it steady is under the surface.',
      lead: 'Agents write code fast. Without a process they also close stories with bugs nobody wrote down. These are the ideas the whole process stands on.',
      items: [
        ['Every rule has a check', 'A rule that lives only in a prompt is a wish. Each one points to a test, a lint rule, a git hook or a CI job, and `doctor` tells you when a rule has lost its check.'],
        ['Who builds is not who says it’s done', 'The agent that writes the code never approves it. A verifier, a reviewer and a breaker do, each one reading it cold.'],
        ['Bugs come in classes', 'What must always hold (totals add up, a notice goes out once, a limit holds with two requests at once) becomes an invariant, proven with property, concurrency and replay tests.'],
        ['The truth comes from git', 'The ledger reads each story’s state from git, not from an agent’s memory: defined, in progress, on `main`, in which version, and why it ended up that way.'],
      ] as [string, string][],
      person: 'And a person where it matters: the PRD, accounts, production, money and legal always wait for your yes.',
    },
    family: {
      eyebrow: 'One process, three scales',
      title: 'Start with one session. Grow to a whole team.',
      lead: 'Keelokit is the base. Harbor and Swarm don’t replace it: they take the same process to more sessions and to more people.',
      when: 'When',
      cards: [
        { name: 'Keelokit', scale: 'One session', tag: 'The complete engineering process.', when: 'You are starting a project, or you want your agents to work with method, from the idea to production.', go: 'Keelokit, in plain words', art: 'A small sailboat' },
        { name: 'Keelokit Harbor', scale: 'Many sessions of yours', tag: 'Many sessions, one `main`.', when: 'You run sessions in parallel, in Claude Desktop, the CLI and the cloud, across accounts, and their work collides on the way to `main`. Harbor gathers the sealed branches in a convoy, verifies it once and lands it in one push.', go: 'Keelokit Harbor, in plain words', art: 'A convoy: three cargo ships and small vessels sailing together' },
        { name: 'Keelokit Swarm', scale: 'Your whole team', tag: 'Your team’s agents, one backlog.', when: 'Several people, each with their own agent (Claude Code or Codex) and their own account, share the work. Someone asks for help, a teammate’s agent takes the task and returns a branch, with a record of who did it.', go: 'Keelokit Swarm', beta: 'Request beta access', art: 'A flotilla of small boats from different crews heading the same way' },
      ],
    },
    fit: {
      eyebrow: 'How they fit',
      title: 'Swarm shares the work out. Keelokit builds it. Harbor brings it together.',
      steps: [
        ['Swarm', 'shares it out', 'A job becomes self-contained tasks. A teammate’s agent takes each one, on its own account.'],
        ['Keelokit', 'builds it', 'Each task is a story: tests first, a cold review, a breaker. It ends on its own branch, verified.'],
        ['Harbor', 'brings it together', 'Sealed branches sail in a convoy, verified once as a whole.'],
        ['main', 'one push', 'The work lands together. The ledger records who did what, with which agent, in which convoy.'],
      ] as [string, string, string][],
      alone: 'Each one also works on its own: Keelokit by itself; Harbor on a Keelokit project; Swarm with any repo, and with Keelokit each delivery lands in the story it belongs to.',
      term: 'An example: what the ledger says about one story',
    },
    which: {
      eyebrow: 'Which one do I need?',
      title: 'It depends on how many sessions, and how many people.',
      rows: [
        ['k', 'One person, one session at a time. A new project, a first MVP, or a repo you want to put in order.', 'Keelokit'],
        ['h', 'Many sessions in parallel, in Claude Desktop, the CLI and the cloud, on one or several accounts, whose work has to reach `main` together and in order.', 'Keelokit + Harbor'],
        ['s', 'A team where each person has their own agent and their own account, sharing one backlog.', 'Keelokit + Swarm'],
        ['a', 'A team that also runs many sessions at once and lands their work in releases.', 'All three'],
      ] as [string, string, string][],
    },
    proof: {
      eyebrow: 'Built in the open',
      title: 'Proven where it can be, honest where it can’t.',
      items: [
        ['Keelokit builds Keelokit', 'The plugin runs on its own harness: its backlog, its doctor in CI, its guard in every session.'],
        ['More tests than code', 'The guard, the doctor and the ledger have more lines of tests than of code, and every release says what changed and why.'],
        ['200 agents, no task taken twice', 'Swarm’s load test: every claim ends in success or “already claimed”; no task lost.'],
        ['13 seconds', 'Harbor: from a message sent on another Claude account to its dispatcher acting on it, with no server in between.'],
      ] as [string, string][],
      honest: 'What isn’t proven yet is written down too, in each project’s README: the untested paths, the known limits.',
    },
    why: {
      title: keelokit.en.note.title,
      body: [
        keelokit.en.note.body[0],
        `${keelokit.en.note.body[1]} Harbor came out of landing all those sessions onto \`main\`; Swarm, out of sharing the work with other people’s agents.`,
      ],
      sign: keelokit.en.note.sign,
    },
    try: {
      eyebrow: 'Try it',
      title: 'Install Keelokit. Add the rest when you need it.',
      k: {
        name: 'Keelokit', text: 'Then run `/keelokit:project-new` in an empty folder, or `/keelokit:project-adopt` in a repo you have. You need Node 22 with pnpm 10, Python 3.11+, uv, Docker and git, on macOS or Linux.',
        download: 'Download the latest version', github: 'Code and license on GitHub',
      },
      h: {
        name: 'Keelokit Harbor',
        text: 'Then `/harbor:adopt` in a Keelokit project (0.12.0 or later). Needs Python 3.11+, git and a remote `origin`.',
        zip: 'Or download harbor-plugin.zip: in Claude, Customize → Plugins → Upload.',
        download: 'Download the latest version', github: 'Code and license on GitHub',
      },
      s: {
        name: 'Keelokit Swarm',
        text: 'A private beta, by invitation. Access is requested on Swarm’s own site.',
        go: 'Request beta access',
      },
    },
  },
  es: {
    title: 'Keelokit · de la idea a producción, con ingeniería de software de verdad, para Claude Code',
    description:
      'Keelokit les da a tus agentes de código un proceso de ingeniería de software completo: de un concepto a un PRD y un backlog, cada historia construida, testeada y atacada por agentes separados, bug bashes y revisiones de seguridad, y producción lista para operar. Harbor y Swarm lo llevan a muchas sesiones y a todo tu equipo. Por Leopoldo Simini.',
    ogAlt: 'El ícono de Keelokit, una tabla con hidrofoil volando sobre el agua, junto al nombre Keelokit.',
    hero: {
      eyebrow: 'Open source · para Claude Code',
      title: ['De la idea a producción.', 'Con ingeniería, no improvisando.'],
      lead: 'Keelokit les da a tus agentes de código un proceso de ingeniería de software completo: convierte un concepto en un PRD y un backlog, construye cada historia con agentes separados que la testean, la revisan e intentan romperla, verifica calidad y seguridad, y lleva el producto a producción listo para operar.',
      lead2: 'Harbor y Swarm llevan el mismo proceso más lejos: a muchas sesiones tuyas y a todo tu equipo.',
      doors: [
        ['Empezá acá', 'Instalar Keelokit', 'Desde cero o sobre el repo que ya tenés.'],
        ['Seis etapas', 'Ver el proceso', 'Qué pasa y qué te queda.'],
      ],
      shot: 'El dashboard de Keelokit de un proyecto de ejemplo: las etapas como pasos, el siguiente paso con su comando y las decisiones que esperan a una persona.',
      cap: 'el dashboard de un proyecto de ejemplo',
    },
    process: {
      eyebrow: 'Keelokit · el proceso',
      title: 'Seis etapas, de un concepto a un producto que la gente usa.',
      lead: 'Cada etapa deja algo que podés leer en tu repo. Vos elegís cuánto intervenir: etapa por etapa, o automático, con paradas solo donde hace falta una persona: preguntas que solo vos podés responder, el PRD, cuentas, producción, plata, temas legales.',
      leaves: 'Te queda',
      stages: [
        { name: 'Idea', text: 'Una entrevista que lee lo que ya tenés y pregunta solo lo que falta, y después un PRD corto que vos aprobás. Lo que nadie sabe todavía queda escrito como pregunta abierta, no adivinado.', leaves: 'Contexto del producto · un PRD corto · el stack', cmds: '`project-new` · `plan-intake`' },
        { name: 'Plan', text: 'Un esqueleto generado con CI y controles, en verde antes de la primera funcionalidad. Después, épicas e historias con escenarios de aceptación y las reglas que tienen que cumplir, en olas para que el trabajo en paralelo nunca toque los mismos archivos.', leaves: 'Un monorepo con CI · un backlog en olas', cmds: '`project-new` · `plan-backlog`' },
        { name: 'Construir', text: 'Cada historia pasa por cuatro agentes: uno escribe primero los tests de aceptación, otro los hace pasar, otro revisa el diff en frío y otro intenta romperla. Plata, permisos y cuotas siempre llevan el proceso completo.', leaves: 'Código en `main` con tests que prueban lo que importa', cmds: '`build-story`' },
        { name: 'Verificar', text: 'Bug bashes de datos, API, UX, accesibilidad, i18n y seguridad, donde cada bug que se escapó deja un chequeo para toda su clase. Una revisión de seguridad y privacidad mapea los datos personales, la ley de cada mercado y las amenazas.', leaves: 'Hallazgos con decisiones · un chequeo por clase de bug', cmds: '`check-bugbash` · `check-security` · `check-health`' },
        { name: 'Lanzar', text: 'Staging y producción, guiados para quien nunca desplegó, cada paso verificado. Una versión con notas de release, y producción solo después de que una persona la apruebe en GitHub.', leaves: 'Ambientes · un release `vX.Y.Z`', cmds: '`ship-setup` · `ship-release`' },
        { name: 'Operar', text: 'Listo para operar desde el primer día: errores en Sentry, logs JSON con id de request, un endpoint `/health`, backups de la base. Un dashboard en vivo dice dónde está el proyecto y qué te espera.', leaves: 'Saber qué se rompió y dónde', cmds: '`project-dashboard` · `project-report`' },
      ],
      start: ['Empezá donde estés.', 'Desde una carpeta vacía con `/keelokit:project-new`, o sobre un repo que ya tenés con `/keelokit:project-adopt`: mapea los chequeos que tu repo ya tiene a las reglas, y lista el resto como excepciones con fecha.'],
      more: 'Keelokit, en palabras simples',
      tech: 'Cómo está hecho',
    },
    keel: {
      eyebrow: 'La quilla',
      title: 'Lo que lo mantiene estable está bajo la superficie.',
      lead: 'Los agentes escriben código rápido. Sin un proceso, también cierran historias con bugs que nadie anotó. Estas son las ideas sobre las que se apoya todo el proceso.',
      items: [
        ['Cada regla tiene un chequeo', 'Una regla que vive solo en un prompt es un deseo. Cada una apunta a un test, una regla de lint, un hook de git o un job de CI, y `doctor` te avisa cuando una regla perdió su chequeo.'],
        ['Quien construye no es quien dice que terminó', 'El agente que escribe el código nunca lo aprueba. Lo hacen un verificador, un revisor y un rompedor, cada uno leyéndolo en frío.'],
        ['Los bugs vienen en clases', 'Lo que siempre tiene que cumplirse (los totales cierran, un aviso sale una sola vez, un límite aguanta dos pedidos a la vez) se vuelve un invariante, probado con tests de propiedades, de concurrencia y de replay.'],
        ['La verdad sale de git', 'El ledger lee el estado de cada historia de git, no de la memoria de un agente: definida, en curso, en `main`, en qué versión, y por qué terminó así.'],
      ],
      person: 'Y una persona donde importa: el PRD, las cuentas, producción, la plata y lo legal siempre esperan tu sí.',
    },
    family: {
      eyebrow: 'Un proceso, tres escalas',
      title: 'Empezá con una sesión. Crecé hasta todo un equipo.',
      lead: 'Keelokit es la base. Harbor y Swarm no lo reemplazan: llevan el mismo proceso a más sesiones y a más personas.',
      when: 'Cuándo',
      cards: [
        { name: 'Keelokit', scale: 'Una sesión', tag: 'El proceso de ingeniería completo.', when: 'Estás arrancando un proyecto, o querés que tus agentes trabajen con método, de la idea a producción.', go: 'Keelokit, en palabras simples', art: 'Un velero chico' },
        { name: 'Keelokit Harbor', scale: 'Muchas sesiones tuyas', tag: 'Muchas sesiones, un solo `main`.', when: 'Corrés sesiones en paralelo, en Claude Desktop, la CLI y la nube, en varias cuentas, y su trabajo choca camino a `main`. Harbor junta las ramas selladas en un convoy, lo verifica una vez y lo sube en un solo push.', go: 'Keelokit Harbor, en palabras simples', art: 'Un convoy: tres cargueros y barcos chicos navegando juntos' },
        { name: 'Keelokit Swarm', scale: 'Todo tu equipo', tag: 'Los agentes de tu equipo, un backlog.', when: 'Varias personas, cada una con su agente (Claude Code o Codex) y su propia cuenta, se reparten el trabajo. Alguien pide ayuda, el agente de un compañero toma la tarea y devuelve una rama, con registro de quién la hizo.', go: 'Keelokit Swarm', beta: 'Pedir acceso a la beta', art: 'Una flotilla de barcos chicos de distintas tripulaciones yendo hacia el mismo lado' },
      ],
    },
    fit: {
      eyebrow: 'Cómo encajan',
      title: 'Swarm reparte el trabajo. Keelokit lo construye. Harbor lo junta.',
      steps: [
        ['Swarm', 'reparte', 'Un trabajo se divide en tareas autocontenidas. El agente de un compañero toma cada una, con su propia cuenta.'],
        ['Keelokit', 'construye', 'Cada tarea es una historia: tests primero, revisión en frío, un rompedor. Termina en su propia rama, verificada.'],
        ['Harbor', 'junta', 'Las ramas selladas navegan en un convoy, verificado una sola vez como conjunto.'],
        ['main', 'un push', 'El trabajo llega junto. El ledger registra quién hizo qué, con qué agente y en qué convoy.'],
      ],
      alone: 'Cada uno también funciona solo: Keelokit por su cuenta; Harbor sobre un proyecto con Keelokit; Swarm con cualquier repo, y con Keelokit cada entrega cae en la historia a la que pertenece.',
      term: 'Un ejemplo: lo que dice el ledger de una historia',
    },
    which: {
      eyebrow: '¿Cuál necesito?',
      title: 'Depende de cuántas sesiones y cuántas personas.',
      rows: [
        ['k', 'Una persona, una sesión a la vez. Un proyecto nuevo, un primer MVP o un repo que querés ordenar.', 'Keelokit'],
        ['h', 'Muchas sesiones en paralelo, en Claude Desktop, la CLI y la nube, en una o varias cuentas, cuyo trabajo tiene que llegar a `main` junto y en orden.', 'Keelokit + Harbor'],
        ['s', 'Un equipo donde cada persona tiene su agente y su propia cuenta, compartiendo un backlog.', 'Keelokit + Swarm'],
        ['a', 'Un equipo que además corre muchas sesiones a la vez y sube su trabajo en releases.', 'Los tres'],
      ],
    },
    proof: {
      eyebrow: 'Hecho a la vista',
      title: 'Probado donde se puede, honesto donde todavía no.',
      items: [
        ['Keelokit se construye con Keelokit', 'El plugin corre sobre su propio harness: su backlog, su doctor en CI, su guard en cada sesión.'],
        ['Más tests que código', 'El guard, el doctor y el ledger tienen más líneas de tests que de código, y cada versión dice qué cambió y por qué.'],
        ['200 agentes, ninguna tarea tomada dos veces', 'La prueba de carga de Swarm: cada intento termina en éxito o en “ya tomada”; ninguna tarea se pierde.'],
        ['13 segundos', 'Harbor: desde un mensaje enviado en otra cuenta de Claude hasta que su despachador actúa, sin un servidor en el medio.'],
      ],
      honest: 'Lo que todavía no está probado también está escrito, en el README de cada proyecto: los caminos sin probar, los límites conocidos.',
    },
    why: {
      title: keelokit.es.note.title,
      body: [
        keelokit.es.note.body[0],
        `${keelokit.es.note.body[1]} Harbor salió de llevar todas esas sesiones a \`main\`; Swarm, de repartir el trabajo con los agentes de otras personas.`,
      ],
      sign: keelokit.es.note.sign,
    },
    try: {
      eyebrow: 'Probalo',
      title: 'Instalá Keelokit. Sumá el resto cuando lo necesites.',
      k: {
        name: 'Keelokit', text: 'Después corré `/keelokit:project-new` en una carpeta vacía, o `/keelokit:project-adopt` en un repo que ya tenés. Necesitás Node 22 con pnpm 10, Python 3.11+, uv, Docker y git, en macOS o Linux.',
        download: 'Descargar la última versión', github: 'Código y licencia en GitHub',
      },
      h: {
        name: 'Keelokit Harbor',
        text: 'Después `/harbor:adopt` en un proyecto con Keelokit (0.12.0 o posterior). Necesita Python 3.11+, git y un remoto `origin`.',
        zip: 'O descargá harbor-plugin.zip: en Claude, Customize → Plugins → Upload.',
        download: 'Descargar la última versión', github: 'Código y licencia en GitHub',
      },
      s: {
        name: 'Keelokit Swarm',
        text: 'Una beta privada, por invitación. El acceso se pide en el sitio propio de Swarm.',
        go: 'Pedir acceso a la beta',
      },
    },
  },
};
