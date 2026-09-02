import Movimentacao from "../model/Movimentacao.js";
import type { Request, Response } from "express";

class MovimentacaoController extends Movimentacao {

    static async todos(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const movimentacoes =
                await Movimentacao.listarMovimentacoes();

            return res.status(200).json(movimentacoes);

        } catch (error) {

            console.error(
                `Erro ao consultar movimentações. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível acessar as movimentações."
            });
        }
    }

    static async movimentacao(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const idMovimentacao =
                parseInt(req.params.idMovimentacao as string);

            if (
                isNaN(idMovimentacao) ||
                idMovimentacao <= 0
            ) {

                return res.status(400).json({
                    mensagem: "ID da movimentação inválido."
                });
            }

            const movimentacao =
                await Movimentacao.listarMovimentacao(
                    idMovimentacao
                );

            if (movimentacao === null) {

                return res.status(404).json({
                    mensagem: "Movimentação não encontrada."
                });
            }

            return res.status(200).json(movimentacao);

        } catch (error) {

            console.error(
                `Erro ao buscar movimentação. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível recuperar a movimentação."
            });
        }
    }

    static async novo(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const dados = req.body;

            const validacao =
                MovimentacaoController.validarDados(dados);

            if (validacao) {
                return res.status(400).json({
                    mensagem: validacao
                });
            }

            const movimentacao = new Movimentacao(
                0,
                dados.idProduto,
                dados.idMovimentacaoOrigem ?? null,
                dados.tipo,
                dados.motivo,
                dados.quantidade,
                dados.precoUnitarioPraticado ?? null,
                dados.valorTotal ?? null,
                dados.observacao.trim(),
                new Date()
            );

            const respostaModelo =
                await Movimentacao.cadastrarMovimentacao(
                    movimentacao
                );

            if (respostaModelo) {

                return res.status(201).json({
                    mensagem:
                        "Movimentação cadastrada com sucesso."
                });
            }

            return res.status(400).json({
                mensagem:
                    "Erro ao cadastrar movimentação."
            });

        } catch (error) {

            console.error(
                `Erro ao cadastrar movimentação. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível cadastrar a movimentação."
            });
        }
    }

    static async atualizar(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const idMovimentacao =
                parseInt(req.params.idMovimentacao as string);

            if (
                isNaN(idMovimentacao) ||
                idMovimentacao <= 0
            ) {

                return res.status(400).json({
                    mensagem:
                        "ID da movimentação inválido."
                });
            }

            const movimentacaoExiste =
                await Movimentacao.listarMovimentacao(
                    idMovimentacao
                );

            if (movimentacaoExiste === null) {

                return res.status(404).json({
                    mensagem:
                        "Movimentação não encontrada."
                });
            }

            const dados = req.body;

            const validacao =
                MovimentacaoController.validarDados(dados);

            if (validacao) {

                return res.status(400).json({
                    mensagem: validacao
                });
            }

            const movimentacao = new Movimentacao(
                idMovimentacao,
                dados.idProduto,
                dados.idMovimentacaoOrigem ?? null,
                dados.tipo,
                dados.motivo,
                dados.quantidade,
                dados.precoUnitarioPraticado ?? null,
                dados.valorTotal ?? null,
                dados.observacao.trim(),
                movimentacaoExiste.getDataMovimentacao()
            );

            const respostaModelo =
                await Movimentacao.atualizarMovimentacao(
                    movimentacao
                );

            if (respostaModelo) {

                return res.status(200).json({
                    mensagem:
                        "Movimentação atualizada com sucesso."
                });
            }

            return res.status(400).json({
                mensagem:
                    "Não foi possível atualizar a movimentação."
            });

        } catch (error) {

            console.error(
                `Erro ao atualizar movimentação. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível atualizar a movimentação."
            });
        }
    }

    private static validarDados(
        dados: any
    ): string | null {

        if (
            typeof dados.idProduto !== "number" ||
            dados.idProduto <= 0
        ) {

            return "O idProduto é obrigatório e deve ser maior que zero.";
        }

        if (
            typeof dados.tipo !== "string" ||
            !["ENTRADA", "SAIDA"].includes(dados.tipo)
        ) {

            return "O tipo deve ser ENTRADA ou SAIDA.";
        }

        const motivosValidos = [
            "RECEBIMENTO",
            "VENDA",
            "USO_INTERNO",
            "PERDA",
            "DANIFICADO",
            "CORRECAO"
        ];

        if (
            typeof dados.motivo !== "string" ||
            !motivosValidos.includes(dados.motivo)
        ) {

            return "Motivo de movimentação inválido.";
        }

        if (
            typeof dados.quantidade !== "number" ||
            dados.quantidade <= 0
        ) {

            return "A quantidade deve ser maior que zero.";
        }

        if (
            typeof dados.observacao !== "string" ||
            dados.observacao.trim() === ""
        ) {

            return "A observação é obrigatória.";
        }

        if (
            dados.motivo === "RECEBIMENTO" &&
            dados.tipo !== "ENTRADA"
        ) {

            return "RECEBIMENTO deve ser do tipo ENTRADA.";
        }

        if (
            dados.motivo === "VENDA" &&
            dados.tipo !== "SAIDA"
        ) {

            return "VENDA deve ser do tipo SAIDA.";
        }

        if (
            dados.motivo === "CORRECAO" &&
            (
                dados.idMovimentacaoOrigem === undefined ||
                dados.idMovimentacaoOrigem === null ||
                typeof dados.idMovimentacaoOrigem !== "number" ||
                dados.idMovimentacaoOrigem <= 0
            )
        ) {

            return "Uma correção deve informar a movimentação de origem.";
        }

        if (
            dados.motivo !== "CORRECAO" &&
            dados.idMovimentacaoOrigem !== undefined &&
            dados.idMovimentacaoOrigem !== null
        ) {

            return "A movimentação de origem só deve ser informada em uma correção.";
        }

        if (dados.motivo === "VENDA") {

            if (
                typeof dados.precoUnitarioPraticado !== "number" ||
                dados.precoUnitarioPraticado < 0
            ) {

                return "O preço unitário praticado é obrigatório para vendas.";
            }

            if (
                typeof dados.valorTotal !== "number" ||
                dados.valorTotal < 0
            ) {

                return "O valor total é obrigatório para vendas.";
            }

            const valorCalculado =
                dados.quantidade *
                dados.precoUnitarioPraticado;

            if (
                Number(dados.valorTotal.toFixed(2)) !==
                Number(valorCalculado.toFixed(2))
            ) {

                return "O valor total deve ser igual à quantidade multiplicada pelo preço unitário.";
            }

        } else {

            if (
                dados.precoUnitarioPraticado !== undefined &&
                dados.precoUnitarioPraticado !== null
            ) {

                return "O preço unitário praticado só deve ser informado em vendas.";
            }

            if (
                dados.valorTotal !== undefined &&
                dados.valorTotal !== null
            ) {

                return "O valor total só deve ser informado em vendas.";
            }
        }

        return null;
    }
}

export default MovimentacaoController;