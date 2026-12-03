import type { UsuarioProps } from "../interfaces/UsuarioProps";

export const criarUsuario = async (dados: UsuarioProps) => {
    return await sessionStorage.setItem("usuario", JSON.stringify(dados));
};