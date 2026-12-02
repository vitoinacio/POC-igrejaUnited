# Arquitetura da refatoração

## Referência no Projeto
Views, componentes por página e primitivas shadcn existentes. Regras atualizadas em docs/architecture.md.

## Reuso x Novo
Reutilizados os componentes visuais e as primitivas instaladas. Campus e autenticação foram reunidos pelo proprietário. Hooks de agenda e séries isolam responsabilidades interativas existentes; scripts de verificação impedem regressões arquiteturais.

## Principais Arquivos a Modificar/Criar
src/shared/campuses/, src/shared/auth/, hooks de login/recuperação/cabeçalho, app/(private)/components/, styles das páginas, AGENTS.md e documentação.

## ADRs Aplicadas
Nenhuma ADR ativa localizada. A instrução específica do usuário substitui as restrições antigas sobre shared e ViewModels.

## Trade-offs e Alternativas
Constantes Tailwind guardam sequências extensas e valores exatos sem wrappers triviais. O stylesheet editorial compartilhado continua infraestrutura visual; estilos exclusivos ficam locais. O runner de testes do Node evita novas dependências.

## Verificação de Consistência
npm run check:architecture verifica isolamento, dependências, ciclos e arquivos sem consumidor. A entrada server.ts de campus permanece separada da API utilizada no cliente.
