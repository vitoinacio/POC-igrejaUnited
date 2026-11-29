# Igreja United — refinamento editorial global

Implementação concluída nas sete páginas públicas, no repositório existente. O campus agora é um contexto compartilhado entre Home, Agenda, UGroups, Unidades, Escolas e Voluntariado. O Hero, a mão, a moldura e o convite da Home permanecem baseados na versão aprovada. Não houve publicação, commit, alteração de autenticação ou criação de backend.

O trabalho segue o prompt mestre do attachment 8f26db1c-f7c4-47d9-ae85-4a2043e0deac, as 12 referências mais recentes e AGENTS.md. A skill Sites foi usada para o fluxo local de implementação e revisão; a preparação das fotografias oficiais foi delegada como tarefa delimitada de assets.

## Estado das rotas

| Rota | Resultado |
| --- | --- |
| / | História com foto oficial, cinco caminhos, agenda e séries por campus; unidades na composição mobile. |
| /sobre-nos | Abertura cinematográfica, apóstolos oficiais, propósito, jornada conceitual e liderança sem cronologia ou pessoas inventadas. |
| /unidades | Busca por nome/cidade/bairro, regiões reais, destaque coerente com o filtro, catálogo completo e detalhes locais. |
| /ugroups | Campus antes de perfil, contexto e contagem locais; grupos da POC não confirmados ficam fora da publicação. |
| /escolas | Trilha recomendada PP → EU → EDM, culto especial de terça separado, benefícios, FAQ e disponibilidade local. |
| /eventos | Foto, programação recorrente e séries locais; filtros, ausência de eventos datados e informação institucional separada. |
| /voluntariado | Seis áreas existentes, fotos institucionais/composições tipográficas, orientação e contato da unidade. |

/eventos permanece a rota de Agenda; não foi criada uma rota duplicada /agenda. Os sete endpoints públicos são SSR por demanda para resolver a seleção inicial de campus. /login e /dashboard preservam o comportamento demonstrativo anterior.

## Arquivos e responsabilidades

Os caminhos completos dos módulos públicos estão em [implementation-files.json](implementation-files.json). [tracked-changes.txt](tracked-changes.txt) registra o diff acumulado da árvore; inclui alterações anteriores a este refinamento, como a exclusão já existente do ZIP. Esse arquivo não atribui essas mudanças preexistentes ao trabalho atual.

| Local em src/ | Responsabilidade |
| --- | --- |
| services/campuses/campus.types.ts | Contratos de campus, encontros, eventos, séries, grupos e ofertas; origem e estado de publicação. |
| services/campuses/campus.data.ts | Transcrição das fontes, vínculos, horários, fotos e dados pending preservados. |
| services/campuses/campus.service.ts | Consultas isoladas por campus, guardas de publicação, URLs, contato, endereço público e fuso. |
| components/campuses/CampusPage.tsx | Resolução SSR de URL/cookie/default e boundary do contexto. |
| components/campuses/CampusProvider.tsx e campus-context.ts | Seleção, persistência, URL e reset dos filtros dependentes. |
| components/campuses/CampusSelector.tsx e CampusPicker.tsx | Destaques e busca de todo o catálogo; diálogo acessível. |
| components/campuses/CampusDetails.tsx e CampusFeature.tsx | Detalhes e fotografia da unidade correta, com links contextuais. |
| components/campuses/WeeklySchedule.tsx e SeriesCarousel.tsx | Programação local e carrossel condicional; zero séries não produz controles falsos. |
| components/editorial/ | Tokens públicos, curvas A/B e órbita reais em SVG, convite, vazio, diálogos e preferência de movimento. |
| components/apostles-story/ | Colagem oficial reutilizada em Home/Sobre nós e paisagem decorativa. |
| components/page-hero/ | Aberturas fullbleed das internas; fotos reservadas e prioridade no Hero. |
| components/detail-dialog/ | Base UI, foco, Escape, backdrop, ações e bottom sheet mobile. |
| app/(public)/(site)/(home)/ | Composição local, cinco cards, agenda/seleção, faixa mobile e controlador aprovado. |
| app/(public)/(site)/sobre-nos/components/ e view/about.css | História, propósito, trajetória e liderança. |
| app/(public)/(site)/unidades/components/ e view/units.css | Busca, destaque, cards, expansão abstrata e horários. |
| app/(public)/(site)/ugroups/components/ e view/ugroups.css | Resultados por campus/perfil, vazio, processo e comunidade. |
| app/(public)/(site)/escolas/components/ e view/schools.css | Trilha, culto especial, benefícios, FAQ e turmas por campus. |
| app/(public)/(site)/eventos/components/ e view/agenda.css | Painel local, filtros e aviso institucional do culto especial. |
| app/(public)/(site)/voluntariado/components/ e view/volunteer.css | Catálogo e etapas para servir. |
| constants/church.ts | Nome, lema literal, apóstolos e texto do chamado. |

