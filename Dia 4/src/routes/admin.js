import { Router } from "express";
import * as autoresController from "../controllers/autores.controller.js";


const router = Router();


router.get("/", autoresController.listarAutores)

router.get("/:id", autoresController.buscarAutorPorId)

router.post("/", autoresController.adicionarAutor)

export default router