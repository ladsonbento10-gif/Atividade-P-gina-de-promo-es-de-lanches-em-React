/*
    Nome: identificação do lanche, como “X-Bacon”.
    Descrição: resumo do lanche e seus principais diferenciais.
    Ingredientes: pão, carne, queijo, molhos e acompanhamentos.
    Preço: valor de venda em reais.
    Tamanho: peso, dimensões ou classificação, como pequeno, médio e grande.
    Foto: imagem do lanche para exibição no cardápio.
*/
export interface DescricaoCardapio {
    nome: string,
    descricao: string,
    ingredientes: string,
    preco:string,
    tamanho: string,
    foto: string
}