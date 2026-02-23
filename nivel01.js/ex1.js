function copiarArray(array) {
    return [...array];
}

const numeros = [1, 2, 3];
const copia = copiarArray(numeros);

console.log(copia);
