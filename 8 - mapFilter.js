const array = [5, 6, 1, 'Olá'];

//Map - Vai percorrer cada item e retornar um novo alterando algo 

const array2 = array.map((elemento) => elemento + "Enzo")


console.log(array2);

//Filter - Filtra um array com base em uma condição e retorna um array com os elementos

const array3 = array.filter((elemento) => typeof elemento === "number")

console.log(array3);
