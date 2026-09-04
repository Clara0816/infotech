import { Router } from "express";
import type { Request, Response } from "express";

import ProdutoController from "./controller/ProdutoController.js";
import CategoriaController from "./controller/CategoriaController.js";
import MovimentacaoController from "./controller/MovimentacaoController.js";
import UsuarioController from "./controller/UsuarioController.js";

const router = Router();

router.get("/api", (req: Request, res: Response) => {

   res.status(200).json({
      mensagem: "Olá, seja bem-vindo"
   });

});

router.get("/api/produto", ProdutoController.todos);
router.post("/api/produto", ProdutoController.novo);
router.get("/api/produto/:idProduto", ProdutoController.procurarId);
router.put("/api/produto/:idProduto", ProdutoController.atualizar);



router.get("/api/categoria", CategoriaController.todas);
router.post("/api/categoria", CategoriaController.nova);
router.get("/api/categoria/:idCategoria", CategoriaController.categoria);
router.put("/api/categoria/:idCategoria", CategoriaController.atualizar);



router.get("/api/movimentacao", MovimentacaoController.todos);
router.post("/api/movimentacao", MovimentacaoController.novo);
router.put("/api/movimentacao/:idMovimentacao", MovimentacaoController.corrigir);

router.post("/api/login", UsuarioController.login);
router.post("/api/usuario", UsuarioController.novo);

export { router };