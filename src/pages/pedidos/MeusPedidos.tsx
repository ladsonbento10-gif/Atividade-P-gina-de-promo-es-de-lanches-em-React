import { Link } from 'react-router-dom';
import './MeusPedidos.css';

const MeusPedidos = () => (
  <main className="pedidos-pagina">
    <section className="pedidos-card">
      <span className="pedidos-icone">🧾</span>
      <h1>Meus pedidos</h1>
      <p>Seus pedidos aparecerão aqui quando você fizer uma compra.</p>
      <Link to="/cardapio">Explorar cardápio</Link>
    </section>
  </main>
);

export default MeusPedidos;