// Trabalhando com JSON na prática: agrupamento, for...in e desestruturação

let invoice = {
  name: "Felipe",
  age: 28,
  products: {
    0: ["Mouse 2xwm", 29.9],
    1: ["Teclado mecânico", 129.99],
    2: ["Monitor", 899.99],
    3: ["TV 100 polegadas", 10000.9],
  },
  taxes: 98.9,
};

function generateInvoice(invoice) {
  console.log(`O comprador é ${invoice.name}`);
  console.log(`A idade é ${invoice.age}`);
  console.log("------------");

  for (let index in invoice.products) {
    let [productName, productPrice] = invoice.products[index];
    console.log(`- ${productName}: R$ ${productPrice}`);
  }
}

generateInvoice(invoice);
