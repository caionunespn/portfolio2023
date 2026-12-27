import Link from 'next/link';
import { useRouter } from 'next/router';
import Seo from '@/components/Seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Edge from '@/components/Edge';
import { site, type Post } from '@/posts';

export const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#d8432b]">{children}</a>
);
export const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="pt-8 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{children}</h2>;
export const Code = ({ children }: { children: string }) => (
  <pre tabIndex={0} className="overflow-x-auto rounded-2xl bg-coal p-5 text-[.95rem] leading-relaxed text-paper"><code>{children}</code></pre>
);

const Article = ({ post, children }: { post: Post; children: React.ReactNode }) => {
  const english = useRouter().locale === 'en-US';
  const { title, description, date } = english ? post.en : post.pt;

  return (
    <>
      <Seo title={`${title} | Caio Nunes`} description={description} path={`/blog/${post.slug}`} card={post.slug} published={post.published}
        data={{ '@type': 'BlogPosting', headline: title, datePublished: post.published, author: { '@type': 'Person', name: 'Caio Nunes', url: site } }} />
      <Header />
      <main id="main" className="bg-paper text-coal dark:bg-rock dark:text-paper">
        <article>
          <header className="bg-sky text-ink">
            <div className="shell pb-8 pt-10 sm:pb-12 sm:pt-16">
              <h1 className="max-w-5xl text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[.98] tracking-[-0.035em]">{title}</h1>
              <p className="mt-6 text-lg font-semibold">Caio Nunes, <time dateTime={post.published}>{date}</time></p>
            </div>
            <Edge shape={0} className="text-grass" />
            <div className="bg-grass"><Edge shape={1} className="text-paper dark:text-rock" /></div>
          </header>
          <div className="article mx-auto max-w-[46rem] space-y-5 px-5 pb-20 pt-8 leading-relaxed sm:px-8">
            {children}
            <p className="pt-6"><Link href="/blog" className="font-semibold underline decoration-2 underline-offset-4">{english ? 'Back to the blog' : 'Voltar para o blog'}</Link></p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default Article;
