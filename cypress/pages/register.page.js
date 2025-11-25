import { RegisterElements } from "./elements/elementsRegister"

export class RegisterPage {
  elements = { ...RegisterElements }

  visit() {
    cy.visit(this.elements.url())
  }

  fillEmail(email) {
    this.elements.email().clear().type(email)
  }

  fillPassword(password) {
    this.elements.password().clear().type(password)
  }

  submit() {
    this.elements.button_register().click()
  }

  assertRegistered() {
    this.elements.success_notice().should('exist')
  }

  assertEmailExistsError() {
    this.elements.error_email_exists()
  }

  assertInvalidEmail() {
    this.elements.error_invalid_email().should('be.visible')
  }

  assertInvalidPassword() {
    this.elements.error_invalid_password().should('be.visible')
  }
}

