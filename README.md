# API de Autenticação — Boilerplate

Base de API REST com autenticação (cadastro e login) usando JWT, pensada para ser ponto de partida de novos projetos.

## Stack

- Node.js + TypeScript
- Express 5
- Prisma 7 (SQLite em desenvolvimento)
- Zod (validação)
- JWT + bcrypt (autenticação)

## Como rodar

1. Instale as dependências:
   \`\`\`bash
   npm install
   \`\`\`

2. Copie o arquivo de variáveis de ambiente:
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   Preencha o `JWT_SECRET` com uma string aleatória de pelo menos 10 caracteres.

3. Rode as migrations do banco:
   \`\`\`bash
   npx prisma migrate dev
   npx prisma generate
   \`\`\`

4. Suba o servidor em modo desenvolvimento:
   \`\`\`bash
   npm run dev
   \`\`\`

## Rotas disponíveis

- `POST /auth/register` — cadastro de usuário
- `POST /auth/login` — login (retorna JWT)
- `GET /auth/me` — dados do usuário logado (rota protegida)