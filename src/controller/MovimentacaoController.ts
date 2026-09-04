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
            console.error(`Erro ao consultar movimentações. ${error}`);

            return res.status(500).json({
                mensagem: "Não foi possível acessar as movimentações."
            });
        }
    }

    static async novo(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const dados = req.body;

            if (
                dados.idProduto === undefined ||
                typeof dados.idProduto !== "number" ||
                dados.idProduto <= 0
            ) {
                return res.status(400).json({
                    mensagem: "O idProduto é obrigatório e deve ser maior que zero."
                });
            }

            if (
                typeof dados.tipo !== "string" ||
                !["ENTRADA", "SAIDA"].includes(dados.tipo)
            ) {
                return res.status(400).json({
                    mensagem: "O tipo deve ser ENTRADA ou SAIDA."
                });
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
                return res.status(400).json({
                    mensagem: "Motivo de movimentação inválido."
                });
            }

            if (
                typeof dados.quantidade !== "number" ||
                dados.quantidade <= 0
            ) {
                return res.status(400).json({
                    mensagem: "A quantidade deve ser maior que zero."
                });
            }

            if (
                typeof dados.observacao !== "string" ||
                dados.observacao.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "A observação é obrigatória."
                });
            }

            if (
                dados.motivo === "RECEBIMENTO" &&
                dados.tipo !== "ENTRADA"
            ) {
                return res.status(400).json({
                    mensagem: "RECEBIMENTO deve ser do tipo ENTRADA."
                });
            }

            if (
                dados.motivo === "VENDA" &&
                dados.tipo !== "SAIDA"
            ) {
                return res.status(400).json({
                    mensagem: "VENDA deve ser do tipo SAIDA."
                });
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
                return res.status(400).json({
                    mensagem: "Uma correção deve informar a movimentação de origem."
                });
            }

            if (
                dados.motivo !== "CORRECAO" &&
                dados.idMovimentacaoOrigem !== undefined &&
                dados.idMovimentacaoOrigem !== null
            ) {
                return res.status(400).json({
                    mensagem: "A movimentação de origem só deve ser informada em uma correção."
                });
            }

            if (dados.motivo === "VENDA") {

                if (
                    typeof dados.precoUnitarioPraticado !== "number" ||
                    dados.precoUnitarioPraticado < 0
                ) {
                    return res.status(400).json({
                        mensagem: "O preço unitário praticado é obrigatório para vendas."
                    });
                }

                if (
                    typeof dados.valorTotal !== "number" ||
                    dados.valorTotal < 0
                ) {
                    return res.status(400).json({
                        mensagem: "O valor total é obrigatório para vendas."
                    });
                }

                const valorCalculado =
                    dados.quantidade *
                    dados.precoUnitarioPraticado;

                if (dados.valorTotal !== valorCalculado) {
                    return res.status(400).json({
                        mensagem: "O valor total deve ser igual à quantidade multiplicada pelo preço unitário."
                    });
                }

            } else {

                if (
                    dados.precoUnitarioPraticado !== undefined &&
                    dados.precoUnitarioPraticado !== null
                ) {
                    return res.status(400).json({
                        mensagem: "O preço unitário praticado só deve ser informado em vendas."
                    });
                }

                if (
                    dados.valorTotal !== undefined &&
                    dados.valorTotal !== null
                ) {
                    return res.status(400).json({
                        mensagem: "O valor total só deve ser informado em vendas."
                    });
                }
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
                dados.observacao,
                new Date()
            );

            const respostaModelo =
                await Movimentacao.cadastrarMovimentacao(
                    movimentacao
                );

            if (respostaModelo) {
                return res.status(201).json({
                    mensagem: "Movimentação cadastrada com sucesso."
                });
            }

            return res.status(400).json({
                mensagem: "Erro ao cadastrar movimentação."
            });

        } catch (error) {

            console.error(`Erro ao cadastrar movimentação. ${error}`);

            return res.status(500).json({
                mensagem: "Não foi possível cadastrar a movimentação."
            });
        }
    }

    static async corrigir(
        req: Request,
        res: Response
    ): Promise<Response> {

        try {

            const idMovimentacao =
                Number(req.params.idMovimentacao);

            if (
                !Number.isInteger(idMovimentacao) ||
                idMovimentacao <= 0
            ) {
                return res.status(400).json({
                    mensagem: "ID da movimentação inválido."
                });
            }

            const movimentacaoOriginal =
                await Movimentacao.listarMovimentacao(
                    idMovimentacao
                );

            if (movimentacaoOriginal === null) {
                return res.status(404).json({
                    mensagem: "Movimentação não encontrada."
                });
            }

            const dados = req.body;

            if (
                typeof dados.quantidade !== "number" ||
                dados.quantidade <= 0
            ) {
                return res.status(400).json({
                    mensagem: "A quantidade deve ser maior que zero."
                });
            }

            if (
                typeof dados.observacao !== "string" ||
                dados.observacao.trim() === ""
            ) {
                return res.status(400).json({
                    mensagem: "A observação é obrigatória."
                });
            }

            const movimentacaoCorrecao = new Movimentacao(
                0,
                movimentacaoOriginal.getIdProduto(),
                movimentacaoOriginal.getIdMovimentacao(),
                movimentacaoOriginal.getTipo(),
                "CORRECAO",
                dados.quantidade,
                null,
                null,
                dados.observacao.trim(),
                new Date()
            );

            const respostaModelo =
                await Movimentacao.cadastrarCorrecao(
                    movimentacaoCorrecao
                );

            if (!respostaModelo) {
                return res.status(400).json({
                    mensagem: "Não foi possível registrar a correção."
                });
            }

            return res.status(201).json({
                mensagem: "Correção da movimentação registrada com sucesso."
            });

        } catch (error) {

            console.error(
                `Erro ao corrigir movimentação. ${error}`
            );

            return res.status(500).json({
                mensagem:
                    "Não foi possível corrigir a movimentação."
            });
        }
    }
}

export default MovimentacaoController;