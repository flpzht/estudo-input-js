# 🧠 Estudo de Input com JavaScript e Node.js

Este projeto é um estudo prático sobre como realizar entradas de dados (input) no terminal usando JavaScript com Node.js, inspirado na função `input()` do Python.

## 📌 Objetivos
- Aprender a capturar dados do usuário via terminal
- Utilizar o módulo `readline` do Node.js
- Organizar o código com `async/await` para melhor legibilidade
- Salvar os dados em um arquivo `.json`

## 📂 Arquivos
- `questionarioV3.js`: script principal que realiza o questionário e salva as respostas
- `respostas.json`: arquivo gerado com os dados do usuário
- `README.md`: documentação do projeto

## 🚀 Como executar
1. Instale o Node.js em sua máquina
2. Clone o repositório
3. Execute o script no terminal:
   ```bash
   node questionarioV3.js

## 🧪 Exemplo de uso
Qual é o seu nome? Gertrudes
Quantos anos você tem? 7
Qual é sua linguagem de programação favorita? JavaScript

Resultado salvo em respostas.json:
{
  "nome": "Gertrudes",
  "idade": "7",
  "linguagem": "JavaScript"
}


## 📚 Aprendizados
- Como usar readline para entrada de dados
- Como estruturar código com async/await
- Como salvar dados com fs.writeFileSync()

---


