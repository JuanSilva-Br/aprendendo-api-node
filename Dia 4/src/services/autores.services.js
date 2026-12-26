import AppError from "../errors/AppError.js";
import * as autoresRepository from "../repositories/autores.repository.js";

export function buscarTodos() {
  return autoresRepository.listarAutores();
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
function validarNome(nome){
    if (typeof nome !== "string") {
    throw new AppError("Informe um nome válido", 400);
  }

  const nomeLimpo = nome.trim();
  if (nomeLimpo.length < 2 || nomeLimpo.length > 100) {
    throw new AppError("Informe um nome válido", 400);
  }

  return nomeLimpo
}

function validarNacionalidade(nacionalidade) {
  if (typeof nacionalidade !== "string") {
    throw new AppError("Informe uma nacionalidade válida", 400);
  }
  return nacionalidade.trim();
}


function validarDadosAutor(dados) {
  if (typeof dados !== "object" || dados === null) {
    throw new AppError("Informe os dados do autor", 400);
  }

  const { nome, nacionalidade } = dados;

  const nomeLimpo = validarNome(nome);

  // nacionalidade é opcional: só valida se veio
  let nacionalidadeLimpa;
  if (nacionalidade !== undefined) {
    nacionalidadeLimpa = validarNacionalidade(nacionalidade);
  }

  return { nome: nomeLimpo, nacionalidade: nacionalidadeLimpa };
}

export function atualizarAutorService(dados, idTexto) {
  const autorAtual = buscarPorId(idTexto);
  const { nome, nacionalidade } = validarDadosAutor(dados);

  const outro = autoresRepository.consultaAutor(nome.toLowerCase());
  if (outro && outro.id !== autorAtual.id) {
    throw new AppError("Já existe um autor com este nome", 409);
  }

  return autoresRepository.atualizarAutorRepository(nome, nacionalidade, autorAtual.id);
}

export function deleteAutorServices(idTexto) {
  const autorAtual = buscarPorId(idTexto);
  autoresRepository.deleteAutorRepository(autorAtual.id);
}

export function patchAutorServices(idTexto, dados){
    const autorAtual = buscarPorId(idTexto)
    
    if(typeof dados !== "object" || dados === null){
        throw new AppError("Informe os dados do autor", 400)
    }
    const { nome, nacionalidade } = dados
    
    if (nome === undefined && nacionalidade === undefined) {
        throw new AppError("Informe ao menos um campo para atualizar", 400);
    }
    
    const dadosAtualizados = {};
    if(nome !== undefined){
        dadosAtualizados.nome = validarNome(nome)
    } 
    
    if (nacionalidade !== undefined){
        dadosAtualizados.nacionalidade = validarNacionalidade(nacionalidade)
    }
    if(dadosAtualizados.nome !== undefined){
        const outro = autoresRepository.consultaAutor(dadosAtualizados.nome.toLowerCase());
        if (outro && outro.id !== autorAtual.id) {
            throw new AppError("Já existe um autor com este nome", 409);
        }
    }
    
    return autoresRepository.patchAutorRepository(dadosAtualizados, autorAtual.id)
    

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