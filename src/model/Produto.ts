import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Produto {
    private idProduto: number = 0;
    private idCategoria: number;
    private codigo: string;
    private nome: string;
    private descricao: string;
    private precoUnitario: number;
    private quantidadeDisponivel: number;
    private quantidadeMinima: number;
    private ativo: string;
    private dataCadastro: Date;

    constructor(
        _idProduto: number,
        _idCategoria: number,
        _codigo: string,
        _nome: string,
        _descricao: string,
        _precoUnitario: number,
        _quantidadeDisponivel: number,
        _quantidadeMinima: number,
        _ativo: string,
        _dataCadastro: Date
    ) {
        this.idProduto = _idProduto;
        this.idCategoria = _idCategoria;
        this.codigo = _codigo;
        this.nome = _nome;
        this.descricao = _descricao;
        this.precoUnitario = _precoUnitario;
        this.quantidadeDisponivel = _quantidadeDisponivel;
        this.quantidadeMinima = _quantidadeMinima;
        this.ativo = _ativo;
        this.dataCadastro = _dataCadastro;
    }

    public getIdProduto(): number {
        return this.idProduto;
    }

    public setIdProduto(_idProduto: number): void {
        this.idProduto = _idProduto;
    }

    public getIdCategoria(): number {
        return this.idCategoria;
    }

    public setIdCategoria(_idCategoria: number): void {
        this.idCategoria = _idCategoria;
    }

    public getCodigo(): string {
        return this.codigo;
    }

    public setCodigo(_codigo: string): void {
        this.codigo = _codigo;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(_nome: string): void {
        this.nome = _nome;
    }

    public getDescricao(): string {
        return this.descricao;
    }

    public setDescricao(_descricao: string): void {
        this.descricao = _descricao;
    }

    public getPrecoUnitario(): number {
        return this.precoUnitario;
    }

    public setPrecoUnitario(_precoUnitario: number): void {
        this.precoUnitario = _precoUnitario;
    }

    public getQuantidadeDisponivel(): number {
        return this.quantidadeDisponivel;
    }

    public setQuantidadeDisponivel(_quantidadeDisponivel: number): void {
        this.quantidadeDisponivel = _quantidadeDisponivel;
    }

    public getQuantidadeMinima(): number {
        return this.quantidadeMinima;
    }

    public setQuantidadeMinima(_quantidadeMinima: number): void {
        this.quantidadeMinima = _quantidadeMinima;
    }

    public getAtivo(): string {
        return this.ativo;
    }

    public setAtivo(_ativo: string): void {
        this.ativo = _ativo;
    }

    public getDataCadastro(): Date {
        return this.dataCadastro;
    }

    public setDataCadastro(_dataCadastro: Date): void {
        this.dataCadastro = _dataCadastro;
    }

    static async listarProduto(idProduto: number): Promise<Produto | null> {
        try {
            const querySelectProduto =
                `SELECT * FROM produto WHERE id_produto=$1;`;

            const respostaBD = await database.query(
                querySelectProduto,
                [idProduto]
            );

            if (respostaBD.rowCount != 0) {
                const produto: Produto = new Produto(
                    respostaBD.rows[0].id_produto,
                    respostaBD.rows[0].id_categoria,
                    respostaBD.rows[0].codigo,
                    respostaBD.rows[0].nome,
                    respostaBD.rows[0].descricao,
                    respostaBD.rows[0].preco_unitario,
                    respostaBD.rows[0].quantidade_disponivel,
                    respostaBD.rows[0].quantidade_minima,
                    respostaBD.rows[0].ativo,
                    respostaBD.rows[0].data_cadastro
                );

                return produto;
            }

            return null;

        } catch (error) {
            console.error(
                `Erro ao buscar produto no banco de dados. ${error}`
            );

            return null;
        }
    }

    static async cadastrarProduto(produto: Produto): Promise<boolean> {
        try {
            const queryInsertProduto =
                `INSERT INTO produto
                (id_categoria, codigo, nome, descricao, preco_unitario,
                quantidade_disponivel, quantidade_minima, ativo, data_cadastro)
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                RETURNING id_produto;`;

            const respostaBD = await database.query(
                queryInsertProduto,
                [
                    produto.getIdCategoria(),
                    produto.getCodigo(),
                    produto.getNome(),
                    produto.getDescricao(),
                    produto.getPrecoUnitario(),
                    produto.getQuantidadeDisponivel(),
                    produto.getQuantidadeMinima(),
                    produto.getAtivo(),
                    produto.getDataCadastro()
                ]
            );

            if (respostaBD.rows.length > 0) {
                console.info(
                    `Produto cadastrado com sucesso. ID: ${respostaBD.rows[0].id_produto}`
                );

                return true;
            }

            return false;

        } catch (error) {
            console.error(
                `Erro na consulta ao banco de dados. ${error}`
            );

            return false;
        }
    }

    static async atualizarProduto(produto: Produto): Promise<boolean> {
        try {
            const queryUpdateProduto =
                `UPDATE produto
                SET id_categoria = $1,
                    codigo = $2,
                    nome = $3,
                    descricao = $4,
                    preco_unitario = $5,
                    quantidade_disponivel = $6,
                    quantidade_minima = $7,
                    ativo = $8
                WHERE id_produto = $9;`;

            const respostaBD = await database.query(
                queryUpdateProduto,
                [
                    produto.getIdCategoria(),
                    produto.getCodigo(),
                    produto.getNome(),
                    produto.getDescricao(),
                    produto.getPrecoUnitario(),
                    produto.getQuantidadeDisponivel(),
                    produto.getQuantidadeMinima(),
                    produto.getAtivo(),
                    produto.getIdProduto()
                ]
            );

            return respostaBD.rowCount !== null &&
                respostaBD.rowCount > 0;

        } catch (error) {
            console.error(
                `Erro ao atualizar produto no banco de dados. ${error}`
            );

            return false;
        }
    }

    static async listarProdutos(): Promise<Array<Produto> | null> {
        try {
            let listaDeProdutos: Array<Produto> = [];

            const querySelectProdutos =
                `SELECT * FROM produto;`;

            const respostaBD =
                await database.query(querySelectProdutos);

            respostaBD.rows.forEach((produtoBD) => {
                const novoProduto: Produto = new Produto(
                    produtoBD.id_produto,
                    produtoBD.id_categoria,
                    produtoBD.codigo,
                    produtoBD.nome,
                    produtoBD.descricao,
                    produtoBD.preco_unitario,
                    produtoBD.quantidade_disponivel,
                    produtoBD.quantidade_minima,
                    produtoBD.ativo,
                    produtoBD.data_cadastro
                );

                novoProduto.setIdProduto(
                    produtoBD.id_produto
                );

                listaDeProdutos.push(novoProduto);
            });

            return listaDeProdutos;

        } catch (error) {
            console.error(
                `Erro na consulta ao banco de dados. ${error}`
            );

            return null;
        }
    }
}

export default Produto;