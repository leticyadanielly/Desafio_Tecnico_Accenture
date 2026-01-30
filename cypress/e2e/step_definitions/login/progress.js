import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

Given('que acesso o site DemoQA', () => {
  cy.visit('https://demoqa.com/')
})

Given('acesso o menu Widgets', () => {
  cy.contains('h5', 'Widgets').click()
})

Given('acesso o submenu Progress Bar', () => {
  cy.contains('span', 'Progress Bar').click()
})

When('inicio a progress bar', () => {
  cy.get('#startStopButton').click()
})

When('paro a progress bar antes dos 25 porcento', () => {
  cy.wait(800)
  cy.get('#startStopButton').click()
})

Then('o valor da progress bar deve ser menor ou igual a 25', () => {
  cy.get('.progress-bar')
    .invoke('attr', 'aria-valuenow')
    .then((valor) => {
      expect(Number(valor)).to.be.at.most(25)
    })
})

When('inicio novamente a progress bar ate completar 100 porcento', () => {
  cy.get('#startStopButton').click();

  cy.get('.progress-bar', { timeout: 20000 })
    .should('have.class', 'bg-success') 
    .and('have.attr', 'aria-valuenow', '100');
});

Then('devo resetar a progress bar', () => {
  cy.get('#resetButton').should('be.visible').click()

  cy.get('.progress-bar')
    .should('have.attr', 'aria-valuenow', '0')
})
