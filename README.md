# Meu Portfólio

Projeto final: portfólio em React que mostra meus repositórios do GitHub.

**Deploy:** https://portfolio-entregavel-i8c2.vercel.app/

## Escopo
- **Início:** apresentação.
- **Sobre:** tecnologias em estudo.
- **Projetos:** repositórios vindos da API do GitHub.
- Tema claro/escuro salvo no `localStorage`.
- Próximos passos: contato e mais informações pessoais.

## Tecnologias
React, Vite, React Router, Tailwind CSS e Context API.

## Como rodar
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Estrutura
```
src/
  components/  Button, Card, Header, Footer, Layout
  pages/       Home, About, Projects, NotFound
  services/    api.js
  contexts/    ThemeContext
  hooks/       useTheme, useRepositories
```

## Telas
### Desktop
![Tela no desktop](docs/desktop.png)

### Mobile
![Tela no celular](docs/mobile.png)

## Reflexão
**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor?**

Um projeto publicado mostra, na prática, que consigo levar uma ideia até o fim. Quem avalia pode usar o site e ver o código, em vez de apenas confiar no que escrevi no currículo. A documentação mostra que sei explicar o que fiz e que outra pessoa consegue rodar o projeto.

**Por que o README é a primeira coisa que um recrutador lê?**

Porque ele aparece logo na página do repositório e resume o projeto sem exigir a leitura do código. Em poucos minutos, a pessoa vê o objetivo, as tecnologias, as telas e o link para testar. Um README claro aumenta o interesse em olhar o restante.
