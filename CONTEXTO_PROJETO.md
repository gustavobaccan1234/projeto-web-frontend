# CONTEXTO DO PROJETO — DevPulse Academy

Documentação técnica gerada a partir da análise direta dos arquivos do projeto `projeto-web-devpulse/`.

---

## 1. Inventário do Projeto

Estrutura real de diretórios e arquivos identificados:

```text
projeto-web-devpulse/
├── index.html
├── README.md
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

**Resumo de recursos identificados:**
- **HTML:** 5 arquivos (`index.html`, `pages/cadastro.html`, `pages/login.html`, `pages/admin.html`, `pages/curriculo.html`).
- **CSS:** 1 arquivo (`css/style.css`).
- **JavaScript:** 1 arquivo (`js/admin.js`).
- **Imagens e Ícones:** 8 arquivos vetoriais `.svg` em `img/`.
- **Documentação:** `README.md` e `Roteiro_Projeto_Website.docx`.
- **Arquivos JSON, configurações de build ou backend:** não existem no projeto.

---

## 2. Finalidade do Projeto

- **Identificado diretamente nos arquivos:** Aplicação web front-end para uma plataforma fictícia de cursos de tecnologia chamada **DevPulse Academy**, desenvolvida como projeto prático da disciplina de Programação Web Front-End (evidência nos textos do `<title>`, cabeçalhos, rodapés e `README.md`).
- **Evidências no código:**
  - Apresentação de três cursos em `index.html` (*Desenvolvimento Web Full Stack*, *Engenharia de Dados com Python* e *UI/UX Design Moderno*).
  - Fluxo de cadastro (`pages/cadastro.html`) direcionando para login (`pages/login.html`).
  - Painel administrativo (`pages/admin.html` + `js/admin.js`) com cadastro, listagem, pesquisa e exclusão de usuários usando `localStorage`.
  - Página de currículo (`pages/curriculo.html`) vinculada no rodapé.

---

## 3. Visão Geral do Sistema

O usuário navega entre páginas estáticas estilizadas por uma única folha CSS (`css/style.css`). Na página inicial, visualiza os cursos e diferenciais; na página de cadastro, preenche um formulário que redireciona para o login; no painel `Admin`, pode cadastrar, pesquisar e excluir usuários com persistência no navegador.

```text
Usuário
  ↓
index.html (Navegação principal)
  ├── pages/cadastro.html ──(submit GET)──► pages/login.html ──(submit GET)──► index.html
  ├── pages/curriculo.html (Currículo estático)
  └── pages/admin.html ◄──► js/admin.js ◄──► localStorage ("devpulse_usuarios")
