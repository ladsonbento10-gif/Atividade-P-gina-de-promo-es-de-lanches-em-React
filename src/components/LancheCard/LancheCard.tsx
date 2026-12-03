import './LancheCard.css';
import type React from "react";
import type { LancheProps } from "../../interfaces/LancheProps";

const LancheCard: React.FC<LancheProps> = ({ nome, preco, imagem, descricao, botao }) => {
    return (
        <>
            <div>
                <div className="cartao-lanche">
                    <h2 className="cartao-lanche-titulo">{nome}</h2>
                    <img src={imagem} className="cartao-lanche-imagem" alt={nome} />
                    <div className="cartao-lanche-corpo">
                        <p className="cartao-lanche-descricao">{descricao}</p>
                        <p className="cartao-lanche-preco">R$ {preco.toFixed(2)}</p>
                        <p className="cartao-lanche-botao">{botao}</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LancheCard;