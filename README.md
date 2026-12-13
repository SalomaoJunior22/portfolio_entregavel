# Meu Portfólio

Entrega parcial do projeto final: portfólio em React.

## Escopo
- **Início:** apresentação.
- **Sobre:** tecnologias em estudo.
- **Projetos:** repositórios vindos da API do GitHub.
- Tema claro/escuro salvo no `localStorage`.
- Próximos passos: contato, mais informações pessoais e deploy.

## Tecnologias
React, Vite, React Router, Tailwind CSS e Context API.

## Como rodar
```bash
npm install
npm run dev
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

## Reflexão
**Qual a importância de separar pages, components e services em um projeto React que está crescendo?**

Cada pasta passa a ter uma responsabilidade. As `pages` montam as telas ligadas às rotas, os `components` são peças reutilizáveis, como `Button` e `Card`, e os `services` concentram a comunicação com a API. Assim fica mais fácil encontrar o código, reaproveitar componentes e corrigir erros. Se o endereço da API mudar, por exemplo, a alteração é feita em `services`, sem mexer no visual das telas. Essa separação também facilita o trabalho em equipe e os testes.
