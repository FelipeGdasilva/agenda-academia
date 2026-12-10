# 🥊 Agenda Academia - Boxe & Sparring

Sistema de agendamento de treinos de boxe e sessões de sparring, desenvolvido para gerenciar alunos, horários de aulas,capacidade máxima e reservas.

## 🛠️ Tecnologias Utilizadas

- **Framework:** Next.js (App Router) & TypeScript
- **Banco de Dados:** PostgreSQL (via Docker)
- **ORM:** Prisma 7
- **Gerenciamento de Banco:** DBeaver

## 🗄️ Estrutura do Banco de Dados

O banco conta com três tabelas principais:

- `students`: cadastro dos alunos (`id`, `name`, `email`, `phone`, `created_at`).
- `sessions`: treinos e horários disponíveis (`id`, `modality`, `type`, `start_at`, `durati...`)
- `bookings`: reservas vinculando alunos às sessões (`id`, `status`, `student_id`, ...)

## 🚀 Como rodar o projeto

1. **Subir o banco de dados no Docker:**

   `docker compose up -d`

2. **Instalar as dependências:**

   `npm install`

3. **Gerar o Prisma Client:**

   `npx prisma generate`

4. **Iniciar o servidor de desenvolvimento:**

   `npm run dev`

## 📌 Status do Projeto

- [x] Configuração do ambiente com Docker e PostgreSQL
- [x] Modelagem e criação das tabelas no DBeaver e sincronização com Prisma
- [ ] Desenvolvimento das rotas da API (Alunos, Sessões e Reservas)
- [ ] Interface Front-end
