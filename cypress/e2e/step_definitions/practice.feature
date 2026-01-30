Feature: Envio do Practice Form no DemoQA

    Como Analista de Qualidade de Software
    Quero preencher e enviar o formulário de prática
    Para validar que o cadastro é realizado com sucesso

  Scenario: Enviar o formulário com sucesso
    Given que acesso o site DemoQA
    And acesso o formulário Practice Form
    When preencho todos os campos obrigatórios com dados válidos
    And envio o formulário
    Then devo visualizar o modal de sucesso
    And fecho o modal

