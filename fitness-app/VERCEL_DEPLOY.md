# 🚀 Deploy no Vercel - Guia Rápido

## ✅ Checklist Pré-Deploy

- [x] Build local funcionando
- [x] Erros de TypeScript corrigidos
- [x] Arquivo vercel.json criado
- [ ] Repositório Git criado e commitado
- [ ] Conta Vercel criada

## 📝 Passos para Deploy

### 1. Preparar o Repositório Git

```bash
# Se ainda não inicializou o Git
cd "c:\Users\gusta\OneDrive\Documentos\VSCode JS\AppFitness\AppFitness"
git init
git add .
git commit -m "Initial commit - AppFitness pronto para deploy"
```

### 2. Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Crie um novo repositório (ex: `AppFitness`)
3. **NÃO** inicialize com README, .gitignore ou license
4. Siga as instruções para fazer push:

```bash
git remote add origin https://github.com/SEU_USUARIO/AppFitness.git
git branch -M main
git push -u origin main
```

### 3. Deploy no Vercel

#### Via Interface Web (Mais Fácil):

1. **Acesse**: https://vercel.com/login
2. **Login**: Use sua conta GitHub
3. **Import Project**: Clique em "Add New..." → "Project"
4. **Selecione**: Seu repositório `AppFitness`
5. **Configure**:
   - **Framework Preset**: Next.js (auto-detectado)
   - **Root Directory**: `fitness-app` ⚠️ **CRÍTICO!**
   - **Build Command**: `npm run build` (ou deixe vazio)
   - **Output Directory**: `.next` (ou deixe vazio)
   - **Install Command**: `npm install` (ou deixe vazio)
6. **Environment Variables** (adicionar):
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://bfbhmnwkjfbpeltjvxtu.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmYmhtbndramZicGVsdGp2eHR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0NDgzNDQsImV4cCI6MjA4NzAyNDM0NH0.YIao7PbOFfiSEkrFw3eULpeo2lImUHneXLG3JuAdjwM
   ```
   - Marque ambas para: ✅ Production, ✅ Preview, ✅ Development
7. **Deploy**: Clique em "Deploy"

#### Via CLI:

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Navegar para o diretório do app
cd fitness-app

# Deploy (primeira vez)
vercel

# Quando perguntado sobre variáveis de ambiente, adicione:
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy em produção
vercel --prod
```

## ⚙️ Configuração Importante: Root Directory

**CRÍTICO**: Como o Next.js está em `fitness-app/`, você DEVE configurar:

1. No Vercel Dashboard → Settings → General
2. **Root Directory**: `fitness-app`
3. Salve as alterações

## 🔍 Verificações Pós-Deploy

Após o deploy:

1. ✅ Build bem-sucedido (ver logs no Vercel)
2. ✅ Site acessível (URL será fornecida pelo Vercel)
3. ✅ Teste criar um aluno
4. ✅ Teste visualizar alunos
5. ✅ Verifique console do navegador (F12) para erros

## 🐛 Problemas Comuns

### Build Falha
- ✅ Verifique se Root Directory = `fitness-app`
- ✅ Verifique se todas as variáveis de ambiente estão configuradas
- ✅ Veja os logs de build no Vercel

### Variáveis de Ambiente Não Funcionam
- ✅ Certifique-se de que estão marcadas para Production
- ✅ Verifique se os nomes estão corretos (case-sensitive)
- ✅ Faça um novo deploy após adicionar variáveis

### Erro 404 ou Páginas Não Carregam
- ✅ Verifique se o Root Directory está correto
- ✅ Verifique os logs do Vercel
- ✅ Teste localmente primeiro com `npm run build && npm start`

## 📚 Links Úteis

- Dashboard Vercel: https://vercel.com/dashboard
- Documentação: https://vercel.com/docs
- Status do Deploy: Veja no dashboard do projeto

## 🎉 Pronto!

Após seguir esses passos, seu app estará no ar! O Vercel fornecerá uma URL como:
`https://seu-app.vercel.app`

Cada push para a branch principal fará um novo deploy automaticamente! 🚀
