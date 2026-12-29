// Exemplo prático do dia a dia: parâmetros + retorno + valor padrão

function getFirstName(name, splitChar = " ") {
  let firstName = name.split(splitChar)[0];
  return firstName;
}

let userName = getFirstName("Carlos-Almeida-Juanito-Gargalo", "-");
console.log("Seja bem-vindo " + userName);

userName = getFirstName("Felipe Silva Han Solo");
console.log("Seja bem-vindo " + userName);
