import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Article, { A, Code, H2 } from '@/components/Article';
import { bloodPost, rubroPost } from '@/posts';

// Imagens que já estão em public/blog, com largura e altura. Sem a entrada, a figura não aparece.
const shots: Record<string, [number, number]> = {
  'rubro-galeria': [1200, 852],
  'rubro-cor': [1200, 852],
};

const Shot = ({ name, alt, caption }: { name: string; alt: string; caption: string }) => {
  if (!shots[name]) return null;
  const [width, height] = shots[name];
  return (
    <figure className="py-4">
      <Image className="h-auto w-full rounded-2xl" src={`/blog/${name}.webp`} width={width} height={height} sizes="(min-width: 768px) 46rem, 100vw" alt={alt} />
      <figcaption className="mt-3 text-base opacity-80">{caption}</figcaption>
    </figure>
  );
};

const addCode = `$ npx rubro add card
added    src/ui/card.blood
added    src/ui/theme.blood`;

const useCode = `rubro.card_button(mut v, "tim", "Open Tim Maia", .Open) { v =>
    rubro.card_title(mut v, "title", "Tim Maia")
    rubro.card_text(mut v, "text", "12 songs")
}`;

const colorCode = `pub const LIGHT: Theme = Theme {
    accent: native.rgb(0x0055FF)`;

const diffCode = `$ npx rubro diff theme
theme: - is yours, + is Rubro's
 pub const LIGHT: Theme = Theme {
-    accent: native.rgb(0x0055FF)
+    accent: native.rgb(0xC4122F)
     on_accent: native.rgb(0xFFFFFF)`;

const links = {
  repo: 'https://github.com/caionunespn/rubro',
  issues: 'https://github.com/caionunespn/rubro/issues',
  docs: 'https://rubro-ui.pages.dev',
  docsPt: 'https://rubro-ui.pages.dev/pt/',
  blood: 'https://github.com/erkamyaman/blood-native',
  shadcn: 'https://ui.shadcn.com',
  contrast: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
};
const Previous = ({ children }: { children: React.ReactNode }) => (
  <Link href={`/blog/${bloodPost.slug}`} className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#d8432b]">{children}</Link>
);

const Portuguese = () => (
  <>
    <p>O <A href={links.blood}>Blood Native</A> dá as peças básicas de um app: texto, linha, coluna, lista. Card, chip e campo com mensagem de erro ficam por sua conta. No <Previous>Bloodify</Previous>, meu app de música, foi tudo desenhado do zero. E não fui só eu: de quatro apps públicos que entraram numa comparação, três tinham feito o próprio card à mão.</p>
    <p>No React, eu resolveria isso com <A href={links.shadcn}>shadcn/ui</A>. Para Blood Native não achei nada parecido, então fiz o Rubro.</p>

    <H2>O que é o Rubro</H2>
    <p>É um kit de componentes que você copia para o seu app. Um comando traz o arquivo:</p>
    <Code>{addCode}</Code>
    <p>O card usa as cores do tema, por isso os dois vêm juntos. A partir daí é código seu, sem pacote do Rubro nas dependências. Para usar:</p>
    <Code>{useCode}</Code>
    <Shot name="rubro-galeria" alt="Três telas feitas com o Rubro: uma lista de discos com chips, uma tela de ajustes no modo escuro e um perfil com avatares" caption="Telas da galeria do Rubro, na prévia do navegador." />

    <H2>O que vem no kit</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Ações:</strong> botão e chip</li>
      <li><strong>Conteúdo:</strong> card, item de lista e avatar</li>
      <li><strong>Formulário:</strong> campo de texto com dica e erro</li>
      <li><strong>Feedback:</strong> barra de progresso, skeleton e toast</li>
      <li><strong>Navegação:</strong> sheet</li>
    </ul>
    <p>Todos têm modo escuro, e botões, cards e campos crescem com o tamanho de texto do sistema. Botões, chips e campos têm nome para o leitor de tela.</p>

    <H2>Por que copiar em vez de instalar</H2>
    <p>O Blood Native é novo e muda rápido. Se uma versão quebra um componente que está numa biblioteca, você espera alguém publicar a correção. Se o arquivo está em <code>src/ui/</code>, você abre e conserta.</p>
    <p>Personalizar também fica simples. Quer outra cor? Troque uma linha do tema:</p>
    <Code>{colorCode}</Code>
    <Shot name="rubro-cor" alt="A mesma tela com o vermelho do Rubro e com um azul no lugar" caption="A mesma tela depois de trocar uma linha." />
    <p>O preço é que as correções não chegam sozinhas. Para ver o que mudou entre a sua cópia e o Rubro, existe o <code className="whitespace-nowrap">rubro diff</code>:</p>
    <Code>{diffCode}</Code>

    <H2>O que aprendi fazendo</H2>
    <p><strong>O compilador do Blood é rígido, e isso ajuda.</strong> O primeiro card clicável nem compilou, porque uma closure não pode mover um valor que capturou. Tive que abrir e fechar a view na mão. Deu mais trabalho, mas o erro apareceu antes de o app abrir.</p>
    <p><strong>Teste verde não substitui olhar a tela.</strong> Um botão que devia ser só texto passou em todos os testes e apareceu com borda. O Blood Native trata borda transparente como borda sem cor definida, e pinta mesmo assim.</p>
    <p><strong>Contraste se mede.</strong> O primeiro vermelho do modo escuro dava 4,56 com texto branco. A <A href={links.contrast}>WCAG</A> pede 4,5, então passava raspando. O atual dá 5,25.</p>

    <H2>Quando não usar</H2>
    <p>O Rubro está em fase alfa, assim como o Blood Native, e até a 1.0 nomes e parâmetros podem mudar. Ele foi testado no Chrome, em um emulador e em um celular Android, mas ainda não em um iPhone. E se o seu time prefere atualizar tudo com um comando, uma dependência comum serve melhor.</p>

    <H2>Experimente</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li><A href={links.docsPt}>Documentação</A>, com uma demonstração de cada componente</li>
      <li><A href={links.repo}>Código no GitHub</A>, com licença MIT-0 nos componentes</li>
    </ul>
    <p>Sentiu falta de algum componente, ou testou em um iPhone? <A href={links.issues}>Abra uma issue</A>. É o que mais ajuda agora.</p>
  </>
);

