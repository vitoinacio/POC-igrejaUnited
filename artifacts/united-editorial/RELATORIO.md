# Igreja United — Editorial Experience 4.0

Implementado no repositório existente em 28/11/2026. Preview local: http://127.0.0.1:3002.

## Resultado

Home com seis cenas compactas, Header em cápsula, curvas SVG, papel, colagem assimétrica e movimento 2.5D ligado ao scroll nativo. Mão com alpha e fundo separados, fora do Hero; fotografia, texto, vidro, moldura e mão têm trajetórias independentes. Lema integral em HTML no Hero e Footer.

As seis páginas públicas também receberam a linguagem editorial. Unidades tem busca sem acentos e estados vazio/limpar; UGroups combina perfil E região; escolas, equipes, grupos, encontros e unidades têm detalhes acessíveis. Calendários ICS existentes foram preservados. FAQ usa details/summary nativos.

112 verificações de navegador passaram (86 funcionais/visuais/motion + 26 de texto/teclado/rotas), sem erros de execução. Mais 16 amostras de movimento conferidas numericamente. lint, typecheck, build e git diff --check passaram. O script lint do projeto executa TypeScript; não é um linter independente.

Login, dashboard, root layout, metadata, dependências e configuração de Next não foram modificados por esta etapa. Ferramentas Playwright/pixelmatch/Prettier ficaram em tmp/editorial-tools, sem alterar package.json ou lockfile.

## Comparação visual e geometria

Chromium via Microsoft Edge headless, Windows, Node v24.20.0, DPR 1. Capturas após document.fonts.ready, decode das imagens e 1250ms de estabilidade. Viewports iniciais: desktop 1440×900, mobile 390×844.

| Checkpoint | Meta do documento | Obtido | Diferença |
| --- | ---: | ---: | ---: |
| 1440×900 | 1838px | 1838px | 0 |
| 390×844 | 1964px | 1957px | −7px / −0,36% |
| 320×720 | 2004px | 1996px | −8px / −0,40% |
| 768×1024 | 1576px | 1577px | +1px / +0,06% |

Todos dentro de ±1% na altura. Não há overflow horizontal nas 15 larguras testadas: 320, 360, 375, 390, 430, 740, 741, 768, 1000, 1001, 1024, 1280, 1440, 1600 e 1920px. Texto das sete rotas também foi medido em 320, 390 e 741px sem corte. O título de unidades pode refluír em tablet estreito.

Coordenadas em CSS px, no repouso após a entrada. Valores são Y / altura:

| Seção | Desktop obtido | Mobile obtido | Δ mobile vs briefing |
| --- | ---: | ---: | ---: |
| Hero | 0.0 / 513.4 | 0.0 / 432.0 | 0.0 / 0.0 |
| História | 504.7 / 316.8 | 430.0 / 318.4 | 0.0 / 1.6 |
| Próximos passos | 820.5 / 276.5 | 746.4 / 372.2 | 1.6 / -0.1 |
| Agenda | 1097.0 / 231.8 | 1118.6 / 220.0 | 1.6 / -1.3 |
| Unidades | 1328.8 / 223.2 | 1338.6 / 271.8 | 0.3 / -3.1 |
| Convite | 1552.0 / 197.3 | 1610.4 / 182.0 | -2.7 / 0.0 |
| Footer | 1749.3 / 88.8 | 1792.4 / 164.4 | -2.7 / -4.1 |

No desktop, todas as fronteiras principais reproduzem os valores do briefing com arredondamento inferior a 0,1px. No mobile, a meta de ±2px por elemento não foi atingida em todas as caixas: unidades fica 3,1px mais baixa em altura, e o Footer 4,1px mais baixo em altura. O acúmulo desloca o convite em −2,7px e o documento termina 7px antes. Não foi comprimido texto para forçar a tabela.

O CDP identificou Times New Roman regular/itálico e Arial regular/bold. A referência informou Tinos/Arimo/Inter; Inter não está disponível localmente e cai para Arial. Métricas, antialias, comprimentos dos links e algumas quebras diferem, apesar das famílias CSS e funções clamp especificadas.

