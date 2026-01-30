import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

const ordemCrescente = ['One', 'Two', 'Three', 'Four', 'Five', 'Six']
const ordemDecrescente = [...ordemCrescente].reverse()

Given('que acesso o site DemoQA', () => {
  cy.visit('https://demoqa.com/')
})

Given('acesso o menu Interactions', () => {
  cy.contains('h5', 'Interactions').click()
})

Given('acesso o submenu Sortable', () => {
  cy.contains('span', 'Sortable').click()
  cy.contains('a', 'List').click()
})

When('organizo os itens primeiro em ordem decrescente e depois em ordem crescente usando drag and drop', () => {

  cy.get('.vertical-list-container').then($container => {
    const items = $container.find('.list-group-item')

    // 🔽 Ordem decrescente
    ordemDecrescente.forEach(texto => {
      const item = [...items].find(el => el.innerText.trim() === texto)
      $container.append(item)
    })
  })

  cy.get('.vertical-list-container').then($container => {
    const items = $container.find('.list-group-item')

    // 🔼 Ordem crescente
    ordemCrescente.forEach(texto => {
      const item = [...items].find(el => el.innerText.trim() === texto)
      $container.append(item)
    })
  })
})

Then('os itens devem estar em ordem crescente', () => {
  cy.get('.vertical-list-container .list-group-item')
    .should('have.length', 6)
    .then($items => {
      const textos = [...$items].map(el => el.innerText.trim())
      expect(textos).to.deep.equal(ordemCrescente)
    })
})
