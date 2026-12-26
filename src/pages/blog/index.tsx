import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Seo from '@/components/Seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Edge from '@/components/Edge';
import { posts } from '@/posts';

const pt = { intro: 'Testes, medições e o que aprendi fazendo apps.' };
const en: typeof pt = { intro: 'Tests, measurements and what I learn building apps.' };

export default function Blog() {
  const { locale } = useRouter();
  const english = locale === 'en-US';
  const texts = english ? en : pt;

  return (
    <>
      <Seo title={english ? "Caio Nunes’ blog" : "Blog do Caio Nunes"} description={texts.intro} path="/blog" card="blog" />
      <Header />
      <main id="main" className="bg-paper text-coal dark:bg-rock dark:text-paper">
        <header className="bg-sky text-ink">
          <div className="shell pb-8 pt-10 sm:pb-12 sm:pt-16">
            <h1 className="text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[.98] tracking-[-0.035em]">Blog</h1>
            <p className="mt-4 text-xl font-semibold">{texts.intro}</p>
          </div>
          <Edge shape={0} className="text-grass" />
          <div className="bg-grass"><Edge shape={1} className="text-paper dark:text-rock" /></div>
        </header>
        <ul className="shell grid gap-12 pb-24 pt-10">
          {posts.map((post) => {
            const text = english ? post.en : post.pt;
            return (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group grid items-center gap-6 md:grid-cols-2 md:gap-10">
                  <Image className="rounded-2xl" width={1200} height={630} sizes="(min-width: 768px) 50vw, 100vw" src={`/cards/${post.slug}-${english ? 'en' : 'pt'}.jpg`} alt="" priority />
                  <div>
                    <time dateTime={post.published} className="text-base font-semibold opacity-80">{text.date}</time>
                    <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight decoration-4 underline-offset-4 group-hover:underline sm:text-4xl">{text.title}</h2>
                    <p className="mt-3 text-lg leading-relaxed">{text.description}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer />
    </>
  );
}
