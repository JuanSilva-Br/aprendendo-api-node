import autores from "../data/autores.json" with {type: 'json'};

const copiaAutores = structuredClone(autores); //Copia de autores usado para modificar os arquivos sem mexer no JSOn original


export function listarAutores(){

    return copiaAutores
}

export function buscarAutoresId(id){

    
    const autor = copiaAutores.find(autor => autor.id === id);
    return autor;
}