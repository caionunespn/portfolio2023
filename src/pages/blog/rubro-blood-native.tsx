import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Article, { A, Code, H2 } from '@/components/Article';
import { bloodPost, rubroPost } from '@/posts';

// Imagens que já estão em public/blog, com largura e altura. Sem a entrada, a figura não aparece.
const shots: Record<string, [number, number]> = {
  'rubro-galeria': [1200, 852],
  'rubro-cor': [1200, 852],
  'rubro-sheet': [1200, 852],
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

const colorCode = `pub const LIGHT: Theme = Theme {
    accent: native.rgb(0x0055FF)`;

const pressCode = `let _ = v.begin(key, native.V_VIEW, style)
defer v.close()
v.on_press(move msg)`;

const diffCode = `$ npx rubro diff theme
theme: - is yours, + is Rubro's
 pub const LIGHT: Theme = Theme {
-    accent: native.rgb(0x0055FF)
+    accent: native.rgb(0xC4122F)
     on_accent: native.rgb(0xFFFFFF)`;

const links = {
  repo: 'https://github.com/caionunespn/rubro',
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
    <p>No <Previous>post anterior</Previous> eu fiz o exame de sangue: o mesmo app em Blood Native e em React Native, medido no celular. Agora é a vez da doação.</p>
    <p>O <A href={links.docsPt}>Rubro</A> é um kit com dez componentes para <A href={links.blood}>Blood Native</A>. Você escolhe um, roda um comando e o código dele vai parar dentro do seu app:</p>
    <Code>{addCode}</Code>
    <p>Pronto, o card é seu. Pode mudar o raio, o espaçamento, o nome da função. Se você usa <A href={links.shadcn}>shadcn/ui</A>, já conhece a ideia. E sim, o nome é por causa da cor.</p>
    <Shot name="rubro-galeria" alt="Três telas feitas com o Rubro: uma lista de discos com chips, uma tela de ajustes no modo escuro e um perfil com avatares" caption="Telas da galeria do Rubro, na prévia do navegador." />

    <H2>Por que doar em vez de emprestar</H2>
    <p>Uma biblioteca empresta: o componente fica lá, e você usa as opções que deram para você. O Blood Native é novo e muda rápido. Quando uma versão quebra um componente de biblioteca, você espera alguém publicar a correção. Quando o arquivo está em <code>src/ui/</code>, você abre e conserta.</p>
    <p>Os candidatos saíram de uma comparação entre quatro apps públicos feitos com Blood Native. Três tinham desenhado o próprio card, à mão. É uma amostra minúscula, mas serviu para saber por onde começar.</p>

    <H2>Não gostou do vermelho?</H2>
    <p>Troque uma linha do tema:</p>
    <Code>{colorCode}</Code>
    <Shot name="rubro-cor" alt="A mesma tela com o vermelho do Rubro e com um azul no lugar" caption="Sangue azul também serve." />
    <p>Só confira o contraste do texto em cima da cor nova. O primeiro vermelho do modo escuro dava 4,56 com o branco, e a <A href={links.contrast}>WCAG</A> pede 4,5. Passava raspando, então ele escureceu e foi para 5,25.</p>

    <H2>Teve rejeição</H2>
    <p>O compilador do Blood recusou o primeiro card clicável. A mensagem do toque precisa ser movida para a view, e uma closure não pode mover um valor que capturou. A saída foi abrir e fechar a view na mão, sem closure no meio:</p>
    <Code>{pressCode}</Code>
    <p>O <code>defer</code> fecha a view em qualquer saída da função.</p>
    <p>O compilador não pega tudo. A versão 0.1.2 ganhou um botão sem borda nenhuma, só com texto. Os 87 testes passaram, e na foto da tela lá estava a borda. O Blood Native entende uma borda transparente como uma borda sem cor escolhida e pinta com a cor do texto. O teste agora confere a largura, e o hábito de olhar a tela continua.</p>

    <H2>Depois da transfusão</H2>
    <p>O sangue é seu, e o cuidado também. Uma correção no Rubro não chega sozinha ao seu app. Para saber o que mudou, existe o <code className="whitespace-nowrap">rubro diff</code>. Aqui, em um app que trocou o vermelho por azul (cortei algumas linhas):</p>
    <Code>{diffCode}</Code>
    <p>O <code>add</code> não passa por cima do que você editou: ele para e avisa. Juntar as duas versões é trabalho manual, e cresce com o quanto você mexeu.</p>
    <Shot name="rubro-sheet" alt="Sheet aberto sobre uma lista de discos, com chips de gênero e um botão, nos modos claro e escuro" caption="Sheet, chips e botão juntos, na prévia do navegador." />

    <H2>Contraindicações</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Você precisa de estabilidade.</strong> O Rubro está em fase alfa, assim como o Blood Native. Até a 1.0, nomes e parâmetros podem mudar.</li>
      <li><strong>Você quer atualizar com um comando.</strong> Se ninguém no time vai olhar um diff, uma dependência com versão é melhor.</li>
      <li><strong>Você precisa de garantia no iPhone.</strong> Os testes foram no Chrome, em um emulador e em um celular Android. Falta o iPhone.</li>
    </ul>

    <H2>Leve o seu</H2>
    <p>A <A href={links.docsPt}>documentação</A> tem uma demonstração de cada componente para mexer, e o código está no <A href={links.repo}>GitHub</A>. Os componentes têm licença MIT-0: use sem dar crédito.</p>
    <p>E se você tem um iPhone e um app em Blood Native, estou procurando doadores de teste.</p>
  </>
);

const English = () => (
  <>
    <p>The <Previous>previous post</Previous> was the blood test: the same app in Blood Native and in React Native, measured on a phone. This one is the blood drive.</p>
    <p><A href={links.docs}>Rubro</A> is a kit of ten components for <A href={links.blood}>Blood Native</A>. Pick one, run a command, and its code lands in your app:</p>
    <Code>{addCode}</Code>
    <p>That card is yours now. Change the corners, the padding, the name of the function. If you use <A href={links.shadcn}>shadcn/ui</A>, you know the idea. The name is Portuguese for a deep red, which seemed right for something built on Blood.</p>
    <Shot name="rubro-galeria" alt="Three screens made with Rubro: a list of records with chips, a settings screen in dark mode and a profile with avatars" caption="Screens of the Rubro gallery, in the browser preview." />

    <H2>Why donate instead of lend</H2>
    <p>A library lends you a component: it stays over there, and you get the options you were given. Blood Native is young and changes fast. When a new version breaks a library component, you wait for somebody to publish a fix. When the file is in your <code>src/ui/</code>, you open it and fix it.</p>
    <p>The candidates came from comparing four public apps written with Blood Native. Three of them had drawn their own card by hand. It&apos;s a tiny sample, but it showed where to start.</p>

    <H2>Not a fan of red?</H2>
    <p>Change one line of the theme:</p>
    <Code>{colorCode}</Code>
    <Shot name="rubro-cor" alt="The same screen with Rubro's red and with a blue in its place" caption="Blue blood works too." />
    <p>Just check the contrast of the text on your new color. The first red for dark mode had 4.56 against white, and <A href={links.contrast}>WCAG</A> asks for 4.5. That was too close, so it got darker and is now at 5.25.</p>

    <H2>There was some rejection</H2>
    <p>The Blood compiler refused the first pressable card. The message for the tap has to be moved into the view, and a closure can&apos;t move a value it captured. The way out was to open and close the view by hand, with no closure in between:</p>
    <Code>{pressCode}</Code>
    <p><code>defer</code> closes the view however the function ends.</p>
    <p>The compiler doesn&apos;t catch everything. Version 0.1.2 added a button with no border at all, only text. All 87 tests passed, and in the screenshot there it was: a border. Blood Native reads a transparent border color as no color chosen, and paints it like the text. The test checks the width now, and looking at the actual screen stays part of the routine.</p>

    <H2>After the transfusion</H2>
    <p>The blood is yours, and so is the aftercare. A fix in Rubro doesn&apos;t reach your app by itself. To see what changed, there is <code className="whitespace-nowrap">rubro diff</code>. Here it is in an app that swapped the red for a blue (I cut a few lines):</p>
    <Code>{diffCode}</Code>
    <p><code>add</code> won&apos;t write over a file you edited. It stops and tells you. Merging the two versions is manual work, and the more you changed, the more there is.</p>
    <Shot name="rubro-sheet" alt="A sheet open over a list of records, with genre chips and a button, in light and dark mode" caption="Sheet, chips and button together, in the browser preview." />

    <H2>Side effects</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li><strong>You need it to be stable.</strong> Rubro is an early alpha, and so is Blood Native. Names and parameters can change until 1.0.</li>
      <li><strong>You want updates in one command.</strong> If nobody on the team is going to read a diff, a versioned dependency is a better deal.</li>
      <li><strong>You need it to be proven on an iPhone.</strong> It was tested in Chrome, on an Android emulator and on an Android phone. The iPhone is still missing.</li>
    </ul>

    <H2>Take yours</H2>
    <p>The <A href={links.docs}>documentation</A> has a live demo of every component, and the code is on <A href={links.repo}>GitHub</A>. The components are MIT-0, so you don&apos;t need to credit anyone.</p>
    <p>And if you have an iPhone and a Blood Native app, I&apos;m looking for test donors.</p>
  </>
);

export default function RubroArticle() {
  return <Article post={rubroPost}>{useRouter().locale === 'en-US' ? <English /> : <Portuguese />}</Article>;
}
