function exercicio1() {
    let numero = parseInt(prompt("Digite um número: "));

    if(numero === 0){
        alert("Zero");
    }else if (numero > 0){
        alert("Positivo");
    }else if (numero < 0){
        alert("Negativo");
    }
}

function exercicio2() {
    let idade = parseInt(prompt("Digite sua idade: "));

    if(idade < 0){
        alert("Idade inválida!");
    }else if(idade < 18){
        alert("Menor de idade!");
    }else if(idade >= 18){
        alert("Maior de idade!");
    }
}

function exercicio3() {
    let senha = parseInt(prompt("Digite a senha:"));
    if(senha === 12334){
        alert("Acesso permitido!");
    }else{
        alert("Senha incorreta!");
    }
}

function exercicio4() {
    let valorCompra = parseFloat(prompt("Digite o valor total da compra:"));
    let valorFinal = 0;

    if(valorCompra >= 100){
        valorFinal = valorCompra - (valorCompra * 0.10);
        alert("Valor final com desconto de 10%: R$ " + valorFinal.toFixed(2));
    }else{
        alert("Valor final: R$ " + valorCompra.toFixed(2));
    }
}

function exercicio5() {
    let notaAluno = parseFloat(prompt("Digite a nota do aluno:"));

    if(notaAluno >= 7){
        alert("Aprovado!");
    }else if (notaAluno >=5 && notaAluno < 7){
        alert("Recuperação!");
    }else if(notaAluno < 5){
        alert("Reprovado!");
    }else{
        alert("Nota inválida!");
    }
}

function exercicio6() {
    let temperatura = parseInt(prompt("Digite a temperatura atual: "));

    if(temperatura <= 15){
        alert("Está frio!");
    }else if(temperatura > 15 && temperatura <= 24){
        alert("Está agradável!");
    }else{
        alert("Está quente!");
    }
}

function exercicio7() {
    let velocidade = parseInt(prompt("Digite a velocidade que você passou no radar: "));
    let diferencaLimite = 0;
    let multa = 0;

    if(velocidade > 60){
        diferencaLimite = velocidade - 60;
        multa = diferencaLimite * 5;
        alert("Velocidade passada pelo radar: " +velocidade+
            "\nVelocidade limite: 60KM" +
            "\nMulta de R$ 5,00 a cada km/h excedido" +
            "\nValor da multa: R$ " + multa
        )
    }else{
        alert("Tenha uma boa viagem!!")
    }

}

function exercicio8() {
    let numero = parseInt(prompt("Digite um número e descubra se é impar ou par: "));

    if(numero % 2 === 0){
        alert("Esse número é par");
    }else{
        alert("Esse número é impar");
    }
}
