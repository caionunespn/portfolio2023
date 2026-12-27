export interface PostText { title: string; description: string; date: string }
export interface Post { slug: string; published: string; pt: PostText; en: PostText }

export const site = 'https://caionunes.vercel.app';

export const bloodPost: Post = {
  slug: 'blood-native-react-native',
  published: '2026-12-26',
  pt: {
    title: 'Blood Native x React Native: o exame de sangue',
    description: 'O mesmo app de música em Blood Native e em React Native, medido num Galaxy A07. O React Native ganhou nas animações, o Blood ganhou na busca, e dá para ver por quê.',
    date: '26 de dezembro de 2026',
  },
  en: {
    title: 'Blood Native vs React Native: the blood test',
    description: 'The same music app in Blood Native and in React Native, measured on a Galaxy A07. React Native won at animations, Blood won at search, and you can see why.',
    date: 'December 26, 2026',
  },
};

export const rubroPost: Post = {
  slug: 'rubro-blood-native',
  published: '2026-12-27',
  pt: {
    title: 'Rubro: um shadcn/ui para Blood Native',
    description: 'Rubro é um kit de componentes para Blood Native. Um comando copia o código para o seu app e ele passa a ser seu. Como funciona, o que o compilador rejeitou e as contraindicações.',
    date: '27 de dezembro de 2026',
  },
  en: {
    title: 'Rubro: a shadcn/ui for Blood Native',
    description: 'Rubro is a component kit for Blood Native. One command copies the code into your app, and it is yours from then on. How it works, what the compiler rejected and the side effects.',
    date: 'December 27, 2026',
  },
};

export const posts = [rubroPost, bloodPost];
