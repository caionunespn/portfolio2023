import { useRouter } from 'next/router';
import { getKeys } from '@/languages';

const Footer = () => {
  const { locale } = useRouter();
  const texts = getKeys("footer", locale) as any;

  return (
    <footer className="bg-rock py-8 text-base">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-3">
        <p>© {new Date().getFullYear()} Caio Nunes. {texts.rights} {texts.developed}.</p>
        <p className="flex gap-6">
          <a href="https://www.linkedin.com/in/caio-nunes-08b51317b/" className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/caionunespn" className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
