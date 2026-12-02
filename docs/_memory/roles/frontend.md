---
domain: frontend
scanned_at: 2026-12-02
sources: [AGENTS.md, package.json, src/app/, src/components/, src/shared/campuses/, src/shared/auth/, src/hooks/, artifacts/architecture-refactor/]
coverage: [sete páginas públicas, campus, fontes oficiais, navegação, motion, preservação da área privada]
skills: [sites]
---
# Role Memory — frontend

## Estado atual

Editorial Experience — refinamento global do prompt mestre e dos 12 PNG de Meus Projetos/imagens/referencias, fornecidos em 2026-11-28. O Hero, a mão, a moldura e o convite da Home continuam baseados na implementação Editorial 4.0 já aprovada. Não reconstruir esses blocos pela versão comprimida do novo mockup.

Next.js App Router, TypeScript, Tailwind 4 e Base UI existentes. Nenhuma dependência de produção adicionada. QA em tmp/editorial-tools. AGENTS.md rege isolamento por página, colocation e um componente por arquivo.

## Rotas e composição

| Rota | Composição |
| --- | --- |
| / | Hero/mão preservados, apóstolos oficiais, cinco caminhos, agenda por campus; faixa de unidades só no mobile. |
| /sobre-nos | Hero cinematográfico, colagem oficial, propósito, trajetória sem datas inventadas, casal oficial na liderança. |
| /unidades | Busca/região, destaque coerente com os resultados, catálogo completo, detalhes e horários locais. |
| /ugroups | Campus antes de perfil; pending excluídos da publicação; vazio local, processo e comunidade sem depoimento inventado. |
| /escolas | PP → EU → EDM recomendada, culto especial de terça separado, benefícios, FAQ e disponibilidade por campus. |
| /eventos | Foto/programação/séries do campus; filtros, recorrentes separados de eventos datados; informação institucional do culto especial. |
| /voluntariado | Treze áreas na ordem oficial do briefing; sete novas com descrição neutra, disponibilidade local a confirmar e diálogos. |
| /login e /dashboard | Implementações demonstrativas anteriores preservadas. |

## Propriedade e contexto

- src/shared/campuses/model contém contratos, fontes/estados, cadastros e consultas por campus. É global porque páginas independentes dependem desse domínio.
- src/shared/campuses contém CampusPage de servidor, Provider/contexto client, seletor/picker, detalhes, fotografia, programação e séries.
- CampusPage resolve URL válida → cookie de seleção explícita → default andarai; o HTML inicial já traz o campus correto. Cookie de 30 dias; sessionStorage recebe registro, mas o cookie sustenta a persistência SSR.
- Troca local usa history.replaceState; preserva hash/outros parâmetros e rolagem; remove tipo/perfil dependentes. Sem geolocalização implícita.
- src/components/editorial reúne tokens públicos, ondas A/B, órbita, convite, vazio e IntroMotion; preferência compartilhada em src/hooks/use-motion-preference.ts.
- apostles-story reúne colagem oficial e paisagem decorativa do Rio. page-hero é fullbleed nas internas. detail-dialog usa Base UI e bottom sheet mobile.
- Cada página mantém seus componentes, composições Tailwind e dados exclusivos. Não importar internals de outra página. ViewModels de simples repasse foram removidos.

Páginas públicas usam SSR por demanda para o campus. Não há API, banco, autenticação, envio ou matrícula novos. Não simular loading/retry sem fonte assíncrona.

## Verdade de dados

Estados confirmed/source-supplied/pending e referência de fonte por registro. São14 artes fornecidas + Barra da POC pending, não total operacional certificado da igreja.
Sede: arte diz Rua Barão de Mesquita,736; POC dizia Rua Pontes Corrêa,39. publicAddress oculta conflito e mapa. Arte: quinta 20h e domingo 18h.
Portugal: Europe/Lisbon, domingo 10h. Brasil: America/Sao_Paulo. Pechincha: terça 10h, quinta 20h, domingo 10h, genericamente Encontro semanal.
Seis UGroups antigos pending não aparecem como reais. Séries, eventos datados e ofertas estão vazios. Não preencher com ficção. Escola de Oração e Cura é culto especial de terça, fora da trilha e sem campus/hora confirmados; não associar automaticamente a Pechincha.
Josh e Hanna Adams foram enviados ao Brasil para pregar o evangelho, formar discípulos e espalhar igrejas. Sem anos, estatísticas ou testemunhos inventados. Fontes/pendências em artifacts/global-refinement/DADOS-E-PENDENCIAS.md.

## Visual e motion

