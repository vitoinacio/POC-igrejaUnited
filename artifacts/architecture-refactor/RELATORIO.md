# Refatoração arquitetural — Igreja United

Concluída em 2026-12-02, com execução solo do role Fullstack. A implementação preserva as dez URLs existentes, os parâmetros, os dados institucionais e os comportamentos demonstrativos. Não houve atualização de stack ou criação de APIs/funcionalidades.

## 1. Estrutura final

```text
src/
├── app/
│   ├── (public)/
│   │   ├── (site)/ → (home), sobre-nos, unidades, ugroups, escolas, voluntariado, eventos
│   │   └── (auth)/ → login, recuperar-senha
│   ├── (private)/ → components, dashboard, layout.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/ → domínios visuais reutilizáveis e ui/
├── shared/
│   ├── campuses/ → components, hooks, model, styles.ts; index.ts/model.ts/server.ts
│   └── auth/ → components, hooks, estilos e index.ts
├── hooks/use-motion-preference.ts
├── constants/church.ts
└── lib/utils.ts
```

Páginas mantêm suas próprias views, componentes, hooks, dados e composições Tailwind. A árvore completa e as regras de dependência estão em [docs/architecture.md](../../docs/architecture.md). Foram removidas 18 pastas vazias.

## 2. Diagnóstico

- Campus estava dividido entre components/campuses e services/campuses, embora estado, dados e consultas pertencessem ao mesmo domínio.
- Autenticação era compartilhada por dois fluxos, mas seu ecossistema estava entre componentes globais e pastas de ViewModels.
- A navegação administrativa estava global, apesar de ser exclusiva da infraestrutura privada.
- O dashboard convertia nomes de ícones por um ViewModel e um contrato dedicado desnecessários; referências tipadas diretas aos componentes resolvem a mesma necessidade.
- Foram identificados 19 arquivos-fonte sem consumidor alcançável, dois ícones exclusivos desse código e uma dependência direta de Accordion sem uso.
- Havia 11 CSS, incluindo sete de páginas, campus, continuidade e infraestrutura global/editorial. Os estilos tinham sobreposições responsivas cuja ordem precisava ser preservada na migração.
- A auditoria inicial não encontrou imports de implementações entre páginas. Os componentes autorais ativos já estavam abaixo de 250 linhas; agenda e carrossel foram separados por responsabilidade, não por limite artificial.
- Lint/typecheck iniciais passaram. O primeiro build no sandbox compilou e foi bloqueado por spawn EPERM; a execução autorizada fora do sandbox passou.

## 3. Responsabilidades reorganizadas

| Antes | Depois | Motivo |
| --- | --- | --- |
| components/campuses + services/campuses | shared/campuses | Um proprietário para seleção, persistência, consultas e programação. |
| components/auth | shared/auth | Shell, animação, campos e validação usados por login e recuperação. |
| components/private-navigation | app/(private)/components | A infraestrutura privada é a única consumidora. |
| use-login-viewmodel | login/hooks/use-login-form | Nome e localização descrevem o formulário real. |
| use-recovery-viewmodel | recuperar-senha/hooks/use-recovery-form | Mesmo comportamento de validação e indisponibilidade. |
| use-site-header-viewmodel | site-header/hooks/use-site-navigation | Estado de navegação e scroll do cabeçalho. |
| Estado/URL em AgendaResults | eventos/hooks/use-agenda-filters | Reset de filtros, seleção de campus e popstate separados da composição. |
| Gestos/seleção em SeriesCarousel | campuses/hooks/use-series-navigation | Interação de séries separada do markup. |
| Preferência de movimento em editorial | hooks/use-motion-preference | Usada por site e autenticação, que são domínios independentes. |

O layout privado volta a ser Server Component e compõe o PrivateShell interativo. A entrada server.ts de campus mantém next/headers fora do barrel do cliente. Datas de eventos são estreitadas para string pelo próprio filtro, removendo assertions de apresentação.

## 4. Componentes globais

As composições que já eram usadas por páginas independentes permanecem em components: SiteHeader, SiteFooter, SiteBrand, PageHero, DetailDialog, colagem dos apóstolos e elementos editoriais. Nenhuma implementação exclusiva de outra página precisou ser promovida para atender uma importação cruzada. A navegação privada saiu do escopo global.

## 5. Módulos compartilhados

- shared/campuses: dados e estados de publicação, seleção/persistência, consultas, fotografia, programação semanal, séries e composição de servidor.
- shared/auth: shell, geometria, animação, campos e validação comum. A submissão específica fica em cada página.
- As interfaces públicas têm exports explícitos; nenhum módulo shared importa páginas, e componentes globais não dependem desses módulos.

## 6. Camadas simplificadas

