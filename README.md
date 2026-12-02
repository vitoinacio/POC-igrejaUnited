# Igreja United

Site em Next.js App Router, React, TypeScript, Tailwind CSS 4 e shadcn/ui.

## Executar

Requer Node.js 24 e npm, conforme `package.json`.

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`. No PowerShell com execução de scripts desabilitada, usar `npm.cmd`.

## Rotas existentes

| URL | Conteúdo |
| --- | --- |
| `/` | Home |
| `/sobre-nos` | História, propósito e liderança |
| `/unidades` | Busca, região, detalhes e horários por campus |
| `/ugroups` | Campus e filtro por perfil |
| `/escolas` | Trilha, FAQ e disponibilidade por campus |
| `/voluntariado` | Áreas de serviço e detalhes |
| `/eventos` | Agenda por campus e filtros de programação |
| `/login` | Entrada demonstrativa do United Team |
| `/recuperar-senha` | Validação de e-mail e orientação de indisponibilidade |
| `/dashboard` | Painel demonstrativo |

A seleção do campus usa o parâmetro `campus`, o cookie `united-campus` e a unidade padrão, nessa ordem. A troca de unidade preserva o hash e os parâmetros independentes e limpa `tipo`/`perfil`. Horários e datas respeitam o fuso de cada campus; dados pendentes não são publicados como confirmados.

O login preserva a navegação demonstrativa para `/dashboard`. A aplicação ainda não possui provedor de autenticação, autorização no servidor ou endpoint de recuperação; a recuperação não afirma enviar um e-mail. Links administrativos para módulos ainda não implementados continuam como referências de navegação. Não usar o grupo `(private)` como prova de proteção de acesso.

## Arquitetura

As rotas compõem suas views e mantêm seus componentes, hooks, dados e estilos exclusivos. `shared/campuses` e `shared/auth` reúnem funcionalidades complexas usadas por páginas independentes. Componentes visuais globais ficam em `components`, e primitivas shadcn em `components/ui`.

Hooks descrevem comportamentos reais, como filtros e formulários. Dados estáticos e funções puras não passam por ViewModels ou services de repasse. As composições Tailwind extensas ficam junto da funcionalidade. O Design System editorial e a lógica de parallax/SVG permanecem preservados.

Consultar [as regras para desenvolvimento](AGENTS.md) e [a documentação arquitetural](docs/architecture.md) antes de criar ou mover arquivos.

## Verificar

```bash
npm run lint
npm run typecheck
npm run check:architecture
npm test
npm run build
```

`lint` e `typecheck` executam `tsc --noEmit`. O verificador de arquitetura valida isolamento, dependências e alcançabilidade das fontes. Os testes usam Node e TypeScript já instalados, sem biblioteca adicional, e geram arquivos temporários em `tmp/`.

O build usa `next/font/google` para Geist e pode precisar de acesso ao Google Fonts em um ambiente limpo. Comparações visuais e resultados da refatoração estão em `artifacts/architecture-refactor/`.
