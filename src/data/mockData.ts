import { UserProfile, Mission, Medal, Sticker, MissionEvidence } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Leo',
  rank: 'Cadete Estelar',
  level: 4,
  stars: 42,
  medals: 5,
  flightTimeHours: 12,
  flightTimeMinutes: 45,
  planetsVisited: 3,
  achievementsUnlocked: 18,
  totalAchievements: 50,
  idGalactico: '#LEO-2024-X',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJISYDwMp2bmZOcV67sKUrjhAmrcIESmgFaMKNHhbKECYXDY_N4BCMa-PcVw4J4tpM_GJkFv5vlED8HGsbB8CDUsfeeRP82MWp97J72w59vKOUJ-dSPsDUCkTTFtBY2XNC7_x1Nx3yo165KV7-WzOEF8va_jIVQ5rDpAf8MndioylQyCzPutOxUyGexn8cb3kdrCiytSVeI645nWDtu8C_6-8vvi-MPqcHvexMgoiimkC4bbPRevJbGg',
  progressPercent: 85,
  energyCrystals: 850,
  crystalsNeeded: 150,
};

export const ROBO_IMAGE = 'https://lh3.googleusercontent.com/aida/AP1WRLsQzIAH7-qWQ7FinKyibhZ5UufA5-93iDcOEu6czVTjDrtJ9MCr22_GYYasHjguN8e7zvxRoDukk_uaa4V1v3usi_CjHGKRyBD-GH8P9ayKi9OlYf3suJ3OcPbe-bmSu0e3ipFgBiFbKfogU12jIDgU7K3Zel41f_c9Xl_LZelji6PbWVBSv37aS0_oCWrNZXbZgvXfoq21BnwE0GZSFR77yIlKC-Dk0tcmFpOhJv6E83AieoVZoqQAJbVE';
export const TREASURE_IMAGE = 'https://lh3.googleusercontent.com/aida/AP1WRLt_aK76OnmyfYzNnZjKY3lejygYSY6wJL-RijZmIiwIfkmcg93KLl8TsUhYZkyiS_aHSSrxc0T1iMF0a07gffn9EVT0CjIwplAlSMMHj5uDd451pZr2maMglE0m85XzuMBNGapbtJMQmKbIjjHaq15keqUD1ufZwJwl_N_JXKPezNHwvzPiaDJkvOKt1-JN5Dj7hgbi6j5bTfUM-0C1SyKirfzbqF9InYhuyir7dMb8hmwcs1DgnN4gZbmz';

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm1',
    title: 'Encuentra el tesoro',
    level: 1,
    difficulty: 'Fácil',
    starsReward: 3,
    completed: true,
    image: TREASURE_IMAGE,
    description: 'Encuentra las coordenadas mágicas escondidas detrás de los asteroides de vapor.'
  },
  {
    id: 'm2',
    title: 'Guía al robot',
    level: 2,
    difficulty: 'Medio',
    starsReward: 5,
    completed: true,
    image: TREASURE_IMAGE,
    description: 'Usa la brújula galáctica para orientar los sensores de RoboExplorador.'
  },
  {
    id: 'm3',
    title: 'Ubica los objetos',
    level: 3,
    difficulty: 'Medio',
    starsReward: 5,
    completed: false,
    image: TREASURE_IMAGE,
    description: 'Relaciona los cristales de energía con los paneles solares de la estación.'
  },
  {
    id: 'm4',
    title: 'Construye tu ruta',
    level: 4,
    difficulty: 'Difícil',
    starsReward: 10,
    completed: false,
    image: 'rocket_launch',
    isSpecialCodeGame: true,
    description: '¡Programa la secuencia de movimiento paso a paso para esquivar los obstáculos de alta gravedad!'
  }
];

