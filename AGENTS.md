# AGENTS.md

## Objetivo

Manter a Igreja United simples de entender, alterar e remover por funcionalidade. Aplicar MVVM pragmático, colocalização, tipagem forte, composição e SOLID sem camadas artificiais. As convenções atuais estão detalhadas em [docs/architecture.md](docs/architecture.md).

## Propriedade do código

- Tudo que existe exclusivamente por causa de uma página fica dentro dessa página: componentes, hooks, dados, tipos, schemas, requisições, constantes, utilitários e composições de classes.
- Uma página não pode importar implementações internas de outra página. Remover uma página não deve quebrar a implementação de outra; links externos à rota podem exigir limpeza.
- `src/app` contém rotas e infraestrutura dos grupos existentes. Não criar pastas globais `app/components`, `app/hooks`, `app/types`, `app/services` ou equivalentes.
- Preservar URLs, parâmetros, arquivos especiais do Next.js e os grupos `(public)`, `(site)`, `(auth)` e `(private)` existentes. Não mover rotas apenas para padronizar nomes.
- Componentes visuais reutilizáveis ficam em `src/components/<domínio>`. Não criar `components/shared` ou pastas genéricas `common`, `misc` e `helpers`.
- Funcionalidades complexas realmente usadas por páginas independentes ficam em `src/shared/<domínio>`, com seus componentes, hooks, modelos e integrações juntos. Atualmente esses módulos são `auth` e `campuses`.
- Hooks, tipos, constantes e utilitários globais só existem quando há uso por domínios independentes. Não promover recursos por reutilização hipotética.
- A navegação exclusiva de rotas privadas pertence à infraestrutura de `(private)`, não a um componente global.
- Não criar pastas vazias ou camadas previstas apenas em um template.

## Dependências e APIs públicas

Direção: página → módulo compartilhado → componentes e infraestrutura globais.

- Componentes globais não importam implementações de páginas ou módulos shared.
- Módulos shared não importam páginas.
- Evitar dependências circulares.
- Barrels expõem somente exports explícitos realmente consumidos. Não expor internals automaticamente.
- Separar entradas de servidor e cliente. `shared/campuses/server.ts` contém a API que depende de `next/headers`; não misturá-la ao barrel utilizado por componentes cliente.
- Procurar recursos existentes antes de criar. Quando duas páginas precisam da mesma abstração, promovê-la em vez de duplicar ou importar internals da outra página.

## Camadas pragmáticas

- `page.tsx`: entrada da rota, metadados e responsabilidades nativas do Next.js; manter enxuto.
- `view/`: composição visual.
- `components/`: seções e componentes da funcionalidade.
- `hooks/`: estado, comportamento de React e apresentação interativa com responsabilidade concreta.
- `model/`: regras puras, consultas a dados locais, schemas e transformações quando necessários. Dados e tipos simples também podem ficar diretamente junto do proprietário.
- `api/`: apenas comunicação externa real. Não criar endpoints para cumprir uma convenção de pastas.
- `types/`: contratos próprios quando há necessidade de um arquivo separado; não duplicar schemas e tipos inferíveis.
- Não criar `viewmodels/`, `useHome`, `usePageViewModel` ou hooks para apenas devolver dados. Usar nomes como `useLoginForm`, `useAgendaFilters` e `useSeriesNavigation`.
- Funções sem recursos de React continuam funções normais. Não transformar formatadores ou regras de negócio em hooks.
- Não criar services, repositories, adapters, factories, providers, interfaces ou camadas que só encaminham argumentos.
- Uma integração adicional precisa de responsabilidade concreta: transformação de contrato, erros, transporte especializado ou regra de negócio.

## Componentização e TypeScript

- Um componente React principal por arquivo autoral. Tipos, constantes e pequenas funções privadas podem permanecer junto dele.
- Preservar APIs compostas e estrutura dos componentes gerados pelo shadcn, além dos exports especiais do Next.js.
- Dividir por responsabilidades reais. Componentes próximos de 200–250 linhas merecem revisão; não fragmentar títulos, divs e ícones apenas para reduzir linhas.
- Preferir composição, interfaces focadas, funções pequenas, nomes descritivos, retornos antecipados e controle de fluxo direto.
- Não usar `any`, assertions ou suppressions para esconder problemas. Estreitar dados externos desconhecidos e validar inputs na fronteira apropriada.
- PascalCase para componentes, `use` para hooks e camelCase para funções/variáveis. Manter nomes de arquivos consistentes com o módulo; preferir kebab-case para novos arquivos sem renomear recursos sem motivo.
- Preferir aliases do projeto. Imports locais dentro do proprietário podem ser relativos.
- Remover imports, exports, comentários de implementação antiga, debug e funções sem utilização comprovada.

