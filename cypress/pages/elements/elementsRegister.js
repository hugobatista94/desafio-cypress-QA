export const RegisterElements = {
  url: () => '/minha-conta',

  email:    () => cy.get('#reg_email'),
  password: () => cy.get('#reg_password'),
  button_register: () => cy.get('input[name="register"]'),

  success_notice: () => cy.get('.woocommerce-MyAccount-content, .woocommerce-message'),
  error_email_exists: () => cy.contains('Uma conta já está registrada com seu endereço de e-mail.'),
  error_invalid_email: () => cy.contains('Informe um endereço de e-mail válido.'),
  error_invalid_password: () => cy.contains('Digite a senha da conta.')
}


