function exercicio1() {
    let numero = parseInt(prompt("Digite um número: "));

    if (numero === 0) {
        alert("Zero");
    } else if (numero > 0) {
        alert("Positivo");
    } else if (numero < 0) {
        alert("Negativo");
    }
}

function exercicio2() {
    let idade = parseInt(prompt("Digite sua idade: "));

    if (idade < 0) {
        alert("Idade inválida!");
    } else if (idade < 18) {
        alert("Menor de idade!");
    } else if (idade >= 18) {
        alert("Maior de idade!");
    }
}

function exercicio3() {
    let senha = parseInt(prompt("Digite a senha:"));
    if (senha === 12334) {
        alert("Acesso permitido!");
    } else {
        alert("Senha incorreta!");
    }
}

function exercicio4() {
    let valorCompra = parseFloat(prompt("Digite o valor total da compra:"));
    let valorFinal = 0;

    if (valorCompra >= 100) {
        valorFinal = valorCompra - (valorCompra * 0.10);
        alert("Valor final com desconto de 10%: R$ " + valorFinal.toFixed(2));
    } else {
        alert("Valor final: R$ " + valorCompra.toFixed(2));
    }
}

function exercicio5() {
    let notaAluno = parseFloat(prompt("Digite a nota do aluno:"));

    if (notaAluno >= 7) {
        alert("Aprovado!");
    } else if (notaAluno >= 5 && notaAluno < 7) {
        alert("Recuperação!");
    } else if (notaAluno < 5) {
        alert("Reprovado!");
    } else {
        alert("Nota inválida!");
    }
}

function exercicio6() {
    let temperatura = parseInt(prompt("Digite a temperatura atual: "));

    if (temperatura <= 15) {
        alert("Está frio!");
    } else if (temperatura > 15 && temperatura <= 24) {
        alert("Está agradável!");
    } else {
        alert("Está quente!");
    }
}

function exercicio7() {
    let velocidade = parseInt(prompt("Digite a velocidade que você passou no radar: "));
    let diferencaLimite = 0;
    let multa = 0;

    if (velocidade > 60) {
        diferencaLimite = velocidade - 60;
        multa = diferencaLimite * 5;
        alert("Velocidade passada pelo radar: " + velocidade +
            "\nVelocidade limite: 60KM" +
            "\nMulta de R$ 5,00 a cada km/h excedido" +
            "\nValor da multa: R$ " + multa
        )
    } else {
        alert("Tenha uma boa viagem!!")
    }

}

function exercicio8() {
    let numero = parseInt(prompt("Digite um número e descubra se é impar ou par: "));

    if (numero % 2 === 0) {
        alert("Esse número é par");
    } else {
        alert("Esse número é impar");
    }
}

function exemplo01() {
    let limpouCasa = prompt("Limpou a casa? [sim/não]");

    // se limpou casa sim, vou sair
    if (limpouCasa === "sim") {
        alert("Eu posso sair com meus amigos");
    } else { // senão
        alert("Ficarei em casa, bravo(a)");
    }
}

function exemplo02() {
    let temperatura = parseInt(prompt("Digite a temperatura"));

    // se a temperatura for maior que 28
    if (temperatura > 28) {
        alert("Está Quente");
        // senão se temperatura for menor que 6
    } else if (temperatura < 6) {
        alert("Está Frio");
        // senão
    } else {
        alert("Está ameno");
    }
}

