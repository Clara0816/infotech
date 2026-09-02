import Produto from "../model/Produto.js";
import type { Request, Response } from "express";

class ProdutoController extends Produto {

    static async todos(
        req: Request,
        res: Response
    ): Promise<Response> {
        try {
            const listarProdutos: Array<Produto> | null =
                await Produto.listarProdutos();

            return res.status(200).json(listarProdutos);

        } catch (error) {
            console.error(`Erro ao consultar modelo. ${error}`);

            return res.status(500).json({
                mensagem: "Não foi possivel acessar a lista de produtos."
            });
        }
    }

    static async novo(
        req: Request,
        res: Response
    ): Promise<Response> {
        try {
            const dadosRecebidosProduto = req.body;

            if (
                dadosRecebidosProduto.idCategoria === undefined ||
                dadosRecebidosProduto.idCategoria === null ||
                typeof dadosRecebidosProduto.idCategoria !== "number" ||
                dadosRecebidosProduto.idCategoria <= 0
            ) {
                return res.status(400).json({
                    mensagem:
                        "O idCategoria é obrigatório e deve ser maior que zero."
                });
            }

            if (
                typeof dadosRecebidosProduto.codigo !== "string" ||
                dadosRecebidosProduto.codigo.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O código é obrigatório."
                });
            }

