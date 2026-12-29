// Boas práticas: uma responsabilidade por função, camelCase, verbos e função main

function main() {
  getData();
  checkValues();
  sendToDatabase();
}

function getData() {
  console.log("pegando dados do usuário");
}

function checkValues() {
  console.log("validando dados");
}

function sendToDatabase() {
  console.log("cadastrando dados");
}

main();
