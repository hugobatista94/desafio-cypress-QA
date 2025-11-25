import { ProductElements } from "../pages/elements/elementsProduct"
import productPage from "../pages/product.page"

describe("Produtos - seleção e adição ao carrinho", () => {
  beforeEach(() => {
    // Visita a página da loja; ajuste `url()` em `elementsProduct.js` se necessário
    cy.visit(ProductElements.url())
  })

  it("Lista de produtos visível", () => {
    productPage.ProductVisible()
  })

  it("selecionar um item até o carrinho", () => {
    productPage.ProductVisible()
    productPage.openSecondProductFromList()
    productPage.size('XL')
    productPage.color('Yellow')
    productPage.CardcountItem()
    productPage.addToCart()
    productPage.successNotice()
    productPage.contCar()
  })

 
})
