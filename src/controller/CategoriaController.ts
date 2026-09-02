import Categoria from "../model/Categoria.js";
import type { Request, Response } from "express";

class CategoriaController extends Categoria {

    static async todas(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const listarCategorias =
                await Categoria.listarCategorias();

            return res.status(200).json(listarCategorias);

        } catch (error) {

            console.error(
                `Erro ao consultar modelo. ${error}`
            );

            return res.status(500).json({
                mensagem: "Não foi possível acessar a lista de categorias."
            });
        }
    }

    static async nova(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const dadosRecebidosCategoria = req.body;

            if (
                typeof dadosRecebidosCategoria.nome !== "string" ||
                dadosRecebidosCategoria.nome.trim() === ""
            ) {

                return res.status(400).json({
                    mensagem: "O nome da categoria é obrigatório."
                });
            }

            const nomeCategoria =
                dadosRecebidosCategoria.nome.trim();

            if (nomeCategoria.length > 80) {

                return res.status(400).json({
                    mensagem:
                        "O nome da categoria deve possuir no máximo 80 caracteres."
                });
            }

            const categoria = new Categoria(
                0,
                nomeCategoria
            );

            const respostaModelo =
                await Categoria.cadastrarCategoria(categoria);

            if (respostaModelo) {

                return res.status(201).json({
                    mensagem: "Categoria cadastrada com sucesso."
                });
            }

            return res.status(400).json({
                mensagem: "Erro ao cadastrar categoria."
            });

        } catch (error) {

            console.error(
                `Erro no modelo. ${error}`
            );

            return res.status(500).json({
                mensagem: "Não foi possível inserir a categoria."
            });
        }
    }

    static async categoria(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const idCategoria =
                parseInt(req.params.idCategoria as string);

            if (
                isNaN(idCategoria) ||
                idCategoria <= 0
            ) {

                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const respostaModelo =
                await Categoria.listarCategoria(idCategoria);

            if (respostaModelo === null) {

                return res.status(404).json({
                    mensagem: "Categoria não encontrada."
                });
            }

            return res.status(200).json(respostaModelo);

        } catch (error) {

            console.error(
                `Erro ao acessar o modelo. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível recuperar a categoria."
            });
        }
    }

    static async atualizar(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const idCategoria =
                parseInt(req.params.idCategoria as string);

            if (
                isNaN(idCategoria) ||
                idCategoria <= 0
            ) {

                return res.status(400).json({
                    mensagem: "ID da categoria inválido."
                });
            }

            const dados = req.body;

            if (
                typeof dados.nome !== "string" ||
                dados.nome.trim() === ""
            ) {

                return res.status(400).json({
                    mensagem: "O nome da categoria é obrigatório."
                });
            }

            const nomeCategoria = dados.nome.trim();

            if (nomeCategoria.length > 80) {

                return res.status(400).json({
                    mensagem:
                        "O nome da categoria deve possuir no máximo 80 caracteres."
                });
            }

            const categoriaExiste =
                await Categoria.listarCategoria(idCategoria);

            if (categoriaExiste === null) {

                return res.status(404).json({
                    mensagem: "Categoria não encontrada."
                });
            }

            const categoria = new Categoria(
                idCategoria,
                nomeCategoria
            );

            const respostaModelo =
                await Categoria.atualizarCategoria(categoria);

            if (respostaModelo) {

                return res.status(200).json({
                    mensagem: "Categoria atualizada com sucesso."
                });
            }

            return res.status(400).json({
                mensagem: "Não foi possível atualizar a categoria."
            });

        } catch (error) {

            console.error(
                `Erro ao atualizar categoria. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível atualizar a categoria."
            });
        }
    }
}

export default CategoriaController;