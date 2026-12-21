import { Router } from "express";
import autores from '../repositories/autores.json' with { type: 'json' };
import * as autoresController from "../controllers/autores.controller.js";


const router = Router();


router.get("/", autoresController.listarAutores)

router.get("/:id", autoresController.buscarAutorPorId)


export default router