Os page.tsx continuam pequenos; Views de servidor compõem fronteiras client locais. Não há importação entre internals de páginas. ViewModels antigos de repasse e o calendário semanal global substituído foram removidos. Os dados antigos estão preservados em [legacy-data.json](legacy-data.json). Primitivas geradas não foram refatoradas. Dependências de produção e layout raiz permanecem intactos neste refinamento.

## Contexto e verdade dos dados

A precedência é URL válida → cookie de uma seleção explícita → campus configurado Andaraí. A seleção não infere localização. Cookie com 30 dias e SameSite=Lax sustenta o SSR; sessionStorage também recebe o ID. Trocas locais preservam rolagem/hash e removem tipo/perfil dependentes. Uma URL inválida recebe fallback válido e aviso.

Todas as consultas filtram campusId e estado da fonte. Sem requisições assíncronas novas, não há skeleton, erro de rede ou retry fictícios. Trocas rápidas atualizam o conjunto local de uma vez.

A [tabela de fontes e pendências](DADOS-E-PENDENCIAS.md) contém cada unidade, arte, horário, fuso e decisão de publicação. Pontos relevantes:

- São 14 identidades nas artes fornecidas, mais Barra pending da POC. Isso não afirma o total atual de unidades operando.
- Sede: conflito entre Rua Barão de Mesquita, 736 e Rua Pontes Corrêa, 39. Endereço e mapa ficam ocultos até confirmação.
- Portugal usa Europe/Lisbon e domingo 10h. Não há conversão para o fuso do visitante.
- Pechincha terça 10h permanece Encontro semanal, sem associação automática ao culto especial.
- Escola de Oração e Cura é culto especial de terça-feira, fora de PP/EU/EDM. Campus e horário ainda não confirmados.
- Seis UGroups da POC permanecem pending. Não foram publicados como reais nem receberam contatos ou endereços residenciais.
- Não existem séries, eventos com data ou ofertas confirmadas nesta fonte. A experiência usa vazios locais e contato institucional quando disponível.
- Não foram publicados campanhas fictícias, depoimentos atribuídos, anos históricos, número de anos ou estatísticas de expansão.
- Arquivos ICS antigos continuam preservados, mas não há exportação ativa de encontro sem data confiável.

## Assets e sistema visual

19 WebP oficiais em public/images/editorial-official, total de 1.606.420 bytes (aproximadamente 1,53 MiB). [Manifesto](official-assets.json) e [contato visual](official-assets-contact-sheet.png) registram origem, recorte, dimensões, peso, ponto focal e alt. Originais preservados; sem edição facial, geração de rostos ou upscale do arquivo nesta etapa. As 14 fotos de campus mostram comunidades/pessoas, e não fachadas.

Foto oficial dos apóstolos substitui o casal ilustrativo; UGroups utiliza a arte oficial e fotos reais de comunidade; fotos oficiais de culto, oração e voluntariado dão suporte às internas. O vetor calendar-art.svg não contém datas ou evento inventado.

Os decorativos aprovados da Home continuam em united-editorial: Hero, mão RGBA, frameBg RGB, luz, ondas, paisagem e convite. Parte desses derivados anteriores é ilustrativa e tem resolução limitada, sobretudo o recorte panorâmico do convite e a Bíblia. O aviso de imagens ilustrativas permanece no Footer. Eles não são apresentados como fotografias oficiais de pessoas ou campanhas locais.

