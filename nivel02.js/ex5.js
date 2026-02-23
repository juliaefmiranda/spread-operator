function atualizarIdade (usuario, novaIdade) {
  return {...usuario, idade: novaIdade};
}

const usuario = { nome: 'Julia', idade: 17 };
const usuarioAtualizado = atualizarIdade(usuario, 30);

console.log(usuarioAtualizado);