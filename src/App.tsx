import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Autor from './pages/autor/Autor';
import Lanche from './pages/lanche/Lanche';
import Cardapio from './pages/cardapio/Cardapio';
import Usuario from './pages/usuario/Usuario';
import Promocoes from './pages/promocoes/Promocoes';
import MeusPedidos from './pages/pedidos/MeusPedidos';
import SiteHeader from './components/SiteHeader';

const App = () => (
  <Router>
    <SiteHeader />
    <Routes>
      <Route path="/" element={<Cardapio />} />
      <Route path="/autor" element={<Autor />} />
      <Route path="/lanche" element={<Lanche />} />
      <Route path="/cardapio" element={<Cardapio />} />
      <Route path="/usuario" element={<Usuario />} />
      <Route path="/promocoes" element={<Promocoes />} />
      <Route path="/pedidos" element={<MeusPedidos />} />
    </Routes>
  </Router>
);

export default App;