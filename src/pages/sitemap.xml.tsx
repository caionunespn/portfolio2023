import type { GetServerSideProps } from 'next';
import { posts, site } from '@/posts';

const entry = (path: string, modified?: string) => ['', '/en-US'].map((prefix) => `<url><loc>${site}${prefix}${path}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ''}${
  [['pt-BR', ''], ['en-US', '/en-US'], ['x-default', '']].map(([lang, other]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${site}${other}${path}"/>`).join('')
}</url>`).join('');

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'application/xml');
  res.end(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${
    entry('')}${entry('/blog', posts[0].published)}${posts.map((post) => entry(`/blog/${post.slug}`, post.published)).join('')}</urlset>`);
  return { props: {} };
};

export default function Sitemap() { return null; }