Tokens mantidos: teal #1d434c, deep #0d2930, papel #eee9de/#f0eae0, ouro #caa66c e sage #dce2d9. Times New Roman regular/italic e Arial foram confirmados no navegador Windows; os resultados de plataforma estão em [post-review-results.json](post-review-results.json). Inter/Arimo/Tinos das referências não foram instaladas ou declaradas como fontes efetivamente usadas.

## Comparação visual e diferenças

Baseline real capturada antes das mudanças: 16 imagens, incluindo Home em 1440/390/320/768 e seis internas em 1440/390. Capturas finais: 28 imagens, sete rotas nas quatro larguras principais, com DPR 1, fontes prontas e imagens relevantes decodificadas.

As 12 referências foram normalizadas pela largura útil. Margens externas foram removidas dos mockups mobile; não viraram molduras do produto. [Normalização e dimensões](reference-normalization.json) e overlays de 50% ficam em references/ e comparisons/.

Nos blocos protegidos da Home — header, Hero, copy, moldura e convite — o maior desvio geométrico medido foi 0,156 CSS px, dentro do alvo de 2 px. No convite a comparação ignora o deslocamento vertical causado pela nova composição anterior, preservando x/largura/altura. [Dados de geometria e pixels](protected-regions.json).

| Largura | Header: pixels diferentes | Hero: pixels diferentes | Convite: pixels diferentes |
| --- | --- | --- | --- |
| 1440 | 0% | 0,870% | 0,829% |
| 390 | 0% | 0% | 0% |
| 320 | 0% | 0% | 2,438% |
| 768 | 0% | 0,498% | 2,130% |

Pixelmatch com threshold de 0,1; diferenças incluem antialias, curva e estado local de movimento. Essa medição é da baseline real, não uma alegação de equivalência fotográfica aos mockups.

O Footer aumentou 12,17 px em 1440, 61,31 px em 390, 84,20 px em 320 e 29,92 px em 768, para acomodar leitura e links. É uma divergência intencional da baseline.

As áreas novas não atingem equivalência geométrica global de 2% com os mockups: catálogo completo de 15 registros, vazios locais, cópias reais, FAQ/disponibilidade e mínimo de leitura mobile aumentam alturas. Em 390, por exemplo, o mockup Home normalizado mede 1085 px de altura e a página final 2833 px. O texto funcional não foi reduzido abaixo do mínimo de leitura para comprimir a página à altura de uma imagem conceitual. As fotos oficiais também diferem das cenas ilustrativas; os overlays tornam essas diferenças revisáveis.

Houve revisão e correção das sete rotas: trilhos contidos, layout de 320 px, contraste dos seletores, colagens sem cortar o topo dos rostos, enquadramento da Bíblia e comunidade, curvas sem cobrir texto e separação de informação institucional/local. Não se declara pixel perfect.

## Capturas finais

| Página | Desktop 1440 | Mobile 390 | Tablet 768 | Compacto 320 |
| --- | --- | --- | --- | --- |
| Home | [1440](after/home-1440.png) | [390](after/home-390.png) | [768](after/home-768.png) | [320](after/home-320.png) |
| Sobre nós | [1440](after/sobre-nos-1440.png) | [390](after/sobre-nos-390.png) | [768](after/sobre-nos-768.png) | [320](after/sobre-nos-320.png) |
| Unidades | [1440](after/unidades-1440.png) | [390](after/unidades-390.png) | [768](after/unidades-768.png) | [320](after/unidades-320.png) |
| UGroups | [1440](after/ugroups-1440.png) | [390](after/ugroups-390.png) | [768](after/ugroups-768.png) | [320](after/ugroups-320.png) |
| Escolas | [1440](after/escolas-1440.png) | [390](after/escolas-390.png) | [768](after/escolas-768.png) | [320](after/escolas-320.png) |
| Agenda | [1440](after/eventos-1440.png) | [390](after/eventos-390.png) | [768](after/eventos-768.png) | [320](after/eventos-320.png) |
| Voluntariado | [1440](after/voluntariado-1440.png) | [390](after/voluntariado-390.png) | [768](after/voluntariado-768.png) | [320](after/voluntariado-320.png) |

