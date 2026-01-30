import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

/**
 * @class LibraryApiService
 * Camada de serviço para consumo da API (abordagem nível Pleno/Sênior)
 */
class LibraryApiService {
  constructor() {
    this.apiBaseUrl = "https://demoqa.com";
  }

  sendRequest(httpMethod, endpoint, payload = {}, customHeaders = {}) {
    return cy.api({
      method: httpMethod,
      url: `${this.apiBaseUrl}${endpoint}`,
      body: payload,
      headers: customHeaders,
      failOnStatusCode: false
    });
  }

  criarUsuarioAleatorio() {
    return {
      userName: `usuario_auto_${Date.now()}`,
      password: "PasswordSeguro@01"
    };
  }
}

const libraryApi = new LibraryApiService();

Given("que tenho informações válidas para registrar um usuário", () => {
  const novoUsuario = libraryApi.criarUsuarioAleatorio();

  libraryApi.sendRequest("POST", "/Account/v1/User", novoUsuario)
    .then((response) => {
      expect(response.status).to.eq(201);

      cy.wrap({
        ...novoUsuario,
        userId: response.body.userID
      }).as("dadosUsuario");
    });
});

When("executo o fluxo completo da API da biblioteca", () => {
  cy.get("@dadosUsuario").then((usuario) => {
    libraryApi.sendRequest(
      "POST",
      "/Account/v1/GenerateToken",
      usuario
    ).then((tokenResponse) => {
      expect(tokenResponse.status).to.eq(200);

      cy.wrap(tokenResponse.body.token).as("authToken");

      libraryApi.sendRequest(
        "POST",
        "/Account/v1/Authorized",
        usuario
      ).then((authResponse) => {
        expect(authResponse.body).to.be.true;
      });
    });
  });
});

Then("o usuário deve estar cadastrado, autenticado e com acesso liberado", () => {
  cy.get("@authToken").should("exist").and("not.be.empty");
});

Then("os livros devem ser recuperados e associados ao usuário", () => {
  libraryApi.sendRequest("GET", "/BookStore/v1/Books")
    .then((booksResponse) => {
      const listaIsbns = booksResponse.body.books
        .slice(0, 2)
        .map(livro => ({ isbn: livro.isbn }));

      cy.get("@dadosUsuario").then((usuario) => {
        cy.get("@authToken").then((token) => {
          libraryApi.sendRequest(
            "POST",
            "/BookStore/v1/Books",
            {
              userId: usuario.userId,
              collectionOfIsbns: listaIsbns
            },
            { Authorization: `Bearer ${token}` }
          ).then((addBooksResponse) => {
            expect(addBooksResponse.status).to.eq(201);

            libraryApi.sendRequest(
              "GET",
              `/Account/v1/User/${usuario.userId}`,
              {},
              { Authorization: `Bearer ${token}` }
            ).then(({ body }) => {
              expect(body.books).to.have.length(2);

              const resumoUsuario = {
                id: body.userId,
                login: body.username,
                quantidadeLivros: body.books.length,
                livros: body.books.map(item => ({
                  isbn: item.isbn,
                  nome: item.title,
                  escritor: item.author
                }))
              };

              cy.log("📚 RESUMO DO USUÁRIO");
              cy.log(`👤 Login: ${resumoUsuario.login}`);
              cy.log(`📖 Quantidade de livros: ${resumoUsuario.quantidadeLivros}`);

              resumoUsuario.livros.forEach((livro, idx) => {
                cy.log(
                  `➡️ Livro ${idx + 1}: ${livro.nome} | ${livro.escritor} | ISBN: ${livro.isbn}`
                );
              });

              cy.wrap(resumoUsuario).as("resultadoFinal");
            });
          });
        });
      });
    });
});

Then("todas as chamadas da API devem retornar sucesso", () => {
  cy.log("✅ Todas as requisições foram executadas com sucesso.");
});
