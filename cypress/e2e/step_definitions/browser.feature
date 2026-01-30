Feature: Abertura de nova janela no Browser Windows

    Como Analista de Qualidade de Software
    Quero abrir uma nova janela
    Para validar o conteúdo exibido na nova página

  Scenario: Abrir uma nova janela com sucesso
    Given que acesso o site DemoQA
    And acesso o menu Alerts, Frame & Windows
    And acesso o submenu Browser Windows
    When clico no botão New Window
    Then uma nova janela deve ser aberta
    And devo visualizar a mensagem This is a sample page
