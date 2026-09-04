import Usuario from "../model/Usuario.js";
import type { Request, Response } from "express";

class UsuarioController {

    static async login(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const dadosRecebidos = req.body;

            if (
                typeof dadosRecebidos.email !== "string" ||
                dadosRecebidos.email.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O email é obrigatório."
                });
            }

            if (
                typeof dadosRecebidos.senha !== "string" ||
                dadosRecebidos.senha.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "A senha é obrigatória."
                });
            }

            const email = dadosRecebidos.email.trim();
            const senha = dadosRecebidos.senha;

            const usuario = await Usuario.login(
                email,
                senha
            );

            if (usuario === null) {
                return res.status(401).json({
                    mensagem: "Email ou senha inválidos."
                });
            }

            return res.status(200).json({
                mensagem: "Login realizado com sucesso.",
                usuario: {
                    idUsuario: usuario.getIdUsuario(),
                    nome: usuario.getNome(),
                    email: usuario.getEmail()
                }
            });

        } catch (error) {

            console.error(
                `Erro ao realizar login. ${error}`
            );

            return res.status(500).json({
                mensagem: "Não foi possível realizar o login."
            });
        }
    }

    static async novo(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const dadosRecebidos = req.body;

            if (
                typeof dadosRecebidos.nome !== "string" ||
                dadosRecebidos.nome.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O nome é obrigatório."
                });
            }

            if (
                typeof dadosRecebidos.email !== "string" ||
                dadosRecebidos.email.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O email é obrigatório."
                });
            }

            if (
                typeof dadosRecebidos.senha !== "string" ||
                dadosRecebidos.senha.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "A senha é obrigatória."
                });
            }

            if (dadosRecebidos.senha.length < 6) {
                return res.status(400).json({
                    mensagem: "A senha deve possuir pelo menos 6 caracteres."
                });
            }

            const usuario = new Usuario(
                0,
                dadosRecebidos.nome.trim(),
                dadosRecebidos.email.trim(),
                dadosRecebidos.senha
            );

            const respostaModelo =
                await Usuario.cadastrarUsuario(usuario);

            if (!respostaModelo) {
                return res.status(400).json({
                    mensagem: "Não foi possível cadastrar o usuário."
                });
            }

            return res.status(201).json({
                mensagem: "Usuário cadastrado com sucesso."
            });

        } catch (error) {

            console.error(
                `Erro ao cadastrar usuário. ${error}`
            );

            return res.status(500).json({
                mensagem: "Não foi possível cadastrar o usuário."
            });
        }
    }
}

export default UsuarioController;