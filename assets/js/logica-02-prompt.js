function solicitarDadosBrinquedo(){
    let brinquedo = prompt("Digite o nome do brinquedo:");
    let descricao = prompt("Digite a descrição do brinquedo:");

    alert( brinquedo + " : " + descricao);
}

function solicitarDadosTicket(){
    let nomeAtracao1 = prompt("Digite o nome da atração 1: ");
    let nomePersonagem1 = prompt("Digite o nome do personagem 1:");
    let nomeDiretorAtracao1 = prompt("Digite o nome do diretor da atração 1:");

    let nomeAtracao2 = prompt("Digite o nome da atração 2: ");
    let nomePersonagem2 = prompt("Digite o nome do personagem 2:");
    let nomeDiretorAtracao2 = prompt("Digite o nome do diretor da atração 2:");

    alert("--------------- Tickets Atrações ---------------\n\n" + 
        "Atração 1: " + nomeAtracao1 + "\n" +
        "Personagem 1: " + nomePersonagem1 + "\n" +
        "Diretor 1: " + nomeDiretorAtracao1 + "\n\n" +
        "Atração 2: " + nomeAtracao2 + "\n" +
        "Personagem 2: " + nomePersonagem2 + "\n" +
        "Diretor 2: " + nomeDiretorAtracao2);

}

function solicitarDadosApartamento(){
    let endereco = prompt("Digite o endereço do apartamento:");
    let metrosQuadrados = parseInt(prompt("Digite a quantidade de metros²:"));

    alert("--------------- Dados do Apartamento ---------------\n\n" +
        "Apartamento: " + endereco + "\n" +
        "Metros quadrados: " + metrosQuadrados +"m²");
}

function solicitarNumerosSomar(){

    let numero1 = parseInt(prompt("Digite o primeiro número:"));
    let numero2 = parseInt(prompt("Digite o segundo número:"));
    let soma = numero1 + numero2;

    alert("--------------- Soma ---------------\n\n" +
        "Número 1: " + numero1 + "\n" +
        "Número 2: " + numero2 + "\n" +
        "Soma: " + soma);
}

function exemploMercadinho(){
let produto1 = prompt("Digite o nome do produto 1");
let quantidade1 = parseInt(prompt("Digite a quantidade do produto 1:"));
let preco1 = parseFloat(prompt("Digite o preço do produto 1:"));
let produto2 = prompt("Digite o nome do produto 2");
let quantidade2 = parseInt(prompt("Digite a quantidade do produto 2:"));
let preco2 = parseFloat(prompt("Digite o preço do produto 2:"));

let total1 = quantidade1 * preco1;
let total2 = quantidade2 * preco2;
let totalGeral = total1 + total2;

alert("--------------- Resumo da compra ---------------\n\n" +
    "Produto 1: " + produto1 + "\n" +
    "Quantidade 1: " + quantidade1 + "\n" +
    "Preço 1: R$" + preco1.toFixed(2) + "\n" +
    "Total 1: R$" + total1.toFixed(2) + "\n\n" +

    "Produto 2: " + produto2 + "\n" +
    "Quantidade 2: " + quantidade2 + "\n" +
    "Preço 2: R$" + preco2.toFixed(2) + "\n" +
    "Total 2: R$" + total2.toFixed(2) + "\n\n" +
    "Total Geral: R$" + totalGeral.toFixed(2));
}       