import * as autoresService from "../services/autores.services.js";

export function listarAutores(req, res){
    const autores = autoresService.buscarTodos()

    res.status(200).json(autores)
}

export function buscarAutorPorId(req, res){
    const autor = autoresService.buscarPorId(req.params.id)
    return res.status(200).json(autor);
}

export function adicionarAutor(req, res){
    const dados = autoresService.autorAdicionar(req.body)

    res.location(`/autores/${dados.id}`)
    return res.status(201).json(dados)
}

export function atualizarAutorController(req, res){
    const dados = autoresService.atualizarAutorService(req.body, req.params.id)
    return res.status(200).json(dados)
}

export function deleteAutorController(req, res){
    autoresService.deleteAutorServices(req.params.id)
    res.status(204).end()
}

export function patchAutorController(req, res){
    const dados = autoresService.patchAutorServices(req.params.id, req.body)
    console.log(dados)
    res.status(200).json(dados)
}
