import Seo from '@/components/Seo';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Edge from '@/components/Edge';
import Clip from '@/components/Clip';
import { BarChart, DataTable, ThreadChart, type BarGroup, type Series } from '@/components/Charts';
import { bloodPost, site } from '@/posts';

const path = `/blog/${bloodPost.slug}`;

// Medianas, com o menor e o maior valor, de bench/*.jsonl no repositório do Bloodify.
const pair = (label: string, blood: [number, number, number], rn: [number, number, number]): BarGroup => ({
  label,
  bars: [
    { series: 'blood', value: blood[0], min: blood[1], max: blood[2] },
    { series: 'rn', value: rn[0], min: rn[1], max: rn[2] },
  ],
});
const words = [
  pair('caetano veloso', [9.6, 9, 12.4], [61.9, 60.4, 65.6]),
  pair('aguas de marco', [13.2, 11.4, 16.5], [69.7, 67.1, 74.8]),
  pair('samba da bencao', [12.6, 11.9, 15.1], [69, 66.3, 70.8]),
  pair('construcao', [15.9, 14.5, 20.6], [85.7, 82.4, 94.7]),
  pair('alvorda', [17.8, 16.1, 23.7], [90.4, 83.5, 97.9]),
];
const cpu = (code: string, app: string) => [pair(code, [14.2, 9, 23.7], [70.5, 60.4, 97.9]), pair(app, [55.8, 39.1, 86.6], [159.7, 118.4, 266.5])];
const wait = (label: string) => [pair(label, [47.8, 12.5, 151.5], [148.4, 47.1, 319.5])];
const threads = [
  { series: 'blood' as Series, code: 19.2, ui: 21.6, render: 37.6, total: 113.8 },
  { series: 'rn' as Series, code: 5.2, ui: 17.3, render: 37.9, total: 93.7 },
  { series: 'rnjs' as Series, code: 26.2, ui: 19.2, render: 36.8, total: 115.7 },
];

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#d8432b]">{children}</a>
);
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="pt-8 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{children}</h2>;
const Code = ({ children }: { children: string }) => (
  <pre tabIndex={0} className="overflow-x-auto rounded-2xl bg-coal p-5 text-[.95rem] leading-relaxed text-paper"><code>{children}</code></pre>
);

const bloodCode = `let angle = v.spring("vinyl_spin", s.angle, native.Motion {
    stiffness: 110.0
    damping: 21.0
})

v.col("disc", native.Style { rotate: angle }) { v =>
    ...
}`;
const rnCode = `Animated.loop(
  Animated.timing(turn, {
    toValue: 1,
    duration: 360000 / 42,
    easing: Easing.linear,
    useNativeDriver: true,
  })
).start()`;

const searchCode = `priv fn song_score(t: Track, words: Vec<str>) -> u64 {
    let total: u64 = 0
    for w in words {
        let score = word_score(t.key, t.key_title, w)
        if score == 0 { return 0 }
        total += score
    }
    total
}`;

const pt = {
  ...bloodPost.pt,
  names: { blood: 'Blood Native', rn: 'React Native', rnjs: 'React Native sem native driver' },
  table: 'Ver os números em tabela',
  range: 'de menor a maior,',
  references: 'Referências',
  back: 'Voltar para o blog',
};
const en: typeof pt = {
  ...bloodPost.en,
  names: { blood: 'Blood Native', rn: 'React Native', rnjs: 'React Native without native driver' },
  table: 'See the numbers as a table',
  range: 'lowest to highest,',
  references: 'References',
  back: 'Back to the blog',
};

