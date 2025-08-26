# TestePaises

## Como rodar o projeto

1. Instale as dependências:
   ```
       CREATE TYPE "avaliacoes_vote" AS ENUM ('curti', 'não curti');
  - `avaliacoes.controller.ts`: Controller das rotas de avaliações

# TestePaises

Projeto para avaliação e listagem de países, utilizando Node.js, TypeScript, Fastify e Drizzle ORM com PostgreSQL.

## Como rodar o projeto

1. Instale as dependências:
    ```sh
    npm install
    ```
2. Configure o banco de dados:
    - Edite o arquivo `.env` ou `src/env.ts` com a string de conexão do PostgreSQL.
    - Exemplo de `.env`:
       ```env
       PORT=3000
       DATABASE_URL="postgres://docker:docker@localhost:porta/nomedobanco"
       ```
3. Execute as migrations do banco:
    ```sh
    npm run db:migrate
    ```
    - Atenção: Caso utilize enums no schema, pode ser necessário adicionar manualmente o SQL abaixo no início da migration gerada pelo drizzle caso ele não crie automaticamente:
       ```sql
       CREATE TYPE "avaliacoes_vote" AS ENUM ('curti', 'não curti');
       ```
4. Inicie o servidor em modo desenvolvimento:
    ```sh
    npm run dev
    ```

## Principais comandos

- `npm run dev` — Inicia o servidor em modo desenvolvimento
- `npm run db:generate` — Gera as migrations a partir dos schemas
- `npm run db:migrate` — Aplica as migrations no banco de dados
- `npm run db:studio` — Abre o Drizzle Studio para visualizar o banco

## Estrutura do projeto

- `src/avaliacoes/` — Lógica de avaliações dos países
   - `avaliacoes.controller.ts` — Rotas de avaliações
   - `avaliacoes.service.ts` — Regras de negócio
   - `avaliacoes.repository.ts` — Acesso ao banco de dados
   - `dto/` — Tipos de dados (DTOs)
- `src/paises/` — Lógica de países
   - `paises.controller.ts` — Rotas de países
   - `paises.service.ts` — Regras de negócio
- `src/db/` — Banco de dados
   - `connection.ts` — Conexão
   - `schema/` — Schemas das tabelas
   - `enums/` — Enums do banco
- `src/env.ts` — Variáveis de ambiente
- `src/server.ts` — Inicialização do servidor

## Exemplos de uso

### Avaliar um país
```http
POST http://localhost:3000/paises/avaliar
Content-Type: application/json

{
   "codigo": "BR",
   "nome": "Brasil",
   "voto": "curti"
}
```

### Listar top 10 países mais populosos
```http
GET http://localhost:3000/paises/top10
```

### Buscar país por nome
```http
GET http://localhost:3000/paises/brasil
```

## Observações

- O projeto utiliza Drizzle ORM, Fastify e TypeScript.
- Caso utilize enums, confira sempre as migrations geradas.
- Sinta-se à vontade para contribuir ou sugerir melhorias!


