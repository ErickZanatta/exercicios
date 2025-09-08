const filmes = [
  { id: 1, titulo: "Matrix", ano: 1999, nota: 8.7, genero: "Ficção Científica" },
  { id: 2, titulo: "O Poderoso Chefão", ano: 1972, nota: 9.2, genero: "Drama" },
  { id: 3, titulo: "A Origem", ano: 2010, nota: 8.8, genero: "Ficção Científica" },
  { id: 4, titulo: "O Senhor dos Anéis: O Retorno do Rei", ano: 2003, nota: 9.0, genero: "Fantasia" },
  { id: 5, titulo: "Pulp Fiction", ano: 1994, nota: 8.9, genero: "Crime" },
  ];

// exercicio 1

const  NOME_DO_CATALOGO = "CineTech"
let totalDeFilmes = filmes.length;

console.log(`O total de filmes em ${NOME_DO_CATALOGO} é ${totalDeFilmes}`)
console.log("exercicio 2")

// exercicio 2

function classificarNota(filme){
  if(filme.nota >= 9){
      return "excelente"
  }
  if(filme.nota >= 8 && filme.nota < 9){
    return "Muito Bom"
  }
  else{
    return "bom"
  }
}
console.log(`${filmes[0].titulo}: ${classificarNota(filmes[0])}`);
console.log(`${filmes[4].titulo}: ${classificarNota(filmes[4])}`);
console.log(`${filmes[1].titulo}: ${classificarNota(filmes[1])}`); 

console.log("exercicio 3")

//exercicio 3

const criarResumoFilme = ({titulo, ano, nota}) => {
  return `${titulo} (${ano}) - Nota: ${nota}`;
}

filmes.forEach(filme => {
  console.log(criarResumoFilme(filme))
})

// exercicio 4

console.log("exercicio 4")

const filmesClassicos = filmes.filter((filmes) => filmes.ano <= 2000) 
console.log(filmesClassicos)

// exercicio 5
console.log("exercicio 5")

const titulosFilmes = filmes.map((filmes) => filmes.titulo) 
console.log(titulosFilmes)


// exericio 6
console.log("exericio 6")

const ficcaoCientificaExcelentes = filmes.filter((filmes) => filmes.genero === "Ficção Científica", filmes.nota >= 8.5)
console.log(ficcaoCientificaExcelentes)

//exercicio 7
console.log("exercicio 7")

const tituloDrama = filmes.filter((filmes) => filmes.genero === "Drama").map((filmes) => filmes.titulo)
console.log(tituloDrama)
// exercicio 8
console.log("exercicio 8")

function existeFilmeDoGenero(genero){
  const filmeDoGenero = filmes.filter((filme) => filme.genero === genero)
  return filmeDoGenero.length > 0 

}
console.log(existeFilmeDoGenero("Ação"))
console.log(existeFilmeDoGenero("Drama"))

//exercicio 9
console.log("exercicio 9")

function buscarEndereçoPorCep(cep){
  fetch(`https://viacep.com.br/ws/${cep}/json/`)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error("Erro ao buscar o CEP:", error));
}

buscarEndereçoPorCep("88133597");

//exercicio 10
console.log("exercicio 10")

function econtrarFilmePorID(id){
  const resultado = filmes.find(filme => filme.id == id)
  return resultado;
}
console.log(econtrarFilmePorID(3))

// bonus

function contarFilmesPorGenero(filmes){
  const contador = {}

  filmes.forEach(filme => {
    contador[filme.genero] = (contador[filme.genero] || 0) + 1
  });
  return contador;
}

console.log(contarFilmesPorGenero(filmes));