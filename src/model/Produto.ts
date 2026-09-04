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
    private ativo: boolean;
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
        _ativo: boolean,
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

    public getAtivo(): boolean {
        return this.ativo;
    }

    public setAtivo(_ativo: boolean): void {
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
            const querySelectProduto = `SELECT * FROM produto WHERE id_produto=$1;`;

            const respostaBD = await database.query(querySelectProduto, [idProduto]);

            if (respostaBD.rowCount != 0) {
                const produto: Produto = new Produto(
                    respostaBD.rows[0].idProduto,
                    respostaBD.rows[0].idCategoria,
                    respostaBD.rows[0].codigo,
                    respostaBD.rows[0].nome,
                    respostaBD.rows[0].descricao,
                    respostaBD.rows[0].precoUnitario,
                    respostaBD.rows[0].quantidadeDisponivel,
                    respostaBD.rows[0].quantidadeMinima,
                    respostaBD.rows[0].ativo,
                    respostaBD.rows[0].dataCadastro
                );

                return produto;
            }

            return null;
        } catch (error) {
            console.error(`Erro ao buscar produto no banco de dados. ${error}`);
            return null;
        }
    }

    static async cadastrarProduto(produto: Produto): Promise<boolean> {
        try {
            // Define a query SQL para inserir um novo cliente na tabela 'cliente'
            // Os valores serão passados como parâmetros ($1, $2, $3)
            // O comando RETURNING retorna o id_cliente gerado automaticamente pelo banco
            const queryInsertProduto = `INSERT INTO produto (id_categoria, codigo, nome, descricao, preco_unitario, quantidade_disponivel, quantidade_minima, ativo, data_cadastro)
                                    VALUES
                                    ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                                    RETURNING id_produto;`;

            // Executa a query no banco de dados, passando os dados do cliente como parâmetros
            // Usa toUpperCase() para padronizar o nome em letras maiúsculas
            const respostaBD = await database.query(queryInsertProduto, [
                produto.getIdCategoria(),
                produto.getCodigo(),
                produto.getNome(),
                produto.getDescricao(),
                produto.getPrecoUnitario(),
                produto.getQuantidadeDisponivel(),
                produto.getQuantidadeMinima(),
                produto.getAtivo(),
                produto.getDataCadastro()
            ]);

            // Verifica se a resposta do banco contém pelo menos uma linha
            // Isso indica que o cliente foi inserido com sucesso
            if (respostaBD.rows.length > 0) {
                // Exibe no console uma mensagem de sucesso com o ID do cliente cadastrado
                console.info(`Produto cadastrado com sucesso. ID: ${respostaBD.rows[0].id_produto}`);

                // Retorna true indicando que o cadastro foi realizado com sucesso
                return true;
            }

            // Se nenhuma linha foi retornada, significa que o cadastro falhou
            // Retorna false indicando falha na operação
            return false;
        } catch (error) {
            // Em caso de erro na execução da query, exibe uma mensagem de erro no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna false indicando que houve uma falha na operação
            return false;
        }
    }

    static async atualizarProduto(produto: Produto): Promise<boolean> {
        try {

            const queryUpdateProduto = `
            UPDATE produto
            SET
                id_categoria = $1,
                codigo = $2,
                nome = $3,
                descricao = $4,
                preco_unitario = $5,
                quantidade_minima = $6,
                ativo = $7
            WHERE id_produto = $8;
        `;

            const respostaBD = await database.query(
                queryUpdateProduto,
                [
                    produto.getIdCategoria(),
                    produto.getCodigo(),
                    produto.getNome(),
                    produto.getDescricao(),
                    produto.getPrecoUnitario(),
                    produto.getQuantidadeMinima(),
                    produto.getAtivo(),
                    produto.getIdProduto()
                ]
            );

            return respostaBD.rowCount !== null && respostaBD.rowCount > 0;

        } catch (error) {

            console.error(
                `Erro ao atualizar produto no banco de dados. ${error}`
            );

            return false;
        }
    }

    static async listarProdutos(): Promise<Array<Produto> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Cliente
            let listaDeProdutos: Array<Produto> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'clientes'
            const querySelectProdutos = `SELECT * FROM produto;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectProdutos);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((produtoBD) => {
                // Cria um novo objeto Cliente usando os dados da linha atual (nome, cpf, telefone)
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

                // Define o ID do produto usando o valor retornado do banco
                novoProduto.setIdProduto(produtoBD.id_produto);

                // Adiciona o novo produto à lista de produtos
                listaDeProdutos.push(novoProduto);
            });

            // Retorna a lista completa de produtos
            return listaDeProdutos;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    }
}
export default Produto;