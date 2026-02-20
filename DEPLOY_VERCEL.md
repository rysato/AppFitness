# Guia de Deploy no Vercel - AppFitness

## 📋 Pré-requisitos

1. Conta no Vercel (gratuita): https://vercel.com/signup
2. Conta no GitHub/GitLab/Bitbucket (para conectar o repositório)
3. Projeto commitado em um repositório Git

## 🚀 Passo a Passo para Deploy

### Opção 1: Deploy via Interface Web (Recomendado)

1. **Acesse o Vercel**
   - Vá para https://vercel.com/login
   - Faça login com sua conta GitHub/GitLab/Bitbucket

2. **Importe o Projeto**
   - Clique em "Add New..." → "Project"
   - Conecte seu repositório Git (se ainda não conectou)
   - Selecione o repositório `AppFitness`

3. **Configure o Projeto**
   - **Framework Preset**: Next.js (deve detectar automaticamente)
   - **Root Directory**: `fitness-app` ⚠️ **IMPORTANTE**: Configure isso!
   - **Build Command**: `npm run build` (ou deixe em branco para auto-detectar)
   - **Output Directory**: `.next` (ou deixe em branco)
   - **Install Command**: `npm install` (ou deixe em branco)

4. **Configure as Variáveis de Ambiente**
   - Na seção "Environment Variables", adicione:
     - `NEXT_PUBLIC_SUPABASE_URL` = `https://bfbhmnwkjfbpeltjvxtu.supabase.co`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmYmhtbndramZicGVsdGp2eHR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0NDgzNDQsImV4cCI6MjA4NzAyNDM0NH0.YIao7PbOFfiSEkrFw3eULpeo2lImUHneXLG3JuAdjwM`
   - ⚠️ **IMPORTANTE**: Marque ambas para "Production", "Preview" e "Development"

5. **Deploy**
   - Clique em "Deploy"
   - Aguarde o build completar (geralmente 2-5 minutos)

### Opção 2: Deploy via CLI

1. **Instale o Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Faça login**
   ```bash
   vercel login
   ```

3. **Navegue até o diretório do app**
   ```bash
   cd fitness-app
   ```

4. **Execute o deploy**
   ```bash
   vercel
   ```
   - Siga as instruções interativas
   - Quando perguntado sobre as variáveis de ambiente, adicione:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

5. **Para produção**
   ```bash
   vercel --prod
   ```

## ⚙️ Configurações Importantes

### Root Directory
Como seu projeto Next.js está dentro de `fitness-app`, você **DEVE** configurar o Root Directory no Vercel:
- Vá em Settings → General → Root Directory
- Defina como: `fitness-app`

### Variáveis de Ambiente
Certifique-se de que as variáveis estão configuradas para todos os ambientes:
- ✅ Production
- ✅ Preview  
- ✅ Development

## 🔍 Verificações Pós-Deploy

Após o deploy, verifique:

1. ✅ O build foi bem-sucedido
2. ✅ O site está acessível
3. ✅ As variáveis de ambiente estão configuradas
4. ✅ A conexão com Supabase está funcionando
5. ✅ Não há erros no console do navegador

## 🐛 Troubleshooting

### Erro: "Build Failed"
- Verifique se o Root Directory está configurado como `fitness-app`
- Verifique se todas as dependências estão no `package.json`
- Veja os logs de build no Vercel para mais detalhes

### Erro: "Environment Variables Missing"
- Certifique-se de adicionar todas as variáveis no painel do Vercel
- Verifique se os nomes estão corretos (case-sensitive)

### Erro: "Cannot find module"
- Execute `npm install` localmente para garantir que todas as dependências estão listadas
- Verifique se o `package.json` está completo

## 📝 Notas Importantes

- O arquivo `.env.local` NÃO deve ser commitado (já está no .gitignore)
- As variáveis de ambiente devem ser configuradas no painel do Vercel
- Cada push para a branch principal fará um novo deploy automaticamente
- Você pode criar preview deployments para testar antes de fazer deploy em produção

## 🔗 Links Úteis

- Dashboard Vercel: https://vercel.com/dashboard
- Documentação Vercel: https://vercel.com/docs
- Documentação Next.js: https://nextjs.org/docs