| Comparação pixelmatch | Pixels diferentes | Percentual |
| --- | ---: | ---: |
| Desktop | 431580 | 16,31% |
| Mobile | 173001 | 22,59% |

Threshold 0,1, includeAA=false. Nenhuma região foi excluída. Sem redimensionamento das capturas; somente padding de 7px no final do mobile para equalizar os canvases. Esses números medem diferença raster, não uma nota de similaridade perceptual. Não há alegação de equivalência pixel a pixel.

A diferença restante se concentra em fotografias reconstruídas, enquadramentos/contornos, chapa do fundo da mão, fachada provisória, fontes e alguns alinhamentos internos da jornada e dos links. As fotografias achatadas não fornecem os pixels ocultos originais.

## Evidências

- [Desktop inicial](desktop-initial.png), [viewport](desktop-viewport.png), [scroll 230px](desktop-scroll-230.png), [overlay 50%](desktop-overlay.png), [heatmap](desktop-heatmap.png).
- [Mobile inicial](mobile-initial.png), [viewport](mobile-viewport.png), [scroll 230px](mobile-scroll-230.png), [overlay 50%](mobile-overlay.png), [heatmap](mobile-heatmap.png).
- Seis páginas internas: arquivos sobre-nos, unidades, ugroups, escolas, voluntariado e eventos com sufixos -desktop.png e -mobile.png.
- [Validação funcional](validation.json), [texto/teclado](accessibility.json), [geometrias](geometry.json), [geometrias detalhadas e tipografia](geometry-detail.json).
- [Trace de movimento](motion-trace.json), [conferência das fórmulas](motion-formula.json), [manifesto de assets](assets.json).

## Movimento e interações

Suavização temporal de 68ms, cue piecewise, amplitude mobile 0,63 e progressão por seção. RAF é agendado por scroll/resize e termina quando estabiliza; a observação de mutações confirmou zero escritas de animação durante repouso. Não há state React por quadro, interceptação de wheel/touch, pinning ou animação contínua ociosa.

Foram registrados scroll 0, 50, 100, 150, 230, 300, heroHeight×0,78 e retorno a 0, em desktop/mobile. As variáveis e matrizes mostram movimento independente da mão e da moldura e restauração no retorno. O cálculo usa offsetHeight inteiro (513px no desktop), conforme o controlador. Erro máximo nas 16 amostras contra as fórmulas: 0,00000498, decorrente do arredondamento das custom properties a cinco casas.

Preferência persistida em localStorage, aria-pressed, prefers-reduced-motion, reset da mão para matriz identidade, retorno pelo histórico, resize e navegação entre rotas verificados. Listeners, observers e RAF possuem cleanup no desmontar. Não foi medido FPS de dispositivo físico.

Menus: clique, Enter, Escape, clique fora, seleção, fechamento mobile e restauração de foco. Diálogos: abertura, Escape/fechar e restauração de foco. Busca de unidade por “andarai”, nenhum resultado e limpeza; filtros incompatíveis de UGroups e combinação com um resultado. Os três downloads retornam BEGIN:VCALENDAR. FAQ e rotas privadas existentes também responderam nos testes.

## Mapa de código

| Área | Local |
| --- | --- |
| Composição Home | src/app/(public)/(site)/(home)/view/home-view.tsx |
| Seis cenas, curvas e foreground | src/app/(public)/(site)/(home)/components/ |
| Dados da Home | src/app/(public)/(site)/(home)/home.data.ts |
| Geometria e camadas .px-* | src/app/(public)/(site)/(home)/view/home.css |
| Timeline e fórmulas | src/app/(public)/(site)/(home)/utils/home-motion.ts |
| Cápsula, desktop, dropdown, mobile | src/components/site-header/ |
| Marca e rodapé | src/components/site-brand/ e site-footer/ |
| Tokens e sistema editorial público | src/components/editorial/editorial.css |
| Preferência e movimento de introdução | src/components/editorial/ |
| Diálogos | src/components/detail-dialog/ |
| Introduções das páginas internas | src/components/page-hero/ |
| Busca e filtros | unidades/viewmodels/ e ugroups/viewmodels/, dentro de cada página |
| Memória atualizada | docs/_memory/roles/frontend.md |

