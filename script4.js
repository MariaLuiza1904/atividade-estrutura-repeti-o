let soma = 0;
let num;

while (true) {
    num = Number(prompt("Digite um número (0 para parar):"));
    
    if (num === 0) {
        break;
    }

    soma += num;
}

console.log("Soma total:", soma);