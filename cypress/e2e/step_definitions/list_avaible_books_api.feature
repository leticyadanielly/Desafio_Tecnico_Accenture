Feature: Consulta de livros

    Como Analista de Qualidade de Software
    Quero listar os livros disponíveis na biblioteca
    Para garantir que os livros estão disponíveis para empréstimo
    E que o sistema está funcionando corretamente

  Scenario: Listar livros disponíveis
    Given que estou na página de listagem de livros
    When envio uma requisição GET para o endpoint "/BookStore/v1/Books"
    Then o sistema deve retornar a lista de livros disponíveis
    And o status code da resposta deve ser 200
    And a resposta deve conter a lista de livros disponíveis
