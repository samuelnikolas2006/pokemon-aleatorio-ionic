# Pokémon Aleatório — Ionic + Angular

Aplicativo mobile desenvolvido para a **Lista de Exercícios 1 — Revisão da Segunda Avaliação de MOBILE**.

O app consulta a [PokéAPI](https://pokeapi.co/) e mostra um Pokémon sorteado aleatoriamente, com imagem, nome e peso em quilogramas. São duas telas, cada uma com seu próprio botão de busca e seus próprios dados — a Tela 2 não reaproveita o Pokémon exibido na Tela 1.

<p>
  <img src="docs/tela1-resultado.png" width="260" alt="Tela 1 com Pokémon sorteado">
  <img src="docs/tela2-resultado.png" width="260" alt="Tela 2 com outro Pokémon sorteado">
  <img src="docs/tela1-erro.png" width="260" alt="Mensagem de erro amigável">
</p>

## Demonstração online

A versão web pode ser testada em: **https://samuelnikolas2006.github.io/pokemon-aleatorio-ionic/**

## Funcionalidades

| Tela | Botão | Comportamento |
| --- | --- | --- |
| **Tela 1 — Pokémon Aleatório** | `Buscar Pokémon` | Sorteia um ID de 1 a 100, consulta a API e exibe imagem, nome e peso (kg) |
| **Tela 2 — Outro Pokémon** | `Buscar Outro Pokémon` | Faz um novo sorteio e uma nova consulta, com dados próprios e independentes |

Em ambas as telas:

- indicador de carregamento enquanto a requisição está em andamento;
- mensagem amigável de erro (com botão **Tentar novamente**) em caso de falha de conexão;
- peso convertido de hectogramas para quilogramas (`weight / 10`) e exibido com a unidade `kg`;
- nome do Pokémon com a primeira letra maiúscula;
- navegação por abas (`ion-tabs` / `ion-tab-bar`).

## Capturas de tela

| Estado inicial | Carregando | Resultado |
| --- | --- | --- |
| ![Tela 1 inicial](docs/tela1-inicial.png) | ![Carregando](docs/tela1-carregando.png) | ![Resultado](docs/tela1-resultado.png) |

As imagens estão na pasta [`docs/`](docs) e foram geradas a partir da aplicação em execução (viewport 390 × 844).

## Tecnologias

- **Ionic 9** (componentes `ion-button`, `ion-card`, `ion-img`, `ion-spinner`, `ion-tabs`, `ion-content`…)
- **Angular 22** com **NgModules** — nenhum componente standalone
- **TypeScript**, **SCSS**, **RxJS** (`Observable` + `subscribe()`)
- **HttpClient** com `provideHttpClient()` registrado no `AppModule`
- **PokéAPI** — `GET https://pokeapi.co/api/v2/pokemon/{id}`

## Estrutura do projeto

```text
src/app/
├── models/
│   └── pokemon.ts              # interface Pokemon (name, weight, sprites)
├── services/
│   ├── pokemon.service.ts      # sorteio do ID + requisição HttpClient
│   └── pokemon.service.spec.ts
├── tab1/                       # Tela 1 — Pokémon Aleatório
│   ├── tab1.page.ts|html|scss
│   ├── tab1.module.ts
│   └── tab1-routing.module.ts
├── tab2/                       # Tela 2 — Outro Pokémon
│   ├── tab2.page.ts|html|scss
│   ├── tab2.module.ts
│   └── tab2-routing.module.ts
├── tabs/                       # Navegação por abas entre as duas telas
├── app.module.ts               # IonicModule.forRoot() + provideHttpClient()
└── app-routing.module.ts
```

Cada página tem seu próprio `NgModule` com `declarations: [PaginaPage]`, carregado por _lazy loading_ na rota correspondente.

## Como executar

Pré-requisitos: **Node.js 22+** e **npm**.

```bash
npm install
npm start          # abre em http://localhost:4200
```

Outros comandos:

```bash
npm run build      # build de produção em www/
npm test           # testes unitários (Vitest)
```

Para abrir em um dispositivo móvel, basta adicionar o Capacitor ao projeto (`npx cap add android` ou `npx cap add ios`) apontando para a pasta `www`.

## Regras de negócio implementadas

| Requisito | Onde está |
| --- | --- |
| Sortear inteiro entre 1 e 100 | `PokemonService.sortearId()` |
| Consultar `https://pokeapi.co/api/v2/pokemon/{id}` | `PokemonService.buscarPorId()` |
| Exibir sprite, nome e peso | `tab1.page.html` / `tab2.page.html` |
| Converter hectogramas em kg (`weight / 10`) | `Tab1Page.buscarPokemon()` / `Tab2Page.buscarOutroPokemon()` |
| Estado de carregamento | `carregando` + `ion-spinner` |
| Tratamento de erro amigável | `catchError` no serviço + card de erro nas páginas |
| Navegação entre as duas telas | `tabs-routing.module.ts` + `tabs.page.html` |
| HttpClient / Observable / subscribe | `pokemon.service.ts` e páginas |

## Testes

O projeto possui 12 testes unitários cobrindo o serviço (sorteio no intervalo, URL chamada, mensagem de erro) e as duas páginas (estado inicial e texto dos botões):

```bash
npm test
# Test Files  5 passed (5)
#      Tests  12 passed (12)
```

## Autor

Desenvolvido por [@samuelnikolas2006](https://github.com/samuelnikolas2006) para a disciplina de MOBILE.
