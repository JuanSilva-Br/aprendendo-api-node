import { Router } from "express";
import * as autoresController from "../controllers/autores.controller.js";


const router = Router();


router.get("/", autoresController.listarAutores)

router.get("/:id", autoresController.buscarAutorPorId)

router.post("/", autoresController.adicionarAutor)

router.put("/:id", autoresController.atualizarAutorController)

router.delete("/:id", autoresController.deleteAutorController)

router.patch("/:id", autoresController.patchAutorController)
export default router