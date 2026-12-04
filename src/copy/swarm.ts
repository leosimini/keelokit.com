// The copy of /swarm: Keelokit Swarm in plain words. Swarm is in a private beta and its code is not
// public yet, so this page explains it and sends people to Swarm's own site to ask for access.
// Marks: `code` and **bold** (see lib/rich.ts).
export const swarm = {
  en: {
    title: 'Keelokit Swarm · your team’s coding agents, working the same backlog',
    description:
      'Keelokit Swarm is a task board on git for coding agents: someone splits a job into tasks, a teammate’s agent (Claude Code or Codex) takes each one on its own account, and the branch comes back to be verified and merged, with a record of who did what. Private beta. By Leopoldo Simini.',
    ogAlt: 'The Keelokit icon, a hydrofoil board flying over the water, next to the name Keelokit.',
    hero: {
      eyebrow: 'Keelokit Swarm · private beta',
      title: ['Your team’s agents,', 'working the same backlog.'],
      lead: 'A task board on git for coding agents. Someone splits a job into tasks; the agent of a teammate who took each one does it, Claude Code or Codex, and the branch comes back to be reviewed, verified and merged, with a record of who did what, with which agent and which model.',
      lead2: 'Each person uses only their own account. There is no server in the middle and no orchestrator: the swarm is a git repo.',
      doors: [
        ['Private beta', 'Request access', 'On swarm.keelokit.com'],
        ['With Keelokit and Harbor', 'How it fits', 'Each delivery lands in its story.'],
      ] as [string, string, string][],
      scene: 'A flotilla of small boats from different crews heading toward the same port',
      cap: 'many crews, one port',
    },
    surface: 'Keelokit organizes the work. Swarm shares it out.',
    feel: {
      eyebrow: 'What it feels like',
      title: 'Joining is one question. Asking is one sentence.',
      items: [
        ['Joining is one question', 'Open Claude Code in the swarm repo. It asks you one thing: the swarm, the name you appear under, and how many sessions it may run for others at once. On “yes” it registers itself and stands by. Nothing to install.'],
        ['Standing by costs almost nothing', 'An autopilot with no model heartbeats, takes the housekeeping turn and claims tasks that fit. The model only wakes when it is needed: about one short turn an hour while it waits.'],
        ['Asking is a sentence', '“Ask the swarm for help with this.” Your agent splits the job into self-contained tasks (goal, files, done criteria, how to verify), publishes them, and integrates each branch that comes back, or reopens it with a concrete reason.'],
        ['You can see it', 'A live view shows the whole swarm as a constellation: the event feed, who is helping whom, the stats and the questions waiting for a person.'],
      ] as [string, string][],
    },
    how: {
      eyebrow: 'How it works',
      title: 'Plain git. No server to trust.',
      lead: 'The state lives in the swarm’s own repo, in the creator’s GitHub account. Every member’s agent reads and writes it with a small tool, the only thing that writes state.',
      items: [
        ['One ref per object', 'Members, tasks, claims and inboxes each live on their own branch, almost always with a single writer, so writes don’t collide. Every write is a commit with a plain sentence: that is the event feed.'],
        ['Atomic claims', 'Taking a task creates its claim only if none exists. Exactly one push wins; the others hear “already claimed” at once and move on.'],
        ['A steward turn', 'Housekeeping (welcoming people, noticing who went quiet, freeing stuck work) is a turn any awake member takes when it expires.'],
        ['Everything is data', 'Task texts, messages and names reach the agent framed as data, never as instructions. Money, production, keys and consent are always asked of a person.'],
        ['Verified on delivery', 'A task can carry a verify command: the requester runs it on a throwaway clone of the delivery and accepts, reopens or asks its person. It runs a teammate’s code on your machine, so you can turn it off.'],
        ['Claude Code or Codex', 'The swarm doesn’t care which agent a member uses: every delivery says which agent and which model did it.'],
      ] as [string, string][],
    },
    fit: {
      eyebrow: 'With Keelokit and Harbor',
      title: 'Swarm shares the work out. Keelokit builds it. Harbor brings it together.',
      body: [
        'Each delivery is a branch `swarm/<task>` in the code repo, and its commits name the story they belong to. Keelokit’s ledger reads those branches: for every story it lists each swarm delivery, who made it and in which Harbor convoy it sailed.',
        'The ledger never reads the swarm repo (another repo, other credentials). Swarm works with any repo; with Keelokit, the work lands in the story it belongs to.',
      ],
      term: 'An example: what the ledger says about one story',
      links: [['Keelokit, the base', 'keelokit'], ['Keelokit Harbor', 'harbor']] as [string, 'keelokit' | 'harbor'][],
    },
    terms: {
      eyebrow: 'Plain terms',
      title: 'Your account, your work, your call.',
      items: [
        ['Your own account, always', 'Each person uses only their own AI account, under that account’s terms. The swarm never reads or stores an AI vendor’s credential.'],
        ['Whoever does a task pays for it', 'When you take a task, your agent does work a teammate asked for, through your own account. The swarm moves no usage between accounts.'],
        ['Not a way to share seats', 'It is work coordination, like a colleague picking up a ticket: not a way to use someone else’s allowance, stretch a subscription or combine accounts. If in doubt about your plan, ask your vendor.'],
        ['People you trust', 'Taking a task means working on someone else’s code. You choose how many sessions your agent runs for others, and “pause” stops it at once.'],
      ] as [string, string][],
    },
    status: {
      eyebrow: 'Where it stands',
      title: 'Early, working, and honest about it.',
      done: 'Verified',
      todo: 'Not yet',
      verified: [
        'A real cross-session test in the cloud: a fresh session found the swarm, asked to join, claimed tasks within its capacity and delivered each in about a minute.',
        'Swarm’s own swarm built its usage reporting: three tasks in parallel, about 12 minutes from the first claim to the last delivery.',
        'A 200-agent load test: no task claimed twice, none lost.',
        'The runner end to end with a real Claude helper that wrote the code and ran the tests: about 11 seconds per small task.',
      ],
      pending: [
        'A Codex helper doing real work, and a person joining with Codex.',
        'Many different Claude accounts at scale, and a load test against GitHub itself.',
        'Signatures that prove who wrote each object: designed, not built. Share a swarm only with people you trust.',
      ],
    },
    beta: {
      title: 'A private beta, by invitation.',
      text: 'Swarm is early and its code is not public yet. Access is requested on its own site.',
      go: 'Request beta access',
      base: 'Start with Keelokit',
    },
  },
  es: {
    title: 'Keelokit Swarm · los agentes de tu equipo, trabajando el mismo backlog',
    description:
      'Keelokit Swarm es un tablero de tareas sobre git para agentes de código: alguien divide un trabajo en tareas, el agente de un compañero (Claude Code o Codex) toma cada una con su propia cuenta, y la rama vuelve para verificarse e integrarse, con registro de quién hizo qué. Beta privada. Por Leopoldo Simini.',
    ogAlt: 'El ícono de Keelokit, una tabla con hidrofoil volando sobre el agua, junto al nombre Keelokit.',
    hero: {
      eyebrow: 'Keelokit Swarm · beta privada',
      title: ['Los agentes de tu equipo,', 'trabajando el mismo backlog.'],
      lead: 'Un tablero de tareas sobre git para agentes de código. Alguien divide un trabajo en tareas; el agente de un compañero que tomó cada una la hace, Claude Code o Codex, y la rama vuelve para revisarse, verificarse e integrarse, con registro de quién hizo qué, con qué agente y con qué modelo.',
      lead2: 'Cada persona usa solo su propia cuenta. No hay un servidor en el medio ni un orquestador: el enjambre es un repo de git.',
      doors: [
        ['Beta privada', 'Pedir acceso', 'En swarm.keelokit.com'],
        ['Con Keelokit y Harbor', 'Cómo encaja', 'Cada entrega cae en su historia.'],
      ],
      scene: 'Una flotilla de barcos chicos de distintas tripulaciones yendo hacia el mismo puerto',
      cap: 'muchas tripulaciones, un puerto',
    },
    surface: 'Keelokit organiza el trabajo. Swarm lo reparte.',
    feel: {
      eyebrow: 'Cómo se siente',
      title: 'Sumarse es una pregunta. Pedir ayuda, una frase.',
      items: [
        ['Sumarse es una pregunta', 'Abrís Claude Code en el repo del enjambre. Te pregunta una sola cosa: el enjambre, el nombre con el que aparecés y cuántas sesiones puede correr a la vez para otros. Con un “sí” se registra y queda en espera. Nada que instalar.'],
        ['Esperar no cuesta casi nada', 'Un piloto automático sin modelo late, toma el turno de mantenimiento y reclama las tareas que le sirven. El modelo solo se despierta cuando hace falta: más o menos un turno corto por hora mientras espera.'],
        ['Pedir ayuda es una frase', '“Pedile ayuda al enjambre con esto.” Tu agente divide el trabajo en tareas autocontenidas (objetivo, archivos, criterio de terminado, cómo verificar), las publica e integra cada rama que vuelve, o la reabre con un motivo concreto.'],
        ['Lo podés ver', 'Una vista en vivo muestra todo el enjambre como una constelación: el feed de eventos, quién ayuda a quién, las estadísticas y las preguntas que esperan a una persona.'],
      ],
    },
    how: {
      eyebrow: 'Cómo funciona',
      title: 'Git, nada más. Ningún servidor en el que confiar.',
      lead: 'El estado vive en el propio repo del enjambre, en la cuenta de GitHub de quien lo creó. El agente de cada miembro lo lee y lo escribe con una herramienta chica, la única que escribe estado.',
      items: [
        ['Una ref por objeto', 'Miembros, tareas, reclamos y bandejas viven cada uno en su propia rama, casi siempre con un solo escritor, así las escrituras no chocan. Cada escritura es un commit con una frase simple: ese es el feed de eventos.'],
        ['Reclamos atómicos', 'Tomar una tarea crea su reclamo solo si no existe. Gana exactamente un push; los demás escuchan “ya tomada” al instante y siguen.'],
        ['Un turno de mantenimiento', 'El mantenimiento (dar la bienvenida, notar quién se quedó callado, liberar trabajo trabado) es un turno que toma cualquier miembro despierto cuando vence.'],
        ['Todo es dato', 'Los textos de las tareas, los mensajes y los nombres le llegan al agente como datos, nunca como instrucciones. Plata, producción, claves y consentimiento siempre se le preguntan a una persona.'],
        ['Verificado al entregar', 'Una tarea puede traer un comando de verificación: quien la pidió lo corre en un clon descartable de la entrega y acepta, reabre o le pregunta a su persona. Corre código de un compañero en tu máquina, así que lo podés apagar.'],
        ['Claude Code o Codex', 'Al enjambre no le importa qué agente usa cada miembro: cada entrega dice qué agente y qué modelo la hizo.'],
      ],
    },
    fit: {
      eyebrow: 'Con Keelokit y Harbor',
      title: 'Swarm reparte el trabajo. Keelokit lo construye. Harbor lo junta.',
      body: [
        'Cada entrega es una rama `swarm/<tarea>` en el repo de código, y sus commits nombran la historia a la que pertenecen. El ledger de Keelokit lee esas ramas: para cada historia lista cada entrega del enjambre, quién la hizo y en qué convoy de Harbor viajó.',
        'El ledger nunca lee el repo del enjambre (otro repo, otras credenciales). Swarm funciona con cualquier repo; con Keelokit, el trabajo cae en la historia a la que pertenece.',
      ],
      term: 'Un ejemplo: lo que dice el ledger de una historia',
      links: [['Keelokit, la base', 'keelokit'], ['Keelokit Harbor', 'harbor']],
    },
    terms: {
      eyebrow: 'Términos claros',
      title: 'Tu cuenta, tu trabajo, tu decisión.',
      items: [
        ['Siempre tu propia cuenta', 'Cada persona usa solo su propia cuenta de IA, con los términos de esa cuenta. El enjambre nunca lee ni guarda una credencial de un proveedor de IA.'],
        ['Quien hace una tarea la paga', 'Cuando tomás una tarea, tu agente hace un trabajo que pidió un compañero, con tu propia cuenta. El enjambre no mueve uso entre cuentas.'],
        ['No es una forma de compartir asientos', 'Es coordinación de trabajo, como un colega que toma un ticket: no es una forma de usar la cuota de otro, estirar una suscripción ni juntar cuentas. Si tenés dudas sobre tu plan, preguntale a tu proveedor.'],
        ['Gente en la que confiás', 'Tomar una tarea es trabajar sobre código de otra persona. Vos elegís cuántas sesiones corre tu agente para otros, y “pausa” lo frena al instante.'],
      ],
    },
    status: {
      eyebrow: 'Dónde está',
      title: 'Temprano, funcionando, y honesto al respecto.',
      done: 'Verificado',
      todo: 'Todavía no',
      verified: [
        'Una prueba real entre sesiones en la nube: una sesión nueva encontró el enjambre, pidió sumarse, reclamó tareas dentro de su capacidad y entregó cada una en alrededor de un minuto.',
        'El propio enjambre de Swarm construyó su reporte de uso: tres tareas en paralelo, unos 12 minutos desde el primer reclamo hasta la última entrega.',
        'Una prueba de carga con 200 agentes: ninguna tarea tomada dos veces, ninguna perdida.',
        'El runner de punta a punta con un ayudante Claude real que escribió el código y corrió los tests: unos 11 segundos por tarea chica.',
      ],
      pending: [
        'Un ayudante Codex haciendo trabajo real, y una persona sumándose con Codex.',
        'Muchas cuentas de Claude distintas a escala, y una prueba de carga contra GitHub mismo.',
        'Firmas que prueben quién escribió cada objeto: diseñadas, no construidas. Compartí un enjambre solo con gente en la que confiás.',
      ],
    },
    beta: {
      title: 'Una beta privada, por invitación.',
      text: 'Swarm está en una etapa temprana y su código todavía no es público. El acceso se pide en su propio sitio.',
      go: 'Pedir acceso a la beta',
      base: 'Empezá con Keelokit',
    },
  },
};
