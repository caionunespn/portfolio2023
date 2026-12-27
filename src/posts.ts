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
    description: 'Um kit de componentes que você copia para o seu app com um comando. O que vem nele, por que copiar em vez de instalar e o que aprendi fazendo.',
    date: '27 de dezembro de 2026',
  },
  en: {
    title: 'Rubro: a shadcn/ui for Blood Native',
    description: 'A component kit you copy into your app with one command. What is in it, why copy instead of install, and what I learned making it.',
    date: 'December 27, 2026',
  },
};

export const posts = [rubroPost, bloodPost];
