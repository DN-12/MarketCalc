
function calcular(marketplace){
//Pegar O Custo Que a Pessoa Digitar 
    const custo = document.getElementById("custo");
//Mudar de String Para Float 
    const custoFormatado = parseFloat(custo.value);
    if(Number.isNaN(custoFormatado) || custoFormatado <= 0){
        alert("Digite um custo valido:");
        return;
    }
//Variaveis Resultados
    let margem = 0
    let precoMarketplace = 0;
    let lucroLiquido = 0;
    let receitaAposTaxas  = 0;
    let comissaoMarketplace = 0;
    let roas = 0;
//Opçôes de Calculo 
//Shopee
    if (marketplace === "Shopee") {
//Mexer Nas Taxas Ou margem de lucro
        const taxaFixa = 4;
        const taxa = 0.20;
        const margemDesejada = 0.20;
        const lucroDesejado = custoFormatado * margemDesejada;

//Logica da Shopee
        const precoRecomendado =  (custoFormatado+lucroDesejado+taxaFixa) / (1-taxa) ;
        const comissaoShopee = (precoRecomendado*taxa) + taxaFixa;
        const lucro = precoRecomendado - (comissaoShopee + custoFormatado);

//Todo o Seu lucro Reinvestido em Ads 
        let roasEmpate = precoRecomendado/lucro;
        precoMarketplace = precoRecomendado.toFixed(2);
        comissaoMarketplace = comissaoShopee.toFixed(2);
        receitaAposTaxas  = (precoRecomendado-comissaoShopee).toFixed(2);
        lucroLiquido = lucro.toFixed(2)
        roas = roasEmpate.toFixed(2);
        margem = margemDesejada * 100;
        const resultado = {
            preco: precoMarketplace,
            comissao: comissaoMarketplace,
            receita: receitaAposTaxas,
            lucro: lucroLiquido,
            roas,
            margem
        };
        return resultado;
    }
//Mercado Livre 
    else if (marketplace === "Mercado Livre"){
//Anucio Premium Apenas
        const taxa = 0.19
//taxa ficticia 
        let taxaFixa = 0
        if(custoFormatado <= 12.50){taxaFixa = custoFormatado/2 } 
        else if (custoFormatado <= 29){taxaFixa = 6.25;}
        else if (custoFormatado <= 50){taxaFixa = 6.50;}
        else if (custoFormatado <= 79){taxaFixa = 6.75;}
        else{taxaFixa = 0}
//Margem diferente da Shopee
        const margemDesejada = 0.30;
        const lucroDesejado = custoFormatado * margemDesejada;

//Mesma Logica usada na Shopee
        const precoRecomendado =  (custoFormatado+lucroDesejado+taxaFixa) / (1-taxa) ;
        const Comissao_Ml = (precoRecomendado*taxa) + taxaFixa;
        const lucro = precoRecomendado - (Comissao_Ml + custoFormatado);
        precoMarketplace = precoRecomendado.toFixed(2)
        comissaoMarketplace = Comissao_Ml.toFixed(2)
        receitaAposTaxas = (precoRecomendado-Comissao_Ml).toFixed(2)
        lucroLiquido = lucro.toFixed(2)
        margem = margemDesejada * 100
        const resultado = {
            preco: precoMarketplace,
            comissao: comissaoMarketplace,
            receita: receitaAposTaxas,
            lucro: lucroLiquido,
            roas: "N/A",
            margem
            
        };
        return resultado;
}else{
        //Marketplace Invalido
        alert("Marketplace Invalido")
        return ;
}
};
function exibirResultado(resultado){
//Leva os Resultados Para o Html
        document.getElementById("Preço").textContent = 'Preço de Venda Recomendado: R$ '+resultado.preco
        document.getElementById("Comissao").textContent = 'Total Da Comissão: R$ '+resultado.comissao
        document.getElementById("LcBruto").textContent = 'Receita Apos Taxas: R$ '+resultado.receita
        document.getElementById("LcLiquido").textContent = 'lucro de '+ resultado.margem +'% Sobre o Produto: R$ '+ resultado.lucro
        document.getElementById("Roas").textContent = 'roas de Empate: '+ resultado.roas
}

