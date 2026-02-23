function adicionarAoCarrinho(produtos, novoProduto) {
  return [...produtos, novoProduto];
}

const carrinho = [];
const novoCarrinho = adicionarAoCarrinho(carrinho, {nome: "Mouse", preco: 150});

console.log(novoCarrinho);
console.log(carrinho); 