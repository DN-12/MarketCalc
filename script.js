//Calculo Do Site
/*
Atenção:
As Variáveis Deste Projeto Utilizam Um Padrão Próprio,
Com Nomes Em PascalCase Combinados Com underscore (_).
Como Este Projeto Está Sendo Desenvolvido Individualmente,
Esse Formato Foi Escolhido Por Preferência Pessoal.
*/
function calcule(markeplaces){
//Pegar O Custo Que a Pessoa Digitar 
    var custo = document.getElementById("custo");
    //console.log(custo.value);

//Mudar de String Para Float 
    let Custo_Formatado = parseFloat(custo.value);

//Variaveis Resultados
    let Margem = 0
    let Preço_Marketplace = 0;
    let Lucro_Liquido = 0;
    let Lucro_Bruto = 0;
    let Comissao_Marketplace = 0;
    let Roas = 0;

//Opçôes de Calculo 
//Shopee
    if (markeplaces == "Shopee") {
//Caso Queira Mexer Nas Taxas Ou Margem de Lucro
        let Taxa_Fixa = 4;
        let Taxa = 0.20;
        let Margem_Desejada = 0.20;

//Calculo de Preço Shopee
        let Preço_Recomendado = (Custo_Formatado + Taxa_Fixa) / (1 - (Margem_Desejada + Taxa));
        let Comissao_Shopee = (Preço_Recomendado*Taxa) + Taxa_Fixa;
        let Lucro = Preço_Recomendado - (Comissao_Shopee + Custo_Formatado);

//Roas de Empate é Todo o Seu Lucro Reinvestido em Ads 
        let Roas_Empate = Preço_Recomendado/Lucro;
        //console.log('Preço de Venda Recomendado: R$'+Preço_Recomendado.toFixed(2));
        Preço_Marketplace = Preço_Recomendado.toFixed(2);
        //console.log('Total Da Comissão Shopee: R$'+Comissao_Shopee.toFixed(2));
        Comissao_Marketplace = Comissao_Shopee.toFixed(2);
        //console.log('Lucro Bruto: R$'+(Preço_Recomendado-Comissao_Shopee).toFixed(2));
        Lucro_Bruto = (Preço_Recomendado-Comissao_Shopee).toFixed(2);
        //console.log('Lucro Liquido de 20% Sobre a Venda Antes Do Ads: R$'+Lucro.toFixed(2));
        Lucro_Liquido = Lucro.toFixed(2)
        //console.log('Roas de Empate:'+Roas_Empate.toFixed(2));
        Roas = Roas_Empate.toFixed(2);
        Margem = Margem_Desejada * 100
    }
//Mercado Livre 
    else{
//Anucio Premium Apenas
        let Taxa = 0.19
//Taxa ficticia 
        let Taxa_Fixa = 0
        if(Custo_Formatado <= 12.50){Taxa_Fixa = Custo_Formatado/2 } 
        else if (Custo_Formatado <= 29){Taxa_Fixa = 6.25;}
        else if (Custo_Formatado <= 50){Taxa_Fixa = 6.50;}
        else if (Custo_Formatado <= 79){Taxa_Fixa = 6.75;}
        else{Taxa_Fixa = 0}
        let Margem_Desejada = 0.30

//Mesma Logica da Shopee
        let Preço_Recomendado = (Custo_Formatado + Taxa_Fixa) / (1 - (Margem_Desejada + Taxa));
        let Comissao_Ml = (Preço_Recomendado*Taxa) + Taxa_Fixa;
        let Lucro = Preço_Recomendado - (Comissao_Ml + Custo_Formatado);
        //console.log('Preço de Venda Recomendado: R$'+Preço_Recomendado.toFixed(2));
        Preço_Marketplace = Preço_Recomendado.toFixed(2)
        //console.log('Total Da Comissão Meli: R$'+Comissao_Ml.toFixed(2));
        Comissao_Marketplace = Comissao_Ml.toFixed(2)
        //console.log('Lucro Bruto: R$'+(Preço_Recomendado-Comissao_Ml).toFixed(2));
        Lucro_Bruto = (Preço_Recomendado-Comissao_Ml).toFixed(2)
        //console.log('Lucro de 30% sobre a venda: R$'+Lucro.toFixed(2));
        Lucro_Liquido = Lucro.toFixed(2)
        Margem = Margem_Desejada * 100
}
//Leva os Resultados Para o Html
        document.getElementById("Preço").textContent = 'Preço de Venda Recomendado: R$ '+Preço_Marketplace
        document.getElementById("Comissao").textContent = 'Total Da Comissão: R$ '+Comissao_Marketplace
        document.getElementById("LcBruto").textContent = 'Lucro Bruto: R$ '+Lucro_Bruto
        document.getElementById("LcLiquido").textContent = 'Lucro de '+ Margem +'% Sobre a venda: R$ '+ Lucro_Liquido
        document.getElementById("Roas").textContent = 'Roas de Empate: '+ Roas
};
