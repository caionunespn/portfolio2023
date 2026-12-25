export type Kind = 'app' | 'web' | 'desktop' | 'game';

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
}

export const projects: Project[] = [
  { id: 'bestiario', name: 'Bestiário UX', kind: 'web', date: '2026-12', image: '/bestiario.webp', color: '#1f5a4c', technologies: ['Svelte', 'TypeScript'], link: 'https://bestiario-ux.pages.dev/' },
  { id: 'catapulta', name: 'Catapulta', kind: 'game', date: '2026-11', image: '/catapulta.webp', color: '#1b2d40', technologies: ['JavaScript', 'SVG', 'Firebase'], link: 'https://caionunespn.github.io/catapulta/' },
  { id: 'demol', name: 'DEMOL', kind: 'app', date: '2026-09', image: '/demol.webp', color: '#141414', technologies: ['React Native', 'Expo', 'YOLO'], link: 'https://caionunespn.github.io/demol-web/' },
  { id: 'thunder', name: 'Thunder', kind: 'desktop', date: '2025-06', image: '/thunder.webp', color: '#b3274a', technologies: ['Electron', 'React', 'TypeScript'], link: 'https://github.com/caionunespn/thunder-user-guide' },
  { id: 'agnesEscola', name: 'AGNES escola', kind: 'app', date: '2022-02', image: '/escola.png', color: '#47663a', technologies: ['React Native', 'Node.js'] },
  { id: 'emergency', name: 'Contatos de Emergência', kind: 'app', date: '2021-12', image: '/emergency.png', color: '#3a6076', technologies: ['Kotlin', 'Firebase'] },
  { id: 'agnes', name: 'AGNES', kind: 'app', date: '2021-09', image: '/agnes.png', color: '#5b4c8e', technologies: ['React Native', 'Node.js'] },
  { id: 'smdCarpool', name: 'SMD Carpool', kind: 'app', date: '2018-06', image: '/smdcarpool.png', color: '#9a4310', technologies: ['React Native', 'Laravel', 'Google Cloud'] },
  { id: 'notitas', name: 'Notitas', kind: 'web', date: '2017-12', image: '/notitas.png', color: '#8a2f6b', technologies: ['JavaScript', 'p5.js'] },
  { id: 'satyr', name: 'Satyr', kind: 'game', date: '2017-06', image: '/satyr.png', color: '#1d4f7a', technologies: ['GameMaker'] },
];