function exemploTickets() {
    // Compra de ingresso em lote de acordo com a idade
    // Idade até 10 anos o ingresso 15,00 cada
    // Idade até 15 anos o ingresso 20,00 cada
    // Idade até 17 anos o ingresso 22,00 cada
    // Idade idoso o ingresso 15,00 cada
    // Ingresso preço cheio 30
    let idade = parseInt(prompt("Digite a idade"));
    let quantidadeIngressos = parseInt(prompt("Digite a quantidade de ingressos"));

    let precoCadaIngresso = 0;

    if (idade <= 10) {
        precoCadaIngresso = 15;
    } else if (idade <= 15) {
        precoCadaIngresso = 20;
    } else if (idade <= 17) {
        precoCadaIngresso = 22;
    } else if (idade >= 65) {
        precoCadaIngresso = 15;
    } else {
        precoCadaIngresso = 30;
    }

    let total = quantidadeIngressos * precoCadaIngresso;

    alert(
        "RESUMO DA COMPRA DE INGRESSOS\n\n" +
        "Idade: " + idade + " anos\n" +
        "Quantidade de ingressos: " + quantidadeIngressos + "\n" +
        "Preço de cada ingresso: R$ " + precoCadaIngresso.toFixed(2) + "\n\n" +
        "TOTAL DA COMPRA: R$ " + total.toFixed(2)
    );
}


/*------------------------------------------ Conteudo da aula do dia 30-11-2026 ---------------------------------------------*/

function exemploOperadorLogicoE() {
    let limpouCasa = false;
    let fezComida = false;
    console.log("limpouCasa: " + limpouCasa);
    console.log("fezComida: " + fezComida);

    if ((limpouCasa === true) && (fezComida === true)) {
        console.log("Vou para baladinha");
    } else {
        console.log("Vou abrir o msn");
    }

    // TABELA VERDADE E
    // V e V => V
    // F e V => F
    // V e F => F
    // F e F => F
}

function exemploOperadorLogicoOu() {
    // ASSUMIR QUE JÁ TEMOS O LEITE
    let temToddy = false;
    let temNescau = false;

    // Operador Lógico OU => ||
    if ((temToddy === true) || (temNescau === true)) {
        console.log("Podemos fazer o nescau");
    } else {
        console.log("Vou tomar leite com mel");
    }

    // Tabela Verdade Ou
    // V ou V => V
    // V ou F => V
    // F ou V => V
    // F ou F => F
}

function exemploCaixa() {
    // Aplicar desconto em uma compra de acordo com valor da compra
    // min: 100 max: 250 => R$ 20
    // min: 251 max: 400 => R$ 30
    // min: 401 max: 700 => R$ 40
    // min: 701 => R$ 50
    let valorCompra = parseInt(prompt("Digite o valor da compra"));
    // let valorCompra = 500;

    let desconto = 0;

    if ((valorCompra >= 100) && (valorCompra < 251)) {
        desconto = 20; // Atualizando a variável desconto com R$ 20
    } else if ((valorCompra >= 251) && (valorCompra < 401)) {
        desconto = 30;
    } else if ((valorCompra >= 401) && (valorCompra < 701)) {
        desconto = 40;
    } else if (valorCompra >= 701) {
        desconto = 50;
    }

    let valorTotal = valorCompra - desconto;
    console.log("Valor da Compra: R$ " + valorCompra);
    console.log("Desconto: R$ " + desconto);
    console.log("Valor Total: R$ " + valorTotal);

    // min: 401 max: 700 => R$ 40
    // min: 701 => R$ 50
}

function exemploTicket() {
    // let idade = parseInt(prompt("Digite a sua idade"));
    let idade = 32;

    let percentualDesconto = 0;

    if ((idade < 18) || (idade >= 60)) {
        percentualDesconto = 0.50;
    }

    let valorIngresso = 50.00;
    let valorDesconto = valorIngresso * percentualDesconto;

    let totalIngresso = valorIngresso - valorDesconto;
    console.log("Idade: " + idade + " anos");
    console.log("Percentual de desconto: " + (percentualDesconto * 100) + "%");
    console.log("Valor do ingresso: R$ " + valorIngresso.toFixed(2));
    console.log("Valor do desconto: R$ " + valorDesconto.toFixed(2));
    console.log("Total a pagar: R$ " + totalIngresso.toFixed(2));
}

/*exercicio de login e troca de pagina está o script exercicio_25-11-2026.js*/

