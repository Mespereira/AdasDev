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

/* 15. Conversão de Temperatura
   Solicite ao usuário uma temperatura e a unidade de medida
   de origem (Celsius ou Fahrenheit).

   Caso seja Celsius, converta para Fahrenheit.
   Caso seja Fahrenheit, converta para Celsius.
   Caso contrário, informe que a unidade é inválida.

   Fórmulas:
   - Fahrenheit = (Celsius * 9 / 5) + 32
   - Celsius = (Fahrenheit - 32) * 5 / 9

   Exiba a temperatura convertida e sua unidade de medida. */

/* 15.1. Conversão de Temperatura (E)
   Solicite ao usuário uma temperatura, a unidade de medida
   de origem e a unidade de medida de destino.

   As unidades disponíveis são:
   - C: Celsius;
   - F: Fahrenheit;
   - K: Kelvin.

   Pesquise as fórmulas necessárias para realizar as conversões
   entre as três unidades de medida.

   Utilize o operador lógico E (&&) para verificar as
   combinações entre as unidades de origem e destino
   e realizar a conversão correspondente.

   Caso as unidades de origem e destino sejam iguais,
   mantenha o valor original da temperatura.

   Caso alguma das unidades informadas seja inválida,
   exiba uma mensagem de erro.

   Exiba:
   - A temperatura original e sua unidade de medida;
   - A temperatura convertida e sua unidade de medida. */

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


/* 16. Divisibilidade
   Solicite um número inteiro ao usuário.
   Verifique se o número é divisível por 3 e por 5 ao mesmo
   tempo.
   Exiba uma mensagem informando o resultado. */


/* 17. Cálculo de IMC
   Solicite o peso em quilogramas e a altura em metros
   de uma pessoa.

   Calcule o IMC utilizando a fórmula:
   IMC = peso / (altura * altura)

   Classifique o resultado conforme os critérios abaixo:
   - Abaixo de 18,5: Abaixo do peso;
   - De 18,5 até abaixo de 25: Peso normal;
   - De 25 até abaixo de 30: Sobrepeso;
   - A partir de 30: Obesidade.

   Exiba o IMC calculado e sua classificação. */


/* 18. Calculadora
   Solicite dois números e uma operação matemática:
   adição (+), subtração (-), multiplicação (*) ou divisão (/).

   Realize o cálculo de acordo com a operação informada.

   Caso a operação seja divisão e o segundo número seja zero,
   informe que não é possível realizar a divisão.

   Caso a operação seja inválida, exiba uma mensagem de erro.
   Caso contrário, exiba o resultado do cálculo. */


/* 19. Tipo de Triângulo
   Solicite ao usuário o comprimento dos três lados
   de um triângulo.

   Classifique o triângulo conforme os seguintes critérios:
   - Equilátero: possui três lados iguais;
   - Isósceles: possui exatamente dois lados iguais;
   - Escaleno: possui três lados diferentes.

   Antes de classificar, verifique se os valores informados
   podem formar um triângulo.

   Para formar um triângulo, todos os lados devem ser positivos
   e a soma de quaisquer dois lados deve ser maior que
   o terceiro lado.

   Exiba o tipo de triângulo ou informe que os valores
   não formam um triângulo. */


/* 20. Reajuste Salarial
   Uma empresa realizará um reajuste salarial de acordo
   com o salário atual e o tempo de serviço do funcionário.

   Solicite o salário atual e o tempo de serviço em anos.

   Aplique as seguintes regras:
   - Salário de até R$ 2.000,00 e pelo menos 5 anos de
     serviço: aumento de 15%;
   - Salário de até R$ 2.000,00 e menos de 5 anos de
     serviço: aumento de 10%;
   - Salário superior a R$ 2.000,00: aumento de 5%.

   Exiba o valor do aumento e o novo salário. */


/* 21. Maior e Menor Número
   Solicite três números ao usuário.
   Identifique qual é o maior e qual é o menor número
   entre os valores informados.

   Caso os três números sejam iguais, informe essa situação.
   Caso contrário, exiba o maior e o menor número. */


/* 22. Consumo de Combustível
   Solicite a distância percorrida em quilômetros,
   a quantidade de combustível consumido em litros
   e o preço do litro do combustível.

   Calcule o consumo médio do veículo em km/l
   e o custo total da viagem.

   Classifique o consumo:
   - Abaixo de 8 km/l: Consumo elevado;
   - De 8 até abaixo de 12 km/l: Consumo moderado;
   - A partir de 12 km/l: Consumo econômico.

   Exiba o consumo médio, sua classificação e o custo
   total da viagem. */


/* 23. Ano Bissexto
   Solicite um ano ao usuário e verifique se ele é bissexto.

   Um ano é considerado bissexto quando:
   - É divisível por 400; OU
   - É divisível por 4 e não é divisível por 100.

   Exiba se o ano informado é bissexto ou não. */


/* 24. Compra de Ingressos
   Um cinema cobra R$ 40,00 pelo ingresso inteiro.

   Possuem direito à meia-entrada, neste exercício:
   - Pessoas com idade inferior a 18 anos;
   - Pessoas com idade igual ou superior a 60 anos;
   - Estudantes.

   Solicite a idade do cliente, se ele é estudante
   (sim ou não) e a quantidade de ingressos que deseja comprar.

   Considere que todos os ingressos da compra possuem
   a mesma modalidade.

   Exiba o tipo de ingresso, o valor unitário e o valor
   total da compra. */


/* 25. Pagamento de Horas Extras
   Solicite a quantidade de horas trabalhadas durante
   uma semana, o valor da hora normal e pergunte se
   as horas extras foram realizadas em um domingo
   ou feriado (sim ou não).

   Considere como horas extras todas as horas que
   ultrapassarem 40 horas semanais.

   As horas extras possuem os seguintes acréscimos:
   - Dias normais: 50%;
   - Domingos ou feriados: 100%.

   Considere que todas as horas extras da semana
   possuem o mesmo percentual de acréscimo.

   Exiba o valor das horas normais, o valor das horas
   extras e o valor total a receber. */


/* 26. Aprovação de Empréstimo
   Solicite a idade do cliente, sua renda mensal,
   o valor do empréstimo desejado e a quantidade
   de parcelas.

   Calcule o valor de cada parcela, desconsiderando juros.

   O empréstimo será aprovado somente se:
   - O cliente tiver entre 18 e 65 anos, incluindo os limites;
   - Possuir renda mensal de pelo menos R$ 1.500,00;
   - O valor da parcela não ultrapassar 30% da renda mensal.

   Exiba o valor da parcela e informe se o empréstimo
   foi aprovado ou recusado. */


/* 27. Estacionamento
   Um estacionamento possui os seguintes valores:
   - Motocicleta: R$ 4,00 por hora;
   - Carro: R$ 8,00 por hora;
   - Caminhonete: R$ 12,00 por hora.

   Solicite o tipo de veículo, a quantidade de horas
   estacionado e se o cliente possui cartão fidelidade
   (sim ou não).

   Caso o cliente permaneça por pelo menos 5 horas
   ou possua cartão fidelidade, conceda 10% de desconto.

   Exiba o valor original, o desconto e o valor final
   a ser pago. */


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

