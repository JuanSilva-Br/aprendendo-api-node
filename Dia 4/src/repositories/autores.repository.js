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
    const novoAutor = {
        id: gerarID(),
        nome: nome.trim(),
        nacionalidade: nacionalidade}   
    copiaAutores.push(novoAutor)
    
    return novoAutor
}

export function atualizarAutorRepository(nome, nacionalidade, id){

    let autor = copiaAutores.find(autor => autor.id === id) // Consulta no array
    if(autor){
        autor.id = id
        autor.nome = nome
        autor.nacionalidade = nacionalidade
    }
    
    return autor
}


export function deleteAutorRepository(id){
    const autorPos = copiaAutores.findIndex(autor => autor.id === id)
    if(autorPos !== -1){
        copiaAutores.splice(autorPos, 1)
    } 
}

export function patchAutorRepository(dados, id) {
  const autor = copiaAutores.find(autor => autor.id === id);
  if (autor) {
    Object.assign(autor, dados);   // copia so as propriedades de dados para o autor
  }
  console.log(autor)
  return autor;
}

function gerarID(){
    proximoId += 1
    const idNovo = proximoId
    return idNovo
}
