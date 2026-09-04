import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Movimentacao {
    private idMovimentacao: number = 0;
    private idProduto: number;
    private idMovimentacaoOrigem: number | null;
    private tipo: string;
    private motivo: string;
    private quantidade: number;
    private precoUnitarioPraticado: number | null;
    private valorTotal: number | null;
    private observacao: string;
    private dataMovimentacao: Date;

    constructor(
        _idMovimentacao: number,
        _idProduto: number,
        _idMovimentacaoOrigem: number | null,
        _tipo: string,
        _motivo: string,
        _quantidade: number,
        _precoUnitarioPraticado: number | null,
        _valorTotal: number | null,
        _observacao: string,
        _dataMovimentacao: Date
    ) {
        this.idMovimentacao = _idMovimentacao;
        this.idProduto = _idProduto;
        this.idMovimentacaoOrigem = _idMovimentacaoOrigem;
        this.tipo = _tipo;
        this.motivo = _motivo;
        this.quantidade = _quantidade;
        this.precoUnitarioPraticado = _precoUnitarioPraticado;
        this.valorTotal = _valorTotal;
        this.observacao = _observacao;
        this.dataMovimentacao = _dataMovimentacao;
    }

    public getIdMovimentacao(): number {
        return this.idMovimentacao;
    }

    public getIdProduto(): number {
        return this.idProduto;
    }

    public getIdMovimentacaoOrigem(): number | null {
        return this.idMovimentacaoOrigem;
    }

    public getTipo(): string {
        return this.tipo;
    }

    public getMotivo(): string {
        return this.motivo;
    }

    public getQuantidade(): number {
        return this.quantidade;
    }

    public getPrecoUnitarioPraticado(): number | null {
        return this.precoUnitarioPraticado;
    }

    public getValorTotal(): number | null {
        return this.valorTotal;
    }

    public getObservacao(): string {
        return this.observacao;
    }

    public getDataMovimentacao(): Date {
        return this.dataMovimentacao;
    }

    static async listarMovimentacoes(): Promise<Array<Movimentacao> | null> {
        try {
            const listaDeMovimentacoes: Array<Movimentacao> = [];

            const querySelectMovimentacoes = `
                SELECT *
                FROM movimentacao
                ORDER BY data_movimentacao DESC;
            `;

            const respostaBD = await database.query(querySelectMovimentacoes);

            respostaBD.rows.forEach((movimentacaoBD) => {
                const movimentacao = new Movimentacao(
                    movimentacaoBD.id_movimentacao,
                    movimentacaoBD.id_produto,
                    movimentacaoBD.id_movimentacao_origem,
                    movimentacaoBD.tipo,
                    movimentacaoBD.motivo,
                    movimentacaoBD.quantidade,
                    movimentacaoBD.preco_unitario_praticado,
                    movimentacaoBD.valor_total,
                    movimentacaoBD.observacao,
                    movimentacaoBD.data_movimentacao
                );

                listaDeMovimentacoes.push(movimentacao);
            });

            return listaDeMovimentacoes;

        } catch (error) {
            console.error(`Erro ao consultar movimentações. ${error}`);
            return null;
        }
    }

    static async listarMovimentacao(
        idMovimentacao: number
    ): Promise<Movimentacao | null> {

        try {

            const querySelectMovimentacao = `
                SELECT *
                FROM movimentacao
                WHERE id_movimentacao = $1;
            `;

            const respostaBD = await database.query(
                querySelectMovimentacao,
                [idMovimentacao]
            );

            if (respostaBD.rowCount != 0) {

                const movimentacao = new Movimentacao(
                    respostaBD.rows[0].id_movimentacao,
                    respostaBD.rows[0].id_produto,
                    respostaBD.rows[0].id_movimentacao_origem,
                    respostaBD.rows[0].tipo,
                    respostaBD.rows[0].motivo,
                    respostaBD.rows[0].quantidade,
                    respostaBD.rows[0].preco_unitario_praticado,
                    respostaBD.rows[0].valor_total,
                    respostaBD.rows[0].observacao,
                    respostaBD.rows[0].data_movimentacao
                );

                return movimentacao;
            }

            return null;

        } catch (error) {

            console.error(
                `Erro ao buscar movimentação no banco de dados. ${error}`
            );

            return null;
        }
    }

    static async cadastrarMovimentacao(
        movimentacao: Movimentacao
    ): Promise<boolean> {
        try {
            const queryInsertMovimentacao = `
                INSERT INTO movimentacao (
                    id_produto,
                    id_movimentacao_origem,
                    tipo,
                    motivo,
                    quantidade,
                    preco_unitario_praticado,
                    valor_total,
                    observacao,
                    data_movimentacao
                )
                VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
                RETURNING id_movimentacao;
            `;

            const respostaBD = await database.query(
                queryInsertMovimentacao,
                [
                    movimentacao.getIdProduto(),
                    movimentacao.getIdMovimentacaoOrigem(),
                    movimentacao.getTipo(),
                    movimentacao.getMotivo(),
                    movimentacao.getQuantidade(),
                    movimentacao.getPrecoUnitarioPraticado(),
                    movimentacao.getValorTotal(),
                    movimentacao.getObservacao(),
                    movimentacao.getDataMovimentacao()
                ]
            );

            return respostaBD.rows.length > 0;

        } catch (error) {
            console.error(`Erro ao cadastrar movimentação. ${error}`);
            return false;
        }
    }

    static async cadastrarCorrecao(
        movimentacao: Movimentacao
    ): Promise<boolean> {

        try {

            const queryInsertCorrecao = `
            INSERT INTO movimentacao (
                id_produto,
                id_movimentacao_origem,
                tipo,
                motivo,
                quantidade,
                preco_unitario_praticado,
                valor_total,
                observacao,
                data_movimentacao
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
            RETURNING id_movimentacao;
        `;

            const respostaBD = await database.query(
                queryInsertCorrecao,
                [
                    movimentacao.getIdProduto(),
                    movimentacao.getIdMovimentacaoOrigem(),
                    movimentacao.getTipo(),
                    movimentacao.getMotivo(),
                    movimentacao.getQuantidade(),
                    movimentacao.getPrecoUnitarioPraticado(),
                    movimentacao.getValorTotal(),
                    movimentacao.getObservacao(),
                    movimentacao.getDataMovimentacao()
                ]
            );

            return respostaBD.rows.length > 0;

        } catch (error) {

            console.error(
                `Erro ao cadastrar correção da movimentação. ${error}`
            );

            return false;
        }
    }
}

export default Movimentacao;