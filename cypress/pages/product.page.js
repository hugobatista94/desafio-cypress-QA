import { ProductElements } from "./elements/elementsProduct"

class ProductPage {
  elements = { ...ProductElements }

  visitProductBySlug(slug) {
    cy.visit(`/product/${slug}`)
  }

  openSecondProductFromList() {
    this.elements.productList().eq(1).click()
  }

  CardcountItem() {
    this.elements.cartCount().should("be.visible")
  }

  addToCart() {
    this.elements.assertAddedToCart().click()
  }

  successNotice() {
    this.elements.successNoticeItem().should("exist")
  }

  ProductVisible() {
    this.elements.productList().should("exist")
  }

  size() {
    this.elements.sizeItem().click()
  }
  color() {
    this.elements.colorItem().click({ force: true })
  }

  contCar() {
    this.elements.contCarItem()
  }
}

export default new ProductPage()
