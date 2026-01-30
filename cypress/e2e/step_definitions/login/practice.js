import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

const gerarDados = () => {
  return {
    firstName: `Nome${Math.floor(Math.random() * 1000)}`,
    lastName: `Sobrenome${Math.floor(Math.random() * 1000)}`,
    email: `teste${Math.floor(Math.random() * 1000)}@email.com`,
    phone: `9${Math.floor(100000000 + Math.random() * 900000000)}`
  }
}

Given('que acesso o site DemoQA', () => {
  cy.visit('https://demoqa.com')
})

And('acesso o formulário Practice Form', () => {
  cy.contains('h5', 'Forms').click()
  cy.contains('span', 'Practice Form').click()
})

When('preencho todos os campos obrigatórios com dados válidos', () => {
  const dados = gerarDados()

  cy.get('#firstName').type(dados.firstName)
  cy.get('#lastName').type(dados.lastName)
  cy.get('#userEmail').type(dados.email)

  cy.contains('label', 'Female').click()
  cy.get('#userNumber').type(dados.phone)

  cy.get('#dateOfBirthInput').click()
  cy.get('.react-datepicker__month-select').select('May')
  cy.get('.react-datepicker__year-select').select('1995')
  cy.contains('.react-datepicker__day', '15').click()

  cy.get('#subjectsInput').type('Maths{enter}')
  cy.contains('label', 'Reading').click()

  cy.get('#uploadPicture').selectFile('cypress/fixtures/Arquivo_teste.txt')

  cy.get('#currentAddress').type('Rua Cypress, 123 - Teste Automatizado')

  cy.get('#state').click()
  cy.contains('.css-26l3qy-menu', 'Haryana').click()

  cy.get('#city').click()
  cy.get('#city input').should('be.visible').type('Ka{enter}');
})

And('envio o formulário', () => {
  cy.get('#submit').click({ force: true })
})

Then('devo visualizar o modal de sucesso', () => {
  cy.get('.modal-content').should('be.visible')
  cy.contains('Thanks for submitting the form').should('be.visible')
})

And('fecho o modal', () => {
  cy.get('#close-fixedban').invoke('remove');
  cy.get('footer').invoke('remove');
  cy.get('#adplus-anchor').invoke('remove'); 

  cy.get('#closeLargeModal')
    .should('exist')
    .scrollIntoView()
    .should('be.visible')
    .click();
});

Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});
