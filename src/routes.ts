import { Router } from "express";
import type { Request, Response } from "express";

import ProdutoController from "./controller/ProdutoController.js";
import CategoriaController from "./controller/CategoriaController.js";
import MovimentacaoController from "./controller/MovimentacaoController.js";

const router = Router();

router.get("/api", (req: Request, res: Response) => {

    res.status(200).json({
        mensagem: "Olá, seja bem-vindo"
    });

});

router.get("/api/produto", ProdutoController.todos);

router.post("/api/produto", ProdutoController.novo);

router.get("/api/produto/:idProduto", ProdutoController.produto);



router.get("/api/categoria", CategoriaController.todas);

router.post("/api/categoria", CategoriaController.nova);

router.get("/api/categoria/:idCategoria", CategoriaController.categoria);



router.get("/api/movimentacao", MovimentacaoController.todos);

router.post("/api/movimentacao", MovimentacaoController.novo);

export { router };