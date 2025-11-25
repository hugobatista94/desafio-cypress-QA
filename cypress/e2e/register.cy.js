import { RegisterPage } from '../pages/register.page'

const register = new RegisterPage()

describe('Registro de usuário - fluxo reutilizável', () => {

  beforeEach(() => {
    register.visit()
  })

  it('Deve registrar um novo usuário com dados únicos', () => {
    // gerar email único simples sem depender do Faker
    const email = `testuser+${Date.now()}@example.com`
    const password = 'SenhaForte123!'

    register.fillEmail(email)
    register.fillPassword(password)
    register.submit()
    register.assertRegistered()

    cy.url().should('include', '/minha-conta')
  })

  it('deve exibir erro ao usar um email já cadastrado', () => {
    const existingEmail = 'teste@example.com'
    const password = 'Pass@1234'

    register.fillEmail(existingEmail)
    register.fillPassword(password)
    register.submit()
    
    register.assertEmailExistsError()
  })

  it('deve exibir erro ao tentar registrar somente com email', () => {
    const email = `partial+${Date.now()}@example.com`

    register.fillEmail(email)
    register.submit()

    register.assertInvalidPassword()// melhor mensagem para esse caso
  })

  it('deve exibir erro ao tentar registrar somente com senha', () => {
    const password = '123@'

    register.fillPassword(password)
    register.submit()

    register.assertInvalidEmail() // mesma validação
  })

  it('deve exibir erro ao tentar registrar sem preencher campos', () => {
   
    register.submit()
    register.assertInvalidEmail()
  })

  it.skip('deve exibir erro ao cadastrar com senha fraca', () => { //TODO: Alinhar com a equipe de desenvolvimento o funcionamento correto dessa função
    const unique = Date.now()
    const email = `user+${unique}@example.com`
    const weakPassword = '123'

    register.fillEmail(email)
    register.fillPassword(weakPassword)
    register.submit()

    cy.contains('senha fraca')
      .should('be.visible')
  })

})
