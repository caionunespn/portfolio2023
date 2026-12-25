import { useRouter } from 'next/router';
import Image from 'next/image';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { getKeys } from '@/languages';
import Edge from './Edge';

const Presentation = () => {
  const { locale } = useRouter();
  const texts = getKeys("presentation", locale) as any;

  return (
    <section className="bg-grass">
      <div className="shell grid gap-x-12 gap-y-6 pb-6 pt-2 sm:pb-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <h1 className="text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[.9] tracking-[-0.04em]">{texts.position}</h1>
        <div className="flex items-start gap-5">
          <Image
            className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top sm:h-40 sm:w-40"
            width={517}
            height={549}
            priority
            sizes="(min-width: 640px) 160px, 96px"
            src="/profile.jpg"
            alt={texts.profilePhoto}
          />
          <div>
            <p className="text-lg font-semibold leading-snug sm:text-xl">{texts.intro}</p>
            <p className="mt-2 leading-snug">{texts.stack}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-2">
          <a href="#contact" className="button-sun w-full sm:w-auto">{texts.contact}</a>
          <a href="https://github.com/caionunespn/" target="_blank" rel="noopener noreferrer" className="button-outline flex-1 sm:flex-none">
            <FaGithub size={20} aria-hidden />GitHub
          </a>
          <a href="https://www.linkedin.com/in/caio-nunes-08b51317b/" target="_blank" rel="noopener noreferrer" className="button-outline flex-1 sm:flex-none">
            <FaLinkedin size={20} aria-hidden />LinkedIn
          </a>
        </div>
      </div>
      <Edge shape={0} className="text-sand" />
    </section>
  );
};

export default Presentation;
