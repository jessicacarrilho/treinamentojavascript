const carrinho = [
    { nome: "caneta", preco: 2.50 },
    { nome: "caderno", preco: 15.00 },
    { nome: "mochila", preco: 120.00 }
]
const soma = carrinho.reduce((acumulador, item) => acumulador + item.preco, 0)
return acumulador + item.preco
console.log(soma)