const blood = <A href="https://blood-lang.org">Blood</A>;
const bloodNative = <A href="https://github.com/erkamyaman/blood-native">Blood Native</A>;
const links = {
  repo: 'https://github.com/caionunespn/bloodify',
  bench: 'https://github.com/erkamyaman/blood-native/tree/main/examples/bench',
  arch: 'https://github.com/erkamyaman/blood-native/blob/main/docs/ARCHITECTURE.md',
  issues: 'https://github.com/erkamyaman/blood-native/issues',
  hermes: 'https://reactnative.dev/docs/hermes',
  fiber: 'https://github.com/acdlite/react-fiber-architecture',
  fabric: 'https://reactnative.dev/architecture/fabric-renderer',
  anim: 'https://reactnative.dev/docs/animations#using-the-native-driver',
  ng: 'https://github.com/coralogix/ng-native',
  rate: 'https://developer.android.com/media/optimize/performance/frame-rate',
  rea: 'https://docs.swmansion.com/react-native-reanimated/',
  mb: 'https://musicbrainz.org',
};
const contributions = 'https://github.com/erkamyaman/blood-native/pulls?q=is%3Apr+author%3Acaionunespn';

const Portuguese = () => (
  <>
    <p>Comecei a contribuir com o {bloodNative} e quis entender como ele se sai contra o React Native, que é com o que eu trabalho. O projeto permite escrever apps de iOS e Android em {blood}, uma linguagem compilada da Anomaly, e o <A href={links.bench}>benchmark do repositório</A> mostra uma busca até 13 vezes mais rápida: 7,2 ms contra 93,7 ms.</p>
    <p>Esses números vêm de um simulador de iPhone em um Mac M4, e o próprio README avisa que nenhum celular de verdade foi medido. Então criei o <A href={links.repo}>Bloodify</A>, um app de música feito para esse comparativo, refiz em React Native com as mesmas telas e funções e coloquei os dois em um Galaxy A07.</p>

    <Clip name="bloodify" width={1200} height={852} label="Três telas do Bloodify em uso: início, player com vídeo e busca" caption="O Bloodify em Blood Native: início, player e busca. Vermelho, claro." />

    <p>O resultado do exame, pra quem estiver com pressa:</p>
    <DataTable head={['', pt.names.blood, pt.names.rn]} rows={[
      ['Busca, CPU do código por letra', '14 ms', '71 ms'],
      ['Busca, espera pelo resultado', '48 ms', '148 ms'],
      ['Player animado, CPU', '114%', '94%'],
      ['Player animado, quadros', '60 fps', '60 fps'],
      ['Abertura', '1,07 s', '0,92 s'],
      ['Memória', '388 MB', '343 MB'],
    ]} />

    <H2>O que muda por baixo</H2>
    <p>No React Native, os componentes rodam no <A href={links.hermes}>Hermes</A>. O <A href={links.fiber}>Fiber</A>, o reconciliador do React, compara a árvore nova com a anterior, e o <A href={links.fabric}>Fabric</A> transforma o resultado em views nativas, com o layout calculado pelo Yoga.</p>
    <p>Acontece que o Fabric não depende do React. Ele expõe uma API pequena em <code>global.nativeFabricUIManager</code>, com operações para criar um nó, clonar e fazer o commit da árvore. O React é um cliente dessa API. O <A href={links.ng}>ng-native</A> mostrou que o Angular também pode ser, e o Blood Native segue a mesma ideia.</p>
    <Pipeline shared="Fabric, Yoga e views nativas" columns={[
      ['Blood Native', ['draw() em Blood', 'Diff em Blood', 'Lista de operações'], 'Código de máquina'],
      ['React Native', ['Componentes em JSX', 'Elementos do React', 'Diff no Fiber'], 'JavaScript no Hermes'],
    ]} caption="As duas versões terminam no mesmo renderizador. A diferença está no que roda antes dele." />
    <p>A cada mensagem, a função <code>draw</code> descreve a tela inteira. As views são comparadas por caminho e tipo, o diff vira uma lista de operações em palavras de 32 bits e o host, uma camada pequena em JavaScript, aplica tudo em um único commit. A <A href={links.arch}>documentação de arquitetura</A> do projeto explica isso muito bem e vale a leitura mesmo para quem nunca vai escrever uma linha de Blood.</p>

    <H2>Primeiro susto: 17 fps</H2>
    <p>Na primeira medição, o player com o disco girando ficou em 17 quadros por segundo, com a thread de JavaScript em 100%. Um diagnóstico curioso para um app escrito em Blood.</p>
    <p>A explicação está no modo de desenvolvimento. Para ter hot reload, o Blood Native converte o código para JavaScript, e a documentação diz que essa cópia é cerca de 60 vezes mais lenta. Em release o código vira uma biblioteca nativa ARM64. Com isso, e sem calcular a rotação do disco quando ele está fora da tela, o player chegou aos 60 fps.</p>
    <p>Fica a dica: não tire conclusões de performance do modo dev. Vale para o React Native também.</p>

    <H2>Animação: ponto para o React Native</H2>
    <Clip name="vinil" width={800} height={852} label="Disco de vinil girando no player em Blood Native e em React Native" caption="Blood Native à esquerda, React Native à direita. Tim Maia em dose dupla." />
    <p>Com os dois em release, o React Native empatou ou foi melhor em quase tudo. Um dos casos era erro meu: no player com vídeo, o Blood Native ficava preso em 30 fps, com um quadro exatamente a cada 33 ms. Intervalo tão regular costuma ser sincronismo, não falta de CPU. A view de vídeo que eu usava pedia ao Android a <A href={links.rate}>taxa de quadros</A> do próprio vídeo, 30 Hz, e o app inteiro ia junto. Troquei por uma <code>TextureView</code>, a mesma da versão em React Native, e o problema sumiu.</p>
    <p>Depois da correção os dois ficaram em 60 fps, mas o custo continuou diferente: 114% de CPU no Blood Native e 94% no React Native, em que 100% equivale a um núcleo ocupado.</p>
    <p>A suspeita era o <A href={links.anim}>native driver</A>. Para confirmar, medi uma terceira versão, com o mesmo app em React Native e <code>useNativeDriver: false</code>.</p>
    <ThreadChart title="CPU no player com o disco girando, por thread" note="100% é um núcleo. Mediana de 8 rodadas." names={pt.names} threads={['Código do app', 'UI', 'Renderização', 'Outras']} rows={threads} texts={{ table: pt.table, total: 'Total', group: 'Versão' }} />
    <p>Sem o native driver, o React Native sobe para 116% e a vantagem desaparece. A thread que roda o código do app explica quase tudo: ela passa de 5% para 26%.</p>
    <p>O código mostra o porquê. No React Native a animação é declarada uma vez e segue sozinha na UI thread:</p>
    <Code>{rnCode}</Code>
    <p>No Blood Native, <code>v.spring</code> devolve um número, o valor da mola naquele instante. Enquanto ela se move, cada quadro passa por <code>draw</code>, diff e commit:</p>
    <Code>{bloodCode}</Code>
    <p>É um modelo simples e igual em todas as plataformas, mas cobra a conta 60 vezes por segundo. Ainda assim, quando os dois precisam executar código em todo quadro, a thread do Blood gasta 19% e a do JavaScript, 26%.</p>
    <p>O React Native também abriu mais rápido, 0,92 contra 1,07 segundo até a tela inicial aparecer, e usou uns 45 MB a menos de memória. Desses dois eu ainda não sei a causa.</p>

    <H2>Busca: o Blood em casa</H2>
    <p>Até aqui o app quase não fazia cálculo, e código compilado não ajuda muito a exibir uma imagem. Para testar processamento, coloquei no aparelho 10 mil músicas brasileiras do <A href={links.mb}>MusicBrainz</A> e uma busca que percorre todas a cada letra digitada.</p>
    <Clip name="busca" width={800} height={852} label="Busca sendo digitada em Blood Native e em React Native" caption="A mesma busca, com o mesmo erro de digitação, nas duas versões. Blood Native à esquerda." />
    <p>Cada palavra recebe uma nota por música: 3 se alguma palavra começa com ela, 2 se aparece no meio e 1 se há um erro de digitação, com um bônus quando está no título. Uma música sem alguma das palavras é descartada logo:</p>
    <Code>{searchCode}</Code>
    <p>É um teste que favorece o Blood, e foi escolhido por isso. Em um app de streaming o catálogo fica no servidor. O equivalente real seria a biblioteca offline de quem baixa muita música.</p>
    <BarChart title="CPU por letra digitada" note="Milissegundos, menos é melhor. Mediana de 50 buscas." unit="ms" names={pt.names} texts={{ table: pt.table, range: pt.range, group: 'Medição' }} groups={cpu('Só a thread do código do app', 'App inteiro')} />
    <p>Na thread do código, o Blood Native gastou 5 vezes menos CPU. Esse tempo inclui filtrar e montar a lista de resultados, que não medi separadamente. No app inteiro a diferença cai para 2,9 vezes, porque layout e renderização entram na conta.</p>
    <p>CPU é interessante para quem programa, mas quem usa o app sente a espera. Gravei a tela e contei, quadro a quadro, o tempo entre a letra aparecer no campo e a lista mudar:</p>
    <BarChart title="Espera pelo resultado da busca" note="Milissegundos entre a letra na tela e a lista nova. Mediana de 92 letras em cada app." unit="ms" names={pt.names} texts={{ table: pt.table, range: pt.range, group: 'Medição' }} groups={wait('Da letra até a lista mudar')} />
    <p>São 48 ms contra 148 ms. Em uma tela de 60 Hz, dá uns 3 quadros de espera no Blood Native e 9 no React Native.</p>
    <p>Não foram 13 vezes, mas o teste do repositório é outro: 50 mil nomes, em um iPhone simulado. Aqui a vantagem na thread do código apareceu em todos os textos, de 5,1 a 6,4 vezes:</p>
    <BarChart title="CPU por texto digitado" note="Milissegundos por letra na thread do código. Mediana de 10 rodadas." unit="ms" names={pt.names} texts={{ table: pt.table, range: pt.range, group: 'Texto digitado' }} groups={words} />

    <H2>Metodologia</H2>
    <p>Um script em Python controla o aparelho por <code>adb</code>: abre o app, toca e digita do mesmo jeito nos dois. As duas versões são builds de release ARM64, com React Native 0.88.2, e a ordem muda a cada rodada. Os scripts, os dados e os dois apps estão no <A href={links.repo}>repositório do Bloodify</A>.</p>
    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Busca:</strong> <code>/proc/PID/task/*/schedstat</code>, que dá o tempo de CPU de cada thread em nanossegundos. Foram 10 rodadas com 5 textos, descontando o consumo do app parado.</li>
      <li><strong>Clock:</strong> o Android muda a velocidade do processador conforme a carga, então também contei ciclos com <code>time_in_state</code>. As proporções da busca foram as mesmas, 5 e 2,9 vezes.</li>
      <li><strong>Espera e abertura:</strong> <code>screenrecord</code> e comparação dos quadros do vídeo, em 10 rodadas. Letras que não mudam a lista ficam de fora.</li>
      <li><strong>Telas:</strong> CPU por thread e <code>dumpsys gfxinfo</code> para os quadros. Foram 8 rodadas, com 6 segundos no player.</li>
      <li><strong>Memória:</strong> PSS total do <code>dumpsys meminfo</code>, depois de passar pela tela inicial e pelo player.</li>
    </ul>

    <H2>Ressalvas</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li>É um único aparelho, e os dois apps são meus. Alguém melhor que eu em qualquer um dos lados pode mudar esses números.</li>
      <li>Sobraram diferenças pequenas: ao trocar de música, o Blood Native faz a transição das cores e o React Native troca direto. Nenhuma medição de CPU inclui essa troca.</li>
      <li>A espera tem a precisão de um quadro, uns 17 ms, e gravar a tela também gasta CPU, igual nos dois.</li>
      <li>Consumo de bateria ficou de fora.</li>
    </ul>

    <H2>O que dá para explorar</H2>
    <p>O Blood Native foi publicado em 24 de dezembro, então este é um retrato dos primeiros dias. Pelo que medi, o maior ganho viria de um native driver próprio. Molas que só alteram posição, rotação ou opacidade poderiam ser entregues ao lado nativo, como fazem o Animated e o <A href={links.rea}>Reanimated</A>, deixando o <code>draw</code> para quando o estado muda.</p>
    <p>Outro caminho são as threads. Tirar uma busca como essa da thread principal do JavaScript costuma pedir uma segunda engine ou um módulo nativo. Com lógica compilada, o caminho pode ser mais curto, o que interessa a listas grandes, áudio e imagem. Não sei quanto disso cabe na arquitetura atual, mas é uma das vantagens que eu tentaria aproveitar.</p>
    <p>Também faltam gestos de arrastar dentro de telas com rolagem, um limite que o README já reconhece, e mais medições em celulares de entrada, em que cada milissegundo custa mais caro.</p>
    <p>Tem sido muito bom participar de um projeto open source desde o começo, e há bastante espaço para quem quiser entrar: as <A href={links.issues}>issues</A> são bem descritas, e <A href={contributions}>aqui estão as minhas contribuições</A>. Doar sangue sempre foi uma boa causa.</p>
  </>
);

const English = () => (
  <>
    <p>I started contributing to {bloodNative} and wanted to know how it holds up against React Native, which is what I work with. The project lets you write iOS and Android apps in {blood}, a compiled language by Anomaly, and the <A href={links.bench}>benchmark in the repository</A> shows a search up to 13 times faster: 7.2 ms against 93.7 ms.</p>
    <p>Those numbers come from an iPhone simulator on an M4 Mac, and the README itself says no real phone was measured. So I created <A href={links.repo}>Bloodify</A>, a music app made for this comparison, rebuilt it in React Native with the same screens and features and put both on a Galaxy A07.</p>

    <Clip name="bloodify" width={1200} height={852} label="Three Bloodify screens in use: home, player with video and search" caption="Bloodify in Blood Native: home, player and search. Red, of course." />

    <p>The lab results, if you&apos;re in a hurry:</p>
    <DataTable head={['', en.names.blood, en.names.rn]} rows={[
      ['Search, app code CPU per letter', '14 ms', '71 ms'],
      ['Search, wait for results', '48 ms', '148 ms'],
      ['Animated player, CPU', '114%', '94%'],
      ['Animated player, frames', '60 fps', '60 fps'],
      ['Startup', '1.07 s', '0.92 s'],
      ['Memory', '388 MB', '343 MB'],
    ]} />

    <H2>What changes under the hood</H2>
    <p>In React Native, components run on <A href={links.hermes}>Hermes</A>. <A href={links.fiber}>Fiber</A>, React&apos;s reconciler, compares the new tree with the previous one, and <A href={links.fabric}>Fabric</A> turns the result into native views, with layout computed by Yoga.</p>
    <p>As it turns out, Fabric doesn&apos;t depend on React. It exposes a small API on <code>global.nativeFabricUIManager</code>, with operations to create a node, clone it and commit the tree. React is one client of that API. <A href={links.ng}>ng-native</A> showed that Angular can be another, and Blood Native follows the same idea.</p>
    <Pipeline shared="Fabric, Yoga and native views" columns={[
      ['Blood Native', ['draw() in Blood', 'Diff in Blood', 'List of operations'], 'Machine code'],
      ['React Native', ['JSX components', 'React elements', 'Diff in Fiber'], 'JavaScript on Hermes'],
    ]} caption="Both versions end at the same renderer. The difference is what runs before it." />
    <p>On every message, the <code>draw</code> function describes the whole screen. Views are matched by path and type, the diff becomes a list of operations in 32-bit words, and the host, a small JavaScript layer, applies everything in a single commit. The project&apos;s <A href={links.arch}>architecture document</A> explains this very well, and it&apos;s worth reading even if you never write a line of Blood.</p>

    <H2>First scare: 17 fps</H2>
    <p>In my first measurement, the player with the spinning record ran at 17 frames per second, with the JavaScript thread at 100%. A curious diagnosis for an app written in Blood.</p>
    <p>The explanation is development mode. To support hot reload, Blood Native converts your code to JavaScript, and the docs say that copy is about 60 times slower. In release the code becomes a native ARM64 library. With that, and without computing the record&apos;s rotation while it was off screen, the player reached 60 fps.</p>
    <p>Lesson learned: don&apos;t draw performance conclusions from dev mode. That goes for React Native too.</p>

    <H2>Animation: point to React Native</H2>
    <Clip name="vinil" width={800} height={852} label="Vinyl record spinning in the player in Blood Native and in React Native" caption="Blood Native on the left, React Native on the right. A double dose of Tim Maia." />
    <p>With both in release, React Native tied or did better at almost everything. One of those cases was my own mistake: in the video player, Blood Native was stuck at 30 fps, with one frame exactly every 33 ms. An interval that regular usually means synchronization, not a lack of CPU. The video view I was using asked Android for the video&apos;s own <A href={links.rate}>frame rate</A>, 30 Hz, and the whole app went along with it. I switched to a <code>TextureView</code>, the same one the React Native version uses, and the problem was gone.</p>
    <p>After the fix both ran at 60 fps, but the cost was still different: 114% CPU in Blood Native and 94% in React Native, where 100% is one busy core.</p>
    <p>I suspected the <A href={links.anim}>native driver</A>. To confirm it, I measured a third version, the same React Native app with <code>useNativeDriver: false</code>.</p>
    <ThreadChart title="CPU in the player with the record spinning, by thread" note="100% is one core. Median of 8 runs." names={en.names} threads={['App code', 'UI', 'Rendering', 'Other']} rows={threads} texts={{ table: en.table, total: 'Total', group: 'Version' }} />
    <p>Without the native driver, React Native goes up to 116% and the advantage disappears. The thread running the app&apos;s code explains almost all of it: it goes from 5% to 26%.</p>
    <p>The code shows why. In React Native the animation is declared once and carries on by itself on the UI thread:</p>
    <Code>{rnCode}</Code>
    <p>In Blood Native, <code>v.spring</code> returns a number, the value of the spring at that instant. While it moves, every frame goes through <code>draw</code>, diff and commit:</p>
    <Code>{bloodCode}</Code>
    <p>It&apos;s a simple model that works the same on every platform, but the bill arrives 60 times per second. Even so, when both have to run code on every frame, Blood&apos;s thread uses 19% and JavaScript&apos;s uses 26%.</p>
    <p>React Native also opened faster, 0.92 against 1.07 seconds until the home screen shows up, and used about 45 MB less memory. I don&apos;t know the cause of those two yet.</p>

    <H2>Search: Blood at home</H2>
    <p>Up to here the app barely computed anything, and compiled code doesn&apos;t do much for showing a picture. To test processing, I put 10,000 Brazilian songs from <A href={links.mb}>MusicBrainz</A> on the phone, with a search that goes through all of them on every typed letter.</p>
    <Clip name="busca" width={800} height={852} label="Search being typed in Blood Native and in React Native" caption="The same search, with the same typo, in both versions. Blood Native on the left." />
    <p>Each word gets a score per song: 3 if some word starts with it, 2 if it appears in the middle and 1 if there&apos;s a typo, with a bonus when it&apos;s in the title. A song missing any of the words is dropped right away:</p>
    <Code>{searchCode}</Code>
    <p>This test favors Blood, and I chose it for that reason. In a streaming app the catalog lives on the server. The real equivalent would be the offline library of someone who downloads a lot of music.</p>
    <BarChart title="CPU per typed letter" note="Milliseconds, lower is better. Median of 50 searches." unit="ms" names={en.names} texts={{ table: en.table, range: en.range, group: 'Measurement' }} groups={cpu('Only the thread running app code', 'Whole app')} />
    <p>On the app code thread, Blood Native used 5 times less CPU. That time covers filtering and building the list of results, which I didn&apos;t measure separately. For the whole app the gap drops to 2.9 times, because layout and rendering join the bill.</p>
    <p>CPU matters to whoever writes the code, but whoever uses the app feels the wait. I recorded the screen and counted, frame by frame, the time between the letter showing up in the field and the list changing:</p>
    <BarChart title="Wait for the search results" note="Milliseconds between the letter on screen and the new list. Median of 92 letters in each app." unit="ms" names={en.names} texts={{ table: en.table, range: en.range, group: 'Measurement' }} groups={wait('From the letter to the new list')} />
    <p>That&apos;s 48 ms against 148 ms. On a 60 Hz screen, about 3 frames of waiting in Blood Native and 9 in React Native.</p>
    <p>It wasn&apos;t 13 times, but the repository runs a different test: 50,000 names, on a simulated iPhone. Here the advantage on the app code thread showed up in every text, from 5.1 to 6.4 times:</p>
    <BarChart title="CPU by typed text" note="Milliseconds per letter on the app code thread. Median of 10 runs." unit="ms" names={en.names} texts={{ table: en.table, range: en.range, group: 'Typed text' }} groups={words} />

    <H2>Methodology</H2>
    <p>A Python script drives the phone through <code>adb</code>: it opens the app, taps and types the same way in both. Both versions are ARM64 release builds, with React Native 0.88.2, and the order changes on every run. The scripts, the data and both apps are in the <A href={links.repo}>Bloodify repository</A>.</p>
    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Search:</strong> <code>/proc/PID/task/*/schedstat</code>, which gives the CPU time of each thread in nanoseconds. 10 runs with 5 texts, minus what the app uses while idle.</li>
      <li><strong>Clock:</strong> Android changes the processor speed with the load, so I also counted cycles with <code>time_in_state</code>. The search ratios were the same, 5 and 2.9 times.</li>
      <li><strong>Wait and startup:</strong> <code>screenrecord</code> and a comparison of the video frames, over 10 runs. Letters that don&apos;t change the list are left out.</li>
      <li><strong>Screens:</strong> CPU per thread and <code>dumpsys gfxinfo</code> for frames. 8 runs, with 6 seconds in the player.</li>
      <li><strong>Memory:</strong> total PSS from <code>dumpsys meminfo</code>, after going through the home screen and the player.</li>
    </ul>

    <H2>Caveats</H2>
    <ul className="list-disc space-y-2 pl-6">
      <li>It&apos;s a single phone, and both apps are mine. Someone better than me on either side could change these numbers.</li>
      <li>Small differences remain: when the song changes, Blood Native blends the colors and React Native switches at once. No CPU measurement includes that switch.</li>
      <li>The wait is accurate to one frame, about 17 ms, and recording the screen also uses CPU, the same in both.</li>
      <li>Battery use was left out.</li>
    </ul>

    <H2>What could come next</H2>
    <p>Blood Native was published on December 24, so this is a picture of its first days. From what I measured, the biggest gain would come from a native driver of its own. Springs that only change position, rotation or opacity could be handed to the native side, as Animated and <A href={links.rea}>Reanimated</A> do, leaving <code>draw</code> for when the state changes.</p>
    <p>Threads are another path. Moving a search like this off the main JavaScript thread usually takes a second engine or a native module. With compiled logic the path may be shorter, which matters for big lists, audio and images. I don&apos;t know how much of that fits the current architecture, but it&apos;s one of the advantages I would try to use.</p>
    <p>Drag gestures inside scrolling screens are also missing, a limit the README already lists, and so are more measurements on entry-level phones, where every millisecond costs more.</p>
    <p>It&apos;s been great to take part in an open source project from the start, and there&apos;s plenty of room for anyone who wants to join: the <A href={links.issues}>issues</A> are well described, and <A href={contributions}>here are my contributions</A>. Donating blood has always been a good cause.</p>
  </>
);

