import { useRouter } from 'next/router';
import { getKeys } from '@/languages';
import Edge from './Edge';

// Cada emprego é uma camada do solo: quanto mais fundo, mais antigo.
const layers = [
  { id: 'solar', year: '2024', company: 'Solar Coca-Cola', stack: ['React Native'], ground: 'bg-soil1', edge: 'text-soil1', above: 'bg-sand' },
  { id: 'suma', year: '2022', company: 'SUMA Connect', stack: ['React', 'React Native', 'Flutter', 'Django', 'PostgreSQL'], ground: 'bg-soil2', edge: 'text-soil2', above: 'bg-soil1' },
  { id: 'devari', year: '2019', company: 'Devari Tecnologia', stack: ['React', 'React Native', 'Django', 'Node.js', 'MongoDB', 'PostgreSQL'], ground: 'bg-soil3', edge: 'text-soil3', above: 'bg-soil2' },
  { id: 'iplanfor', year: '2015', company: 'IPLANFOR - Instituto de Planejamento de Fortaleza', stack: [], ground: 'bg-soil4', edge: 'text-soil4', above: 'bg-soil3' },
];

const degrees = [
  { id: 'master', start: '2023' },
  { id: 'bach', start: '2017' },
  { id: 'tech', start: '2012' },
];

const Career = () => {
  const { locale } = useRouter();
  const experience = getKeys("experience", locale) as any;
  const education = getKeys("education", locale) as any;

  return (
    <>
      <section id="experience" aria-labelledby="experience-title">
        <div className="bg-sand"><Edge shape={1} className="text-soil1" /></div>
        <h2 id="experience-title" className="bg-soil1 pt-8"><span className="shell section-title block">{experience.title}</span></h2>
        <ol>
          {layers.map(({ id, year, company, stack, ground, edge, above }, index) => (
            <li key={id}>
              {index > 0 && <div className={above}><Edge shape={index + 1} className={edge} /></div>}
              <div className={ground}>
                <div className="shell grid gap-x-10 gap-y-3 pb-8 pt-6 md:grid-cols-[minmax(0,5fr)_7fr] md:items-center md:pb-12 md:pt-8">
                  <p aria-hidden className="layer-year select-none text-[clamp(5rem,15vw,12.5rem)] font-extrabold leading-[.8] tracking-[-0.04em] text-paper/20">{year}</p>
                  <div>
                    <h3 className="text-3xl font-extrabold leading-tight tracking-tight">{company}</h3>
                    <p className="mt-1 text-xl font-semibold">{experience[id].position}</p>
                    <p>{experience[id].startDate} - {experience[id].endDate}</p>
                    {experience[id].description && <p className="mt-4 max-w-[62ch] leading-relaxed">{experience[id].description}</p>}
                    {stack.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2 text-base font-semibold">
                        {stack.map((item) => <li key={item} className="rounded-lg bg-black/25 px-3 py-1">{item}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="bg-soil4"><Edge shape={2} className="text-rock" /></div>
      </section>

      <section id="education" className="bg-rock pb-10 pt-8 sm:pt-12">
        <div className="shell">
          <h2 className="section-title">{education.title}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {degrees.map(({ id, start }) => (
              <li key={id}>
                <p className="text-xl font-extrabold tabular-nums text-sun">{start} - {education[id].endDate}</p>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight">{education[id].degree}</h3>
                <p className="mt-2">{education[id].institutionName}</p>
                {education[id].topic && <p className="mt-3 text-base leading-relaxed">{education[id].topic}</p>}
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {education.extras.map(({ title, items }: { title: string; items: { name: string; detail: string }[] }) => (
              <div key={title} className="last:md:col-span-2">
                <h3 className="text-2xl font-extrabold tracking-tight">{title}</h3>
                <ul className="mt-3 space-y-2">
                  {items.map(({ name, detail }) => <li key={name}><strong className="font-bold">{name}</strong>: {detail}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Career;
