import { useRouter } from 'next/router';
import type { IconType } from 'react-icons';
import { FaDroplet } from 'react-icons/fa6';
import {
  SiCss, SiDjango, SiDocker, SiElectron, SiExpo, SiFirebase, SiFlutter, SiGit, SiGooglecloud, SiHtml5, SiJavascript, SiKotlin, SiLaravel, SiMongodb,
  SiMysql, SiNextdotjs, SiNodedotjs, SiOpenjdk, SiPhp, SiPostgresql, SiPython, SiReact, SiRust, SiSass, SiSvelte, SiTypescript,
} from 'react-icons/si';
import { getKeys } from '@/languages';
import Edge from './Edge';

type Skill = { name: string; icon: IconType; color: string };

const mobile: Skill[] = [
  { name: 'React Native', icon: SiReact, color: '#0b5f7d' },
  { name: 'Expo', icon: SiExpo, color: '#14161f' },
  { name: 'Flutter', icon: SiFlutter, color: '#02569b' },
  { name: 'Kotlin', icon: SiKotlin, color: '#6b3fd4' },
  { name: 'Java', icon: SiOpenjdk, color: '#a3471a' },
  { name: 'Blood', icon: FaDroplet, color: '#b01030' },
];

// Cada lista interna é uma coluna.
const columns: { id: string; items: Skill[] }[][] = [
  [{
    id: 'front',
    items: [
      { name: 'TypeScript', icon: SiTypescript, color: '#5aa2f0' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'Svelte', icon: SiSvelte, color: '#ff6a3d' },
      { name: 'HTML', icon: SiHtml5, color: '#f4734f' },
      { name: 'CSS', icon: SiCss, color: '#b58be0' },
      { name: 'SCSS', icon: SiSass, color: '#e07fb0' },
    ],
  }],
  [{
    id: 'back',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#7cc46a' },
      { name: 'Python', icon: SiPython, color: '#ffd343' },
      { name: 'Django', icon: SiDjango, color: '#4fb98a' },
      { name: 'PHP', icon: SiPhp, color: '#a3a8e0' },
      { name: 'Laravel', icon: SiLaravel, color: '#ff6257' },
    ],
  }, {
    id: 'desktop',
    items: [
      { name: 'Rust', icon: SiRust, color: '#f0a070' },
      { name: 'Electron', icon: SiElectron, color: '#8fdcea' },
    ],
  }],
  [{
    id: 'data',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#8ab4e8' },
      { name: 'MySQL', icon: SiMysql, color: '#6fb3cf' },
      { name: 'MongoDB', icon: SiMongodb, color: '#5fc26a' },
      { name: 'Firebase', icon: SiFirebase, color: '#ffb02e' },
      { name: 'Google Cloud', icon: SiGooglecloud, color: '#7baaf7' },
      { name: 'Docker', icon: SiDocker, color: '#4fa8f5' },
      { name: 'Git', icon: SiGit, color: '#f4734f' },
    ],
  }],
];

const Skills = () => {
  const { locale } = useRouter();
  const texts = getKeys("skills", locale) as any;

  return (
    <section id="skills" className="bg-rock pt-10 sm:pt-14">
      <div className="shell pb-12">
        <h2 className="section-title">{texts.title}</h2>

        <h3 className="mt-10 text-2xl font-extrabold text-sun">{texts.mobile}</h3>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
          {mobile.map(({ name, icon: Icon, color }) => (
            <li key={name} className="flex min-h-32 flex-col justify-between gap-5 rounded-2xl p-4 first:col-span-2 last:col-span-2 sm:min-h-40 sm:p-5 lg:last:col-span-1" style={{ backgroundColor: color }}>
              <Icon className="h-11 w-11 sm:h-14 sm:w-14" aria-hidden />
              <span className="text-xl font-extrabold leading-tight tracking-tight">{name}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {columns.map((groups) => (
            <div key={groups[0].id} className="space-y-8">
              {groups.map(({ id, items }) => (
                <div key={id}>
                  <h3 className="text-2xl font-extrabold text-sun">{texts[id]}</h3>
                  <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
                    {items.map(({ name, icon: Icon, color }) => (
                      <li key={name} className="flex items-center gap-3 text-lg font-semibold">
                        <Icon size={26} className="shrink-0" style={{ color }} aria-hidden />{name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Edge shape={0} className="text-water" />
    </section>
  );
};

export default Skills;
