// Estrutura condicional IF / ELSE IF / ELSE (if encadeado)

let nivelDeFome = 1;

if (nivelDeFome === 1) {
  console.log("Você está com pouca fome");
} else if (nivelDeFome === 2) {
  console.log("Você está com muita fome");
} else {
  console.log("Você comeria mais que o pica-pau");
}

// Testando outros valores
nivelDeFome = 2;
if (nivelDeFome === 1) {
  console.log("Você está com pouca fome");
} else if (nivelDeFome === 2) {
  console.log("Você está com muita fome");
} else {
  console.log("Você comeria mais que o pica-pau");
}

// Valor que não cai nem no IF nem no ELSE IF -> cai no ELSE
nivelDeFome = 10;
if (nivelDeFome === 1) {
  console.log("Você está com pouca fome");
} else if (nivelDeFome === 2) {
  console.log("Você está com muita fome");
} else {
  console.log("Você comeria mais que o pica-pau");
}

// Comparação estrita (===): texto "1" !== número 1 -> cai no ELSE
nivelDeFome = "1";
if (nivelDeFome === 1) {
  console.log("Estrito (===): pouca fome");
} else if (nivelDeFome === 2) {
  console.log("Estrito (===): muita fome");
} else {
  console.log('Estrito (===): "1" (string) !== 1 (number) -> caiu no else');
}
