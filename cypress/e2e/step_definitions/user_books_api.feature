Feature: Fluxo completo da API da Biblioteca

    Como Analista de Qualidade
    Quero validar o fluxo completo da API da biblioteca
    Para garantir que o usuário possa ser criado, autenticado,
    autorizado e vincular livros corretamente à sua conta

  Scenario: Criar usuário, autenticar, autorizar e associar livros
    Given que tenho informações válidas para registrar um usuário
    When executo o fluxo completo da API da biblioteca
    Then o usuário deve estar cadastrado, autenticado e com acesso liberado
    And os livros devem ser recuperados e associados ao usuário
    And todas as chamadas da API devem retornar sucesso
