# App Fitness Emanuel

Aplicativo para **avaliação física**, **dobras cutâneas** e **avaliação postural**, com perfis individuais por aluno e dados salvos em banco de dados. Pronto para deploy na **Vercel** com **Neon** (PostgreSQL).

## Funcionalidades

- **Alunos**: cadastro com nome, e-mail, data de nascimento, gênero, telefone, endereço e observações.
- **Avaliação física**: peso, altura, IMC (automático), circunferências (cintura, quadril, peito), RCQ e observações.
- **Dobras cutâneas**: tríceps, subescapular, suprailíaca, abdominal, coxa, peitoral, axilar média; cálculo de soma de dobras e percentual de gordura (Jackson & Pollock 7 dobras).
- **Avaliação postural**: vistas anterior, posterior e lateral; ombros, coluna, quadril, joelhos e pés; observações.

## Tecnologias

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS**
- **Neon** (PostgreSQL serverless) com `@neondatabase/serverless`
- Deploy: **Vercel**

## Desenvolvimento local

### 1. Banco de dados (Neon)

1. Crie um projeto em [neon.tech](https://neon.tech) (plano gratuito).
2. No dashboard: **SQL Editor** → cole e execute o conteúdo de `neon/schema.sql`.
3. Em **Connection details**, copie a **connection string** (URI). Para Next.js em serverless, prefira o endpoint **pooled** (com `-pooler` no host), se o Neon oferecer essa opção.

### 2. Variáveis de ambiente

Na pasta do projeto (por exemplo `fitness-app`):

```bash
cp .env.example .env.local
```

Edite `.env.local` e preencha:

```
DATABASE_URL=postgresql://usuario:senha@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require
```

### 3. Instalar e rodar

```bash
cd fitness-app
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel

1. **Subir o código** para um repositório Git (GitHub, GitLab ou Bitbucket).

2. **Conectar na Vercel**: [vercel.com/new](https://vercel.com/new) → importe o repositório. O diretório do projeto é a pasta onde está o `package.json` (ex.: `fitness-app` se o app estiver dentro dela).

3. **Variáveis de ambiente** no projeto Vercel:
   - **Settings → Environment Variables**
   - Adicione `DATABASE_URL` com a mesma connection string do Neon (Production, Preview e Development).

4. **Deploy**: a Vercel faz o build e o deploy automaticamente. O app ficará online em um URL tipo `seu-projeto.vercel.app`.

### Banco de dados no deploy

O app acessa o **Postgres no Neon** só no servidor (Server Actions), via `DATABASE_URL`. Não exponha essa URL no cliente; mantenha-a apenas nas variáveis de ambiente da Vercel.

## Estrutura do projeto

```
fitness-app/
├── src/
│   ├── app/
│   │   ├── actions/          # Server Actions (alunos e avaliações)
│   │   ├── alunos/           # Lista, novo, [id], editar, avaliações
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── Nav.tsx
│   ├── lib/
│   │   └── db.ts             # Cliente Neon (SQL)
│   └── types/
│       └── database.ts
├── neon/
│   └── schema.sql            # Tabelas e índices (executar no Neon)
├── supabase/
│   └── schema.sql            # Legado (Supabase + RLS); use neon/schema.sql
├── .env.example
└── package.json
```

## Licença

Uso livre para fins educacionais e profissionais.
