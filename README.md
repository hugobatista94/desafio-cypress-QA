# 🧪 Desafio Cypress QA - Automação E2E

Automação de testes end-to-end para o e-commerce `lojaebac.ebaconline.art.br`, utilizando **Cypress** com arquitetura baseada em **Page Objects**, separação de elementos, ações e cenários.

---

## 📦 Tecnologias Utilizadas

| Tecnologia                  | Motivo da escolha                                                                |
| --------------------------- | -------------------------------------------------------------------------------- |
| **Cypress**                 | Framework moderno, rápido e com excelente suporte para testes de interface e API |
| **JavaScript**              | Flexível e amplamente utilizado no mercado                                       |
| **Page Object Model (POM)** | Facilita manutenção, legibilidade e reuso                                        |
| **Mocha + Chai**            | Estrutura de testes com assertivas claras                                        |

---

## 📋 Pré-requisitos

* **Node.js** v18.12.1 ou superior
* **npm** v8.19.2 ou superior
* **Git** instalado e configurado

---

## 🚀 Instalação

```bash
git clone https://github.com/hugobatista94/desafio-cypress-QA.git
cd desafio-cypress-QA
npm install
```

Verificar instalação do Cypress:

```bash
npx cypress verify
```

---

## ▶️ Como Executar os Testes

### 🔍 Modo interativo (UI):

```bash
npx cypress open
```

ou

```bash
npm run cypress:open
```

### ⚙️ Modo headless (CI/CD):

```bash
npm run cypress:run
```

---

## 🧠 Cenários Automatizados

### 🛒 Produtos



### 👤 Registro de Usuário

| Cenário                                 | Status  | Descrição                                         | Justificativa                      |
| --------------------------------------- | ------- | ------------------------------------------------- | ---------------------------------- |
| **Registrar novo usuário com sucesso**  | ✔️      | Testa criação de conta com dados válidos e únicos | Entrada do usuário no sistema      |
| **Erro ao usar e-mail já cadastrado**   | ✔️      | Evita duplicidade de contas                       | Controle de integridade de banco   |
| **Erro ao registrar apenas com e-mail** | ✔️      | Validação de campo obrigatório senha              | Garantia de preenchimento correto  |
| **Erro ao registrar apenas com senha**  | ✔️      | Validação de campo obrigatório e-mail             | Prevenção de falha na autenticação |
| **Erro ao registrar sem nenhum campo**  | ✔️      | Força validação do formulário                     | Evita envio indevido               |
| **Senha fraca (pendente)**              | ⏭️ Skip | Aguardando definição de regra                     | Em análise com time técnico        |

---

| Cenário                                           | Status | Descrição                                                  | Justificativa                                    |
| ------------------------------------------------- | ------ | ---------------------------------------------------------- | ------------------------------------------------ |
| **Listar produtos**                               | ✔️     | Verifica se os produtos aparecem ao carregar a página      | Essencial para a jornada de compra               |
| **Selecionar um produto e adicionar ao carrinho** | ✔️     | Teste completo de escolha, seleção de atributos e carrinho | Fluxo crítico e relacionado à receita do negócio |


## 🧱 Arquitetura do Projeto

```
cypress/
 ├── e2e/
 │   ├── products.cy.js
 │   └── register.cy.js
 ├── pages/
 │   ├── product.page.js
 │   └── register.page.js
 ├── pages/elements/
 │   ├── elementsProduct.js
 │   └── elementsRegister.js
 └── fixtures/
     └── users.json
```

📍 *Decisão técnica:* O uso de **Page Objects** garante código limpo, reutilizável e fácil de manter.

---

## 📅 Última Atualização

**25 de novembro de 2024**

---

## 💬 Autor

**Hugo Batista** — QA Engineer
🔗 Github: [https://github.com/hugobatista94](https://github.com/hugobatista94)

---



