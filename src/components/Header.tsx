import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { FiMenu, FiMoon, FiSun } from 'react-icons/fi';
import { getKeys } from '@/languages';

const Header = () => {
  const { locale, pathname } = useRouter();
  const texts = getKeys("header", locale) as any;
  const { resolvedTheme, setTheme } = useTheme();
  const otherLocale = locale === 'en-US' ? 'pt-BR' : 'en-US';

  const links = [
    ['/#projects', texts.projects],
    ['/#experience', texts.professional],
    ['/#education', texts.education],
    ['/#skills', texts.skills],
    ['/blog', texts.blog],
    ['/#contact', texts.contact],
  ];

  return (
    <header className="sticky top-0 z-20 bg-sky text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-30 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2 focus:text-coal">
        {texts.skip}
      </a>
      <div className="shell flex h-16 items-center gap-1">
        <Link href="/" className="mr-auto text-xl font-extrabold tracking-tight">Caio Nunes</Link>
        <nav className="mr-3 hidden gap-1 lg:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-xl px-3 py-2 font-semibold hover:bg-ink/10">{label}</Link>
          ))}
        </nav>
        <Link
          href={pathname}
          locale={otherLocale}
          scroll={false}
          hrefLang={otherLocale}
          lang={otherLocale}
          aria-label={`${texts.languageShort}: ${texts.language}`}
          title={texts.language}
          className="icon-button"
        >
          {texts.languageShort}
        </Link>
        <button type="button" className="icon-button" aria-label={texts.theme} title={texts.theme} onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
          <FiMoon size={20} aria-hidden className="dark:hidden" />
          <FiSun size={20} aria-hidden className="hidden dark:block" />
        </button>
        <button type="button" className="icon-button lg:hidden" aria-label={texts.menu} popoverTarget="menu">
          <FiMenu size={22} aria-hidden />
        </button>
        <nav id="menu" popover="auto" className="menu w-60 rounded-2xl bg-paper p-2 text-coal shadow-2xl lg:hidden">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => document.getElementById('menu')?.hidePopover()} className="block rounded-lg px-4 py-3 text-xl font-bold hover:bg-sun">{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
