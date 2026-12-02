---
gerado: 2026-12-02
scanned_at: 2026-12-02
auto_detectado: true
sources: [package.json, package-lock.json, tsconfig.json, next.config.mjs, components.json, src/app/, src/components/, src/shared/, public/]
---
# Stack do Projeto

**Linguagem:** TypeScript 6.0.3, com strict habilitado em tsconfig.json.
**Runtime/Versão:** Node.js >=24.0.0 <25; ambiente observado: v24.20.0.
**Framework:** Next.js 16.3.5 (App Router) e React / React DOM 19.3.0, conforme package-lock.json.
**Package Manager:** npm, com package-lock.json; ambiente observado: 11.19.0.
**UI:** Tailwind CSS 4.3.3, shadcn 4.21.0 (base-nova), Base UI, primitivas Radix e lucide-react.
**ORM / Banco:** não detectado.
**Validação:** campos HTML required/type=email no login; biblioteca de schemas não detectada.
**Test Runner:** runner nativo do Node; npm test valida o modelo puro de campus e as fronteiras arquiteturais.
**Linter / Formatter:** ferramenta dedicada não detectada. Os scripts lint e typecheck executam o mesmo comando: tsc --noEmit.
**Dados:** arquivos locais por página; modelo compartilhado em src/shared/campuses/model/. Não há serviço HTTP ou endpoint da aplicação em src/.

## Estrutura de Pastas (detectada)

- src/app/(public)/(site)/: páginas institucionais e layout com cabeçalho/rodapé.
- src/app/(public)/(auth)/: login demonstrativo e recuperação de senha, com layout próprio.
- src/app/(private)/: layout administrativo e dashboard.
- src/components/: componentes reutilizáveis por domínio; primitivas em ui/.
- src/shared/campuses/ e src/shared/auth/: módulos compartilhados, com interfaces públicas explícitas.
- src/constants/: dados institucionais compartilhados.
- src/hooks/: preferência de movimento compartilhada entre site e autenticação.
- src/lib/: utilitário cn para composição de classes.
- public/images/ e public/calendar/: imagens locais e três agendas .ics recorrentes.
- .synapos/ e .claude/: protocolos, templates, skills e integração do Synapos.

## Referências

- Regras arquiteturais: AGENTS.md na raiz.
- Mapa do código e dos fluxos: docs/_memory/roles/frontend.md.
- Tokens e classes visuais: src/app/globals.css.
- Fonte Geist: next/font/google em src/app/layout.tsx; o build consulta o Google Fonts.

> Gerado automaticamente pelo Synapos a partir dos arquivos locais. Verifique os sources antes de reutilizar dados após mudanças na base.