- Removidos dashboard.viewmodel.ts e dashboard.types.ts; ícones tipados ficam junto dos dados do dashboard.
- Os três hooks chamados ViewModels foram renomeados e colocalizados. Não foram criados hooks de repasse para páginas estáticas.
- campus.service.ts foi reclassificado como modelo puro do domínio, consumido diretamente, sem uma cadeia adicional de API/service/repository.
- Removida memorização sem benefício concreto nos filtros locais. O filtro de agenda esquece o estado do campus anterior, inclusive ao voltar a ele.
- Removido o estado de recuperação sent e sua tela de sucesso inalcançável; o endpoint não existe e a mensagem real de indisponibilidade foi preservada.

## 7. Limpeza

[Lista dos 21 recursos sem consumidores](removed-files.json): EventCard, ImageCard, SectionHeading e SocialLinks com seus tipos/barrels; sidebar shadcn e apoios exclusivos (badge, separator, skeleton, tooltip e use-mobile); navegação global abandonada e seu tipo; ícones Instagram/YouTube exclusivos do componente removido. Além disso, foram removidos o ViewModel/tipo do dashboard, o barrel da navegação privada, a tela especulativa de recuperação e os arquivos CSS substituídos.

Removida @radix-ui/react-accordion, que não era consumida pela implementação atual baseada em Base UI. O npm atualizou package-lock.json e retirou seus transitivos exclusivos. Nenhuma dependência foi adicionada ou atualizada deliberadamente.

Foram removidas composições globais CSS sem consumidores, como public-button, public-nav-link, surface e image-overlay. Os marcadores ativos de movimento e seletores contextuais foram preservados. Assets institucionais, calendários públicos e artefatos históricos não foram excluídos sem prova suficiente de ausência de uso. Não ficaram cópias de implementações ou geradores de migração no código entregue.

## 8. Tailwind e preservação visual

Nove CSS foram substituídos por composições estáticas de Tailwind: Home, Sobre, Unidades, UGroups, Escolas, Voluntariado, Agenda, campus e continuidade editorial. Permanecem apenas globals.css e o stylesheet compartilhado do Design System editorial. Este último continua infraestrutura visual reutilizada; estilos de páginas não foram despejados nele.

Os limites inclusivos e a ordem dos breakpoints antigos foram preservados nas variantes united-*. A detecção do Tailwind foi restrita a src para evitar interpretar snapshots serializados como código. SVGs, tokens, imagens e matemática do parallax foram preservados. Há [hashes do controlador e dos caminhos de ondas](motion-preservation.json) e [verificação de dados institucionais](data-preservation.json).

## 9. Primitivas reutilizadas

Foram mantidos Button, Input, Label, Card, Sheet e Accordion instalados. Login/recuperação usam o mesmo campo acessível compartilhado; navegação mobile usa Sheet; FAQ usa Accordion; detalhes/picker usam o Dialog acessível Base UI já adotado. Não foram instaladas bibliotecas de formulário, validação ou novos componentes sem necessidade. Lucide e SVGs decorativos existentes foram preservados.

## 10. Validação

| Verificação | Resultado |
| --- | --- |
| npm run lint | Passou; executa TypeScript, não ESLint. |
| npm run typecheck | Passou. |
| npm run check:architecture | 10 rotas; 153 fontes; sem ciclos, imports privados cruzados, inversões, fontes órfãs, pastas vazias ou barrel misto de servidor/cliente. |
| npm test | 10 testes passaram, com fixtures do modelo e fronteiras arquiteturais. |
| npm run build | Passou; todas as dez rotas existentes foram geradas. |
| Fluxos Edge/Playwright | 11 testes passaram, sem pageerror. |
| Layout | 50 cenários: dez rotas × 320/390/768/1280/1920; HTTP 200 em todos, sem scroll horizontal. |
| Geometria e CSS | Mesmas caixas e propriedades comparadas nos 50 cenários. |
| Screenshots | 23 pares passaram em pixelmatch, threshold 0.1, antialias excluído. Há pequenas diferenças de rasterização RGB em três pares; não se afirma igualdade binária de todos os PNG. |
| Pior caso | Títulos longos sem espaços e buscas longas/vazio, nas cinco larguras, sem escape horizontal; Escape preservado. |
| Dados | Sete fontes institucionais com código emitido equivalente antes/depois. |

Os fluxos cobrem campus por URL/cookie, fallback inválido, picker, persistência entre rotas, filtros e retorno ao campus anterior, popstate, busca e detalhes de unidade, UGroups, FAQ, validação/visibilidade de senha, login demonstrativo/logout, recuperação indisponível, menu mobile e preferência/parallax.

### Qualidade frontend

