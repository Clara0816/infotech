import { Router } from "express";// Importa o módulo Router do express
import type { Request, Response } from "express";// Importa os módulos de requição e
import ProdutoController from "./controller/ProdutoController.js";


const router = Router();

router.get("/api", (req: Request, res: Response) => {
   res.status(200).json({ mensagem: "Olá, seja bem-vindo" })
});

router.get("/api/produto", ProdutoController.todos);

router.post("/api/produto", ProdutoController.novo);


router.get("/api/produto/:idProduto", ProdutoController.produto);


export { router };