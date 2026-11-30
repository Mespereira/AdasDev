function exemplo1(){
    let limpouCasa = prompt("Limpou a casa? [sim/não]")
    if(limpouCasa === "sim"){
        alert("Eu posso sair com meus amigos")
    }else{
        alert("Ficarei em casa, bravo(a) ")
    }
}

function exemplo2(){
    let temperatura = parseInt(prompt("Digite a temperatura: "));

    if(temperatura > 28){
        alert("Está quente!");
    }else if(temperatura < 6){
        alert("Está frio!");
    }else{
        alert("Está ameno!");
    }
}

function exemplo3(){
    let idade = parseInt(prompt("Digite a sua idade: "));
    let quantidadeIngressos = parseInt(prompt("Digite a quantidade de ingressos: "));
    let precoIngresso = 0;
    let total = 0;

    if(idade <= 10){
        precoIngresso = 15.00;
    }else if(idade <= 15){
        precoIngresso = 20.00;
    }else if (idade <= 17){
        precoIngresso = 25.00;
    }else if (idade >=65){
        precoIngresso = 15.00;
    }else{
        precoIngresso = 30.00;  
    }

    total = precoIngresso * quantidadeIngressos;

    alert("-------------- Resumo da compra --------------\n\n" + 
        "Idade: " + idade + 
        "\nQuantidade de ingressos: " + quantidadeIngressos + 
        "\nPreço do ingresso: R$ " + precoIngresso.toFixed(2) + 
        "\nTotal a pagar: R$ " + total.toFixed(2));

}