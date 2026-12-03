import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { lanches, type Lanche } from '../../data/lanche';
import PromocaoCard from '../../components/PromocaoCard/PromocaoCard';
import './Promocoes.css';

interface Promocao {
  id: number;
  lancheId: number;
  precoPromocional: number;
  inicio: string;
  validade: string;
}
interface UsuarioSessao {
  id: number | string;
  nome: string;
}
interface PromocaoExibida extends Promocao {
  lanche: Lanche;
  desconto: number;
}
const promocoes: Promocao[] = [
  {
    id: 1,
    lancheId: 1,
    precoPromocional: 13.50,
    inicio: '2026-11-01',
    validade: '2027-01-31',
  },
  {
    id: 2,
    lancheId: 2,
    precoPromocional: 17.90,
    inicio: '2026-11-01',
    validade: '2027-01-31',
  },
  {
    id: 3,
    lancheId: 3,
    precoPromocional: 24.90,
    inicio: '2026-11-01',
    validade: '2027-01-31',
  },
  {
    id: 4,
    lancheId: 4,
    precoPromocional: 19.90,
    inicio: '2026-11-01',
    validade: '2027-01-31',
  },
];

function lerUsuarioSessao(): UsuarioSessao | null {
  try {
    const salvo = sessionStorage.getItem('usuario');

    if (!salvo) return null;

    const dados = JSON.parse(salvo) as Partial<UsuarioSessao>;

    if (
      dados.id === undefined ||
      dados.id === null ||
      !dados.nome?.trim()
    ) {
      return null;
    }

    return {
      id: dados.id,
      nome: dados.nome.trim(),
    };
  } catch {
    sessionStorage.removeItem('usuario');
    return null;
  }
}

const Promocoes = () => {
  const navigate = useNavigate();

  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [usuario, setUsuario] = useState<UsuarioSessao | null>(
    lerUsuarioSessao
  );
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    const sincronizarUsuario = () => {
      setUsuario(lerUsuarioSessao());
    };

    window.addEventListener('storage', sincronizarUsuario);
    window.addEventListener('usuario-atualizado', sincronizarUsuario);

    return () => {
      window.removeEventListener('storage', sincronizarUsuario);
      window.removeEventListener('usuario-atualizado', sincronizarUsuario);
    };
  }, []);

  const promocoesAtivas: PromocaoExibida[] = promocoes.flatMap(
    (promocao): PromocaoExibida[] => {
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);

      const inicio = new Date(`${promocao.inicio}T00:00:00`);
      const validade = new Date(`${promocao.validade}T23:59:59`);

      const lanche = lanches.find(
        (item) => item.id === promocao.lancheId
      );

      if (
        !lanche ||
        hoje < inicio ||
        hoje > validade ||
        promocao.precoPromocional <= 0 ||
        promocao.precoPromocional >= lanche.preco
      ) {
        return [];
      }

      const desconto = Math.round(
        (1 - promocao.precoPromocional / lanche.preco) * 100
      );

      return [{
        ...promocao,
        lanche,
        desconto,
      }];
    }
  );

  const filtradas = promocoesAtivas.filter((item) => {
    const nomeCorresponde = item.lanche.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    const categoriaCorresponde =
      categoria === 'Todas' ||
      item.lanche.categoria === categoria;

    return nomeCorresponde && categoriaCorresponde;
  });

  const aproveitar = (nomeLanche: string) => {
    const usuarioAtual = lerUsuarioSessao();

    if (usuarioAtual) {
      setUsuario(usuarioAtual);
      setMensagem(
        `${usuarioAtual.nome}, você escolheu a promoção do ${nomeLanche}! Aproveite!`
      );
    } else {
      setUsuario(null);
      setMensagem(
        'Para aproveitar esta promoção, é necessário se cadastrar ou identificar-se no aplicativo.'
      );
    }
  };

  return (
    <>
      <main className="promocoes-pagina">

        <section className="promocoes-hero">
          <span className="promocoes-etiqueta"> OFERTAS ESPECIAIS </span>
          <h1>Promoções que dão água na boca!</h1>
          <p> Seus lanches favoritos com preços ainda melhores. </p>
        </section>

        <section className="promocoes-conteudo">

          <div className="promocoes-titulo-linha">
            <div>
              <h2>Ofertas da semana</h2>
              <p>Escolha sua promoção favorita.</p>
            </div>
            <span className="promocoes-contagem"> {filtradas.length} ofertas </span>
        </div>

        <div className="promocoes-filtros">
          <label className="promocoes-busca">
            <span>⌕</span>
            <input type="text" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar lanche pelo nome..." aria-label="Buscar lanche pelo nome"/></label>
            
            <label className="promocoes-categoria">
            <span>Categoria</span>

            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="Todas">Todas</option>
              <option value="Hambúrgueres">Hambúrgueres</option>
              <option value="Sanduíches">Sanduíches</option>
              <option value="Combos">Combos</option>
            </select>
          </label>

        </div>
          {mensagem && (
            <div className="promocoes-mensagem" role="status">
            <p>{mensagem}</p>

            {!usuario && (
              <button type="button" onClick={() => navigate('/usuario')} > Ir para cadastro </button>
            )}

            <button className="mensagem-fechar" type="button" onClick={() => setMensagem('')} aria-label="Fechar mensagem"> × </button>

          </div>
        )}

        {filtradas.length > 0 ? (
          <div className="promocoes-grade">
            {filtradas.map((item) => (
              <PromocaoCard key={item.id} lanche={item.lanche} precoPromocional={item.precoPromocional} validade={item.validade} desconto={item.desconto} onAproveitar={aproveitar}/>
            ))}
          </div>

        ):(
          <div className="promocoes-vazio">
            <span>🍔</span>
            <h3>Nenhuma promoção encontrada</h3>
            <p> Tente buscar outro lanche ou alterar o filtro de categoria. </p>
            <button type="button" onClick={() => {setBusca(''); setCategoria('Todas'); }}> Limpar filtros </button>
          </div>

        )}

          <div className="promocoes-voltar">
            <Link to="/cardapio"> ← Voltar ao cardápio </Link> 
          </div>
        </section>
      </main>
    </>
  );
};

export default Promocoes;