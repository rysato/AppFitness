# App Fitness Emanuel

Aplicativo para **avaliação física**, **dobras cutâneas** e **avaliação postural**, com perfis individuais por aluno e dados salvos em banco de dados. Pronto para deploy na **Vercel** com **Supabase**.

## Funcionalidades

- **Alunos**: cadastro com nome, e-mail, data de nascimento, gênero, telefone, endereço e observações.
- **Avaliação física**: peso, altura, IMC (automático), circunferências (cintura, quadril, peito), RCQ e observações.
- **Dobras cutâneas**: tríceps, subescapular, suprailíaca, abdominal, coxa, peitoral, axilar média; cálculo de soma de dobras e percentual de gordura (Jackson & Pollock 7 dobras).
- **Avaliação postural**: vistas anterior, posterior e lateral; ombros, coluna, quadril, joelhos e pés; observações.

## Tecnologias

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS**
- **Supabase** (PostgreSQL + cliente JS)
- Deploy: **Vercel**

## Desenvolvimento local

### 1. Banco de dados (Supabase)

1. Crie um projeto em [supabase.com](https://supabase.com) (plano gratuito).
2. No dashboard: **SQL Editor** → New query.
3. Copie todo o conteúdo de `supabase/schema.sql` e execute.
4. Em **Settings → API** anote:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Variáveis de ambiente

Na pasta do projeto (por exemplo `fitness-app`):

```bash
cp .env.example .env.local
```

Edite `.env.local` e preencha:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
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
   - Adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` com os mesmos valores do Supabase.

4. **Deploy**: a Vercel faz o build e o deploy automaticamente. O app ficará online em um URL tipo `seu-projeto.vercel.app`.

### Banco de dados no deploy

O app usa **Supabase** como banco. Não é necessário banco da Vercel: o Supabase roda na nuvem e é acessado via URL e chave. Basta manter as variáveis de ambiente configuradas na Vercel.

Se quiser usar **Vercel Postgres** no futuro, seria necessário trocar as chamadas de `createClient()` do Supabase por queries ao Postgres da Vercel; o schema pode ser adaptado a partir do `supabase/schema.sql`.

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
│   │   └── supabase/         # Cliente browser e server
│   └── types/
│       └── database.ts
├── supabase/
│   └── schema.sql            # Tabelas e índices
├── .env.example
└── package.json
```

## Licença

Uso livre para fins educacionais e profissionais.
