import type { Lanche } from '../../data/lanche';

interface PromocaoCardProps {
  lanche: Lanche;
  precoPromocional: number;
  validade: string;
  desconto: number;
  onAproveitar: (nomeLanche: string) => void;
}

const moeda = (valor: number) =>
  valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

function PromocaoCard({lanche,precoPromocional,validade,desconto,onAproveitar,}: PromocaoCardProps) {
  return (
    <>
      <article className="promocao-card">
        <div className="promocao-imagem-area">
          <img src={lanche.foto} alt={lanche.nome} />

          {desconto >= 20 && (
            <span className="promocao-selo"> -{desconto}% OFF </span>
          )}
        </div>

        <div className="promocao-card-conteudo">
          <span className="promocao-categoria"> {lanche.categoria} </span>
          <h3>{lanche.nome}</h3>
          <p>{lanche.descricao}</p>
          <p> <strong>Ingredientes:</strong> {lanche.ingredientes} </p>

          <div className="promocao-precos"> <span className="preco-original"> {moeda(lanche.preco)} </span>
            <strong>{moeda(precoPromocional)}</strong>

            <span className="promocao-desconto"> {desconto}% de desconto </span>
          </div>

          <p className="promocao-validade"> Válida até{' '} {new Date(`${validade}T00:00:00`).toLocaleDateString('pt-BR')} </p>

          <button className="promocao-botao" type="button" onClick={() => onAproveitar(lanche.nome)}> Aproveitar promoção </button>
        </div>
      </article>
    </>
  );
}

export default PromocaoCard;