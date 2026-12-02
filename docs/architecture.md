# Arquitetura da Igreja United

## Organização e responsabilidade

O projeto usa Next.js App Router, React, TypeScript estrito, Tailwind CSS 4 e as primitivas shadcn já instaladas. A arquitetura segue funcionalidades e MVVM pragmático: uma camada só existe quando possui trabalho próprio.

```text
src/
├── app/
│   ├── (public)/
│   │   ├── (site)/
│   │   │   ├── (home)/
│   │   │   ├── sobre-nos/
│   │   │   ├── unidades/
│   │   │   ├── ugroups/
│   │   │   ├── escolas/
│   │   │   ├── voluntariado/
│   │   │   └── eventos/
│   │   └── (auth)/
│   │       ├── login/
│   │       └── recuperar-senha/
│   ├── (private)/
│   │   ├── components/
│   │   ├── dashboard/
│   │   └── layout.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/                 # Composições visuais reutilizáveis e ui/
├── shared/
│   ├── auth/                   # Shell, campos e validação dos dois fluxos
│   └── campuses/               # Seleção, persistência, dados e programação
├── hooks/use-motion-preference.ts
├── constants/church.ts
└── lib/utils.ts
```

Dentro de uma página, `page.tsx` expõe a rota, `view/` compõe a tela e `components/` contém suas seções. `hooks/`, `styles/`, dados e tipos locais existem apenas quando necessários. Excluir uma página não pode quebrar a implementação de outra. Referências de navegação às rotas podem exigir atualização.

Um hook descreve uma interação concreta, como `useLoginForm` ou `useAgendaFilters`. Funções puras continuam funções; dados estáticos podem ser consumidos diretamente. O dashboard, por exemplo, armazena as referências aos ícones nos próprios dados, sem conversão por ViewModel.

## O que compartilhar

- `components/`: elementos visuais compartilhados, como SiteHeader, SiteFooter, PageHero, DetailDialog, curvas e colagens editoriais.
- `components/ui/`: primitivas shadcn. Preservar suas APIs compostas e não fragmentar os arquivos gerados por contagem de linhas.
- `shared/<domínio>/`: funcionalidades com componentes, estado e regras utilizadas por páginas independentes. Cada módulo guarda seus próprios recursos e expõe somente os exports necessários.
- `hooks/`: comportamento de React utilizado em domínios independentes, como preferência de movimento.
- `lib/`: infraestrutura de baixo nível; atualmente a composição de classes `cn`.

Não criar uma pasta para atender um diagrama. Não criar `services`, `repositories`, `api`, providers ou hooks que apenas encaminham uma chamada. Uma API local só passa a existir quando há comunicação externa real.

## Módulos compartilhados

`shared/campuses/index.ts` expõe as composições visuais e `useCampus`. `shared/campuses/model.ts` expõe funções puras, dados e os tipos públicos necessários. `shared/campuses/server.ts` expõe `CampusPage`, que lê os parâmetros e o cookie no servidor. Não reexportar `next/headers` em um barrel consumido pelo cliente.

Os filtros, datas por fuso, status das fontes, endereços em confirmação e vínculos dos campi ficam em `shared/campuses/model/`. Não alterar esses dados como efeito colateral de uma refatoração. A prioridade de seleção continua parâmetro `campus`, cookie e campus padrão. Cookie, sessionStorage, popstate e links preservam o comportamento existente.

`shared/auth/` reúne o shell, a animação, os campos e a validação usados por login e recuperação. A submissão específica permanece no hook da página. O login continua demonstrativo e a recuperação informa indisponibilidade: não há provedor de autenticação, autorização no servidor ou endpoint de recuperação implementado nesta base. O grupo `(private)` organiza rotas; não constitui uma proteção de acesso.

## Dependências e fronteiras React

```text
Página → módulo shared → componente global → infraestrutura
```

Páginas não importam implementações de outras páginas. Componentes globais não importam páginas ou módulos shared. Módulos shared não importam páginas. Evitar ciclos e barrels que exponham internals sem consumidor.

Usar Server Components por padrão. O layout privado compõe um `PrivateShell` interativo, mantendo a entrada da rota no servidor. Estado de formulário, filtros, menus e carrosséis permanece junto de quem o utiliza. Valores derivados simples são calculados na renderização. Listeners, observers e animações precisam de limpeza.

Cada arquivo autoral contém um componente principal. Dividir componentes por responsabilidades reais, sem fragmentar títulos, ícones e wrappers triviais. Arquivos próximos de 200–250 linhas merecem revisão; coesão vale mais que um limite artificial.

## Estilos e identidade visual

As páginas públicas e o módulo de campus usam composições estáticas de Tailwind em `styles/*.styles.ts` e no módulo proprietário. Essas constantes agrupam geometria e variantes extensas sem criar uma camada de execução ou um mecanismo paralelo de CSS. Imports locais são preferidos dentro da própria funcionalidade.

Os marcadores editoriais de `className` continuam disponíveis para parallax, seletores contextuais e inspeção. Não removê-los sem verificar seus consumidores JavaScript e estilos ancestrais. Variantes responsivas preservam os breakpoints e valores aprovados; variantes de estado precisam continuar condicionadas ao respectivo estado.

As variantes `united-*` em `globals.css` mantêm os limites inclusivos originais e a ordem das sobreposições de tablet, mobile e telas estreitas. Não substituir esses limites sem verificar as referências aprovadas em todas as larguras afetadas.

`app/globals.css` mantém Tailwind, tokens, estilos-base, composições globais em uso, keyframes e geometria do documento. `components/editorial/editorial.css` é a infraestrutura compartilhada do Design System editorial existente. Não colocar estilos exclusivos de páginas nesses arquivos. Não criar CSS Modules, styled-components ou novos arquivos CSS de páginas/componentes.

A detecção de classes do Tailwind é restrita a `src/`, pois relatórios e snapshots de validação podem conter classes serializadas com escapes. Classes precisam aparecer integralmente no código-fonte; evitar concatenação de fragmentos de utilities.

Preservar tipografia, cores, espaçamentos, imagens, animações, matemática do parallax e SVGs de identidade. Usar Lucide para ícones comuns e manter logotipos, máscaras e curvas próprios.

## Verificação e manutenção

```bash
npm run lint
npm run typecheck
npm run check:architecture
npm test
npm run build
```

`lint` e `typecheck` usam `tsc --noEmit`, conforme a configuração existente; não há ESLint instalado. Os testes usam o runner nativo do Node e compilam somente o modelo puro em `tmp/`, sem dependências adicionais.

O verificador arquitetural considera entradas nativas do Next.js, imports estáticos/dinâmicos e reexports. Ele detecta dependências entre páginas, inversões de dependência, ciclos, ViewModels artificiais, componentes autorais múltiplos e fontes sem consumidor nas rotas. Antes de excluir um arquivo apontado, verificar também configurações, consumidores externos e referências por strings. Novas convenções do framework podem exigir ampliar as entradas reconhecidas pelo script.

Para alterações de estilos, comparar screenshots e medidas em 320, 390, 768, 1280 e 1920 px e testar os fluxos afetados. Esperar fontes e imagens e fixar a posição do scroll para evitar comparações incorretas. Não enfraquecer o TypeScript ou inventar medições de performance/acessibilidade para concluir uma validação.
