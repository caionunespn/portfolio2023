import Head from 'next/head';
import { useRouter } from 'next/router';
import { site } from '@/posts';

interface Props { title: string; description: string; path: string; card: string; published?: string; data?: object }

// Título, busca e card de compartilhamento. `card` é o nome em public/cards, sem o idioma.
const Seo = ({ title, description, path, card, published, data }: Props) => {
  const english = useRouter().locale === 'en-US';
  const url = `${site}${english ? '/en-US' : ''}${path}`;
  const image = `${site}/cards/${card}-${english ? 'en' : 'pt'}.jpg`;

  return (
    <Head>
      <title key="title">{title}</title>
      <meta key="description" name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="pt-BR" href={`${site}${path}`} />
      <link rel="alternate" hrefLang="en-US" href={`${site}/en-US${path}`} />
      <link rel="alternate" hrefLang="x-default" href={`${site}${path}`} />
      <meta property="og:type" content={published ? 'article' : 'website'} />
      <meta property="og:site_name" content="Caio Nunes" />
      <meta property="og:title" content={title.replace(' | Caio Nunes', '')} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={english ? 'en_US' : 'pt_BR'} />
      <meta property="og:locale:alternate" content={english ? 'pt_BR' : 'en_US'} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title.replace(' | Caio Nunes', '')} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="author" content="Caio Nunes" />
      {published && <meta property="article:published_time" content={published} />}
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', url, image, description, inLanguage: english ? 'en-US' : 'pt-BR', ...data }) }} />}
    </Head>
  );
};

export default Seo;