            if (
                typeof dadosRecebidosProduto.nome !== "string" ||
                dadosRecebidosProduto.nome.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O nome é obrigatório."
                });
            }

            if (
                typeof dadosRecebidosProduto.descricao !== "string" ||
                dadosRecebidosProduto.descricao.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "A descrição é obrigatória."
                });
            }

            if (
                dadosRecebidosProduto.precoUnitario === undefined ||
                dadosRecebidosProduto.precoUnitario === null ||
                typeof dadosRecebidosProduto.precoUnitario !== "number" ||
                dadosRecebidosProduto.precoUnitario <= 0
            ) {
                return res.status(400).json({
                    mensagem: "O preço unitário deve ser maior que zero."
                });
            }

            if (
                dadosRecebidosProduto.quantidadeDisponivel === undefined ||
                dadosRecebidosProduto.quantidadeDisponivel === null ||
                typeof dadosRecebidosProduto.quantidadeDisponivel !== "number" ||
                dadosRecebidosProduto.quantidadeDisponivel < 0
            ) {
                return res.status(400).json({
                    mensagem:
                        "A quantidade disponível não pode ser negativa."
                });
            }

            if (
                dadosRecebidosProduto.quantidadeMinima === undefined ||
                dadosRecebidosProduto.quantidadeMinima === null ||
                typeof dadosRecebidosProduto.quantidadeMinima !== "number" ||
                dadosRecebidosProduto.quantidadeMinima < 0
            ) {
                return res.status(400).json({
                    mensagem:
                        "A quantidade mínima não pode ser negativa."
                });
            }

            if (typeof dadosRecebidosProduto.ativo !== "boolean") {
                return res.status(400).json({
                    mensagem: "O campo ativo deve ser true ou false."
                });
            }

            if (!dadosRecebidosProduto.dataCadastro) {
                return res.status(400).json({
                    mensagem: "A data de cadastro é obrigatória."
                });
            }

            const dataCadastro = new Date(
                dadosRecebidosProduto.dataCadastro
            );

            if (isNaN(dataCadastro.getTime())) {
                return res.status(400).json({
                    mensagem: "A data de cadastro deve ser válida."
                });
            }

            const produto = new Produto(
                0,
                dadosRecebidosProduto.idCategoria,
                dadosRecebidosProduto.codigo,
                dadosRecebidosProduto.nome,
                dadosRecebidosProduto.descricao,
                dadosRecebidosProduto.precoUnitario,
                dadosRecebidosProduto.quantidadeDisponivel,
                dadosRecebidosProduto.quantidadeMinima,
                dadosRecebidosProduto.ativo,
                dataCadastro
            );

            const respostaModelo =
                await Produto.cadastrarProduto(produto);

            if (respostaModelo) {
                return res.status(201).json({
                    mensagem: "Produto cadastrado com sucesso."
                });
            }

            return res.status(400).json({
                mensagem: "Erro ao cadastrar produto."
            });

        } catch (error) {
            console.error(`Erro no modelo. ${error}`);

            return res.status(500).json({
                mensagem: "Não foi possível inserir o produto."
            });
        }
    }

    static async produto(
        req: Request,
        res: Response
    ): Promise<Response> {
        try {
            const idProduto: number =
                parseInt(req.params.idProduto as string);

            if (isNaN(idProduto) || idProduto <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const respostaModelo =
                await Produto.listarProduto(idProduto);

            if (respostaModelo === null) {
                return res.status(404).json({
                    mensagem: "Produto não encontrado."
                });
            }

            return res.status(200).json(respostaModelo);

        } catch (error) {
            console.error(`Erro ao acesso o modelo. ${error}`);

            return res.status(500).json({
                mensagem:
                    "Não foi possível recuperar o produto."
            });
        }
    }

    static async atualizar(
        req: Request,
        res: Response
    ): Promise<Response> {
        try {
            const idProduto: number =
                parseInt(req.params.idProduto as string);

            if (isNaN(idProduto) || idProduto <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const dadosRecebidosProduto = req.body;

            if (
                dadosRecebidosProduto.idCategoria === undefined ||
                dadosRecebidosProduto.idCategoria === null ||
                typeof dadosRecebidosProduto.idCategoria !== "number" ||
                dadosRecebidosProduto.idCategoria <= 0
            ) {
                return res.status(400).json({
                    mensagem:
                        "O idCategoria é obrigatório e deve ser maior que zero."
                });
            }

            if (
                typeof dadosRecebidosProduto.codigo !== "string" ||
                dadosRecebidosProduto.codigo.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O código é obrigatório."
                });
            }

            if (
                typeof dadosRecebidosProduto.nome !== "string" ||
                dadosRecebidosProduto.nome.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "O nome é obrigatório."
                });
            }

            if (
                typeof dadosRecebidosProduto.descricao !== "string" ||
                dadosRecebidosProduto.descricao.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "A descrição é obrigatória."
                });
            }

            if (
                dadosRecebidosProduto.precoUnitario === undefined ||
                dadosRecebidosProduto.precoUnitario === null ||
                typeof dadosRecebidosProduto.precoUnitario !== "number" ||
                dadosRecebidosProduto.precoUnitario <= 0
            ) {
                return res.status(400).json({
                    mensagem: "O preço unitário deve ser maior que zero."
                });
            }

            if (
                dadosRecebidosProduto.quantidadeDisponivel === undefined ||
                dadosRecebidosProduto.quantidadeDisponivel === null ||
                typeof dadosRecebidosProduto.quantidadeDisponivel !== "number" ||
                dadosRecebidosProduto.quantidadeDisponivel < 0
            ) {
                return res.status(400).json({
                    mensagem:
                        "A quantidade disponível não pode ser negativa."
                });
            }

            if (
                dadosRecebidosProduto.quantidadeMinima === undefined ||
                dadosRecebidosProduto.quantidadeMinima === null ||
                typeof dadosRecebidosProduto.quantidadeMinima !== "number" ||
                dadosRecebidosProduto.quantidadeMinima < 0
            ) {
                return res.status(400).json({
                    mensagem:
                        "A quantidade mínima não pode ser negativa."
                });
            }

            if (typeof dadosRecebidosProduto.ativo !== "boolean") {
                return res.status(400).json({
                    mensagem: "O campo ativo deve ser true ou false."
                });
            }

            const produtoExistente =
                await Produto.listarProduto(idProduto);

            if (produtoExistente === null) {
                return res.status(404).json({
                    mensagem: "Produto não encontrado."
                });
            }

            const produto = new Produto(
                idProduto,
                dadosRecebidosProduto.idCategoria,
                dadosRecebidosProduto.codigo,
                dadosRecebidosProduto.nome,
                dadosRecebidosProduto.descricao,
                dadosRecebidosProduto.precoUnitario,
                dadosRecebidosProduto.quantidadeDisponivel,
                dadosRecebidosProduto.quantidadeMinima,
                dadosRecebidosProduto.ativo,
                produtoExistente.getDataCadastro()
            );

            const respostaModelo =
                await Produto.atualizarProduto(produto);

            if (respostaModelo) {
                return res.status(200).json({
                    mensagem: "Produto atualizado com sucesso."
                });
            }

            return res.status(400).json({
                mensagem: "Erro ao atualizar produto."
            });

        } catch (error) {
            console.error(`Erro ao atualizar produto. ${error}`);

            return res.status(500).json({
                mensagem:
                    "Não foi possível atualizar o produto."
            });
        }
    }
}

export default ProdutoController;