const English = () => (
  <>
    <p><A href={links.blood}>Blood Native</A> gives you the basic pieces of an app: text, rows, columns, lists. Cards, chips and fields with an error message are up to you. In <Previous>Bloodify</Previous>, my music app, all of that was drawn from scratch. I wasn&apos;t the only one: out of four public apps in a comparison, three had made their own card by hand.</p>
    <p>In React I would reach for <A href={links.shadcn}>shadcn/ui</A>. I found nothing like it for Blood Native, so I made Rubro.</p>

    <H2>What Rubro is</H2>
    <p>It&apos;s a set of components you copy into your app. One command brings the file:</p>
    <Code>{addCode}</Code>
    <p>The card takes its colors from the theme, so they come together. From then on it&apos;s your code, with no Rubro package in your dependencies. To use it:</p>
    <Code>{useCode}</Code>
    <Shot name="rubro-galeria" alt="Three screens made with Rubro: a list of records with chips, a settings screen in dark mode and a profile with avatars" caption="Screens of the Rubro gallery, in the browser preview." />

    <H2>What&apos;s in the kit</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Actions:</strong> button and chip</li>
      <li><strong>Content:</strong> card, list item and avatar</li>
      <li><strong>Forms:</strong> text field with a hint and an error</li>
      <li><strong>Feedback:</strong> progress bar, skeleton and toast</li>
      <li><strong>Navigation:</strong> sheet</li>
    </ul>
    <p>They all have a dark mode, and buttons, cards and fields grow with the text size of the system. Buttons, chips and fields have a name for screen readers.</p>

    <H2>Why copy instead of install</H2>
    <p>Blood Native is young and changes fast. If a new version breaks a component in a library, you wait for somebody to publish a fix. If the file is in your <code>src/ui/</code>, you open it and fix it.</p>
    <p>It also makes customizing simple. Want another color? Change one line of the theme:</p>
    <Code>{colorCode}</Code>
    <Shot name="rubro-cor" alt="The same screen with Rubro's red and with a blue in its place" caption="The same screen after changing one line." />
    <p>The price is that fixes don&apos;t reach you by themselves. To see what differs between your copy and Rubro, there is <code className="whitespace-nowrap">rubro diff</code>:</p>
    <Code>{diffCode}</Code>

    <H2>What I learned</H2>
    <p><strong>The Blood compiler is strict, and that helps.</strong> The first pressable card didn&apos;t even compile, because a closure can&apos;t move a value it captured. I had to open and close the view by hand. It was more work, but the error showed up before the app ever opened.</p>
    <p><strong>Passing tests don&apos;t replace looking at the screen.</strong> A button that should be only text passed every test and showed up with a border. Blood Native treats a transparent border as one with no color set, and paints it anyway.</p>
    <p><strong>Contrast has to be measured.</strong> The first red for dark mode had 4.56 against white text. <A href={links.contrast}>WCAG</A> asks for 4.5, so it barely passed. The current one has 5.25.</p>

    <H2>When not to use it</H2>
    <p>Rubro is an early alpha, and so is Blood Native. Names and parameters can change until 1.0. It was tested in Chrome, on an Android emulator and on an Android phone, but not on an iPhone yet. And if your team would rather update everything with one command, a regular dependency is a better fit.</p>

    <H2>Try it</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li><A href={links.docs}>Documentation</A>, with a live demo of every component</li>
      <li><A href={links.repo}>Code on GitHub</A>, with the components under MIT-0</li>
    </ul>
    <p>Missing a component, or tried it on an iPhone? <A href={links.issues}>Open an issue</A>. That&apos;s what helps most right now.</p>
  </>
);

export default function RubroArticle() {
  return <Article post={rubroPost}>{useRouter().locale === 'en-US' ? <English /> : <Portuguese />}</Article>;
}
