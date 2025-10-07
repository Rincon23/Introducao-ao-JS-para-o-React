const object = {
    chave1: 1,
    chave2: 'Valor2', 
    'chave3': 6,
    chave5: {
        novaChave1: 5
    },
};

// const vlchave3 = object['chave3']

const {chave2, chave5} = object

console.log(chave2)

const array = [5,6,1,'Olá']

const [vl1,vl2,vl3] = array

console.log(vl2)
