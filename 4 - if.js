// == comparação não estrita = estou comparando valores
// === comparação estrita = estou comparando valores e tipos

if (5 === "5") {
    console.log("Sim, é igual!");
} else {
    console.log("Não, é diferente!");
}


if (5 == "5") {
    console.log("Sim, é igual!");
} else {
    console.log("Não, é diferente!");
}

//Ternario

5 === 5 ? console.log("Sim, é igual!") : console.log("Não, é diferente!");