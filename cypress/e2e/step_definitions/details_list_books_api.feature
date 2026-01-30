# language: pt

Funcionalidade: Consulta dos detalhes do usuário
  Como Analista de Qualidade de Software
  Quero consultar meus dados na Book Store API
  Para visualizar minhas informações e os livros associados à minha conta

Cenário: Consultar detalhes do usuário com sucesso
  Dado que existe um usuário cadastrado na Book Store API
  E que o usuário realizou login com sucesso
  E que um token de autenticação válido foi gerado
  E que o usuário possui livros associados à sua conta
  Quando for realizada uma requisição GET para o endpoint "/Account/v1/User/{userId}"
  Então o status code da resposta deve ser 200
  E o corpo da resposta deve conter o userId, username e a lista de livros
  E cada livro deve conter isbn, title, author e publisher
