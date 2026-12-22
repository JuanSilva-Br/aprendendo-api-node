import autores from "../data/autores.json" with {type: 'json'};

const copiaAutores = structuredClone(autores); //Copia de autores usado para modificar os arquivos sem mexer no JSOn original
let proximoId = copiaAutores.length 


export function listarAutores(){

    return copiaAutores;
}

export function buscarAutoresId(id){

    const autor = copiaAutores.find(autor => autor.id === id);
    return autor;
}

export function consultaAutor(nome){
 
    const autor = copiaAutores.find(autor => autor.nome.toLowerCase().trim() === nome); // consulta nome no banco
    return autor;
}

export function adicionarAutor(nome, nacionalidade){
     copiaAutores.push({
        id: gerarID(), 
        nome: nome.trim(), 
        nacionalidade: nacionalidade})
    
        return nome, nacionalidade
}

function gerarID(){
    proximoId += 1
    const idNovo = proximoId

    return idNovo
}