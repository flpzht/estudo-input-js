console.log("Início do programa")

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const respostas = {};

rl.question("Qual é o seu nome? ", (nome) => {
  respostas.nome = nome;

  rl.question("Quantos anos você tem? ", (idade) => {
    respostas.idade = idade;

    rl.question("Qual é a sua linguagem de programação favorita? ", (linguagem) => {
      respostas.linguagem = linguagem;

      console.log("\n📋 Resumo das suas respostas:");
      console.log(`Nome: ${respostas.nome}`);
      console.log(`Idade: ${respostas.idade}`);
      console.log(`Linguagem favorita: ${respostas.linguagem}`);

      rl.close();
    });
  });
});

