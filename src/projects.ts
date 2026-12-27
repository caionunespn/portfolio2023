export type Kind = 'app' | 'web' | 'desktop' | 'game' | 'library';

export interface Project {
  id: string;
  name: string;
  kind: Kind;
  // aaaa-mm; o mês só serve para ordenar
  date: string;
  image: string;
  color: string;
  technologies: string[];
  link?: string;
  // trabalhos de disciplinas da graduação
  degree?: boolean;
  // object-position da miniatura estreita
  focus?: string;
}

export const projects: Project[] = [
  { id: 'rubro', name: 'Rubro', kind: 'library', date: '2026-12', image: '/rubro.webp', color: '#a81028', technologies: ['Blood Native', 'Node.js'], link: 'https://rubro-ui.pages.dev/' },
  { id: 'doca', name: 'Doca', kind: 'desktop', date: '2026-12', image: '/doca.webp', color: '#1d3f8f', technologies: ['Rust', 'Windows 11'], link: 'https://github.com/caionunespn/doca' },
  { id: 'bloodify', name: 'Bloodify', kind: 'app', date: '2026-12', image: '/bloodify.webp', color: '#7a1022', technologies: ['Blood Native', 'React Native', 'Expo'], link: 'https://github.com/caionunespn/bloodify' },
  { id: 'bestiario', name: 'Bestiário UX', kind: 'web', date: '2026-12', image: '/bestiario.webp', color: '#1f5a4c', technologies: ['Svelte', 'TypeScript'], link: 'https://bestiario-ux.pages.dev/' },
  { id: 'catapulta', name: 'Catapulta', kind: 'game', date: '2026-11', image: '/catapulta.webp', color: '#1b2d40', technologies: ['JavaScript', 'SVG', 'Firebase'], link: 'https://caionunespn.github.io/catapulta/' },
  { id: 'demol', name: 'DEMOL', kind: 'app', date: '2026-09', image: '/demol.webp', color: '#141414', technologies: ['React Native', 'Expo', 'YOLO'], link: 'https://caionunespn.github.io/demol-web/' },
  { id: 'thunder', name: 'Thunder', kind: 'desktop', date: '2025-06', image: '/thunder.webp', color: '#b3274a', technologies: ['Electron', 'React', 'TypeScript'], link: 'https://github.com/caionunespn/thunder-user-guide' },
  { id: 'agnesEscola', name: 'AGNES escola', kind: 'app', date: '2022-02', image: '/escola.png', color: '#47663a', technologies: ['React Native', 'Node.js'], degree: true, focus: '13%' },
  { id: 'emergency', name: 'Contatos de Emergência', kind: 'app', date: '2021-12', image: '/emergency.png', color: '#3a6076', technologies: ['Kotlin', 'Firebase'], degree: true, focus: '13%' },
  { id: 'agnes', name: 'AGNES', kind: 'app', date: '2021-09', image: '/agnes.png', color: '#5b4c8e', technologies: ['React Native', 'Node.js'], degree: true, focus: '13%' },
  { id: 'smdCarpool', name: 'SMD Carpool', kind: 'app', date: '2018-06', image: '/smdcarpool.png', color: '#9a4310', technologies: ['React Native', 'Laravel', 'Google Cloud'], degree: true, focus: '3%' },
  { id: 'notitas', name: 'Notitas', kind: 'web', date: '2017-12', image: '/notitas.png', color: '#8a2f6b', technologies: ['JavaScript', 'p5.js'], degree: true },
  { id: 'satyr', name: 'Satyr', kind: 'game', date: '2017-06', image: '/satyr.png', color: '#1d4f7a', technologies: ['GameMaker'], degree: true },
];
