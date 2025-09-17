
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

// Função calcula e exibi os resultados
function calcularMedias(listaAtletas) {
  for (let i = 0; i < listaAtletas.length; i++) {
    let atleta = listaAtletas[i];

    // Copia e ordena as notas em ordem crescente
    let notasOrdenadas = [...atleta.notas].sort((a, b) => a - b);

    // Remove a menor e a maior nota (pegando as 3 do meio)
    let notasComputadas = notasOrdenadas.slice(1, 4);

    // Soma as 3 notas e calcula a média
    let soma = 0;
    notasComputadas.forEach(n => soma += n);
    let media = soma / notasComputadas.length;

    // Exibição dos resultados console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${atleta.notas.join(",")}`);
    console.log(`Média Válida: ${media}`);
    console.log(""); 
  }
}

// Executar
calcularMedias(atletas);
