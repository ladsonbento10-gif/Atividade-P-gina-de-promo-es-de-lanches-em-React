import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { UsuarioProps } from "../../interfaces/UsuarioProps";
import './UsuarioCard.css';

const UsuarioCard: React.FC = () => {
    const navigate = useNavigate();

    const [usuario, setUsuario] = useState<UsuarioProps>({
        nome: '',
        email: '',
        senha: ''
    });

    const handleUsuario = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setUsuario({
            ...usuario,
            [name]: value
        });
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        try {
            const usuarioSessao = { id: Date.now(), nome: usuario.nome };
            sessionStorage.setItem("usuario", JSON.stringify(usuarioSessao));
            window.dispatchEvent(new Event("usuario-atualizado"));
            alert(`Cadastro realizado com sucesso, ${usuario.nome}!`);
            navigate("/promocoes");

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (e: Error | any) {
            console.error('Erro no cadastro: ' + e.message);
            alert('Erro ao cadastrar usuário.');
        }
    };

    return(
        <>
            <div className="usuario-container">
                <div className="usuario-card">
                    <h2 className="usuario-titulo">Cadastro de Usuário</h2>
                    <form className="usuario-form" onSubmit={handleSubmit}>
                        <input type="text" name="nome" placeholder="Nome completo" value={usuario.nome} onChange={handleUsuario} required />
                        <input type="email" name="email" placeholder="E-mail" value={usuario.email} onChange={handleUsuario} required />
                        <input type="password" name="senha" placeholder="Senha" value={usuario.senha} onChange={handleUsuario} required />
                        <button type="submit" className="usuario-botao"> Cadastrar </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default UsuarioCard;