// Criando uma classe e instanciando um objeto na prática

class formaDeBolo {
  constructor(saborDaMassa, saborRecheio) {
    this.saborDaMassa = saborDaMassa;
    this.saborRecheio = saborRecheio;
  }
}

let boloFesta = new formaDeBolo("chocolate", "nutella");
console.log(boloFesta);
console.log("Sabor do recheio:", boloFesta.saborRecheio);