Arial e Times New Roman regular/italic reais; shared declara Inter/Arial. Este Windows usa Arial/Times. Referência menciona Arimo/Tinos/Inter; divergência documentada. Papel#f0eae0/#eee9de, teal#1d434c, deep#0d2930, gold#caa66c, sage#dce2d9.
Hero/header/moldura/convite Home preservam caixas em <=2px da baseline1440/390/320/768. Footer cresce para leitura. Mobile<=740; tablet741–1000. Cinco cards em trilho local148 px,140 px em320.
HomeMotion: scroll nativo/passivo, RAF coalescido, suavização68 ms, cue[[0,0],[.22,.18],[.68,.92],[1,1]], amplitude mobile.63. Mão RGBA e fundo RGB separados. Moldura usa altura medida do Hero sem realimentar layout. Drift dos5 cards limitado a8 px antes da amplitude. RAF estabiliza, pausa em hidden e limpa listeners/observer.
IntroMotion interno interpola com tau de 84 ms, deslocamento da foto de até18 px e do texto de até5,04 px; encerra RAF ao estabilizar. Preferência manual persistente e sistema desativam efeitos sem esconder conteúdo.

## Assets, QA e limites

19 WebP oficiais em editorial-official, sem edição facial ou upscale do arquivo; originais preservados. São apóstolos, UGroups, foto neutra, culto, oração e14 comunidades. Não chamar fotos de pessoas de fachadas.
Decorativos aprovados em united-editorial continuam ilustrativos; alguns derivados têm resolução limitada. calendar-art.svg é vetor editorial sem datas.
Evidências atuais em artifacts/global-refinement: relatório, fontes,28 capturas finais,16 baseline, normalização das12 referências, overlays, geometrias, testes de domínio/render/browser/motion e métricas locais. Não usar QA antigo em united-editorial como prova deste refinamento.
Edge/Chromium isolado via Playwright solicitado. Firefox/WebKit não instalados. Reflow200% equivalente720 CSS px / DPR 2, não zoom nativo. Hidden tab simulado. Sem leitor de tela, Lighthouse, benchmark físico ou INP de produção. Métricas locais quentes não representam produção.
Login/dashboard, root layout, integrações e arquivos privados preservados neste refinamento. Respeitar mudanças preexistentes do usuário. Sem publicação ou commit.

## Refinamento de continuidade editorial

Escopo das internas marcado por .ed-page. A Home mantém composição e controlador anteriores. --public-header-top/height e --hero-safe-gap formam --hero-safe-top; folga medida24 px no desktop e18 px no mobile. Âncoras respeitam a mesma área segura.

SectionTransition usa os caminhos A/B originais de PaperWave. A seção seguinte estende seu fundo inteiro por uma máscara, incluindo gradiente/textura/foto; uma transição por fronteira. Altura32/28/24 px, sobreposição1,5 px. grid-area:auto impede que regras dos filhos da grade encurtem a curva. Não aplicar organic-wave/px-wave novas nas internas. Mesmo papel não recebe onda entre subseções.

UGroups: máscara progressiva no Hero e passos no papel; comunidade teal contínua com convite. Escolas: PP→EU→EDM, nota no papel, oração com recorte alto e CTA para agenda/campus. Agenda: entrada sage no culto especial, sem faixa teal intermediária. Voluntariado:13 cards balanceados em3x3+2x2 no desktop; diálogo Base UI existente. Unidades: grade4/3/2/1, fotos retrato preservadas em enquadramento completo e trilho de horários com controles, teclado e toque.

Metadados fotográficos reutilizados em src/shared/campuses/model/campus-photo.ts e src/components/editorial/photo-treatment.ts. Não inventar fachadas ou imagens de equipes. As fontes oficiais e pendências continuam em artifacts/global-refinement/DADOS-E-PENDENCIAS.md.

Evidências desta entrega: artifacts/editorial-continuity/RELATORIO.md, before/after, recortes de bordas, comparações da Home e testes específicos. A comparação inicial cobre páginas inteiras em1432/1440/390; cenários de movimento/reflow são verificados por geometria e comportamento, sem afirmar equivalência pixel a pixel em estados que não tiveram baseline controlada.


## Refatoração arquitetural — 2026-12-02

Regras atuais em AGENTS.md e docs/architecture.md. Campus reúne modelo, componentes e hooks em shared/campuses, com entrada de servidor separada em server.ts. O shell e a validação de login/recuperação ficam em shared/auth. Navegação administrativa pertence a app/(private)/components. Hooks específicos substituem ViewModels; dashboard usa dados diretamente. Os sete CSS de páginas, campus e continuidade viraram composições Tailwind. O CSS editorial existente permanece como infraestrutura compartilhada do Design System. Evidências desta refatoração: artifacts/architecture-refactor/.
