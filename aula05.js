const readline = require("readline/promises");

async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    let numero1 = await rl.question("Digite um número: ");
    let numero2 = await rl.question("Digite um segundo número: ");
    rl.close();

        console.log(`A soma de ${ numero1 } e ${ numero2 } é ${ parseInt(numero1) + parseInt(numero2)}.`);


}

main();