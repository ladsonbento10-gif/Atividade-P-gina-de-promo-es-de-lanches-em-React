import type React from 'react';
import type { DescricaoCardapio } from '../../interfaces/DescricacaoCardapio';
import './CardapioCard.css';

const CardapioCard: React.FC<DescricaoCardapio> = ({ nome, ingredientes, preco, tamanho, foto }) => (
    <article className="cardapio-produto-card">
      <div className="cardapio-produto-imagem"><img src={foto} alt={nome} loading="lazy" /></div>
      <div className="cardapio-produto-conteudo">
        <span className="cardapio-produto-tamanho">{tamanho}</span>
        <h2>{nome}</h2>
        <div className="cardapio-produto-ingredientes"><strong>Ingredientes</strong><span>{ingredientes}</span></div>
        <div className="cardapio-produto-rodape"><strong>R$ {preco}</strong></div>
      </div>
    </article>
);

export default CardapioCard;