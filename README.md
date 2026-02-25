# 🐾 PetHealth Lite

## 📌 Introdução
O **PetHealth Lite** é um sistema web desenvolvido utilizando **React** e **Tailwind CSS** para gerenciamento básico de uma clínica veterinária.

A aplicação simula um fluxo simples de atendimento, permitindo o **registro de animais**, **agendamento de consultas com um veterinário fixo** e **visualização dos pacientes cadastrados**.

---

# 🎯 Objetivo do Projeto
Desenvolver uma aplicação utilizando:

- React
- React Router
- React Hook Form
- Zod
- Componentização
- Persistência de dados com LocalStorage

O sistema simula o fluxo básico de funcionamento de uma clínica veterinária.

---

# 🖥 Estrutura de Telas

## Home
Página inicial com cards de navegação para:

- Cadastro de Pets
- Consultas
- Listagem

---

## 📄 Página 1 — Cadastro de Pets

Funcionalidades:

- Cadastro de Pet
- Cadastro de Tutor
- Validação com **Zod**
- Uso do **React Hook Form**
- Salvamento no **LocalStorage**

---

## 📄 Página 2 — Consultas

Funcionalidades:

- Exibição de **médico veterinário fixo**
- Formulário de agendamento
- Associação da consulta a um pet cadastrado
- Validação com **Zod**
- Persistência de dados com **LocalStorage**

---

## 📄 Página 3 — Listagem

Funcionalidades:

- Tabela com todos os pets cadastrados
- Dados carregados do **LocalStorage**
- Atualização automática após novos cadastros

---

# ⚙ Funcionalidades Implementadas

- Sistema de rotas
- Componentização da aplicação
- Formulários com validação
- Validação utilizando **Zod**
- Persistência de dados com **LocalStorage**
- Associação de consultas com pets cadastrados
- Médico fixo definido no sistema
- Interface seguindo layout fornecido

---

# 📂 Estrutura do Projeto
src/
├── components/
│ ├── Button
│ ├── Input
│ └── Navbar
│
├── pages/
│ ├── Home
│ ├── Pacientes
│ ├── Consultas
│ └── Listagem
│
├── schemas/
│ ├── consultaSchema
│ ├── listagemSchema
│ └── pacienteSchema


---

# 💾 Persistência de Dados

Os dados são armazenados utilizando a **LocalStorage API**.

Funções utilizadas:
localStorage.setItem()
localStorage.getItem()



### Informações salvas:

- Lista de pets
- Dados do tutor
- Consultas agendadas

Os dados permanecem salvos mesmo após atualizar a página.

---

# 👨‍⚕️ Médico Fixo

O sistema utiliza um médico fixo definido diretamente no código.

```js
const medico = {
  nome: "Dr. Silva",
  crmv: "CRMV 12345",
  especialidade: "Clínica Veterinária"

}

Nome da equipe: Sofia Vitoria, Heitor Gonçalves, Nathan Miranda, Kely Costa, Leticia Fonseca# avaliacao_metodologias_ageis
