const readline = require('readline');
const fs = require('fs');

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

  const respostas = {
    nome,
    idade,
    linguagem
  };

  // Salvar em arquivo JSON
  fs.writeFileSync('respostas.json', JSON.stringify(respostas, null, 2));
  console.log("\n✅ Respostas salvas em 'respostas.json'!");
}

main();