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
  if (!Number.isInteger(id) || id <= 0) {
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
        throw new AppError("Informe um nome válido", 400)
    }
    
    const nomeAutor = autoresRepository.consultaAutor(nome.toLowerCase().trim(), nacionalidade)
    if (nomeAutor){
        throw new AppError("Já existe um autor com este nome", 409)
    }
    
    return autoresRepository.adicionarAutor(nome, nacionalidade)
}

export function atualizarAutorService(dados, idTexto) {
  // 1 e 3. Valida o id e confirma que o autor existe (lança 400 ou 404)
  const autorAtual = buscarPorId(idTexto);

  // 2. Valida os dados
  if (typeof dados !== "object" || dados === null) {
    throw new AppError("Informe os dados do autor", 400);
  }

  const { nome, nacionalidade } = dados;

  if (typeof nome !== "string") {
    throw new AppError("Informe um nome válido", 400);
  }

  const nomeLimpo = nome.trim();
  if (nomeLimpo.length < 2 || nomeLimpo.length > 100) {
    throw new AppError("Informe um nome válido", 400);
  }

  if (nacionalidade !== undefined && typeof nacionalidade !== "string") {
    throw new AppError("Informe uma nacionalidade válida", 400);
  }

  // 4. O nome já pertence a OUTRO autor?
  const outro = autoresRepository.consultaAutor(nomeLimpo.toLowerCase());
  if (outro && outro.id !== autorAtual.id) {
    throw new AppError("Já existe um autor com este nome", 409);
  }

  // 5. Só agora grava
  return autoresRepository.atualizarAutorRepository(nomeLimpo, nacionalidade, autorAtual.id);
}

export function deleteAutorServices(idTexto){
    const autorAtual = buscarPorId(idTexto);
    const id = Number(idTexto)
    autoresRepository.deleteAutorRepository(id)

  
}