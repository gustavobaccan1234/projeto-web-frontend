# DevPulse Academy — Projeto de Programação Web Front-End

Aplicação web responsiva desenvolvida para a disciplina de **Programação Web Front-End**, composta por páginas institucionais, formulário de cadastro com redirecionamento para login, currículo acessível pelo rodapé e um painel administrativo (`admin.html`) com persistência local via **DOM** e **Web Storage (Local Storage)**.

## Demonstração (GitHub Pages)

- **Site publicado:** `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/` *(substitua pelo seu link após ativar o GitHub Pages)*

## Funcionalidades Implementadas

### Etapa 1 — HTML5 e CSS3
- **Página Principal (`index.html`):** estrutura semântica (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), menu de navegação, seção hero, vitrine de 3 cursos com imagens, seção de diferenciais com ícones, paleta com mais de 3 cores, 2 fontes externas (`Poppins` e `Inter`) e link para o currículo no rodapé.
- **Página de Cadastro (`pages/cadastro.html`):** formulário semântico com 6 campos (nome completo, e-mail, telefone, data de nascimento, área de interesse e senha) e botão de envio que direciona para a página de login (`pages/login.html`).
- **Página de Login (`pages/login.html`):** tela de acesso seguindo o mesmo padrão visual da aplicação.
- **Página de Currículo (`pages/curriculo.html`):** página vinculada ao rodapé da página principal.

### Etapa 2 — JavaScript (DOM e Web Storage)
- **Painel Admin (`pages/admin.html` + `js/admin.js`):**
  - Cadastro de usuários (nome e e-mail) exibidos em uma lista não ordenada (`<ul>`) logo abaixo do formulário, exibindo data/hora de envio e os dois campos cadastrados.
  - Armazenamento em chave única no `localStorage` (`devpulse_usuarios`) utilizando objeto JSON (`{ "usuarios": [...] }`).
  - Limpeza dos campos do formulário.
  - Exclusão individual de um item da lista e do `localStorage`.
  - Exclusão de todos os itens da lista e do `localStorage`.
  - Pesquisa dinâmica por nome, e-mail ou ambos.

## Estrutura do Projeto

```text
projeto-web-devpulse/
├── index.html
├── README.md
├── CONTEXTO_PROJETO.md
├── Roteiro_Projeto_Website.docx
├── css/
│   └── style.css
├── img/
│   ├── curso-dados.svg
│   ├── curso-uiux.svg
│   ├── curso-web.svg
│   ├── hero-dev.svg
│   ├── icon-certificado.svg
│   ├── icon-comunidade.svg
│   ├── icon-vitalicio.svg
│   └── logo.svg
├── js/
│   └── admin.js
└── pages/
    ├── admin.html
    ├── cadastro.html
    ├── curriculo.html
    └── login.html
```

## Tecnologias Utilizadas

- HTML5 (tags semânticas)
- CSS3 (Flexbox, CSS Grid, variáveis CSS e Media Queries)
- JavaScript Vanilla (APIs nativas DOM e Web Storage)
- Google Fonts (`Poppins` e `Inter`)

## Como Executar Localmente

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` diretamente em um navegador moderno (ou utilize a extensão *Live Server* no Visual Studio Code).

## Integrantes

- **Gustavo Baccan** *(adicione os demais integrantes da equipe, se houver)*
