function adicionarPropriedade(objeto, chave, valor){
  return {...objeto, [chave]: valor};
}

const pessoa = { nome: 'Gabi'};

console.log(adicionarPropriedade(pessoa, "idade", 23)); 
