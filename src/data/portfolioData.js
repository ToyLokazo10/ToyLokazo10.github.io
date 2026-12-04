// ============================================================
//  TOYLOKAZO — PORTFOLIO DATA
//  Edita aquí tu correo, enlaces, imágenes, habilidades y juegos.
// ============================================================

export const identity = {
  alias: 'TOYLOKAZO',
  name: 'STEVE VIDAL',
  role: 'DISEÑADOR Y DESARROLLADOR DE VIDEOJUEGOS',
  bio: 'Desarrollador de videojuegos enfocado en crear mecánicas sólidas, experiencias multijugador y atmósferas visuales memorables en Unity y Unreal Engine.',
  email: 'steve.vidal.dev@gmail.com',
  availability: {
    label: 'Disponible para proyectos',
    detail: 'Remoto / Híbrido',
  },
  stats: [
    { label: 'AÑOS CREANDO', value: '2+' },
    { label: 'PROYECTOS', value: '8+' },
  ],
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]

export const featuredProjectId = 'wiped-out'

export const skills = [
  {
    title: 'Programación Gameplay (C#)',
    description:
      'Mecánicas, game feel y arquitectura de sistemas jugables con patrones sólidos y código mantenible.',
    icon: '{ }',
  },
  {
    title: 'Blueprints & IA (Unreal 5)',
    description:
      'Behavior Trees, NavMesh, PawnSensing y AnimMontage para enemigos y NPCs creíbles.',
    icon: 'BP',
  },
  {
    title: 'Sistemas Multijugador',
    description:
      'Sincronización host-client, Netcode for GameObjects y replicación de estado en tiempo real.',
    icon: 'NET',
  },
  {
    title: 'Shaders & Iluminación',
    description:
      'HLSL/Shader Graph, Toon Shading, PBR y atmósferas con iluminación cálida y materiales translúcidos.',
    icon: 'FX',
  },
  {
    title: 'Diseño de Niveles',
    description:
      'Blockout, ritmo espacial, guiado visual y narrativa ambiental en escenarios 3D y 2.5D.',
    icon: 'LVL',
  },
  {
    title: 'UI / UX para Juegos',
    description:
      'HUD, menús y feedback táctil que comunican estado y decisiones sin romper la inmersión.',
    icon: 'UI',
  },
]

// Categorías disponibles para el filtro de proyectos.
export const projectCategories = [
  { id: 'todo', label: 'TODO' },
  { id: 'unreal', label: 'UNREAL' },
  { id: 'unity3d', label: 'UNITY 3D' },
  { id: 'unity25d', label: 'UNITY 2.5D' },
  { id: 'unity2d', label: 'UNITY 2D' },
]

