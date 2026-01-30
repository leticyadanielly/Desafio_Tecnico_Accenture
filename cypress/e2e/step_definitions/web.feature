Feature: Web Tables no DemoQA

    Como Analista de Qualidade de Software
    Quero gerenciar registros na Web Tables
    Para criar, editar e deletar registros com sucesso

  Scenario: Criar, editar e deletar um registro
    Given que acesso o site DemoQA
    And acesso o menu Elements
    And acesso o submenu Web Tables
    When crio um novo registro
    And edito o registro criado
    Then devo conseguir deletar o registro criado

  @bonus
  Scenario: Criar 12 registros dinamicamente e deletar todos
    Given que acesso o site DemoQA
    And acesso o menu Elements
    And acesso o submenu Web Tables
    When crio 12 novos registros dinamicamente
    And devo deletar os registros criados
