# Liza 

Liza é uma aplicação fullstack de chat com Inteligência Artificial, construída com TypeScript, React e Fastify. Ela foi projetada para ser uma assistente virtual especialista, com foco inicial no setor de seguros, mas com uma arquitetura flexível para se adaptar a outros domínios.

[![Homepage](./docs/homepage.png)](https://youtu.be/sHy5lhEVqc0)

[Vídeo de apresentação da interface](https://youtu.be/sHy5lhEVqc0) (Recomendo)

## Índice

- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Começando](#começando)
  - [Pré-requisitos](#pré-requisitos)
  - [Configuração e Execução](#configuração-e-execução)
  - [Comandos Úteis](#comandos-úteis)
- [Formato das Entidades e Interações](#formato-das-entidades-e-interações)
- [Estratégias e Conceitos de Arquitetura](#estratégias-e-conceitos-de-arquitetura)
  - [Backend: Schemas como Controllers no Fastify](#backend-schemas-como-controllers-no-fastify)
  - [Frontend: Geração de Código com Zod e Orval](#frontend-geração-de-código-com-zod-e-orval)
  - [Segurança: Armazenamento de Tokens](#segurança-armazenamento-de-tokens)
  - [Estratégia de Commits: GitHub Flow](#estratégia-de-commits-github-flow)
  - [Flexibilidade de Modelos de IA](#flexibilidade-de-modelos-de-ia)
  - [Limite de Caracteres](#limite-de-caracteres)
- [Melhorias Futuras](#melhorias-futuras)
- [Licença](#licença)

## Tecnologias Utilizadas

A aplicação é um monorepo gerenciado com `npm workspaces`, dividido em `backend` e `frontend`.

**Backend:**
- **Framework:** [Fastify](https://www.fastify.io/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Banco de Dados** PostgreSQL
- **Validação:** [Zod](https://zod.dev/)
- **Autenticação:** JWT (Access Token + Refresh Token)
- **Documentação da API:** OpenAPI (Swagger) gerado automaticamente a partir dos schemas Zod.

**Frontend:**
- **Framework:** [React](https://react.dev/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **State Management & Cache:** [TanStack Query](https://tanstack.com/query/)
- **Geração de Client API:** [Orval](https://orval.dev/)
- **Formulários:** [Zod](https://zod.dev/) + [react-hook-form](https://react-hook-form.com/)

## Começando

Siga estas instruções para obter uma cópia do projeto em execução na sua máquina local para desenvolvimento e teste.

### Pré-requisitos

- Node.js (v20 ou superior; v22.18.0 recomendada)
- npm (v10 ou superior)
- Docker & Docker compose

### Configuração e Execução

1.  **Clone o repositório:**
    ````bash
    git clone https://github.com/GabrielMarquesGithub/teste-iagiliza-fullstack.git
    cd teste-iagiliza-fullstack
    ````

2.  **Instale as dependências** na raiz do projeto:
    ````bash
    npm install
    ````

3.  **Configure as Variáveis de Ambiente:**
    Copie os arquivos de exemplo para criar seus arquivos `.env` locais.
    ````bash
    cp backend/.env.example backend/.env
    cp frontend/.env.example frontend/.env
    ````
    Agora, preencha as variáveis nos arquivos `backend/.env` e `frontend/.env`.

    > **⚠️ Atenção à Consistência de Domínio**
    >
    > Por razões de segurança (CORS) e para o correto funcionamento do cookie `HttpOnly` do Refresh Token, os domínios devem ser consistentes. **NÃO MISTURE `localhost` e `127.0.0.1`**.
    
    > **⚠️ Atenção à Obrigatoriedade**
    >
    > **TODAS** as variáveis são necessárias para a execução da aplicação, sendo `GEMINI_API_KEY` a única opcional. Caso ela não seja fornecida, a aplicação não irá oferecer a interação com a LLM do Google.

    Variáveis em destaque
    
    - `backend/.env`:
        - `APP_URL`: Endereço do frontend (ex: `http://localhost:3000`).
        - `GEMINI_API_KEY`: (Opcional) Sua chave de API do Google Gemini.
    - `frontend/.env`:
        - `VITE_SERVER_URL`: Endereço do backend (ex: `http://localhost:3333`).

4.  **Inicie o Banco de Dados com Docker:**
    Este comando irá subir o container do PostgreSQL.
    ````bash
    npm run -w backend services:up
    ````
    Você pode verificar se o container `liza-container-database` está rodando com `docker ps`.

5.  **Execute as Migrations:**
    Com o banco de dados no ar, aplique o schema do banco.
    ````bash
    npm run -w backend migration:run
    ````

6.  **Gere o Cliente Prisma:**
    ````bash
    npm run -w backend db:client
    ````

7.  **Gere o Cliente da API (Orval):**
    Este comando gera os hooks do TanStack Query para o frontend com base na especificação OpenAPI do backend.
    ````bash
    npm run gen:api
    ````

8.  **Construa e Inicie a Aplicação:**
    ````bash
    npm run build
    npm run start
    ````
    A aplicação estará disponível nos endereços que você configurou nos arquivos `.env`.

### Comandos Úteis

-   **Gerar documentação OpenAPI:**
    Cria o arquivo `docs/liza-dev-api.json`.
    ````bash
    npm run build:docs
    ````
-   **Parar o container do banco de dados:**
    ````bash
    npm run -w backend services:stop
    ````

## Formato das Entidades e Interações

Resumo conciso das principais entidades e do fluxo de interação entre elas.

Entidades principais:
- User: id, name, email, password, createdAt, updatedAt.
- RefreshToken: id, token, expiresAt, userId.
- Chat: id, title, lastMessageAt, createdAt, updatedAt, userId.
- Message: id, content, createdAt, chatId, role (USER | AI).

Relações:
- Um User possui vários Chats e RefreshTokens.
- Um Chat pertence a um User e possui várias Messages.
- Uma Message pertence a um Chat.

## Estratégias e Conceitos de Arquitetura

Diversas decisões foram tomadas para garantir a qualidade, segurança e manutenibilidade do código.

### Backend: Schemas como Controllers no Fastify

No Fastify, a validação de entrada e a serialização de saída são tratadas de forma declarativa através de schemas. Neste projeto, utilizamos `zod` com `fastify-type-provider-zod` para definir schemas para o corpo (`body`), parâmetros (`params`), e respostas (`response`) de cada rota.

Essa abordagem elimina a necessidade de uma camada de `Controller` tradicional. A lógica de negócio é executada diretamente no handler da rota, que só é invocado se os dados de entrada passarem na validação do schema. Isso resulta em um código mais enxuto, seguro e com uma única fonte de verdade para a estrutura dos dados de uma rota.

### Frontend: Geração de Código com Zod e Orval

Para garantir a consistência e a segurança de tipos entre o backend e o frontend, adotamos uma estratégia de geração de código:
1.  Os schemas `Zod` no backend são usados para gerar automaticamente uma especificação **OpenAPI** ([`docs/liza-dev-api.json`](docs/liza-dev-api.json)) através do plugin de Swagger do Fastify.
2.  No frontend, a ferramenta **Orval** consome essa especificação OpenAPI para gerar hooks do `TanStack Query` e tipos TypeScript correspondentes.

Este fluxo de trabalho automatizado garante que qualquer mudança na API do backend seja imediatamente refletida no frontend, prevenindo erros de integração e garantindo uma comunicação de dados 100% type-safe, e ganho de velocidade no desenvolvimento. Sendo essa a principal estratégia do projeto.

### Segurança: Armazenamento de Tokens

Para a autenticação, foi empregada uma estratégia que aumenta a segurança contra ataques de Cross-Site Scripting (XSS):
-   **Access Token (JWT):** É de curta duração e armazenado apenas em memória no frontend. Ele não é acessível por scripts maliciosos.
-   **Refresh Token:** É de longa duração e armazenado em um **cookie `HttpOnly` e `Secure`**. Isso impede que o JavaScript do lado do cliente acesse o token, que é usado exclusivamente para solicitar novos Access Tokens de forma segura.

### Estratégia de Commits: GitHub Flow

Em detrimento de estratégias mais modernas como *Trunk-Based Development* (commits diretos na `main`), optou-se pelo **GitHub Flow**. A razão principal foi a ausência de um pipeline de CI/CD robusto e automatizado. Dado o escopo e o tempo do projeto, a implementação de uma suíte de testes completa (mesmo com a pirâmide de testes invertida) representaria um custo elevado. O GitHub Flow oferece um meio-termo pragmático, garantindo a revisão de código através de Pull Requests antes da integração à branch principal.

### Flexibilidade de Modelos de IA

Como prova de conceito, foi implementada a funcionalidade que permite ao usuário escolher qual modelo de IA (`Liza` ou `Gemini`) utilizar a cada mensagem enviada. Embora demonstre a flexibilidade da arquitetura do provedor de LLM no backend, acho que, para uma experiência de usuário mais coesa e conversas com contexto consistente, seria vantajoso manter o mesmo modelo de IA por chat.

### Limite de Caracteres

Foi definido um limite de **1000 caracteres** para as mensagens enviadas pelos usuários, tanto no frontend quanto no backend ([`backend/src/modules/chats/chats.schema.ts`](backend/src/modules/chats/chats.schema.ts)). Este valor é facilmente configurável e pode ser ajustado conforme a necessidade.

## Melhorias Futuras

Este projeto possui uma base sólida, mas há várias oportunidades para evolução e escalabilidade:

-   **Paginação de Mensagens:** Implementar paginação nas conversas para carregar mensagens sob demanda, melhorando a performance em chats longos.
-   **Streaming de Respostas:** Utilizar streams de dados para exibir a resposta da IA palavra por palavra, como no ChatGPT, melhorando a percepção de velocidade.
-   **Bloqueio de Processamento com Redis:** Usar o Redis para implementar um sistema de lock que impeça o processamento de múltiplas mensagens para o mesmo chat simultaneamente, evitando race conditions.
-   **Containerização com Docker:** Criar um `Dockerfile` para o backend, facilitando o deploy e a consistência entre ambientes. O frontend pode ser facilmente implantado em plataformas como Vercel ou Netlify.
-   **Injeção de Dependência Automatizada:** Com o crescimento do projeto, adotar um container de DI como `@fastify/awilix` para gerenciar as dependências de serviços de forma mais robusta.
-   **Sessão Deslizante (Sliding Sessions):** Implementar a renovação automática do refresh token para criar uma experiência de "login eterno" para o usuário.
-   **Consistência de UI/UX:** Padronizar espaçamentos e adicionar transições/animações para tornar a interface mais fluida e evitar mudanças abruptas.
-   **Schemas Compartilhados:** Criar um pacote/workspace dedicado para os schemas Zod, compartilhando-os entre o frontend e o backend para uma fonte de verdade única.
-   **Melhorar SEO:** Empregar um framework como Next.js ou Remix no frontend poderia melhorar a indexação por motores de busca (SEO).
-   **Deleção em Massa:** Implementar no frontend a funcionalidade do botão "Apagar todas as conversas", cuja API já existe no backend.

## Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.
