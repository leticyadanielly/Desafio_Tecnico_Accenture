Feature: Progress Bar no DemoQA

    Como Analista de Qualidade de Software
    Quero interagir com a Progress Bar
    Para validar o controle de progresso e o reset

  Scenario: Controlar a Progress Bar com sucesso
    Given que acesso o site DemoQA
    Given acesso o menu Widgets
    Given acesso o submenu Progress Bar
    When inicio a progress bar
    When paro a progress bar antes dos 25 porcento
    Then o valor da progress bar deve ser menor ou igual a 25
    When inicio novamente a progress bar ate completar 100 porcento
    Then devo resetar a progress bar
