let contador = 0;
let num;

while (true) {
    num = Number(prompt("Digite um número (0 para parar):"));

    if (num === 0) break;

    if (num > 0) {
        contador++;
    }
}

console.log("Quantidade de positivos:", contador);