// Cada proyecto: image apunta a /public/images/<image>.
// Si el PNG no existe, los componentes muestran un fallback estilizado.
export const projects = [
  {
    id: 'wiped-out',
    title: 'Wiped Out?',
    engine: 'UNITY 3D',
    category: 'unity3d',
    year: '2026',
    status: 'En desarrollo',
    tagline: 'UNITY 3D · MULTIJUGADOR',
    image: '/images/wiped-out.png',
    short:
      'Arena multijugador 3D en primera persona con mecánicas estilo buscaminas, sincronización host-client y sistemas de confirmación táctica.',
    description:
      'Juego multijugador 3D en primera persona inspirado en Buscaminas con colocación de minas en grilla, movimiento táctico y sincronización en red host-client. Dos equipos compiten por controlar el tablero sin pisar una mina.',
    tags: ['Multiplayer', 'Unity 3D', 'Networking'],
    details: [
      'Colocación de minas sobre una grilla táctica.',
      'Movimiento en primera persona con confirmación de jugadas.',
      'Sincronización host-client de estado de partida.',
      'Diseño de arena enfocado en rejugabilidad.',
    ],
  },
  {
    id: 'hell-protocol',
    title: 'Hell Protocol',
    engine: 'UNREAL',
    category: 'unreal',
    year: '2026',
    status: 'Prototipo',
    tagline: 'UNREAL 5 · BLUEPRINTS',
    image: '/images/hell-protocol.png',
    short:
      'Prototipo FPS 3D en Unreal Engine 5 desarrollado 100% con Blueprints, IA enemiga con Behavior Trees, NavMesh, PawnSensing, combate AnimMontage y shaders PBR.',
    description:
      'Prototipo FPS 3D en Unreal Engine 5 desarrollado 100% con Blueprints, IA enemiga con Behavior Trees, NavMesh, detección PawnSensing, combate AnimMontage y shaders PBR/vidrio translúcido.',
    tags: ['Unreal 5', 'Blueprints', 'IA'],
    details: [
      'IA enemiga con Behavior Trees y NavMesh.',
      'Detección de jugador mediante PawnSensing.',
      'Combate cuerpo a cuerpo con AnimMontage.',
      'Materiales PBR y vidrio translúcido.',
    ],
  },
  {
    id: 'car-without-brakes',
    title: 'Car Without Brakes',
    engine: 'UNITY 3D',
    category: 'unity3d',
    year: '2026',
    status: 'Game Jam',
    tagline: 'UNITY 3D · ARCADE',
    image: '/images/car-without-brakes.png',
    short:
      'Juego arcade frenético de conducción sin frenos creado bajo presión para una Game Jam, centrado en reflejos, físicas y evasión de obstáculos.',
    description:
      'Juego arcade frenético de conducción sin frenos creado bajo presión para una Game Jam, centrado en reflejos, físicas y evasión de obstáculos. Cuanto más rápido conduces, más difícil es sobrevivir.',
    tags: ['Arcade', 'Física', 'Game Jam'],
    details: [
      'Conducción sin frenos con físicas ajustadas.',
      'Evitación de obstáculos a alta velocidad.',
      'Dificultad progresiva y puntuación por reflejos.',
      'Desarrollado íntegramente durante una Game Jam.',
    ],
  },
  {
    id: 'visit-desert',
    title: 'Visit Desert',
    engine: 'UNITY 3D',
    category: 'unity3d',
    year: '2026',
    status: 'Completo',
    tagline: 'UNITY 3D · ATMÓSFERA',
    image: '/images/visit-desert.png',
    short:
      'Experiencia atmosférica de exploración en un desierto estilizado con shaders personalizados estilo Toon Shading e iluminación cálida.',
    description:
      'Experiencia atmosférica de exploración en un desierto estilizado con shaders personalizados estilo Toon Shading e iluminación cálida. Un paseo contemplativo por dunas y ruinas bajo un sol dorado.',
    tags: ['Toon Shading', 'Exploración', 'Iluminación'],
    details: [
      'Shaders personalizados estilo Toon Shading.',
      'Iluminación cálida y gradientes de cielo.',
      'Exploración libre en un desierto estilizado.',
      'Foco en narrativa ambiental y atmósfera.',
    ],
  },
  {
    id: 'project-bigfoot',
    title: 'Project Bigfoot',
    engine: 'UNITY 3D',
    category: 'unity3d',
    year: '2025',
    status: 'Académico',
    tagline: 'UNITY 3D · EXPLORACIÓN',
    image: '/images/project-bigfoot.png',
    short:
      'Juego 3D de exploración y tensión desarrollado como proyecto académico principal, con ambientación de bosque y mecánicas de rastreo.',
    description:
      'Juego 3D de exploración y tensión desarrollado como proyecto académico principal, con ambientación de bosque y mecánicas de rastreo. Explora un bosque denso mientras una presencia desconocida acecha.',
    tags: ['Exploración', 'Tensión', 'Académico'],
    details: [
      'Ambientación de bosque con atmósfera de tensión.',
      'Mecánicas de rastreo y búsqueda de pistas.',
      'Gestión de recursos y ritmo de sustos.',
      'Proyecto académico principal de 2025.',
    ],
  },
  {
    id: 'artemisq',
    title: 'ArtemisQ',
    engine: 'UNITY 2.5D',
    category: 'unity25d',
    year: '2026',
    status: 'Completo',
    tagline: 'UNITY 2.5D · PLATAFORMAS',
    image: '/images/artemisq.png',
    short:
      'Juego de acción y plataformas en perspectiva 2.5D combinando escenarios tridimensionales con jugabilidad lateral dinámica.',
    description:
      'Juego de acción y plataformas en perspectiva 2.5D combinando escenarios tridimensionales con jugabilidad lateral dinámica. Combate fluido y niveles con profundidad real.',
    tags: ['2.5D', 'Plataformas', 'Acción'],
    details: [
      'Perspectiva 2.5D con escenarios 3D.',
      'Jugabilidad lateral dinámica con combate.',
      'Niveles con profundidad y verticalidad.',
      'Pulido de game feel y animación.',
    ],
  },
  {
    id: 'winaypaq',
    title: 'Wiñaypaq',
    engine: 'UNITY 2.5D',
    category: 'unity25d',
    year: '2026',
    status: 'Completo',
    tagline: 'UNITY 2.5D · PUZZLE',
    image: '/images/winaypaq.png',
    short:
      'Juego de rompecabezas en 2.5D con mecánicas de ingenio espacial y progresión de acertijos ambientales.',
    description:
      'Juego de rompecabezas en 2.5D con mecánicas de ingenio espacial y progresión de acertijos ambientales. Cada sala plantea un reto de lógica y perspectiva.',
    tags: ['2.5D', 'Puzzle', 'Lógica'],
    details: [
      'Mecánicas de ingenio espacial en 2.5D.',
      'Progresión de acertijos ambientales.',
      'Curva de dificultad cuidada por salas.',
      'Foco en descubrimiento y exploración.',
    ],
  },
  {
    id: 'novela-junin',
    title: 'Novela Ligera: Batalla de Junín',
    engine: 'UNITY 2D',
    category: 'unity2d',
    year: '2026',
    status: 'Completo',
    tagline: 'UNITY 2D · NOVELA VISUAL',
    image: '/images/novela-junin.png',
    short:
      'Novela visual histórica interactiva en 2D con narrativa ramificada, decisiones del jugador, ruta histórica fiel y múltiples finales alternativos.',
    description:
      'Novela visual histórica interactiva en 2D con narrativa ramificada, decisiones del jugador, ruta histórica fiel y múltiples finales alternativos sobre la Batalla de Junín.',
    tags: ['Novela Visual', 'Narrativa', '2D'],
    details: [
      'Narrativa ramificada con decisiones del jugador.',
      'Ruta histórica fiel a la Batalla de Junín.',
      'Múltiples finales alternativos.',
      'Sistema de flags y persistencia de decisiones.',
    ],
  },
]

