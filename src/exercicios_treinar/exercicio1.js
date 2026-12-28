const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Digite o número para ver a tabuada: ", (entrada) => {
  const numero = Number(entrada);

  if (!Number.isFinite(numero)) {
    console.log("Por favor, digite um número válido.");
  } else {
    console.log(`\nTabuada do ${numero}:`);
    for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
      console.log(`${numero} x ${multiplicador} = ${numero * multiplicador}`);
    }
  }

  rl.close();
}); //adicionando comentarios para testar a branch