```

---

## 4. Estrutura e Responsabilidade dos Arquivos

| Arquivo | Responsabilidade | Relações |
| :--- | :--- | :--- |
| `index.html` | Página inicial com hero, 3 cursos, 3 diferenciais e rodapé com currículo. | Usa `css/style.css`, imagens em `img/`, links para `pages/*.html`. |
| `pages/cadastro.html` | Formulário de cadastro com 6 campos. | Usa `../css/style.css`, `../img/logo.svg`, envia via GET para `login.html`. |
| `pages/login.html` | Formulário simples de login (e-mail e senha). | Usa `../css/style.css`, `../img/logo.svg`, envia via GET para `../index.html`. |
| `pages/admin.html` | Interface do painel administrativo de usuários. | Usa `../css/style.css`, `../img/logo.svg` e carrega `../js/admin.js`. |
| `pages/curriculo.html` | Página de apresentação de currículo. | Usa `../css/style.css`, `../img/logo.svg`, linkada nos rodapés. |
| `css/style.css` | Estilização global, layout responsivo e componentes de todas as páginas. | Referenciado por todos os 5 arquivos HTML. |
| `js/admin.js` | Regras de cadastro, listagem, pesquisa, limpeza e exclusão no `localStorage`. | Executado exclusivamente em `pages/admin.html`. |
| `img/*.svg` | Logotipo, ilustrações dos cursos/hero e ícones de benefícios. | Referenciados via `<img>` nos arquivos HTML. |

---

## 5. HTML

- **Tags semânticas utilizadas:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<fieldset>`, `<legend>`, `<footer>`.
- **Consistência estrutural:** Todas as páginas compartilham o mesmo cabeçalho (`.site-header`), menu de navegação (`.nav-list`) e rodapé (`.site-footer`).
- **Formulários:**
  - `pages/cadastro.html`: 6 campos (`#nome`, `#email`, `#telefone`, `#nascimento`, `#area`, `#senha`) com validação nativa (`required`, `type="email"`, `minlength="6"`).
  - `pages/login.html`: 2 campos (`#login-email`, `#login-senha`).
  - `pages/admin.html`: formulário `#form-admin` com `#admin-nome` e `#admin-email`, além dos controles `#btn-cadastrar`, `#btn-limpar`, `#campo-pesquisa`, `#tipo-pesquisa`, `#btn-limpar-pesquisa`, `#btn-excluir-todos`, `#contador-usuarios`, `#feedback-msg` e `<ul id="lista-usuarios">` manipulados por `js/admin.js`.

---

## 6. CSS

- **Organização:** Arquivo único `css/style.css` dividido em variáveis `:root`, reset básico, layout estrutural, componentes reutilizáveis (botões, cards, formulários, lista admin, currículo) e media queries.
- **Identidade visual identificada:**
  - **Cores principais:** `#4f46e5` (primária), `#0f172a` (secundária), `#10b981` (destaque), `#dc2626` (perigo/exclusão), `#f8fafc` (fundo), `#ffffff` (superfície).
  - **Fontes:** `'Poppins'` para títulos e `'Inter'` para corpo de texto (carregadas via Google Fonts).
- **Layout e responsividade:** Uso combinado de **Flexbox** (cabeçalho, ações, itens de lista, rodapé) e **CSS Grid** (hero, grade de cursos e grade de benefícios), com breakpoints em `900px` e `640px`.

---

## 7. JavaScript (`js/admin.js`)

- **Constante principal:** `STORAGE_KEY = 'devpulse_usuarios'`.
- **Funções identificadas:**
  - `carregarDados()`: lê e faz `JSON.parse` da chave `devpulse_usuarios`; retorna `{ usuarios: [] }` se vazia ou inválida.
  - `salvarDados(dados)`: serializa o objeto JSON com `JSON.stringify` e salva em `localStorage`.
  - `obterDataAtualFormatada()`: retorna data e hora atual em `pt-BR`.
  - `exibirFeedback(texto)`: atualiza `#feedback-msg`.
  - `limparCamposFormulario()`: esvazia `#admin-nome` e `#admin-email` e move o foco para o nome.
  - `cadastrarUsuario(evento)`: intercepta `submit`, valida campos não vazios, gera registro com `id: Date.now()`, `dataEnvio`, `nome` e `email`, salva no `localStorage`, limpa o formulário e re-renderiza a lista.
  - `excluirUsuario(idUsuario)`: filtra o array removendo o item pelo `id`, salva e re-renderiza.
  - `excluirTodosUsuarios()`: remove a chave `devpulse_usuarios` do `localStorage` e re-renderiza.
  - `pesquisarUsuarios(usuarios)`: filtra por substring case-insensitive em `nome`, `email` ou ambos.
  - `renderizarLista()`: reconstrói os elementos `<li>` dentro de `#lista-usuarios` usando `document.createElement` e atualiza `#contador-usuarios`.

---

## 8. Fluxo dos Dados

```text
Entrada do usuário (nome e e-mail em pages/admin.html)
        ↓
Evento submit em #form-admin (js/admin.js)
        ↓
Validação de preenchimento (HTML5 required + trim em JS)
        ↓
Criação do objeto { id, dataEnvio, nome, email }
        ↓
Leitura/Atualização do objeto JSON { "usuarios": [...] }
        ↓
Persistência no localStorage (chave "devpulse_usuarios")
        ↓
Filtragem opcional (pesquisarUsuarios) + Renderização no DOM (#lista-usuarios)
```

Nos formulários de `cadastro.html` e `login.html`, não há persistência nem envio a servidor; ocorre apenas navegação via `method="get"`.

---

## 9. Dependências e Tecnologias

- **HTML5**, **CSS3** e **JavaScript ES5/ES6 (Vanilla)**.
- **APIs do navegador:** DOM API e Web Storage API (`localStorage`).
- **CDN externa:** Google Fonts (`https://fonts.googleapis.com`) para `Inter` e `Poppins`.
- **Bibliotecas JS ou frameworks CSS:** não existem no projeto.

---

## 10. Armazenamento e Persistência

- **Mecanismo utilizado:** `localStorage` (Web Storage API).
- **Chave única:** `devpulse_usuarios`.
- **Formato armazenado:** Objeto JSON contendo a propriedade `usuarios` (array de objetos com `id`, `dataEnvio`, `nome`, `email`).
- **Outros mecanismos (cookies, IndexedDB, banco de dados, APIs externas):** não existem.

---

## 11. Interação entre Componentes

```text
HTML (index.html, pages/*.html)
 ├── CSS (css/style.css)
 ├── Google Fonts (CDN)
 ├── Imagens SVG (img/*.svg)
 └── JavaScript (js/admin.js — apenas em pages/admin.html)
       └── localStorage ("devpulse_usuarios")
```

---

## 12. Funcionalidades Identificadas

1. **Vitrine institucional de cursos e diferenciais** (`index.html`, `css/style.css`, `img/*.svg`).
2. **Formulário de cadastro com redirecionamento para login** (`pages/cadastro.html` → `pages/login.html`).
3. **Tela de login com redirecionamento para início** (`pages/login.html` → `index.html`).
4. **Exibição de currículo via link no rodapé** (`pages/curriculo.html`).
5. **Cadastro de usuários com data de envio em lista `<ul>` e `localStorage`** (`pages/admin.html`, `js/admin.js`).
6. **Limpeza de campos do formulário** (`pages/admin.html`, `js/admin.js`).
7. **Exclusão individual de usuário** (`pages/admin.html`, `js/admin.js`).
8. **Exclusão total de usuários** (`pages/admin.html`, `js/admin.js`).
9. **Pesquisa/filtragem dinâmica por nome, e-mail ou ambos** (`pages/admin.html`, `js/admin.js`).

---

## 13. Regras de Negócio

- **Campos obrigatórios:** Todos os formulários exigem preenchimento dos campos via atributo `required`; `admin.js` também rejeita valores vazios após `.trim()`.
- **Tamanho mínimo de senha:** `pages/cadastro.html` exige mínimo de 6 caracteres (`minlength="6"`).
- **Identificação de registros no Admin:** Cada usuário recebe `id` baseado em `Date.now()` e timestamp formatado em `pt-BR`.
- **Pesquisa:** Case-insensitive por correspondência parcial (`includes`), podendo restringir-se a `nome`, `email` ou `todos`.
- **Estado vazio:** Quando não há registros (ou resultados de pesquisa), um `<li>` informativo é exibido na lista.

---

## 14. Telas e Interfaces

- `index.html`: Página inicial (hero, 3 cursos, 3 benefícios, rodapé com currículo).
- `pages/cadastro.html`: Formulário de cadastro (6 campos) com envio para `login.html`.
- `pages/login.html`: Formulário de login (2 campos) com envio para `index.html`.
- `pages/admin.html`: Formulário de cadastro administrativo, barra de pesquisa e lista dinâmica de usuários.
- `pages/curriculo.html`: Página de currículo do desenvolvedor.

---

## 15. Arquitetura Identificada

Arquitetura estática puramente client-side:

```text
HTML5 + CSS3 + JavaScript (DOM + Local Storage)
```

Não há backend, servidor de aplicação ou banco de dados externo.

---

## 16. Pontos Importantes para Manutenção

- **Ponto de entrada:** `index.html`.
- **Estilo centralizado:** `css/style.css` controla todas as 5 páginas; alterações de classe impactam toda a aplicação.
- **Lógica administrativa:** Concentrada em `js/admin.js`; depende estritamente dos IDs HTML definidos em `pages/admin.html` (`#form-admin`, `#admin-nome`, `#admin-email`, `#btn-limpar`, `#btn-excluir-todos`, `#campo-pesquisa`, `#tipo-pesquisa`, `#btn-limpar-pesquisa`, `#lista-usuarios`, `#contador-usuarios`, `#feedback-msg`).
- **Caminhos relativos:** Os arquivos dentro de `pages/` referenciam recursos da raiz usando `../`. Mover arquivos exige atualizar esses caminhos.

---

## 17. Limitações da Documentação

- Não há backend ou sistema real de autenticação: os formulários de `cadastro.html` e `login.html` apenas redirecionam entre páginas estáticas sem autenticar credenciais.
- Não foi possível determinar URL final de hospedagem no GitHub Pages nem eventual lista completa de integrantes além do nome presente em `pages/curriculo.html` e `README.md`.

---

## 18. Conclusão

O projeto **DevPulse Academy** é uma aplicação web front-end estática estruturada em HTML5 semântico, CSS3 responsivo e JavaScript puro (DOM e Web Storage). Ele integra páginas institucionais, fluxo de cadastro/login, página de currículo no rodapé e um painel administrativo completo (`pages/admin.html` + `js/admin.js`) capaz de cadastrar, listar, pesquisar e excluir usuários em uma chave única JSON no `localStorage`.
