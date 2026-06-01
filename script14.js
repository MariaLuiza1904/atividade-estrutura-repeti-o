let num = Number(prompt("Digite um número:"));
let fatorial = 1;

let i = num;

while (i > 0) {
    fatorial *= i;
    i--;
}

console.log("Fatorial:", fatorial);