const references: [string, string, string][] = [
  ['Blood Native', 'README', 'https://github.com/erkamyaman/blood-native'],
  ['Blood Native', 'Architecture', links.arch],
  ['Blood Native', 'Benchmark', links.bench],
  ['Blood', 'blood-lang.org', 'https://blood-lang.org'],
  ['React Native', 'Fabric Renderer', links.fabric],
  ['React Native', 'Using the native driver', links.anim],
  ['React Native', 'Using Hermes', links.hermes],
  ['Andrew Clark', 'React Fiber Architecture', links.fiber],
  ['Coralogix', 'ng-native', links.ng],
  ['Software Mansion', 'React Native Reanimated', links.rea],
  ['Android Developers', 'Frame rate', links.rate],
  ['MusicBrainz', 'MusicBrainz', links.mb],
  ['Caio Nunes', 'Bloodify', links.repo],
];

const References = ({ title }: { title: string }) => (
  <>
    <H2>{title}</H2>
    <ol className="list-decimal space-y-2 pl-6 text-base">
      {references.map(([author, name, href]) => <li key={href}>{author === name ? '' : `${author}. `}<A href={href}>{name}</A></li>)}
    </ol>
  </>
);

const Pipeline = ({ columns, shared, caption }: { columns: [string, string[], string][]; shared: string; caption: string }) => (
  <figure className="py-4">
    <div className="grid grid-cols-2 gap-x-3 text-center text-base leading-snug sm:gap-x-5">
      {columns.map(([name, steps, engine], column) => (
        <div key={name} className="flex flex-col">
          <p className="mb-2 text-lg font-extrabold">{name}</p>
          <ol className={`flex flex-1 flex-col gap-2 rounded-2xl p-3 text-paper sm:p-4 ${column ? 'bg-[#2f6fd6]' : 'bg-[#c93a24]'}`}>
            {steps.map((step) => <li key={step} className="flex flex-1 items-center justify-center rounded-lg bg-black/25 px-2 py-2.5 font-semibold">{step}</li>)}
          </ol>
          <p className="py-2 font-semibold">{engine}<span aria-hidden className="block text-xl leading-none">↓</span></p>
        </div>
      ))}
      <p className="col-span-2 rounded-2xl bg-coal px-4 py-4 text-lg font-extrabold text-paper dark:bg-paper dark:text-coal">{shared}</p>
    </div>
    <figcaption className="mt-3 text-base opacity-80">{caption}</figcaption>
  </figure>
);

