# Desafio Técnico QA/QE – Accenture

Repositório do Desafio Técnico de QA/QE proposto pela Accenture, demonstrando habilidades avançadas em teste automatizado, qualidade de software e automação de processos críticos.

Este projeto foi implementado com foco em **end-to-end testing**, **API testing** e integração de testes funcionais, usando o framework **Cypress**.

---

## 🧩 Objetivo do Projeto

- Validar fluxos de funcionalidades críticas do sistema (UI e API)
- Demonstrar boas práticas em automatização de testes
- Organizar testes de forma **manutenível, reutilizável e escalável**

---

## 🛠 Stack Tecnológica

| Tecnologia | Versão / Uso |
|------------|--------------|
| Node.js    | v16+ (runtime JS) |
| Cypress    | 12+ (E2E Testing Framework) |
| Cypress Cucumber Preprocessor | Integração Gherkin para BDD |
| Chai       | Assertiva e validação de testes |
| Faker.js   | Geração de dados dinâmicos para testes |
| npm        | Gerenciamento de dependências |

---

## ⚡ Arquitetura de Testes

O projeto segue uma estrutura modular e escalável:

cypress/
├── fixtures/ # Dados de teste (JSON)
├── integration/ # Testes agrupados por feature ou fluxo
│ ├── ui/ # Testes de interface
│ └── api/ # Testes de endpoints
├── support/ # Comandos customizados e hooks globais
│ ├── commands.js # Funções reutilizáveis
│ └── index.js # Setup global antes e depois dos testes
cypress.config.js # Configurações do Cypress
package.json # Dependências e scripts
README.md


### Boas práticas aplicadas

- Uso de hooks (`before`, `beforeEach`, `after`, `afterEach`) para setup e teardown  
- Fixtures centralizadas para consistência de dados  
- Comandos customizados para reduzir duplicação de código  
- Estrutura modular por tipo de teste (UI / API)  

---

## 🧪 Funcionalidades Testadas

### Testes End-to-End (UI)
- Validação de fluxos críticos do sistema  
- Interações com elementos da interface (forms, botões, listas)  
- Ordenação e manipulação de dados  
- Geração e validação de alertas e mensagens do usuário  

### Testes de API
- Requisições **POST** e **GET** com validação de status codes e payload  
- Geração de tokens de autenticação  
- Testes de autorização de usuários  
- Validação de respostas JSON e dados esperados  

---

## 🔧 Instalação e Setup

```bash
# 1️⃣ Clonar o repositório
git clone https://github.com/leticyadanielly/Desafio_Tecnico_Accenture.git
cd Desafio_Tecnico_Accenture

# 2️⃣ Instalar dependências
npm install

# 3️⃣ Instalar Cypress (se ainda não estiver)
npm install cypress --save-dev

# 4️⃣ Instalar Cucumber Preprocessor (BDD)
npm install cypress-cucumber-preprocessor --save-dev

# 5️⃣ Instalar plugin de API do Cypress
npm install cypress-plugin-api --save-dev

---

## 🔹 Execução dos Testes
- Modo interativo (UI): `npx cypress open`

## ⚙️ Estratégia de Testes
- UI: cobertura de fluxos críticos, interação com elementos e validação de mensagens
- API: validação de endpoints críticos, autenticação, autorização e integridade de dados
- BDD (Cucumber): cenários escritos em Gherkin, garantindo clareza e rastreabilidade
