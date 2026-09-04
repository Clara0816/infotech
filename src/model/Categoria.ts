import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Categoria {

    private idCategoria: number = 0;
    private nome: string;

    constructor(
        _idCategoria: number,
        _nome: string
    ) {
        this.idCategoria = _idCategoria;
        this.nome = _nome;
    }

    public getIdCategoria(): number {
        return this.idCategoria;
    }

    public setIdCategoria(_idCategoria: number): void {
        this.idCategoria = _idCategoria;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(_nome: string): void {
        this.nome = _nome;
    }

    static async listarCategorias(): Promise<Array<Categoria> | null> {
        try {

            let listaDeCategorias: Array<Categoria> = [];

            const querySelectCategorias = `
                SELECT *
                FROM categoria
                ORDER BY nome;
            `;

            const respostaBD = await database.query(querySelectCategorias);

            respostaBD.rows.forEach((categoriaBD) => {

                const novaCategoria: Categoria = new Categoria(
                    categoriaBD.id_categoria,
                    categoriaBD.nome
                );

                listaDeCategorias.push(novaCategoria);
            });

            return listaDeCategorias;

        } catch (error) {

            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return null;
        }
    }

    static async listarCategoria(
        idCategoria: number
    ): Promise<Categoria | null> {

        try {

            const querySelectCategoria = `
                SELECT *
                FROM categoria
                WHERE id_categoria = $1;
            `;

            const respostaBD = await database.query(
                querySelectCategoria,
                [idCategoria]
            );

            if (respostaBD.rowCount != 0) {

                const categoria: Categoria = new Categoria(
                    respostaBD.rows[0].id_categoria,
                    respostaBD.rows[0].nome
                );

                return categoria;
            }

            return null;

        } catch (error) {

            console.error(
                `Erro ao buscar categoria no banco de dados. ${error}`
            );

            return null;
        }
    }

    static async cadastrarCategoria(
        categoria: Categoria
    ): Promise<boolean> {

        try {

            const queryInsertCategoria = `
                INSERT INTO categoria (nome)
                VALUES ($1)
                RETURNING id_categoria;
            `;

            const respostaBD = await database.query(
                queryInsertCategoria,
                [
                    categoria.getNome()
                ]
            );

            if (respostaBD.rows.length > 0) {

                console.info(
                    `Categoria cadastrada com sucesso. ID: ${respostaBD.rows[0].id_categoria}`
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

    static async atualizarCategoria(
        categoria: Categoria
    ): Promise<boolean> {

        try {

            const queryUpdateCategoria = `
            UPDATE categoria
            SET nome = $1
            WHERE id_categoria = $2;
        `;

            const respostaBD = await database.query(
                queryUpdateCategoria,
                [
                    categoria.getNome(),
                    categoria.getIdCategoria()
                ]
            );

            return respostaBD.rowCount !== null && respostaBD.rowCount > 0;

        } catch (error) {

            console.error(
                `Erro ao atualizar categoria no banco de dados. ${error}`
            );

            return false;
        }
    }
}

export default Categoria;