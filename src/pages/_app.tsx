import '@/styles/globals.css'
import type { AppProps } from 'next/app';
import { ThemeProvider } from "next-themes"
import { Bricolage_Grotesque } from 'next/font/google';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { getKeys } from '@/languages';

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'] });

export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter();
  const meta = getKeys("meta", locale) as any;

  return (
    <>
      <Head>
        <title key="title">Caio Nunes</title>
        <meta key="description" name="description" content={meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </Head>
      <style jsx global>{`:root { --font-bricolage: ${bricolage.style.fontFamily}; }`}</style>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
}