- Performance: LCP, INP e CLS não medidos; sem afirmação de melhoria ou equivalência de métricas de produção.
- Acessibilidade: labels, estado de filtros, validação de formulário, teclado/Escape de diálogos, menu mobile e preferência reduzida testados nos fluxos descritos. Axe, leitor de tela e contraste não medidos novamente.
- SEO: títulos e h1 preservados nos snapshots; noindex existente em login/recuperação preservado. Canonical, sitemap e proteção/noindex adicional do dashboard não foram implementados como parte desta refatoração.
- Keywords: conteúdo institucional preservado; sem pesquisa ou volumes de Search Console.
- Schema: nenhum JSON-LD novo; validação externa não realizada.
- Social: não foram criados OG/Twitter cards ou imagens de compartilhamento; escopo técnico preservado.
- Layout: cinco larguras verificadas no Edge; comparações automatizadas e inspeção visual dos screenshots desktop/mobile; testes de pior caso dos diálogos e busca.

### Referências dos screenshots

| Captura | Antes | Depois | Pixels divergentes no pixelmatch |
| --- | --- | --- | --- |
| dashboard-1280 | [Antes](before/dashboard-1280.png) | [Depois](after/dashboard-1280.png) | 0 |
| dashboard-390 | [Antes](before/dashboard-390.png) | [Depois](after/dashboard-390.png) | 0 |
| escolas-1280 | [Antes](before/escolas-1280.png) | [Depois](after/escolas-1280.png) | 0 |
| escolas-390 | [Antes](before/escolas-390.png) | [Depois](after/escolas-390.png) | 0 |
| eventos-1280 | [Antes](before/eventos-1280.png) | [Depois](after/eventos-1280.png) | 0 |
| eventos-390 | [Antes](before/eventos-390.png) | [Depois](after/eventos-390.png) | 0 |
| home-1280 | [Antes](before/home-1280.png) | [Depois](after/home-1280.png) | 0 |
| home-1920 | [Antes](before/home-1920.png) | [Depois](after/home-1920.png) | 0 |
| home-320 | [Antes](before/home-320.png) | [Depois](after/home-320.png) | 0 |
| home-390 | [Antes](before/home-390.png) | [Depois](after/home-390.png) | 0 |
| home-768 | [Antes](before/home-768.png) | [Depois](after/home-768.png) | 0 |
| login-1280 | [Antes](before/login-1280.png) | [Depois](after/login-1280.png) | 0 |
| login-390 | [Antes](before/login-390.png) | [Depois](after/login-390.png) | 0 |
| recuperar-senha-1280 | [Antes](before/recuperar-senha-1280.png) | [Depois](after/recuperar-senha-1280.png) | 0 |
| recuperar-senha-390 | [Antes](before/recuperar-senha-390.png) | [Depois](after/recuperar-senha-390.png) | 0 |
| sobre-nos-1280 | [Antes](before/sobre-nos-1280.png) | [Depois](after/sobre-nos-1280.png) | 0 |
| sobre-nos-390 | [Antes](before/sobre-nos-390.png) | [Depois](after/sobre-nos-390.png) | 0 |
| ugroups-1280 | [Antes](before/ugroups-1280.png) | [Depois](after/ugroups-1280.png) | 0 |
| ugroups-390 | [Antes](before/ugroups-390.png) | [Depois](after/ugroups-390.png) | 0 |
| unidades-1280 | [Antes](before/unidades-1280.png) | [Depois](after/unidades-1280.png) | 0 |
| unidades-390 | [Antes](before/unidades-390.png) | [Depois](after/unidades-390.png) | 0 |
| voluntariado-1280 | [Antes](before/voluntariado-1280.png) | [Depois](after/voluntariado-1280.png) | 0 |
| voluntariado-390 | [Antes](before/voluntariado-390.png) | [Depois](after/voluntariado-390.png) | 0 |

Os 100 snapshots de DOM, geometria e CSS estão compactados em snapshots.json.gz. Os nomes .json citados em comparison.json correspondem às chaves desse arquivo. JSON de resultados e screenshots PNG continuam separados para revisão.

## 11. Limitações reais preservadas

- Login é demonstrativo; a base não tem provedor de autenticação/autorização de servidor ou endpoint de recuperação. A tela continua afirmando que nenhum e-mail foi enviado.
- Links administrativos para módulos ainda inexistentes foram preservados; a tarefa não autorizava criar esses módulos.
- Séries, eventos datados e ofertas sem registros publicados permaneceram vazios. Consultas e seus filtros foram testados com fixtures, sem inventar dados de produção.
- Lighthouse/CWV, axe, leitor de tela, validadores externos de SEO e browsers além do Edge não foram executados.
- O template Fullstack do Synapos referencia pré-execução engineer ausente. A limitação foi registrada e as cinco etapas detalhadas pelo usuário foram executadas diretamente, em modo solo. O core do framework não foi alterado.

A documentação foi atualizada em AGENTS.md, README.md, docs/architecture.md e nos mapas factuais do projeto. Não restam bloqueios de implementação ou validação técnica desta refatoração.
