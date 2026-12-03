import { lanches } from './dadosLanche';
import './Lanche.css';

const Lanche = () => {
  return (
    <>
      <main className="lanche-pagina">
        <h1>Nossos Lanches</h1>

        <div className="lanche-lista">
          {lanches.map((lanche) => (
            <article className="lanche-card" key={lanche.id}>
              <img src={lanche.foto} alt={lanche.nome} className="lanche-imagem" />

              <div className="lanche-conteudo">
                <h2>{lanche.nome}</h2>
                <p>{lanche.descricao}</p>
                <p> <strong>Ingredientes:</strong> {lanche.ingredientes} </p>
                <p> <strong>Tamanho:</strong> {lanche.tamanho}  </p>
                <p> <strong>Categoria:</strong> {lanche.categoria} </p>
                <span className="lanche-preco"> R$ {lanche.preco.toFixed(2).replace('.', ',')} </span>
              </div>
            </article>
            ))}
        </div>
      </main>
    </>
  );
};

export default Lanche;