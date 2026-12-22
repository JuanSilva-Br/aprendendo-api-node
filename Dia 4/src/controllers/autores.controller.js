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
    return res.status(201).json({
        mensagem: "Autor criado com sucesso!",
        dados: dados
    })
}