export const contactLinks = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/ToyLokazo' },
  { id: 'upwork', label: 'Upwork', url: 'https://www.upwork.com/' },
  { id: 'itch', label: 'itch.io', url: 'https://itch.io/' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/' },
]

export const about = {
  paragraphs: [
    'Mi enfoque une lo técnico y lo creativo: diseño niveles que guían la mirada, programo mecánicas que se sienten bien al mando y construyo sistemas multijugador que se mantienen estables bajo presión.',
    'Trabajo con shaders e iluminación para construir atmósferas memorables y con IA en Unity y Unreal Engine para dar vida a enemigos y NPCs con intención. Cada sistema, cada luz y cada línea de código apuntan a una misma meta: que el jugador sienta algo.',
  ],
}

export const terminal = {
  user: 'toylokazo',
  host: 'los-santos',
  path: '~/profile',
  lines: [
    { cmd: 'whoami', out: 'Steve Vidal (ToyLokazo)' },
    { cmd: 'cat focus.txt', out: 'gameplay programming / multijugador / ia & blueprints / shaders' },
    { cmd: 'ls engines/', out: 'unity-3d/  unreal-engine-5/  opengl-cpp/' },
    { cmd: './status', out: '✓ Wiped Out? (Multiplayer) activo' },
  ],
}

export const floatingCode = [
  'void Update()',
  'NavMeshAgent',
  'NetworkBehaviour',
  'Shader.SetFloat()',
  'transform.Translate()',
  'OnTriggerEnter()',
  'Rigidbody.AddForce()',
  'Blend Tree',
  'Behavior Tree',
  'PawnSensing',
  'AnimMontage',
  'PhotonNetwork.Connect()',
  'Destroy(gameObject)',
  'Instantiate(prefab)',
  'Vector3.Lerp()',
]
