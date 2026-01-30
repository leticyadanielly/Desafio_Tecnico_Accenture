Feature: Cadastro de usuário

  Como Analista de Qualidade de Software
  Quero realizar o cadastro de um usuário e gerar um token de acesso
  Para validar o processo de autenticação e autorização do sistema,
  garantindo que o usuário esteja apto a acessar os recursos disponíveis

  Scenario: Criar usuário com dados válidos
    Given que possuo dados válidos para o cadastro de um novo usuário
    When envio uma requisição POST para o endpoint "/Account/v1/User"
    Then o usuário deve ser criado com sucesso
    And o status code da resposta deve ser 201
    And a resposta deve conter o identificador do usuário

  Scenario: Gerar token de acesso para o usuário
    Given que possuo um usuário criado com credenciais válidas
    When envio uma requisição POST para o endpoint "/Account/v1/GenerateToken"
    Then o token de acesso deve ser gerado com sucesso
    And o status code da resposta deve ser 200
    And a resposta deve conter o token

  Scenario: Confirmar se o usuário está autorizado
    Given que possuo um usuário criado com token válido
    When envio uma requisição POST para o endpoint "/Account/v1/Authorized"
    Then o usuário deve estar autorizado
    And o status code da resposta deve ser 200
    

# Nota:
# A autorização do usuário é acionada pela interface através do botão "Autorizar".
# Para continuidade do fluxo do sistema, este passo deve ser executado na UI,
# sendo a validação da API realizada separadamente.

