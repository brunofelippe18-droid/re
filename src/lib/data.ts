import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  youtubeVideoId: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  plan: 'Básico' | 'Completo';
  image: ImagePlaceholder;
  lessons: Lesson[];
}

const findImage = (id: string): ImagePlaceholder => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback image if not found
        return {
            id: 'fallback',
            description: 'Fallback image',
            imageUrl: 'https://picsum.photos/seed/fallback/600/800',
            imageHint: 'placeholder',
        };
    }
    return image;
}

export const modules: Module[] = [
  {
    id: 'basico-1',
    title: 'Comece com o Pé Direito: Orçamento Inteligente',
    description: 'Defina seu orçamento, aloque recursos e evite estourar o limite.',
    plan: 'Básico',
    image: findImage('basico-1'),
    lessons: [
      { id: 'b1-l1', title: 'Entendendo seu orçamento', description: 'Aprenda a criar uma planilha de orçamento detalhada para o seu casamento.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'b1-l2', title: 'Prioridades e Cortes', description: 'Saiba onde economizar e o que é essencial para o seu grande dia.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-1',
    title: 'Fundamentos do Casamento Econômico',
    description: 'Aprenda a planejar seu casamento de forma econômica e eficiente.',
    plan: 'Completo',
    image: findImage('completo-1'),
    lessons: [
      { id: 'c1-l1', title: 'Por onde começar e como definir prioridades', description: 'Descrição do conteúdo da aula, passos para iniciar o planejamento econômico do casamento, dicas práticas e exemplos.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c1-l2', title: 'Mindset para um Casamento Inesquecível e Econômico', description: 'Mude sua perspectiva sobre o que realmente importa em um casamento.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c1-l3', title: 'Ferramentas de Planejamento Essenciais', description: 'Conheça os melhores apps e planilhas para organizar tudo sem estresse.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-2',
    title: 'Fornecedores: Negociando como um Profissional',
    description: 'Contrate os melhores serviços pelos melhores preços.',
    plan: 'Completo',
    image: findImage('completo-2'),
    lessons: [
      { id: 'c2-l1', title: 'Como encontrar e avaliar fornecedores', description: 'Dicas para pesquisar e selecionar os parceiros ideais.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c2-l2', title: 'Técnicas de Negociação de Contratos', description: 'Aprenda a negociar cláusulas e valores para fechar o melhor negócio.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-3',
    title: 'Decoração DIY: Estilo sem Gastar uma Fortuna',
    description: 'Crie uma decoração deslumbrante com suas próprias mãos.',
    plan: 'Completo',
    image: findImage('completo-3'),
    lessons: [
      { id: 'c3-l1', title: 'Projetos de decoração fáceis e de impacto', description: 'Passo a passo para centros de mesa, painéis e mais.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c3-l2', title: 'Onde comprar materiais baratos e de qualidade', description: 'Lista de fornecedores e lojas online.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-4',
    title: 'O Banquete Perfeito com Orçamento Enxuto',
    description: 'Delicie seus convidados sem comprometer suas finanças.',
    plan: 'Completo',
    image: findImage('completo-4'),
    lessons: [
      { id: 'c4-l1', title: 'Cardápios inteligentes e econômicos', description: 'Ideias de menus que agradam a todos e cabem no bolso.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c4-l2', title: 'Alternativas ao buffet tradicional', description: 'Explore opções como coquetéis, brunch e food trucks.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-5',
    title: 'Vestido e Traje: Elegância que Cabe no Bolso',
    description: 'Encontre o look dos sonhos sem gastar uma fortuna.',
    plan: 'Completo',
    image: findImage('completo-5'),
    lessons: [
      { id: 'c5-l1', title: 'Aluguel vs. Compra: Prós e Contras', description: 'Analisando a melhor opção para seu vestido de noiva.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c5-l2', title: 'Dicas para encontrar trajes de noivo acessíveis', description: 'Elegância e economia para o noivo.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-6',
    title: 'Detalhes que Fazem a Diferença',
    description: 'Convites, lembrancinhas e música sem pesar no orçamento.',
    plan: 'Completo',
    image: findImage('completo-6'),
    lessons: [
      { id: 'c6-l1', title: 'Convites digitais e impressos econômicos', description: 'Crie convites lindos e acessíveis.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c6-l2', title: 'Lembrancinhas criativas e memoráveis', description: 'Ideias de mimos que seus convidados vão amar.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
  {
    id: 'completo-7',
    title: 'O Grande Dia e a Lua de Mel Econômica',
    description: 'Coordene o evento e planeje a viagem dos sonhos.',
    plan: 'Completo',
    image: findImage('completo-7'),
    lessons: [
      { id: 'c7-l1', title: 'Cronograma do dia do casamento', description: 'Organize cada momento para que tudo saia perfeito.', youtubeVideoId: 'dQw4w9WgXcQ' },
      { id: 'c7-l2', title: 'Destinos de lua de mel acessíveis e românticos', description: 'Planeje uma viagem inesquecível sem gastar muito.', youtubeVideoId: 'dQw4w9WgXcQ' },
    ],
  },
];
