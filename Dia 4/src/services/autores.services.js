import AppError from "../errors/AppError.js";
import autores from "../repositories/autores.json" with {type: 'json'}

export function buscarTodos(){
    return autores;
}

export function buscarPorID(id){
    if(!Number.isInteger(id) || id <= 0){
        throw new AppError ("ID inválido", 400)
    };

    const autor = autores.find(autor => autor.id === id);
    if(!autor){
        throw new AppError("Autor não encontrado", 404)
    };
    return autor;
}
