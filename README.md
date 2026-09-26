# 📊 Calculadora Marketplaces

Calculadora para precificação de produtos em marketplaces.

A Calculadora foi desenvolvida para facilitar o cálculo de preço de venda, taxas, comissão, receita após taxas, lucro e ROAS ao vender produtos na Shopee e no Mercado Livre.

> 🚧 Projeto desenvolvido para estudo e portfólio.

---


## 🚀 Funcionalidades

- 💰 Cálculo de preço de venda recomendado
- 📦 Cálculo de comissão do marketplace
- 📈 Cálculo de receita após taxas
- 💵 Cálculo de lucro
- 📊 Cálculo de ROAS de empate para Shopee
- 🛒 Cálculo para Shopee
- 🛍️ Cálculo para Mercado Livre
- ⚡ Validação do custo informado
- 🖥️ Interface desenvolvida com HTML e CSS
- ⚙️ Cálculos e regras de negócio implementados em JavaScript

---

## 🛒 Marketplaces

### Shopee

O cálculo considera:

- Custo do produto
- Taxa fixa
- Comissão percentual
- Margem de lucro desejada
- ROAS de empate

O ROAS de empate representa o ponto em que o lucro disponível seria utilizado em anúncios.

---

### Mercado Livre

O cálculo considera:

- Custo do produto
- Comissão percentual
- Taxa fixa conforme a faixa de custo
- Margem de lucro desejada

Os parâmetros utilizados atualmente estão definidos diretamente no código.

Uma possível evolução do projeto é utilizar dados atualizados por meio da API do Mercado Livre.

---

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript

---
⚠️ Observação

As taxas utilizadas neste projeto são fictícias e foram definidas exclusivamente para fins de estudo e prática de programação.

Os valores calculados não devem ser utilizados como referência para decisões comerciais reais.

## 📂 Estrutura do projeto

```text
MarketCalc/
│
├── index.html
├── style.css
├── script.js
└── README.md

📌 Status do projeto

Projeto funcional em desenvolvimento.

A primeira revisão do código foi concluída, incluindo melhorias na organização das funções, validação de entrada e tratamento dos eventos dos botões.

Novas melhorias de estrutura, testes, interface e regras de negócio estão planejadas para versões futuras.