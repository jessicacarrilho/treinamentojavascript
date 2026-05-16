/* class animal {
    constructor(nome){
        this.nome = nome;
            }
            falar() {
                return `${this.nome} faz um som`;
            }
}

class cachorro extends animal {
    falar() {
        return `${this.nome} late: au au`; 
    }
}
const rex = new cachorro("Rex");
console.log(rex.falar()); */


/* class aluno {
    constructor(nome) {
        this.nome = nome;
    }
    apresentar() {
        return `olá, meu nome é ${this.nome}`;
    }
}
const aluno1 = new aluno("maria");
console.log(aluno1.apresentar()) */

class calculadora {
    somar(a, b) {
        return a + b;
    }
    subtrair(a, b) {
        return a-b;
    }
}
const calc = new calculadora();
console.log(calc.somar(10, 5))