import { useRouter } from 'next/router';
import { getKeys } from '@/languages';
import Edge from './Edge';

const groups = {
  mobile: ['React Native', 'Flutter', 'Java'],
  front: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Svelte', 'HTML', 'CSS', 'SCSS'],
  back: ['Node.js', 'Python', 'Django', 'PHP', 'Laravel'],
  data: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Google Cloud', 'Docker', 'Git'],
};

const Skills = () => {
  const { locale } = useRouter();
  const texts = getKeys("skills", locale) as any;

  return (
    <section id="skills" className="bg-rock pt-10 sm:pt-14">
      <div className="shell pb-12">
        <h2 className="section-title">{texts.title}</h2>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {Object.entries(groups).map(([id, items]) => (
            <div key={id}>
              <dt className="text-xl font-extrabold text-sun">{texts[id]}</dt>
              <dd className="mt-1 text-2xl font-semibold leading-snug">{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Edge shape={0} className="text-water" />
    </section>
  );
};

export default Skills;
