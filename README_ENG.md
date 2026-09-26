# 📊 Marketplace Calculator

A calculator for product pricing on online marketplaces.

The calculator was developed to simplify the calculation of recommended selling prices, fees, commissions, revenue after fees, profit, and ROAS when selling products on Shopee and Mercado Livre.

> 🚧 Project developed for study and portfolio purposes.

---

## 🚀 Features

- 💰 Recommended selling price calculation
- 📦 Marketplace commission calculation
- 📈 Revenue after fees calculation
- 💵 Profit calculation
- 📊 Break-even ROAS calculation for Shopee
- 🛒 Shopee pricing calculation
- 🛍️ Mercado Livre pricing calculation
- ⚡ Input cost validation
- 🖥️ Interface developed with HTML and CSS
- ⚙️ Calculations and business rules implemented in JavaScript

---

## 🛒 Marketplaces

### Shopee

The calculation considers:

- Product cost
- Fixed fee
- Percentage commission
- Desired profit margin
- Break-even ROAS

The break-even ROAS represents the point at which the available profit would be used for advertising.

---

### Mercado Livre

The calculation considers:

- Product cost
- Percentage commission
- Fixed fee according to the product cost range
- Desired profit margin

The parameters currently used are defined directly in the code.

A possible future improvement is to use updated data through the Mercado Livre API.

---
⚠️ Disclaimer

The fees used in this project are fictional and were defined exclusively for study and programming practice purposes.

The calculated values should not be used as a reference for real-world business decisions.

## 🛠️ Technologies

- HTML5
- CSS3
- JavaScript

---

## 📂 Project Structure

```text
MarketCalc/
│
├── index.html
├── style.css
├── script.js
└── README.md