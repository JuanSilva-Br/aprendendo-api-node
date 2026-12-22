import AppError from "../errors/AppError.js";
import * as autoresRepository from "../repositories/autores.repository.js"

export function buscarTodos(){
   
    return autoresRepository.listarAutores()
}

export function buscarPorId(idTexto) {
  
  if (!/^\d+$/.test(idTexto)) {
    throw new AppError("ID inválido", 400);
  }

  const id = Number(idTexto);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new AppError("ID inválido", 400);
  }

  const autor = autoresRepository.buscarAutoresId(id);

  if (autor === undefined) {
    throw new AppError("Autor inexistente", 404);
  }

  return autor;
}

export function autorAdicionar(dados){
    let nome = dados.nome
    let nacionalidade = dados.nacionalidade

    if(typeof nome != "string"){ // verifica se é um texto válido
        throw new AppError("Informe um nome válido", 400)
    }

    if (nome.trim().length < 2 || nome.trim().length > 100){ // verificar a quantidade de caracteres válidos
        console.log(nome.trim().length)
        throw new AppError("Informe um nome válido", 400)
    }
    const nomeAutor = autoresRepository.consultaAutor(nome.toLowerCase().trim(), nacionalidade)
    if (nomeAutor){
        throw new AppError("Já existe um autor com este nome", 409)
    }
    
    return autoresRepository.adicionarAutor(nome, nacionalidade)
}
