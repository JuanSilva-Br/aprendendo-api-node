import * as autoresService from "../services/autores.services.js";

export function listarAutores(req, res){
    const autores = autoresService.buscarTodos()

    res.status(200).json(autores)
}

export function buscarAutorPorId(req, res){
    const id = Number(req.params.id)

    const autor = autoresService.buscarPorID(id)

    res.status(200).json(autor);
}