export const INITIAL_MEDALS: Medal[] = [
  {
    id: 'med1',
    name: 'Primer Despegue',
    icon: 'rocket',
    bgClass: 'bg-secondary-fixed border-secondary text-on-secondary-fixed',
    unlocked: true,
    description: 'Completaste tu primera misión de prueba en la órbita terrestre.'
  },
  {
    id: 'med2',
    name: 'Navegante Experto',
    icon: 'explore',
    bgClass: 'bg-primary-fixed border-primary text-primary',
    unlocked: true,
    description: 'Guiaste a RoboExplorador con precisión sin chocar con asteroides.'
  },
  {
    id: 'med3',
    name: 'Amigo de los Planetas',
    icon: 'public',
    bgClass: 'bg-tertiary-fixed border-tertiary text-tertiary',
    unlocked: true,
    description: 'Exploraste Marte, la Luna y la Estación Espacial Internacional.'
  },
  {
    id: 'med4',
    name: 'Super Guía Galáctico',
    icon: 'map',
    bgClass: 'bg-error-container border-error text-error',
    unlocked: true,
    description: 'Resolviste 5 acertijos espaciales sin perder energía.'
  },
  {
    id: 'med5',
    name: 'Científico Jefe',
    icon: 'lock',
    bgClass: 'bg-surface-dim border-outline text-outline',
    unlocked: false,
    description: 'Bloqueado. Alcanza el nivel 6 completando todas las actividades.'
  },
  {
    id: 'med6',
    name: 'Químico Lunar',
    icon: 'science',
    bgClass: 'bg-surface-dim border-outline text-outline',
    unlocked: false,
    description: 'Bloqueado. Descubre los 5 elementos de la Luna.'
  }
];

export const INITIAL_STICKERS: Sticker[] = [
  {
    id: 'st1',
    name: 'Estrella Fugaz',
    icon: 'flare',
    bgClass: 'bg-secondary-fixed border-secondary-container text-secondary',
    rotation: 'rotate-3',
    unlocked: true
  },
  {
    id: 'st2',
    name: 'Sol Radiante',
    icon: 'brightness_5',
    bgClass: 'bg-primary-fixed border-primary-container text-primary',
    rotation: '-rotate-6',
    unlocked: true
  },
  {
    id: 'st3',
    name: 'Cometa Amistoso',
    icon: 'pest_control_rodent',
    bgClass: 'bg-tertiary-fixed border-tertiary-container text-tertiary',
    rotation: 'rotate-12',
    unlocked: true
  }
];

export const INITIAL_EVIDENCES: MissionEvidence[] = [
  {
    id: 'e1',
    missionTitle: 'Fotografía: Orientación en la Sala',
    date: '28 de Julio, 2026',
    starsEarned: 5,
    notes: 'Leo colocando los bloques de construcción Arriba y Abajo según la guía del RoboExplorador.',
    badgeIcon: 'photo_camera',
    type: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80',
    familyComment: '¡Nos divertimos mucho en familia construyendo la nave espacial con cajas y siguiendo los comandos!'
  },
  {
    id: 'e2',
    missionTitle: 'Video: Circuito Espacial en Casa',
    date: '26 de Julio, 2026',
    starsEarned: 5,
    notes: 'Demostración de desplazamiento: 2 pasos a la derecha, 3 adelante y giro a la izquierda.',
    badgeIcon: 'videocam',
    type: 'video',
    mediaUrl: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=600&q=80',
    familyComment: 'Leo explicó en voz alta cada dirección mientras caminaba por la cinta en el suelo.'
  },
  {
    id: 'e3',
    missionTitle: 'Ficha Digital: Orientación Aula Generosos',
    date: '24 de Julio, 2026',
    starsEarned: 5,
    notes: 'Ficha espacial interactiva completada exitosamente con 100% de precisión.',
    badgeIcon: 'assignment_turned_in',
    type: 'worksheet',
    worksheetData: {
      studentName: 'Leo (Cadete Espacial)',
      classroom: 'Aula Generosos - 5 años',
      score: '10 / 10',
      evaluatedSkills: [
        { skill: 'Reconoce Izquierda y Derecha', completed: true },
        { skill: 'Identifica Arriba y Abajo', completed: true },
        { skill: 'Sigue ruta de 4 flechas de movimiento', completed: true },
        { skill: 'Ubica objetos Delante y Detrás', completed: true }
      ],
      teacherNotes: '¡Excelente desarrollo pedagógico! Gran dominio de nociones espaciales básicas.'
    }
  }
];

// Web Audio API Synthesizer Helper for tactile sound effects
export function playSoundEffect(type: 'click' | 'star' | 'launch' | 'success' | 'error') {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'star') {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.06 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.06);
        osc.stop(ctx.currentTime + idx * 0.06 + 0.2);
      });
    } else if (type === 'launch') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === 'success') {
      const freqs = [440, 554.37, 659.25, 880];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.3);
      });
    } else if (type === 'error') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.setValueAtTime(180, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {
    // ignore audio errors if blocked by browser policy
  }
}
