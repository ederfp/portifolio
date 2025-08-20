# 🚀 Meu Portfólio

<div align="center">
  
  ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
  ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
  ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
  ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

  <p align="center">
    Portfólio moderno e responsivo construído com React, TypeScript e TailwindCSS
  </p>

  <p align="center">
    <a href="#-sobre">Sobre</a> •
    <a href="#-tecnologias">Tecnologias</a> •
    <a href="#-instalação">Instalação</a> •
    <a href="#-como-usar">Como Usar</a> •
    <a href="#-estrutura">Estrutura</a> •
    <a href="#-contribuição">Contribuição</a>
  </p>

</div>

---

## 📋 Sobre

Este é um portfólio profissional desenvolvido para showcasing de projetos e habilidades como desenvolvedor Full-Stack. O projeto apresenta uma interface moderna, responsiva e otimizada para performance, com foco em uma experiência de usuário excepcional.

### ✨ Principais Funcionalidades

- 🎨 **Design Moderno**: Interface limpa e profissional
- 📱 **Responsivo**: Adaptado para todos os dispositivos
- ⚡ **Performance**: Carregamento rápido e otimizado
- 🌙 **Tema Escuro/Claro**: Suporte a diferentes temas
- 🔍 **SEO Otimizado**: Meta tags e estrutura otimizada para buscadores
- 📁 **Portfólio de Projetos**: Showcase organizado de trabalhos
- 📧 **Formulário de Contato**: Integração para comunicação
- 🎯 **Navegação Intuitiva**: UX/UI pensada para conversão

## 🛠 Tecnologias

Este projeto foi construído utilizando as seguintes tecnologias:

### Frontend
- **[React 18](https://reactjs.org/)** - Biblioteca JavaScript para construção de interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[Vite](https://vitejs.dev/)** - Build tool moderna e rápida
- **[React Router Dom](https://reactrouter.com/)** - Roteamento para aplicações React

### Styling & UI
- **[TailwindCSS](https://tailwindcss.com/)** - Framework CSS utility-first
- **[Shadcn/ui](https://ui.shadcn.com/)** - Componentes UI reutilizáveis
- **[Radix UI](https://www.radix-ui.com/)** - Primitivos UI acessíveis
- **[Lucide React](https://lucide.dev/)** - Ícones modernos

### State Management & Forms
- **[React Hook Form](https://react-hook-form.com/)** - Gerenciamento de formulários
- **[Zod](https://zod.dev/)** - Validação de schemas TypeScript
- **[TanStack Query](https://tanstack.com/query)** - Gerenciamento de estado assíncrono

### Tools & Others
- **[ESLint](https://eslint.org/)** - Linting para JavaScript/TypeScript
- **[PostCSS](https://postcss.org/)** - Processamento de CSS
- **[React Helmet Async](https://github.com/staylor/react-helmet-async)** - Gerenciamento de head/SEO

## 🚀 Instalação

### Pré-requisitos

- Node.js (versão 16.0 ou superior)
- npm, yarn ou bun

### Passo a passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/ederfp/meu_portifolio.git
   cd meu_portifolio
   ```

2. **Instale as dependências**
   ```bash
   # Com npm
   npm install
   
   # Com yarn
   yarn install
   
   # Com bun
   bun install
   ```

3. **Execute o projeto em modo de desenvolvimento**
   ```bash
   # Com npm
   npm run dev
   
   # Com yarn
   yarn dev
   
   # Com bun
   bun dev
   ```

4. **Abra o navegador**
   
   Acesse `http://localhost:5173` para ver o projeto em execução.

## 💡 Como Usar

### Scripts Disponíveis

```bash
# Executar em modo de desenvolvimento
npm run dev

# Fazer build para produção
npm run build

# Fazer build para desenvolvimento
npm run build:dev

# Executar linting
npm run lint

# Preview da build de produção
npm run preview
```

### Personalização

1. **Conteúdo**: Edite os arquivos em `src/data/` para personalizar informações do portfólio
2. **Imagens**: Substitua as imagens em `src/assets/` pelas suas próprias
3. **Cores**: Customize o tema em `tailwind.config.ts`
4. **Componentes**: Modifique os componentes em `src/components/`

## 📁 Estrutura do Projeto

```
meu_portifolio/
├── public/                 # Arquivos públicos estáticos
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── assets/            # Imagens e assets
│   ├── components/        # Componentes React reutilizáveis
│   │   ├── ui/           # Componentes UI base (shadcn/ui)
│   │   └── layout/       # Componentes de layout
│   ├── data/             # Dados estáticos (projetos, informações)
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Utilitários e configurações
│   ├── pages/            # Páginas da aplicação
│   ├── App.tsx           # Componente principal
│   └── main.tsx          # Entry point
├── index.html
├── package.json
├── tailwind.config.ts     # Configuração do Tailwind
├── tsconfig.json         # Configuração do TypeScript
└── vite.config.ts        # Configuração do Vite
```

### Páginas Principais

- **`/`** - Página inicial com apresentação
- **`/about`** - Sobre mim e experiências
- **`/projects`** - Portfolio de projetos
- **`/skills`** - Habilidades técnicas
- **`/contact`** - Formulário de contato

## 🎨 Customização

### Adicionando Novos Projetos

Edite o arquivo `src/data/projects.ts`:

```typescript
export const PROJECTS: Project[] = [
  {
    slug: "meu-projeto",
    title: "Meu Novo Projeto",
    category: "Desenvolvimento Web",
    description: "Descrição do projeto...",
    tech: ["React", "TypeScript", "Node.js"],
    image: "/path/to/image.jpg",
    repoUrl: "https://github.com/user/repo",
    liveUrl: "https://projeto-live.com"
  },
  // ... outros projetos
];
```

### Modificando Temas

O projeto usa TailwindCSS com suporte a tema escuro/claro. Customize as cores em `tailwind.config.ts`.

## 🤝 Contribuição

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

<div align="center">
  
  **⭐ Se este projeto te ajudou, deixe uma estrela!**
  
  Feito com ❤️ por [Eder](https://github.com/ederfp)

</div>
