import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

let registros = []
let registroEditado = ''

const gerarRegistro = (index = 0) => {
  return {
    firstName: `User${index}`,
    lastName: `QA${index}`,
    email: `user${index}@email.com`,
    age: 25 + index,
    salary: 4000 + index * 100,
    department: 'Automation'
  }
}

Given('que acesso o site DemoQA', () => {
  cy.visit('https://demoqa.com/')
})

And('acesso o menu Elements', () => {
  cy.contains('h5', 'Elements').click()
})

And('acesso o submenu Web Tables', () => {
  cy.contains('span', 'Web Tables').click()
})

When('crio um novo registro', () => {
  const user = gerarRegistro()
  registros.push(user)

  cy.get('#close-fixedban').invoke('remove')
  cy.get('footer').invoke('remove')

  cy.get('#addNewRecordButton').click()

  cy.get('.modal-content', { timeout: 10000 }).should('be.visible')

  cy.get('#firstName').type(user.firstName)
  cy.get('#lastName').type(user.lastName)
  cy.get('#userEmail').type(user.email)
  cy.get('#age').type(user.age.toString())
  cy.get('#salary').type(user.salary.toString())
  cy.get('#department').type(user.department)

  cy.get('#submit').click()

  cy.contains('.rt-td', user.firstName).should('be.visible')
})

And('edito o registro criado', () => {
  const novoNome = 'UserEditado';
  registroEditado = novoNome;

  cy.contains('.rt-tr-group', registros[0].firstName)
    .find('[title="Edit"]')
    .click();

  cy.get('.modal-content').should('be.visible');

  cy.get('#firstName', { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(novoNome);

  cy.get('#department')
    .clear()
    .type('QA Automation');

  cy.get('#submit').click();

  cy.get('.modal-content').should('not.exist');
  cy.contains('.rt-td', novoNome).should('be.visible');
});

Then('devo conseguir deletar o registro criado', () => {
  cy.contains('.rt-tr-group', registroEditado)
    .find('[title="Delete"]')
    .click()

  cy.contains('.rt-td', registroEditado).should('not.exist')
})

/* ===== BÔNUS ===== */
When('crio 12 novos registros dinamicamente', () => {
  // 1. Limpa a lista local e garante tela limpa
  registros = []; 
  cy.get('select[aria-label="rows per page"]').select('20');

  for (let i = 1; i <= 12; i++) {
    const user = gerarRegistro(i);
    registros.push(user);

    cy.get('body').then(($body) => {
      if ($body.find('#close-fixedban').length > 0) cy.get('#close-fixedban').invoke('remove');
    });

    cy.get('#addNewRecordButton').click();

    cy.get('.modal-content', { timeout: 10000 }).should('be.visible');
    cy.get('#firstName').type(user.firstName);
    cy.get('#lastName').type(user.lastName);
    cy.get('#userEmail').type(user.email);
    cy.get('#age').type(user.age.toString());
    cy.get('#salary').type(user.salary.toString());
    cy.get('#department').type(user.department);

    cy.get('#submit').click();

    cy.get('.modal-content').should('not.exist');
    cy.contains('.rt-td', user.firstName, { timeout: 10000 }).should('be.visible');
  }
});

And('devo deletar os registros criados', () => {
    cy.viewport(1500, 1000);
    cy.get('select[aria-label="rows per page"]').select('20');

    cy.get('span[title="Delete"]').then(($deletes) => {
    const totalInicial = $deletes.length;

    registros.slice(0).forEach((user, index) => {
    cy.contains('.rt-tr-group', user.firstName)
    .find('span[id^="delete-record-"]')
    .click({ force: true });

  const totalEsperado = totalInicial - (index + 1);

  if (totalEsperado > 0) {
    cy.get('span[title="Delete"]', { timeout: 10000 })
      .should('have.length', totalEsperado);
  } else {
    cy.get('span[title="Delete"]').should('not.exist');
  }

    cy.log(`Registro ${index + 4} removido. Restam: ${totalEsperado}`);
    cy.wait(300);
});
});
});
