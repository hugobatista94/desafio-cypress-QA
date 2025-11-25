# Desafio Cypress QA

Projeto de automação de testes end-to-end para a loja de e-commerce `lojaebac.ebaconline.art.br` usando **Cypress**.

---

## 📋 Pré-requisitos

- **Node.js** (v18.12.1 ou superior)
- **npm** (v8.19.2 ou superior)
- Git configurado

---

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/desafio-cypress-QA.git
cd desafio-cypress-QA
```

2. Instale as dependências:
```bash
npm install
```

3. Verifique a instalação do Cypress:
```bash
npx cypress verify
```

---

## ▶️ Como Executar os Testes

### Modo Interativo (UI do Cypress)
Abre a interface gráfica onde você pode visualizar e executar os testes em tempo real:
```bash
npm run cypress:open
```

### Modo Headless (Terminal)
Executa todos os testes em modo headless sem interface gráfica:
```bash
npm run cypress:run
```

### Executar um arquivo específico
```bash
npx cypress run --spec "cypress/e2e/register.cy.js"
```

---

## 📝 Cenários Automatizados

### 1. **Registro de Usuário (Sucesso)** ✅
- **Arquivo:** `cypress/e2e/register.cy.js`
- **Descrição:** Valida o fluxo bem-sucedido de registro com dados únicos.
- **Cenário:**
  - Acessa a página de registro (`/minha-conta`)
  - Preenche e-mail e senha (gerados dinamicamente)
  - Submete o formulário
  - Verifica mensagem de sucesso e redirecionamento
- **Motivo da escolha:** Fluxo central reutilizável em vários cenários (login, checkout, perfil).

### 2. **Erro - Email Duplicado** ❌
- **Descrição:** Valida rejeição ao registrar com e-mail já existente.
- **Esperado:** Mensagem de erro indicando e-mail duplicado.

### 3. **Erro - Campos Obrigatórios Vazios** ❌
- **Descrição:** Valida rejeição ao submeter sem preencher dados obrigatórios.
- **Esperado:** Mensagem de validação ou permanência na página.

### 4. **Erro - Senha Fraca** ⏭️
- **Descrição:** Valida rejeição de senhas fracas (ex.: `123`).
- **Status:** Aguardando ajustes (marcado como `it.skip`).

---

## 📂 Estrutura do Projeto

```
cypress/
├── e2e/
│   └── register.cy.js              # Testes de registro (sucesso + erros)
├── pages/
│   ├── register.page.js            # Page Object para registro
│   ├── login.page.js               # Page Object para login
│   ├── product.page.js             # Page Object para produtos
│   └── checkout.page.js            # Page Object para checkout
├── support/
│   ├── e2e.js                      # Configuração global de suporte
│   ├── commands.js                 # Comandos customizados
│   └── selectors.js                # Seletores centralizados
├── fixtures/
│   ├── users.json                  # Dados de exemplo para usuários
│   └── products.json               # Dados de exemplo para produtos
└── cypress.config.js               # Configuração do Cypress
```

---

## ⚙️ Configuração

### Arquivo: `cypress.config.js`

Define a URL base e padrões de busca de testes:
```javascript
baseUrl: 'http://localhost:3000'   // Ajuste para a URL correta da loja
specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}'
```

**Para usar a loja real:** Atualize `baseUrl` para `https://lojaebac.ebaconline.art.br` (ou URL correta).

### Arquivo: `cypress/support/selectors.js`

Centraliza todos os seletores CSS/XPath:
```javascript
module.exports = {
  register: {
    url: '/minha-conta',
    email: '#reg_email',
    password: '#reg_password',
    registerButton: 'button[name="register"]',
    successNotice: '.woocommerce-message'
  }
}
```

**Importante:** Ajuste os seletores conforme os elementos HTML reais do site.

---

## 🔍 Page Objects

O projeto utiliza o padrão **Page Object Model (POM)** para melhor manutenibilidade:

- **`register.page.js`** — Encapsula ações e verificações de registro:
  - `visit()` — Acessa a página
  - `fillRegistration()` — Preenche formulário
  - `submit()` — Envia formulário
  - `assertRegistered()` — Verifica sucesso

**Vantagens:**
- Reduz duplicação de código
- Facilita manutenção (mudança de seletor afeta apenas a page)
- Torna testes mais legíveis

---

## 📌 Boas Práticas Implementadas

✅ **Page Object Model** — Separação entre testes e implementação
✅ **Seletores centralizados** — Arquivo único para manutenção
✅ **Dados únicos** — `Date.now()` para evitar conflitos
✅ **beforeEach()** — Isolamento de testes (cada um começa do zero)
✅ **Nomes claros** — Métodos e testes descritivos
✅ **DevDependency** — Cypress instalado apenas em desenvolvimento

---

## 🛠️ Próximas Etapas

- [ ] Adicionar testes de login (usuário autenticado)
- [ ] Adicionar testes de busca e filtro de produtos
- [ ] Adicionar testes de carrinho e checkout
- [ ] Configurar CI/CD (GitHub Actions)
- [ ] Gerar relatórios de cobertura
- [ ] Ajustar seletores para `lojaebac.ebaconline.art.br`

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique se o Cypress está instalado: `npx cypress verify`
2. Limpe cache: `rm -rf node_modules && npm install`
3. Inspecione o site para atualizar seletores em `cypress/support/selectors.js`
4. Consulte a [documentação oficial do Cypress](https://docs.cypress.io)

---

## 📄 Licença

MIT

---

**Última atualização:** 25 de novembro de 2024

