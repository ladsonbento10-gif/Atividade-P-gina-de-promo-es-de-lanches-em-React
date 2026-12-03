import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './SiteHeader.css';

interface UsuarioSessao {
  id: number | string;
  nome: string;
}

const SiteHeader = () => {
  const [usuario, setUsuario] = useState<UsuarioSessao | null>(() => {
    try {
      const salvo = sessionStorage.getItem('usuario');
      const dados = salvo ? JSON.parse(salvo) as Partial<UsuarioSessao> : null;

      return dados?.id && dados.nome
        ? { id: dados.id, nome: dados.nome }
        : null;
    } catch {
      return null;
    }
  });

  const [menuAberto, setMenuAberto] = useState(false);
  const navigate = useNavigate();

  // Mantém o cabeçalho sincronizado quando o usuário entra ou sai da conta.
  useEffect(() => {
    const atualizarUsuario = () => {
      try {
        const salvo = sessionStorage.getItem('usuario');
        const dados = salvo ? JSON.parse(salvo) as Partial<UsuarioSessao> : null;

        setUsuario(
          dados?.id !== undefined && dados?.id !== null && dados.nome?.trim()
            ? { id: dados.id, nome: dados.nome.trim() }
            : null
        );
      } catch {
        setUsuario(null);
      }
    };

    window.addEventListener('usuario-atualizado', atualizarUsuario);
    window.addEventListener('storage', atualizarUsuario);

    return () => {
      window.removeEventListener('usuario-atualizado', atualizarUsuario);
      window.removeEventListener('storage', atualizarUsuario);
    };
  }, []);

  const sair = () => {
    sessionStorage.removeItem('usuario');
    setUsuario(null);
    setMenuAberto(false);
    navigate('/cardapio');
  };

  return (
    <>
      <header className="site-header">

        <NavLink to="/cardapio" className="site-logo"> <span>🍔</span> Lanchonete </NavLink>

        <nav className="site-nav" aria-label="Navegação principal">
          <NavLink to="/cardapio">Cardápio</NavLink>
          <NavLink to="/promocoes">Promoções</NavLink>
          <NavLink to="/pedidos">Meus pedidos</NavLink>
          <NavLink to="/autor">Autor</NavLink>
        </nav>

        <div className="header-conta">
          {usuario ? (
            <>
              <button className="conta-botao" type="button" onClick={() => setMenuAberto(!menuAberto)} aria-expanded={menuAberto}>
                <span className="conta-avatar"> {usuario.nome.trim().charAt(0).toUpperCase()} </span>
                <span className="conta-nome"> Olá, {usuario.nome.split(' ')[0]} </span>
                <span className="conta-seta">⌄</span>
              </button>

              {menuAberto && (
                <div className="conta-menu">
                  <NavLink to="/pedidos" onClick={() => setMenuAberto(false)}> Meus pedidos </NavLink>
                  <NavLink to="/usuario" onClick={() => setMenuAberto(false)}> Minha conta </NavLink>
                  <button type="button" onClick={sair}> Sair da conta </button>
                </div>
              )}
            </>
          ):(
            <NavLink className="header-cadastro" to="/usuario"> Entrar / Cadastrar </NavLink>
          )}
        </div>
      </header>
    </>
  );
};

export default SiteHeader;