function inteiroAleatorio(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function exemploCatraca() {
    let hora = prompt("Digite a hora atual ex.:19");
    if ((hora < 18) || (hora > 23)) {
        alert("Não recebemos pedidos, pois o restaurante está fechado")
    } else {
        let prato = prompt("Digite o prato desejado");
        let codigoPedido = inteiroAleatorio(1, 9999);
        alert("Pedido realizado com sucesso com o código: " + codigoPedido);

        let recerberAtualizacaoPedido = confirm("Deseja receber atualização do pedido no zap?");

        if (recerberAtualizacaoPedido === true) {
            let numeroTelefone = prompt("Digite o número do seu zap");
            alert("Enviaremos infos sobre o seu pedido " + codigoPedido
                + " do prato " + prato
                + " para o telefone " + numeroTelefone
            )
        }
    }
}


/*-------------------------- Exercicio do dia 30-NOV-2026 --------------------------------*/

function exemploLogin() {
    let login = prompt("Digite o seu usuário");
    let senha = prompt("Digite a sua senha");

    if (((login === "admin") || (login === "francisco")) && (senha === "vaca amarela")) {
        alert("Login realizado com sucesso!!");
        window.location.href = "index.html";
    } else {
        alert("Login e/ou senha inválidos");
    }
}


/* 9. Permissão para Dirigir (E)*/

function permissaoDirigir() {
    let idade = parseInt(prompt("Digite sua idade"));

    if (idade < 18) {
        alert("Você não tem permissão para dirigir");
    } else {
        let possuiHabilitacao = confirm("Você possui habilitação?")
        if (possuiHabilitacao === true) {
            alert("Você está autorizado a dirigir!!");
        } else {
            alert("Você não está autorizado a dirigir, pois não possui habilitação!!");
        }
    }
}


/* 10. Aprovação Escolar (E) */

function aprovacaoEscolar() {
    let nota1 = parseFloat(prompt("Digite a nota 1:"));
    let nota2 = parseFloat(prompt("Digite a nota 2:"));
    let nota3 = parseFloat(prompt("Digite a nota 3:"));
    let media = 0;

    let frequencia = parseInt(prompt("Digite a sua frequencia:"));

    media = (nota1 + nota2 + nota3) / 3;

    if ((media >= 7) && (frequencia >= 75)) {

        alert("Média final: " + media.toFixed(2)
            + "\nFrequencia: " + frequencia
            + "\nAprovado!!");
    } else {
        alert("Média final: " + media.toFixed(2)
            + "\nFrequencia: " + frequencia
            + "\nReprovado!!");
    }
}


/* 11. Dias de Descanso (OU)*/

function diaDescanso() {
    let diaSemana = prompt("Digite o dia da semana:");
    if ((diaSemana === "sabado") || (diaSemana === "domingo")) {
        alert("Fim de semana");
    } else {
        alert("Dia útil");
    }
}
/* 12. Frete Grátis (OU)*/

function freteGratis() {
    let valorCompra = parseFloat(prompt("Digite o valor da sua compra"));
    let assinaturaPremium = confirm("Você é um cliente Premium?");

    if ((valorCompra >= 200) || (assinaturaPremium === true)) {
        alert("Você tem direito a Frete gratis")
    } else {
        alert("O valor do frete é R$ 20,90");
    }
}


/* 13. Intervalo Numérico (E)*/

function intervaloNumerico() {
    let numero = parseFloat(prompt("Digite um número:"));
    if ((numero >= 10) && (numero < 51)) {
        alert("Dentro do intervalo");
    } else {
        alert("Fora do intervalo");
    }
}


/* 14. Verificação de Vogal (OU) */

function verificaVogal() {
    let letra = prompt("Digite uma letra minúscula");
    if ((letra === "a") || (letra === "e") || (letra === "i") || (letra === "o") || (letra === "u")) {
        alert("É uma vogal");
    } else {
        alert("Não é uma vogal");
    }
}

/* 15. Conversão de Temperatura*/

   function conversaoTemperatura() {

    let unidadeMedida = prompt("A unidade de medida é Celsius ou Fahrenheit?");

    let fahrenheit = 0;
    let celsius = 0;

    if ((unidadeMedida === "Celsius") || (unidadeMedida === "Fahrenheit")) {
        let temperatura = parseInt(prompt("Digite uma temperatura")); 
        if (unidadeMedida === "Celsius") {
            fahrenheit = (temperatura * 9 / 5) + 32;
            alert("Unidade de medida Fahrenheit "
                + "\nTemperatura: " + fahrenheit.toFixed(2)
            )
        } else {
            celsius = (temperatura - 32) * 5 / 9;
            alert("Unidade de medida Celsius "
                + "\nTemperatura: " + celsius.toFixed(2)
            )
        }

    } else {
        alert("Unidade de medida inválida!!");
    }

}

/* 15.1. Conversão de Temperatura (E)*/

function conversaoTemperaturaDois() {

    let temperatura = parseFloat(prompt("Digite uma temperatura:"));
    let unidadeMedida = prompt("A unidade de medida é C - Celsius ou F - Fahrenheit?");

    let C = 0;
    let F = 0;
    let K = 0;
    let temperaturaConvertida = 0;
    let unidadeDestino = "";

    if ((unidadeMedida === "C") || (unidadeMedida === "F")) {
        unidadeDestino = prompt("A unidade de medida de destino é C - Celsius ou F - Fahrenheit ou K - Kelvin?");
        if((unidadeMedida === "C") && (unidadeDestino === "C")){
            temperaturaConvertida = temperatura;
        }else if((unidadeMedida === "C") && (unidadeDestino === "F")){
            temperaturaConvertida = (temperatura * 9 / 5) + 32;
        }else if((unidadeMedida === "C") && (unidadeDestino === "K")){
            temperaturaConvertida = temperatura + 273.15;
        }else if((unidadeMedida === "F") && (unidadeDestino === "C")){
            temperaturaConvertida = (temperatura - 32) * 5 / 9;
        }else if((unidadeMedida === "F") && (unidadeDestino === "F")){
            temperaturaConvertida = temperatura;
        }else if((unidadeMedida === "F") && (unidadeDestino === "K")){
            temperaturaConvertida = (temperatura - 32) * 5 / 9 + 273.15;
        }else{
            alert("Unidade de medida de destino inválida!!");
        }
     
    }else{
        alert("Unidade de medida inválida!!");
    }

    alert("Temperatura original: " + temperatura + " " + unidadeMedida
    + "\nTemperatura convertida: " + temperaturaConvertida.toFixed(2) + " " + unidadeDestino);

}


/* 16. Divisibilidade*/
/*para verificar se é divisivel é só verificar o resto da divisão, sempre utilizando o % antes do numero que quer saber que é divisivel */ 

function divisibilidade() {
    let numero = parseInt(prompt("Digite um número inteiro:"));

    if (numero % 3 === 0 && numero % 5 === 0){
        alert("Esse número é divisivel por 3 e 5!!")
    }else{
        alert("Esse número ão é divisivel por 3 e 5!!")
    }
}

/* 17. Cálculo de IMC*/

function calculoIMC(){
    let peso = parseFloat(prompt("Digite o seu peso em quilogramas:"));
    let altura = parseFloat(prompt("Digite a sua altura em metros:"));

    let imc = peso / (altura * altura);

    if(imc < 18.5){
        alert("IMC calculado: " + imc.toFixed(2) + "\nClassificação: Abaixo do peso");
    }else if((imc >= 18.5) && (imc <25)){
        alert("IMC calculado: " + imc.toFixed(2) + "\nClassificação: Peso normal");
    }else if((imc >= 25) && (imc <30)){
        alert("IMC calculado: " + imc.toFixed(2) + "\nClassificação: Sobrepeso");
    }else{
        alert("IMC calculado: " + imc.toFixed(2) + "\nClassificação: Obesidade");
    }
}

/* 18. Calculadora*/

function calculadora(){
    let numeroA = parseFloat(prompt("Digite o primeiro número:"));
    let numeroB = parseFloat(prompt("Digite o segundo número:"));
    let operacao = prompt("Digite a operação matemática: \nD - divisão\nS - soma \nSub - subtração \nM - multiplicação");
    let divisao = 0;
    let subtracao = 0;
    let multiplicacao = 0;
    let soma = 0;

    if(operacao === "D"){
        if(numeroB === 0 || numeroA === 0){
            alert("Não é possível realizar a divisão por zero!");
        }else{
            divisao = numeroA / numeroB;
            alert("O resultado da divisão é: " + divisao.toFixed(2));
        }
    }else if(operacao === "S"){
        soma = numeroA + numeroB;
        alert("O resultado da soma é: " + soma.toFixed(2));
    }else if (operacao === "Sub"){
        subtracao = numeroA - numeroB;
        alert("O resultado da subtração é: " + subtracao.toFixed(2));
    }else if (operacao === "M"){
        multiplicacao = numeroA * numeroB;
        alert("O resultado da multiplicação é: " + multiplicacao.toFixed(2));
    }else{
        alert("Operação inválida!");
    }

}
/* 19. Tipo de Triângulo */

function tipoTriangulo() {
    let ladoA = parseFloat(prompt("Digite o comprimento do lado A:"));
    let ladoB = parseFloat(prompt("Digite o comprimento do lado B:"));
    let ladoC = parseFloat(prompt("Digite o comprimento do lado C:"));  

    if(ladoA <= 0 || ladoB <= 0 || ladoC <= 0){
        alert("Os valores informados não podem formar um triângulo!");
    }else if(ladoA + ladoB > ladoC && ladoA + ladoC > ladoB && ladoB + ladoC > ladoA){
        if(ladoA === ladoB && ladoB === ladoC){
            alert("O triângulo é equilátero.");
        }else if(ladoA === ladoB || ladoA === ladoC || ladoB === ladoC){
            alert("O triângulo é isósceles.");
        }else{
            alert("O triângulo é escaleno.");
        }
    }else{
        alert("Os valores informados não podem formar um triângulo!");
    }
}

/* 20. Reajuste Salarial*/

function reajusteSalarial() {
    let salarioAtual = parseFloat(prompt("Digite o salário atual:"));
    let tempoServico = parseInt(prompt("Digite o tempo de serviço em anos:"));
    let aumento = 0;
    let salarioNovo = 0;


    if((salarioAtual <= 2000) && (tempoServico >= 5)){
        aumento = salarioAtual * 0.15;
    }else if((salarioAtual <= 2000) && (tempoServico < 5)){
        aumento = salarioAtual * 0.10
    }else if (salarioAtual > 2000){
        aumento = salarioAtual * 0.05;
    }

    salarioNovo = salarioAtual + aumento;

    alert("Salário atual: R$ " + salarioAtual.toFixed(2) +
        "\nValor do aumento: R$ " + aumento.toFixed(2) +
        "\nNovo salário: R$ " + salarioNovo.toFixed(2)
    );

}

/* 21. Maior e Menor Número
 */
function maiorMenorNumero(){
    let numero1 = parseFloat(prompt("Digite o primeiro número:"));
    let numero2 = parseFloat(prompt("Digite o segundo número:"));
    let numero3 = parseFloat(prompt("Digite o terceiro número:"));
    let maiorNumero = 0;
    let menorNumero = 0;

    if((numero1 === numero2) && (numero2 === numero3)){
        alert("Os três números são iguais.");
    }else{
        if ((numero1 >= numero2) && (numero1 >= numero3)){
            maiorNumero = numero1;
        }else if ((numero2 >= numero1) && (numero2 >= numero3)){
            maiorNumero = numero2;
        }else{
            maiorNumero = numero3;
        }

        if ((numero1 <= numero2) && (numero1 <= numero3)){
            menorNumero = numero1;
        }else if ((numero2 <= numero1) && (numero2 <= numero3)){
            menorNumero = numero2;
        }else{
            menorNumero = numero3;
        }

        alert("O maior número é: " + maiorNumero + "\nO menor número é: " + menorNumero);
    }
}

/* 22. Consumo de Combustível*/

function consumoCombustivel() {
    let distancia = parseFloat(prompt("Digite a distância percorrida em quilômetros:"));
    let combustivelConsumido = parseFloat(prompt("Digite a quantidade de combustível consumido em litros:"));
    let precoLitro = parseFloat(prompt("Digite o preço do litro do combustível:"));
    let consumoMedio = distancia / combustivelConsumido;
    let custoTotal = combustivelConsumido * precoLitro;
    let classificacao = "";

    if(consumoMedio < 8){
        classificacao = "Consumo elevado";
    }else if((consumoMedio >= 8) && (consumoMedio < 12)){
        classificacao = "Consumo moderado";
    }else{
        classificacao = "Consumo econômico";
    }

    alert("Consumo médio: " + consumoMedio.toFixed(2) + " km/l" +
        "\nClassificação: " + classificacao +
        "\nCusto total da viagem: R$ " + custoTotal.toFixed(2)
    );
}
/* 23. Ano Bissexto*/

function anoBissexto() {
    let ano = parseInt(prompt("Digite um ano:"));

    if((ano % 400 === 0 ) || (ano % 4 === 0) && (ano % 100 !== 0)){
        alert("O ano " + ano + " é bissexto.");
    }else{
        alert("O ano " + ano + " não é bissexto.");
    }
}


/* 24. Compra de Ingressos*/

function compraIngressos() {
    let idade = parseInt(prompt("Digite a idade do cliente:"));
    let estudante = prompt("O cliente é estudante? (sim ou não):");
    let quantidadeIngresso = parseInt(prompt("Digite a quantidade de ingressos que deseja comprar:"));
    let valorUnitario = 0;
    let tipoIngresso = "";
    let valorTotal = 0;

    if((idade < 18) || (idade >= 60) || (estudante === "sim")){
        valorUnitario = 20.00;
        tipoIngresso = "Meia Entrada";
    }else{
        valorUnitario = 40.00;
        tipoIngresso = "Inteira";
    }

    valorTotal = valorUnitario * quantidadeIngresso;

    alert("Tipo de ingresso: " + tipoIngresso +
        "\nValor unitário: R$ " + valorUnitario.toFixed(2) +
        "\nQuantidade de ingressos: " + quantidadeIngresso +
        "\nValor total da compra: R$ " + valorTotal.toFixed(2)
    )
}
/* 25. Pagamento de Horas Extras*/

function pagamentoHorasExtras(){
    let horasTrabalhadas = parseFloat(prompt("Digite a quantidade de horas trabalhadas durante a semana:"));
    let valorHoraNormal = parseFloat(prompt("Digite o valor da hora normal:"));
    let horasExtras = 0;
    let valorHoraExtra = 0;
    let valorTotal = 0;
    let domingoOuFeriado = "";

    if(horasTrabalhadas){
        horasExtras = horasTrabalhadas - 40;
        if(horasExtras > 0){
            domingoOuFeriado = prompt("As horas extras foram realizadas em um domingo ou feriado? (sim ou não):");
            if(domingoOuFeriado === "sim"){
                valorHoraExtra = valorHoraNormal * 2;
 ;           }else{
                valorHoraExtra = valorHoraNormal * 1.5;
            } 
        }
        valorTotal = (horasTrabalhadas * valorHoraNormal) + (horasExtras * valorHoraExtra);
        alert("Valor das horas normais: R$ " + valorHoraNormal.toFixed(2) +
            "\nValor das horas extras: R$ " + valorHoraExtra.toFixed(2) +
            "\nValor total a receber: R$ " + valorTotal.toFixed(2)
        )
    }
}

/* 26. Aprovação de Empréstimo*/

function aprovacaoEmprestimo() {
    let idade = parseInt(prompt("Digite a idade do cliente:"));
    let rendaMensal = parseFloat(prompt("Digite a renda mensal do cliente:"));
    let valorEmprestimo = parseFloat(prompt("Digite o valor do empréstimo desejado:"));
    let quantidadeParcelas = parseInt(prompt("Digite a quantidade de parcelas: "))
    let valorParcela = valorEmprestimo / quantidadeParcelas;
    let valorRendaLimite = rendaMensal * 0.30;

    if((idade >= 18 && idade <= 65) && (rendaMensal >= 1500) && (valorParcela <= valorRendaLimite)){
        alert("Valor da Parcela: R$ " + valorParcela.toFixed(2) +
            "\nEmpréstimo aprovado!!"
        )
    }else{
        if(idade < 18 || idade > 65){
            alert("Idade do cliente não está dentro do limite de 18 a 65 anos.");
            "\nEmpréstimo recusado!!"
        }else if(rendaMensal < 1500){
            alert("Renda mensal do cliente é inferior a R$ 1.500,00."+
                "\nValor da Parcela: R$ " + valorParcela.toFixed(2) +
                "\nEmpréstimo recusado!!"
            );
        }else{
            alert("Valor da parcela ultrapassa 30% da renda mensal."+
                "\nValor da Parcela: R$ " + valorParcela.toFixed(2) +
                "\nEmpréstimo recusado!!"
            );
        }
    }



}
/* 27. Estacionamento*/

function estacionamento() {
    let veiculo = prompt("Digite o tipo de veiculo \nM - Motocicleta \nC - Carro \nK - Caminhonete");
    let horasEstacionamento = parseFloat(prompt("Digite a quantidade de horas estacionado:"));
    let CartaoFidelidade = prompt("Você possui cartão fidelidade? (sim ou não):");
    let valorHora = 0;
    let valorOriginal = 0;
    let desconto = 0;
    let valorFinal = 0;

    if(veiculo === "M"){
            valorHora = 4;
        }else if(veiculo === "C"){
            valorHora = 8;
        }else if(veiculo === "K"){
            valorHora = 12;
        }else{
            alert("Tipo de veículo inválido!");
        }

    if ((horasEstacionamento >= 5) || (CartaoFidelidade === "sim")) {
        valorOriginal = valorHora * horasEstacionamento;
        desconto = valorOriginal * 0.10;
        valorFinal = valorOriginal - desconto;

        alert("Valor original: R$ " + valorOriginal.toFixed(2) +
                "\nDesconto: R$ " + desconto.toFixed(2) +
                "\nValor final a pagar: R$ " + valorFinal.toFixed(2)
            )
    }else if(desconto === 0){
        alert("\nValor final a pagar: R$ " + valorFinal.toFixed(2))
    }

}

/* 28. Classificação de Triângulo por Ângulos
   Solicite ao usuário os três ângulos internos
   de um triângulo.

   Verifique se todos os ângulos são maiores que zero
   e se a soma dos três é igual a 180 graus.

   Caso seja um triângulo válido, classifique-o:
   - Retângulo: possui um ângulo igual a 90 graus;
   - Obtusângulo: possui um ângulo maior que 90 graus;
   - Acutângulo: possui todos os ângulos menores que 90 graus.

   Exiba a classificação ou informe que os ângulos
   não formam um triângulo válido. */

function classificarTriangulo(){
    let angulo1 = parseFloat(prompt("Digite o valor do primeiro ângulo:"));
    let angulo2 = parseFloat(prompt("Digite o valor do segundo ângulo:"));
    let angulo3 = parseFloat(prompt("Digite o valor do terceiro ângulo:")); 
    let somaAngulos = angulo1 + angulo2 + angulo3;

    if((angulo1 > 0) && (angulo2 > 0) && (angulo3 > 0) && (somaAngulos === 180)){
        if((angulo1 === 90) || (angulo2 === 90) || (angulo3 === 90)){
            alert("O triângulo é retângulo.");
        } else if((angulo1 > 90) || (angulo2 > 90) || (angulo3 > 90)){
            alert("O triângulo é obtusângulo.");
        } else {
            alert("O triângulo é acutângulo.");
        }
    } else {
        alert("Os ângulos não formam um triângulo válido.");
    }
}

/* 29. Sistema de Vendas (Desafio)
   Uma loja oferece diferentes condições de pagamento
   e descontos aos seus clientes.

   Solicite:
   - Nome do produto;
   - Valor unitário;
   - Quantidade comprada;
   - Forma de pagamento (Pix, dinheiro ou cartão);
   - Se o cliente possui cartão fidelidade (sim ou não).

   Calcule o valor total da compra e aplique as regras:
   - Compras a partir de R$ 500,00 pagas via Pix
     ou dinheiro recebem 15% de desconto;
   - Clientes com cartão fidelidade recebem 10% de desconto
     caso não tenham direito ao desconto anterior;
   - Compras no cartão sem direito a nenhum desconto
     recebem um acréscimo de 5%;
   - Nos demais casos, o valor permanece inalterado.

   Os descontos não são cumulativos.

   Exiba:
   - Nome do produto;
   - Quantidade comprada;
   - Forma de pagamento;
   - Valor original da compra;
   - Valor do desconto ou acréscimo;
   - Valor final da compra. */

function sistemaVendas() {
    let nomeProduto = prompt("Digite o nome do produto:");
    let valorUnitario = parseFloat(prompt("Digite o valor unitário do produto:"));
    let quantidadeComprada = parseInt(prompt("Digite a quantidade comprada:"));
    let formaPagamento = prompt("Digite a forma de pagamento: \nP - pix \nD - dinheiro \nC - cartão");
    let possuiCartaoFidelidade = prompt("O cliente possui cartão fidelidade? (sim ou não):");
    let valorOriginal = valorUnitario * quantidadeComprada;
    let desconto = 0;
    let valorFinal = 0;
    let acrescimo = 0;

    if((formaPagamento === "P" || formaPagamento === "D") && (valorUnitario * quantidadeComprada >= 500)){
        desconto = valorOriginal * 0.15;
        valorFinal = valorOriginal - desconto;
    } else if(possuiCartaoFidelidade === "sim" && !(formaPagamento === "P" || formaPagamento === "D") && (valorUnitario * quantidadeComprada < 500)) {
        desconto = valorOriginal * 0.10;
        valorFinal = valorOriginal - desconto;
    } else if(formaPagamento === "C" && !(formaPagamento === "P" || formaPagamento === "D") && (valorUnitario * quantidadeComprada < 500)) {
        acrescimo = valorOriginal * 0.05;
        valorFinal = valorOriginal + acrescimo;
    } else {
        valorFinal = valorOriginal;
    }

    if(acrescimo > 0){
        alert("Nome do produto: " + nomeProduto +
            "\nQuantidade comprada: " + quantidadeComprada +
            "\nForma de pagamento: " + formaPagamento +
            "\nValor original da compra: R$ " + valorOriginal.toFixed(2) +
            "\nValor do desconto ou acréscimo: R$ " + acrescimo.toFixed(2) +
            "\nValor final da compra: R$ " + valorFinal.toFixed(2)
        );
    }else{
        alert("Nome do produto: " + nomeProduto +
            "\nQuantidade comprada: " + quantidadeComprada +
            "\nForma de pagamento: " + formaPagamento +
            "\nValor original da compra: R$ " + valorOriginal.toFixed(2) +
            "\nValor do desconto ou acréscimo: R$ " + desconto.toFixed(2) +
            "\nValor final da compra: R$ " + valorFinal.toFixed(2)
        );
    }

    
}