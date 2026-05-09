describe("Home Page", () => {
  it("loads products", () => {
    cy.visit("http://localhost:3000")

    cy.contains("Add To Cart")
  })
})