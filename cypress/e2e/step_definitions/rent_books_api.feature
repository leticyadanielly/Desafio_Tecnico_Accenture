Feature: Aluguel de livros

    Como Analista de Qualidade de Software
    Quero alugar livros na Book Store
    Para adicioná-los à minha conta

  Scenario: Alugar dois livros com sucesso
    Given que estou na página de aluguel de livros
    And que possuo um usuário autenticado com token válido
    When envio uma requisição POST para o endpoint "/BookStore/v1/Books"
    Then o sistema deve alugar os livros
    And o status code da resposta deve ser 200
    And a resposta deve conter o ISBN dos livros alugados 
     