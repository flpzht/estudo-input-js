// console.log("Início do programa")

const readline = require('readline');

function perguntar(pergunta) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(pergunta, (resposta) => {
      rl.close();
      resolve(resposta);
    });
  });
}

async function main() {
  const nome = await perguntar("Qual é o seu nome? ");
  const idade = await perguntar("Quantos anos você tem? ");
  const linguagem = await perguntar("Qual é sua linguagem de programação favorita? ");

  console.log("\n📋 Resumo das suas respostas:");
  console.log(`Nome: ${nome}`);
  console.log(`Idade: ${idade}`);
  console.log(`Linguagem favorita: ${linguagem}`);
}

main();