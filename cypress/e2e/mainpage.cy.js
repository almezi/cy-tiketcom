describe('template spec', () => {
    it('passes', () => {
        cy.visit('https://tiket.com/')
        cy.url().should('include', 'tiket.com')
        cy.xpath("//div[contains(@class,'tiket_logo')]").should('be.visible')
    })
})