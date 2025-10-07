import { object2 } from "./7 - importExport2.js"; //colocar o m no nome do arquivo que quer exportar! Ex: (7 - importExport2.mjs)

console.log(object2);

//Segunda opção:

// Rodar no terminal:
// npm i -y
// Irá criar um package.json

/*
{
  "name": "introducao-ao-js-para-o-react",
  "version": "1.0.0",
  "description": "",
  "main": "1 - variaveis.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
}
*/

// E Você colocará ( "type": "module" ) para todos os arquivos usarem módulo!

/*
{
  "name": "introducao-ao-js-para-o-react",
  "version": "1.0.0",
  "description": "",
  "main": "1 - variaveis.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module"
}
*/