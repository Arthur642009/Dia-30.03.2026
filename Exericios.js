/////////// Exercicio 1 ////////////////

let n1 = 2;

function tabuada() {
  for (let i = 1; i < 11; i++) {
    console.log(n1 + " X " + i + " = " + n1 * i);
  }
}
export { tabuada };

/////////// Exercicio 2 ///////////////
let n3 = [2, 4, 90, 300, 1345];
let mnr = n3[0]; // Ele vai começar sempre com o 2.
let mir = n3[0]; // Ele vai começar sempre com o 2.

function verificador() {
  for (let valor of n3) {
    if (valor > mir) {
      mir = valor;
    }
    if (valor < mnr) {
      mnr = valor;
    }
  }
}

verificador(); // Tem que declarar a função fora, para ele poder passar e verificar os numeros.

console.log("A maior nota é: " + mir);
console.log("A menor nota é: " + mnr);


export { verificador, mir, mnr};

////////// Exercicio 3 ///////////////

let n4 = [2, 6, 9, 17, 18, 23, 27, 8];
let par = []; // Agora ele deve ficar sem nada 
let impar = []; // Agora ele deve ficar sem nada 

function verificadorParOuImpar(){
    for(let verValor of n4){ // Aqui ele vai verificar os numeros
        if (verValor % 2 === 0 ){// Aqui deve ficar sem colchetes, e para ficar sem este " [] ", pois da erro.
          par.push(verValor); // Vai criar uma lista de Pares
        }
        else{
            impar.push(verValor); // Vai criar uma lista de Ímpares
        }
    }
}

verificadorParOuImpar();

console.log("Os numeros pares são: " + par);
console.log("Os numeros impares são: " + impar);
export { verificadorParOuImpar };