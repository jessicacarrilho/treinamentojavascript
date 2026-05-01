let temperatura = 35;
if (temperatura>= 30) {
    console.log("está muito quente!");
} else{
    console.log("está agradável!");
}


let idade = 20;
if (idade >= 18) {
    console.log("você é maior de idade.");
} else {
    console.log("você é menor de idade.");
}



let estudante =false;
let idoso = true;
if(estudante === true || idoso === true){
console.log("você tem direito a desconto.");
} else {
    console.log("você não tem direito a desconto.");
}



function ehMaiorDeIdade(idade) {
    return idade >= 18;
}
console.log(ehMaiorDeIdade(20)); // true
console.log(ehMaiorDeIdade(15)); // false