[Home antes 1440](before/home-1440.png) · [Home antes 390](before/home-390.png) · [baseline geométrica](before/geometry.json). As demais capturas anteriores ficam em before/.

## Testes executados

| Verificação | Resultado | Evidência |
| --- | --- | --- |
| npm run build | Passou, sete públicas SSR e rotas existentes preservadas | Build Next 16.3.5 local |
| npm run lint | Passou; o script do projeto executa tsc --noEmit | package.json |
| npm run typecheck | Passou | TypeScript do projeto |
| Domínio/fontes/isolamento/fuso | 14/14 | [domain-results.json](domain-results.json) |
| Render de séries 0/1/3 com fixtures isoladas | 3/3 | [series-render-results.json](series-render-results.json) |
| Responsividade e interação | 274/274 | [browser-results.json](browser-results.json) |
| Motion e qualidade complementar | 41/41 | [motion-results.json](motion-results.json) |
| Revisão de enquadramento em 11 larguras | 22/22 | [post-review-results.json](post-review-results.json) |
| Curva de Unidades sem sobrepor texto | 7/7 | [unit-wave-results.json](unit-wave-results.json) |
| Pares de contraste de tokens | 5/5 acima de 4,5:1 | [contrast.json](contrast.json) |
| git diff --check | Sem erros de whitespace; avisos CRLF do ambiente | Árvore acumulada |

[Consolidação das evidências](validation-summary.json): total de 361 assertivas automatizadas, além dos cinco pares de contraste. As fixtures de séries são exclusivamente de teste, fora dos dados públicos. O carrossel com várias séries foi validado em render; não se afirma teste de swipe sobre campanhas reais, pois não existem registros publicáveis.

A matriz responsiva cobre 320/375/390/430/740/741/768/1024/1280/1440/1920 nas sete rotas. Não há overflow horizontal do documento nem erros de execução observados. Trilhos horizontais são locais e alcançáveis por teclado.

Interações incluem URL/cookie/SSR, troca rápida de campus e reset de perfil/tipo, procura e limpar, campus inválido, conteúdo vazio, detalhes sem endereço conflitante, foco/Tab/Escape/restauração, menu mobile e dropdown desktop, back/forward, FAQ, leitura sem JS e preferência de movimento persistente.

Motion foi medido em p0/.22/.68/1 e retorno ao topo, desktop/mobile. Suavização de 68 ms, amplitude 0,63 no mobile, mão/fundo independentes, limite de 8 px dos cinco cards, estabilização sem escritas contínuas e retomada após estado hidden simulado. Oito capturas de estado ficam em motion/.

A auditoria final de console identificou a ausência preexistente de /favicon.ico. Foi adicionado o ícone circular da marca textual já usada no Header, sem alterar metadata ou layout raiz. [Registro de console final](console-audit.json).

## Performance e limites de validação

[Observação local](local-performance.json): LCP de 84–148 ms e CLS 0 nas amostras de produção local com máquina/cache quentes. Não são métricas de produção nem comparação de performance antes/depois; a baseline inicial não incluiu esses observadores. INP não foi medido.

Edge/Chromium foi executado isoladamente via Playwright conforme solicitado. Firefox/WebKit não estavam instalados. Reflow equivalente a 200% foi testado com 720 CSS px e DPR 2; não é ensaio do botão de zoom nativo do navegador. O estado de aba oculta foi simulado no documento, não em ciclo real de suspensão do sistema.

Contraste dos pares sólidos entre 6,18:1 e 10,9:1; isso não certifica toda sobreposição fotográfica nem auditoria WCAG completa. Não foram realizados testes com leitor de tela, Lighthouse ou benchmark físico de FPS/dispositivo.

## Continuidade

O servidor temporário de QA é encerrado ao concluir. Para revisar no ambiente de desenvolvimento, use o script existente npm run dev. Não foi encerrado ou alterado o servidor de desenvolvimento que já pertencia ao usuário.

A memória de frontend foi reconciliada em docs/_memory/roles/frontend.md. Antes de publicar novos registros, seguir a tabela de fontes/pendências e validar vínculos, horários e autorizações. Não substituir vazios locais por conteúdo fictício.

