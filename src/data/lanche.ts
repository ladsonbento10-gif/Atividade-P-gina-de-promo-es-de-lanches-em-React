export interface Lanche {
  id: number;
  nome: string;
  descricao: string;
  ingredientes: string;
  preco: number;
  tamanho: string;
  foto: string;
  categoria: 'Hambúrgueres' | 'Sanduíches' | 'Combos';
}
export const lanches: Lanche[] = [
  {
    id: 1,
    nome: 'X-Burger',
    descricao: 'Um lanche clássico, saboroso e preparado com ingredientes selecionados.',
    ingredientes: 'Pão, hambúrguer bovino, queijo mussarela, alface, tomate e molho especial.',
    preco: 18,
    tamanho: 'Médio',
    foto: 'https://tramp.com.br/wp-content/uploads/2025/09/Lanchonete-da-Cidade-X-Burguer_Mario-Rodrigues.jpg',
    categoria: 'Hambúrgueres',
  },
  {
    id: 2,
    nome: 'X-Frango',
    descricao: 'Um lanche leve e saboroso, preparado com filé de frango temperado.',
    ingredientes: 'Pão, filé de frango, queijo mussarela, alface, tomate e maionese.',
    preco: 21,
    tamanho: 'Médio',
    foto: 'https://www.paollarestaurante.com.br/uploads/images/2019/08/x-frango-1564805822.jpg',
    categoria: 'Sanduíches',
  },
  {
    id: 3,
    nome: 'Combo X-Burger',
    descricao: 'A combinação ideal para matar a fome e aproveitar.',
    ingredientes: 'X-Burger, batata frita e refrigerante 350 ml.',
    preco: 29,
    tamanho: 'Combo',
    foto: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=900',
    categoria: 'Combos',
  },
  {
    id: 4,
    nome: 'X-Salada',
    descricao: 'Uma opção clássica com ingredientes fresquinhos.',
    ingredientes: 'Pão, hambúrguer bovino, queijo, alface, tomate e molho da casa.',
    preco: 23,
    tamanho: 'Médio',
    foto: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900',
    categoria: 'Hambúrgueres',
  },
];