## React e Next.js

- Server Components por padrão; Client Components apenas para estado, eventos, APIs de navegador, efeitos e animação dependente do browser.
- Manter fronteiras cliente pequenas. Layouts de rota podem compor um shell interativo sem tornar todo o layout cliente.
- Estado permanece perto de seus consumidores. Não introduzir estado global para comportamento local.
- Calcular valores derivados durante a renderização quando suficiente; não usar efeitos para apenas recalculá-los.
- Não aplicar `useMemo`, `useCallback` ou `memo` sem benefício concreto.
- Limpar listeners, observers, timers, RAFs e animações.
- Usar mecanismos nativos do Next.js quando há uma necessidade real; não criar arquivos loading/error/Suspense sem operação correspondente.
- Reutilizar a estratégia de formulários e validação existente. Não instalar bibliotecas ou duplicar schemas apenas para padronizar formulários simples.
- Preservar políticas de cache, autenticação, autorização e integração. Um grupo chamado `(private)` não implementa proteção por si só.

## Design System e estilos

- Preservar identidade visual, layouts, responsividade, animações, parallax, curvas, máscaras SVG, imagens e dados institucionais em refatorações técnicas.
- Priorizar Tailwind 4, tokens e `cn()`. Composições extensas estáticas podem ficar em arquivos `styles/*.styles.ts` do proprietário, sem CSS-in-JS ou compiladores próprios em runtime.
- Manter marcadores editoriais de classes consumidos por movimento ou variantes contextuais. Não confundir um marcador com CSS morto.
- Classes completas precisam aparecer no código; não concatenar fragmentos que impeçam a detecção do Tailwind.
- Não criar CSS específico de página/componente, CSS Modules, styled-components ou soluções paralelas.
- CSS global serve a imports, tokens, estilos-base, keyframes e infraestrutura visual compartilhada. O stylesheet editorial existente implementa primitivas do Design System; não adicionar a ele estilos exclusivos de páginas.
- Preservar matemática e variáveis CSS dinâmicas de parallax; não substituí-las por classes estáticas incapazes de reproduzir o comportamento.
- Primitivas shadcn ficam em `components/ui`. Reutilizar componentes instalados; instalar novos apenas com uma necessidade real.
- Não criar wrappers que apenas encaminham props de uma primitiva.
- Usar Lucide para ícones comuns. Preservar SVGs de logotipo, curvas, máscaras e identidade.
- Preservar semântica, labels, foco, teclado, comportamento acessível de diálogos e preferência de movimento reduzido.

## Limpeza e segurança

- Antes de excluir um arquivo, verificar imports estáticos/dinâmicos, reexports, convenções Next.js, configurações, scripts, testes, strings, rotas e consumidores externos.
- Um arquivo sem import explícito não prova código morto. Não apagar endpoints, migrations, configurações, testes, documentação ou assets com utilização incerta.
- Remover pastas vazias; não deixar `.old`, `.backup`, `.deprecated` ou versões duplicadas. O Git preserva histórico.
- Não modificar manualmente `.next`, build, dist, coverage ou outros artefatos gerados.
- Não instalar dependências quando a stack existente resolve a necessidade. Não atualizar versões sem relação com a tarefa.
- Preservar alterações locais do usuário. Não executar refatorações sem relação com o escopo.
- Não gravar segredos no código, logs ou cliente. Manter variáveis de servidor e públicas separadas; não expor segredos com prefixo público.
- Erros precisam de tratamento no proprietário correto; não engolir falhas ou exibir detalhes de infraestrutura para usuários.
- Não inventar dados oficiais ou funcionalidades de autenticação, recuperação, inscrição e integrações que não existem.

## Validação

Executar quando houver mudanças significativas:

```bash
npm run lint
npm run typecheck
npm run check:architecture
npm test
npm run build
```

`lint` e `typecheck` atualmente executam o TypeScript; não afirmar que houve uma auditoria ESLint. Não enfraquecer regras, adicionar suppressions ou desativar verificações para concluir o build.

Corrigir falhas introduzidas pela tarefa e registrar problemas preexistentes separadamente. Alterações visuais exigem screenshots e testes das rotas e interações afetadas em 320, 390, 768, 1280 e 1920 px, incluindo animação e movimento reduzido quando aplicável. Declarar medições e verificações que não puderam ser realizadas.
