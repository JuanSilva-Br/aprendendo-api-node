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
