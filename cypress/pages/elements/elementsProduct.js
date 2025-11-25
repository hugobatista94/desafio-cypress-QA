export const ProductElements = {
  // Ajuste `url` conforme rota da loja no seu projeto
  url: () => '/produtos',

  // Lista de cards de produto (tenta várias classes comuns)
  productList: () => cy.get('.products .product, .product, .product-item'),

  // Busca um card de produto pelo nome/título
  productCardByName: (name) => cy.contains('.products .product h2, .product h2, .woocommerce-loop-product__title', name).closest('.product, .product-item, .product-block'),

  // Seletores para buscar title/price/button dentro de um card (use com .within() ou passando o card jQuery)
  productTitleWithin: (card) => card.find('.woocommerce-loop-product__title, h2, .product-title'),
  productPriceWithin: (card) => card.find('.price, .woocommerce-Price-amount, .product-price'),
  productAddToCartWithin: (card) => card.find('button.add_to_cart_button, .add_to_cart_button, a.add_to_cart, button[type="submit"]'),

  // Indicadores pós-adicionar
  successNoticeItem: () => cy.get('.woocommerce-message, .added_to_cart, .alert-success'),
  cartCount: () => cy.get('input[name="quantity"]'),

  //Tamanhos
  sizeItem: () => cy.get('li[data-value="XL"]'),

  //cores
  colorItem: () => cy.get('li[data-value="Yellow"]'),

  // Botão adicionar ao carrinho na página de produto
  assertAddedToCart: () => cy.get('button.single_add_to_cart_button'),

  //contagem no carrinho

  contCarItem: () => cy.get('.mini-cart-items').should('exist')



}
