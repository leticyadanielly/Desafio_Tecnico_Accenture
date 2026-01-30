Feature: Sortable no DemoQA

    Como Analista de Qualidade de Software
    Quero reorganizar os itens da lista
    Para validar a ordenação crescente utilizando drag and drop

  Scenario: Ordenar itens em ordem crescente
    Given que acesso o site DemoQA
    And acesso o menu Interactions
    And acesso o submenu Sortable
    When organizo os itens primeiro em ordem decrescente e depois em ordem crescente usando drag and drop
    Then os itens devem estar em ordem crescente