export default function BloodNativeArticle() {
  const { locale } = useRouter();
  const english = locale === 'en-US';
  const texts = english ? en : pt;

  return (
    <>
      <Seo title={`${texts.title} | Caio Nunes`} description={texts.description} path={path} card={bloodPost.slug} published={bloodPost.published}
        data={{ '@type': 'BlogPosting', headline: texts.title, datePublished: bloodPost.published, author: { '@type': 'Person', name: 'Caio Nunes', url: site } }} />
      <Header />
      <main id="main" className="bg-paper text-coal dark:bg-rock dark:text-paper">
        <article>
          <header className="bg-sky text-ink">
            <div className="shell pb-8 pt-10 sm:pb-12 sm:pt-16">
              <h1 className="max-w-5xl text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[.98] tracking-[-0.035em]">{texts.title}</h1>
              <p className="mt-6 text-lg font-semibold">Caio Nunes, <time dateTime={bloodPost.published}>{texts.date}</time></p>
            </div>
            <Edge shape={0} className="text-grass" />
            <div className="bg-grass"><Edge shape={1} className="text-paper dark:text-rock" /></div>
          </header>
          <div className="article mx-auto max-w-[46rem] space-y-5 px-5 pb-20 pt-8 leading-relaxed sm:px-8">
            {english ? <English /> : <Portuguese />}
            <References title={texts.references} />
            <p className="pt-6"><Link href="/blog" className="font-semibold underline decoration-2 underline-offset-4">{texts.back}</Link></p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