ScheduleStrip, WeeklyGatherings e os tipos exclusivos obsoletos da Home foram removidos. Não foi criada camada de serviço para os registros locais. Primitivas geradas em components/ui foram preservadas.

## Assets

17 arquivos, 342060 bytes no total (334 KiB). Origem e SHA-256 individual em assets.json.

| Arquivo | Canvas | Peso |
| --- | --- | ---: |
| agenda.webp | 622 × 306 RGB | 8.8 KiB |
| closing.webp | 1122 × 151 RGB | 8.0 KiB |
| frameBg.webp | 360 × 498 RGB | 1.5 KiB |
| group.webp | 576 × 362 RGB | 31.7 KiB |
| hand.webp | 360 × 498 RGBA | 18.5 KiB |
| hero.webp | 1122 × 410 RGB | 26.1 KiB |
| heroMobile.webp | 578 × 401 RGB | 18.0 KiB |
| outreach.webp | 1000 × 563 RGB | 69.3 KiB |
| paper.webp | 512 × 512 RGB | 3.4 KiB |
| rio.webp | 217 × 211 RGB | 2.0 KiB |
| school.webp | 464 × 366 RGB | 10.0 KiB |
| serve.webp | 572 × 364 RGB | 20.4 KiB |
| story.webp | 339 × 204 RGB | 22.5 KiB |
| storyFull.webp | 412 × 226 RGBA | 25.8 KiB |
| storyInset.webp | 270 × 214 RGB | 4.1 KiB |
| unit.webp | 888 × 308 RGB | 23.9 KiB |
| worship.webp | 1600 × 533 RGB | 40.1 KiB |

Hero, mão, Bíblia e convite foram limpos/reconstruídos com imagegen a partir dos recortes das referências. A mão tem transparência real; frameBg é uma placa distinta, reconstruída de fundo sem mão. StoryFull usa máscara alpha sobre a fotografia já presente no projeto. Contornos, luz, pose e áreas encobertas reconstruídas diferem das fotografias achatadas originais. Alguns recortes foram reamostrados ao canvas de destino, sem alegação de detalhe adicional.

Somente as duas referências e o repositório serviram de material visual. Nenhuma captura de seção com interface está sendo renderizada como site. Textos, botões, ondas e ouro são HTML/CSS/SVG. O letreiro físico ilustrativo da fachada permanece na fotografia.

## Dados e limites de validação

Fotos provisórias e fachada são ilustrativas, com aviso no Footer. Não representam retratos oficiais dos apóstolos ou registros reais autorizados. Cadastros de unidades, grupos, eventos, horários e liderança continuam sendo dados da POC e precisam de confirmação da igreja. Endereço ausente não foi inventado; não há inscrição simulada, mapa falso, novo telefone ou contato.

O link de Instagram utiliza o perfil @igrejaunited informado pelo usuário. Datas, números de unidades e conteúdo local preexistente não foram pesquisados externamente nesta implementação.

Não foi feita auditoria completa com leitor de tela, axe ou Lighthouse. Testes de teclado, semântica, texto e foco foram executados, mas não substituem essas avaliações.

## Reproduzir o QA

Com Node 24 e Microsoft Edge instalado:

1. npm.cmd install --prefix tmp/editorial-tools --no-save --package-lock=false playwright pixelmatch
2. npm.cmd run build
3. npm.cmd run start -- --hostname 127.0.0.1 --port 3002
4. Em outro terminal PowerShell: $env:QA_URL='http://127.0.0.1:3002'; node artifacts/united-editorial/validate.cjs
5. node artifacts/united-editorial/accessibility.cjs
6. node artifacts/united-editorial/geometry-detail.cjs
7. node artifacts/united-editorial/audit-motion.cjs

As ferramentas usam um perfil Chromium headless isolado e não controlam as abas pessoais do usuário.

