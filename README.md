# App Builder

Projeto de aula React 36. Aplicação React simples criada com Vite, usando React Router e Axios.

> Projeto de aprendizagem para reforçar conceitos de React e melhorar o currículo.

## O que está incluído

- React 19
- Vite para desenvolvimento rápido
- React Router DOM para rotas
- Axios para requisições HTTP
- Exemplo de autenticação básica usando `localStorage`
- Componente Navbar (Navbar.jsx) para navegação

## Scripts úteis

- `npm install` — instala dependências
- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — gera o build de produção em `dist/`
- `npm run preview` — executa o build localmente para testar
- `npm run lint` — verifica o código com ESLint

## Como executar localmente

1. Abra o terminal na pasta do projeto.
2. Execute `npm install`.
3. Execute `npm run dev`.
4. Abra `http://localhost:5173` no navegador.

## Deploy

### Vercel

1. Conecte o repositório no Vercel.
2. Configure:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Faça deploy.

### Netlify

1. Conecte o repositório no Netlify.
2. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Faça deploy.

## Observações

- Se usar variáveis de ambiente no futuro, adicione-as no painel do Vercel ou do Netlify.
- O app atual não exige variáveis de ambiente para funcionar localmente.

## Estrutura principal

- `src/main.jsx` — ponto de entrada
- `src/App.jsx` — componente raiz
- `src/routes/AppRoutes.jsx` — rotas da aplicação
- `src/pages/Home.jsx` — página inicial
- `src/pages/Login.jsx` — página de login
- `src/pages/Dashboard.jsx` — área protegida
- `src/hooks/useAuth.js` — hook de autenticação
- `src/services/Api.js` — exemplo de requisição de API
