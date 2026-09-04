import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Usuario {

    private idUsuario: number;
    private nome: string;
    private email: string;
    private senha: string;

    constructor(
        _idUsuario: number,
        _nome: string,
        _email: string,
        _senha: string
    ) {
        this.idUsuario = _idUsuario;
        this.nome = _nome;
        this.email = _email;
        this.senha = _senha;
    }

    public getIdUsuario(): number {
        return this.idUsuario;
    }

    public getNome(): string {
        return this.nome;
    }

    public getEmail(): string {
        return this.email;
    }

    public getSenha(): string {
        return this.senha;
    }

    static async login(
        email: string,
        senha: string
    ): Promise<Usuario | null> {

        try {

            const queryLogin = `
                SELECT
                    id_usuario,
                    nome,
                    email,
                    senha
                FROM usuario
                WHERE email = $1
                AND senha = $2;
            `;

            const respostaBD = await database.query(
                queryLogin,
                [email, senha]
            );

            if (respostaBD.rowCount !== 0) {

                const usuario = new Usuario(
                    respostaBD.rows[0].id_usuario,
                    respostaBD.rows[0].nome,
                    respostaBD.rows[0].email,
                    respostaBD.rows[0].senha
                );

                return usuario;
            }

            return null;

        } catch (error) {

            console.error(
                `Erro ao realizar login no banco de dados. ${error}`
            );

            return null;
        }
    }

    static async cadastrarUsuario(
    usuario: Usuario
): Promise<boolean> {

    try {

        const queryCadastro = `
            INSERT INTO usuario (
                nome,
                email,
                senha
            )
            VALUES ($1, $2, $3);
        `;

        const respostaBD = await database.query(
            queryCadastro,
            [
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getSenha()
            ]
        );

        return respostaBD.rowCount !== null &&
            respostaBD.rowCount > 0;

    } catch (error) {

        console.error(
            `Erro ao cadastrar usuário no banco de dados. ${error}`
        );

        return false;
    }
}
}

export default Usuario;