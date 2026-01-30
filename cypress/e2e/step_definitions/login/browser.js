import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

Given('que acesso o site DemoQA', () => {
  cy.visit('https://demoqa.com/')
})

Given('acesso o menu Alerts, Frame & Windows', () => {
  cy.contains('h5', 'Alerts, Frame & Windows').click()
})

Given('acesso o submenu Browser Windows', () => {
  cy.contains('span', 'Browser Windows').click()
})

When('clico no botão New Window', () => {
  cy.window().then((win) => {
    cy.stub(win, 'open').as('windowOpen')
  })

  cy.get('#windowButton').click()
})

Then('uma nova janela deve ser aberta', () => {
  cy.get('@windowOpen').should('have.been.called')
})

Then('devo visualizar a mensagem This is a sample page', () => {
  cy.visit('https://demoqa.com/sample')
  cy.contains('This is a sample page').should('be.visible')
})
