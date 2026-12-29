// Comparativo SEM JSON: muitas variáveis e vetores soltos passados como parâmetros

let name = "Felipe";
let age = 28;
let products = ["Mouse 2xwm", "Teclado mecânico", "Monitor"];
let productsValues = [29.9, 129.99, 899.99];

function generateInvoice(name, products, productsValues, age) {
  console.log("O comprador é " + name);
  console.log("A idade é " + age);
  console.log("------------");
  console.log("O produto é " + products[0]);
  console.log("O valor é " + productsValues[0]);
}

generateInvoice(name, products, productsValues, age);
