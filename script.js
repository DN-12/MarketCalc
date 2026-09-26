const botaoMl = document.getElementById("btnMercadoLivre");
const botaoShopee = document.getElementById("btnShopee");
function calcular(marketplace){
//Pegar O Custo Que a Pessoa Digitar 
    const custo = document.getElementById("custo");
//Mudar de String Para Float 
    const custoFormatado = parseFloat(custo.value);
    if(Number.isNaN(custoFormatado) || custoFormatado <= 0){
        alert("Digite um custo valido");
        return;
    }
//Opçôes de Calculo 
//Shopee
    if (marketplace === "Shopee") {
//Mexer Nas Taxas Ou margem de lucro
        const taxaFixa = 4;
        const taxa = 0.20;
        const margemDesejada = 0.20;
        const lucroDesejado = custoFormatado * margemDesejada;

//Logica da Shopee
        const precoRecomendado =  (custoFormatado+lucroDesejado+taxaFixa) / (1-taxa);
        const comissaoShopee = (precoRecomendado*taxa) + taxaFixa;

//Todo o Seu lucro Reinvestido em Ads 
        const precoMarketplace = precoRecomendado.toFixed(2);
        const comissaoMarketplace = comissaoShopee.toFixed(2);
        const receitaAposTaxas  = (precoRecomendado-comissaoShopee).toFixed(2);
        const lucro = (precoRecomendado - (comissaoShopee + custoFormatado));
        const roasEmpate = precoRecomendado / lucro;
        const roas = roasEmpate.toFixed(2);
        const margem = margemDesejada * 100;
        const resultado = {
            preco: precoMarketplace,
            comissao: comissaoMarketplace,
            receita: receitaAposTaxas,
            lucro: lucro.toFixed(2),
            roas,
            margem
        };
        return resultado;
    }
//Mercado Livre 
    else if (marketplace === "Mercado Livre"){
//Anucio Premium Apenas
        const taxa = 0.19;
//taxa ficticia 
        let taxaFixa = 0;
        if(custoFormatado <= 12.50){taxaFixa = custoFormatado/2 } 
        else if (custoFormatado <= 29){taxaFixa = 6.25;}
        else if (custoFormatado <= 50){taxaFixa = 6.50;}
        else if (custoFormatado <= 79){taxaFixa = 6.75;}
        else{taxaFixa = 0}
//Margem diferente da Shopee
        const margemDesejada = 0.30;
        const lucroDesejado = custoFormatado * margemDesejada;

//Mesma Logica usada na Shopee
        const precoRecomendado =  (custoFormatado+lucroDesejado+taxaFixa) / (1-taxa);
        const comissaoMl = (precoRecomendado*taxa) + taxaFixa;
        const precoMarketplace = precoRecomendado.toFixed(2);
        const comissaoMarketplace = comissaoMl.toFixed(2);
        const receitaAposTaxas = (precoRecomendado-comissaoMl).toFixed(2);
        const lucro = (precoRecomendado - (comissaoMl + custoFormatado)).toFixed(2);
        const margem = margemDesejada * 100
        const resultado = {
            preco: precoMarketplace,
            comissao: comissaoMarketplace,
            receita: receitaAposTaxas,
            lucro: lucro,
            roas: "N/A",
            margem
            
        };
        return resultado;
}else{
        //Marketplace Invalido
        alert("Marketplace Invalido");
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

botaoMl.addEventListener("click", function(){
    const ml = calcular("Mercado Livre");
    if(ml){
        exibirResultado(ml);
    }
});
botaoShopee.addEventListener("click", function(){
    const shopee = calcular("Shopee");
    if(shopee){
        exibirResultado(shopee);
    }

});