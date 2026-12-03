import CardapioCard from '../../components/CardapioCard/CardapioCard';
import { lanches } from '../../data/lanche';
import './Cardapio.css';

const Cardapio = () => (
  <main className="pagina-cardapio">
    <div className="cardapio-faixa">Escolha seu lanche favorito e aproveite!</div>
    <section className="cardapio-conteudo">
      <div className="cardapio-titulo-linha">
        <div><h1>Nossos lanches</h1></div>
        <span className="cardapio-contagem">{lanches.length} opções</span>
      </div>
      <div className="cards-grid">
        {lanches.map((lanche) => <CardapioCard key={lanche.id} nome={lanche.nome} descricao={lanche.descricao} ingredientes={lanche.ingredientes} preco={lanche.preco.toFixed(2).replace('.', ',')} tamanho={lanche.tamanho} foto={lanche.foto} />)}
      </div>
    </section>
  </main>
);

export default Cardapio;