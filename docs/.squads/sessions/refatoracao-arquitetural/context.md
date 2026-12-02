# Contexto: refatoracao-arquitetural

## Resumo
Auditoria e refatoração técnica de toda a Igreja United, preservando identidade, rotas, parâmetros, dados, motion e comportamento. Tarefa detalhada e execução solo autorizadas em 2026-12-02.

## Motivação
Distribuir responsabilidades por proprietário, simplificar hooks e dados, remover recursos sem consumidor e priorizar Tailwind.

## Meta
Dez rotas preservadas, fronteiras verificáveis, código morto removido, verificações técnicas e evidências de comportamento/aparência registradas.

## Escopo
**IN:** src/, dependência comprovadamente sem uso, documentação, regras arquiteturais e verificação. **OUT:** novas funcionalidades, APIs, autenticação real, conteúdo institucional ou redesign.

## Decisões
O pedido explícito autoriza shared/<domínio> para módulos complexos, hooks com responsabilidades e revisão da documentação anterior. Não há necessidade de uma etapa de Produto: problema, restrições e aceite já foram fornecidos.

## O que não fazer
Não alterar URLs, fatos institucionais, regras de campus, contratos, curvas SVG ou matemática do parallax; não simular integrações ausentes.

## ADRs Relevantes
Nenhuma ADR ativa localizada. AGENTS.md e o pedido específico orientam a implementação.

## Validação
Lint/typecheck, grafo arquitetural, testes do modelo, build, dez rotas em cinco larguras e testes de fluxos no Edge/Playwright.

## Questões Abertas
O template Synapos referencia arquivos de pré-execução de engineer não instalados. O pipeline genérico de integração não foi executado como se houvesse APIs novas; esta sessão registra diretamente as cinco etapas do pedido.
