import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { FiArrowUpRight, FiPlus, FiX } from 'react-icons/fi';
import { getKeys } from '@/languages';
import { projects, type Kind, type Project } from '@/projects';

const kinds: Kind[] = ['app', 'web', 'game', 'desktop', 'library'];
type Sort = 'newest' | 'oldest' | 'name';

const compare: Record<Sort, (a: Project, b: Project) => number> = {
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
};

const animate = (update: () => void) => {
  if (!document.startViewTransition) return update();
  document.startViewTransition(() => flushSync(update));
};

const Projects = () => {
  const { locale } = useRouter();
  const texts = getKeys("projects", locale) as any;
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const [sort, setSort] = useState<Sort>('newest');

  const visible = projects.filter((project) => kind === 'all' || project.kind === kind).sort(compare[sort]);
  const groups = [
    { id: 'recent', items: visible.filter((project) => !project.degree) },
    { id: 'degree', items: visible.filter((project) => project.degree) },
  ].filter(({ items }) => items.length > 0);
  if (sort === 'oldest') groups.reverse();

  return (
    <section id="projects" className="bg-sand pb-16 pt-10 text-ink sm:pb-20 sm:pt-14">
      <div className="shell">
        <h2 className="section-title">{texts.title}</h2>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div role="group" aria-label={texts.filter} className="flex flex-wrap gap-2">
            {(['all', ...kinds] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={kind === option}
                onClick={() => animate(() => setKind(option))}
                className="min-h-11 rounded-xl border-2 border-ink px-4 font-bold transition-colors hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:text-sand"
              >
                {texts[option]}{' '}
                <span className="font-medium tabular-nums">
                  {option === 'all' ? projects.length : projects.filter((project) => project.kind === option).length}
                </span>
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 font-semibold">
            {texts.sort}
            <select className="sort" value={sort} onChange={(e) => { const value = e.target.value as Sort; animate(() => setSort(value)); }}>
              <option value="newest">{texts.newest}</option>
              <option value="oldest">{texts.oldest}</option>
              <option value="name">{texts.name}</option>
            </select>
          </label>
        </div>

        <p role="status" className="sr-only">{visible.length} {visible.length === 1 ? texts.countOne : texts.countMany}</p>

        {groups.map(({ id, items }) => (
          <div key={id} className="mt-10">
            <h3 className="text-2xl font-extrabold tracking-tight">{texts[id]}</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {items.map((project) => <ProjectCard key={project.id} project={project} texts={texts} />)}
            </ul>
          </div>
        ))}

        <p className="mt-10">
          <strong className="font-extrabold">{texts.openSource.title}:</strong> {texts.openSource.text}{' '}
          <a href="https://github.com/erkamyaman/blood-native/pulls?q=is%3Apr+author%3Acaionunespn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold underline underline-offset-4">
            {texts.openSource.link}<FiArrowUpRight aria-hidden /><span className="sr-only"> ({texts.newTab})</span>
          </a>
        </p>
      </div>
    </section>
  );
};

// O ::after cobre o card, então o card inteiro é clicável.
const action = "mt-auto inline-flex min-h-11 items-center gap-1 pb-1 text-base font-bold after:absolute after:inset-0 after:content-['']";

const ProjectCard = ({ project, texts }: { project: Project; texts: any }) => {
  const { id, name, date, image, color, technologies, link, degree, focus } = project;
  const text = texts[id];

  return (
    <li
      className="project relative overflow-hidden rounded-2xl text-paper"
      style={{ viewTransitionName: `project-${id}`, backgroundColor: color }}
    >
      <div className={`grid h-full grid-cols-[7rem_1fr] ${degree ? '' : 'sm:flex sm:flex-col'}`}>
        <div className={`relative min-h-36 overflow-hidden ${degree ? '' : 'sm:aspect-[16/10] sm:min-h-0'}`}>
          <Image className="project-image object-cover" fill sizes={degree ? '256px' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 256px'} style={{ objectPosition: focus }} src={image} alt="" />
        </div>
        <div className="flex flex-1 flex-col items-start px-4 pt-4">
          <div className="flex w-full items-baseline justify-between gap-3">
            <h4 className={`text-xl font-extrabold leading-tight tracking-tight ${degree ? '' : 'sm:text-2xl'}`}>{name}</h4>
            <span className="text-base tabular-nums">{date.slice(0, 4)}</span>
          </div>
          <p className="mt-1.5 text-base leading-snug">{text.summary}</p>
          <p className="mb-1 mt-2 text-sm font-medium opacity-90">{technologies.join(', ')}</p>
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={action}
            >
              {link.startsWith('https://github.com') ? texts.code : texts.open}
              <FiArrowUpRight aria-hidden />
              <span className="sr-only">: {name} ({texts.newTab})</span>
            </a>
          ) : (
            <button type="button" popoverTarget={`about-${id}`} className={action}>
              {texts.about}
              <FiPlus aria-hidden />
              <span className="sr-only">: {name}</span>
            </button>
          )}
        </div>
      </div>
      {!link && (
        <div id={`about-${id}`} popover="auto" role="dialog" aria-labelledby={`about-${id}-title`} className="about rounded-3xl text-paper" style={{ backgroundColor: color }}>
          <div className="relative aspect-[2/1]">
            <Image className="object-cover" fill sizes="(min-width: 640px) 576px, 100vw" src={image} alt="" />
          </div>
          <button type="button" popoverTarget={`about-${id}`} popoverTargetAction="hide" aria-label={texts.close} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-xl bg-coal text-paper hover:bg-sun hover:text-coal">
            <FiX size={22} aria-hidden />
          </button>
          <div className="p-6 sm:p-8">
            <h4 id={`about-${id}-title`} className="text-3xl font-extrabold leading-tight tracking-tight">{name}</h4>
            <p className="mt-3 leading-relaxed">{text.description}</p>
            <h5 className="mt-5 text-xl font-bold">{texts.whatILearned}</h5>
            <ul className="mt-1 list-disc pl-5">
              {text.learned.map((item: string) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      )}
    </li>
  );
};

export default Projects;
