# United Team — entrega local

Data: 01/12/2026.

O login e a recuperação receberam a composição editorial das referências: fotografia oficial, papel creme, curvas orgânicas, traçado dourado, versículo, formulários integrados e rodapé ondulado. O Header mobile tem 64 px; em larguras inferiores a 1100 px a composição fica vertical para preservar a largura útil do formulário.

## Arquivos e responsabilidades

| Local | Alteração |
| --- | --- |
| `src/app/(public)/(auth)/layout.tsx` | Layout persistente entre login e recuperação. |
| `src/app/(public)/(auth)/login/` | Entrada `/login`, View no servidor, formulário, campo de senha e ViewModel locais. Substitui a antiga pasta `src/app/(public)/login/`, preservando a URL. |
| `src/app/(public)/(auth)/recuperar-senha/` | Nova rota `/recuperar-senha`, formulário, ViewModel e componente de confirmação locais. |
| `src/components/auth/` | Shell, Header, Footer, painel fotográfico, geometrias SVG, título e campos compartilhados; preferências de movimento, validação e classes dos dois formulários. |
| `src/app/globals.css` | Apenas tokens Tailwind da paleta e tipografia editoriais existentes, mais o token de erro `editorial-error`. Nenhuma folha CSS nova. |
| `src/components/site-footer/SiteFooter.tsx` | Rótulo do link `/login` atualizado de “Área de líderes” para “United Team”. |
| `public/images/auth/united-reference-mark.webp` | Marca extraída da referência fornecida; nenhuma reconstrução tipográfica do logotipo. |

As páginas, fotografia, versículo, Header e Footer continuam sendo compostos no servidor. Os formulários e o pequeno controlador de animações são Client Components. Nenhuma página importa componentes internos da outra.

## Design e assets

- Fontes efetivamente usadas na Home: Arial e Times New Roman/Georgia, sem instalar outra família.
- Cores editoriais reutilizadas; o erro tem um token próprio para não ativar estilos na área privada.
- Foto reutilizada: `public/images/editorial-official/placeholder.webp`, derivação já existente de `Areasquenaopossuemfotos.jpg`. Sem substituir a imagem, alterar palavras, aplicar filtros ou recolorir crachás.
- Não havia um arquivo independente da marca no projeto. O asset foi extraído do canto superior esquerdo de `Login United Team — Igreja United-1.png`, com retirada técnica do fundo e preservação do desenho. Origem e dimensões em `asset-provenance.json`.
- Geometrias SVG declaradas por atributos; dimensões, cores, superfícies, foco e transições usam Tailwind.

## Formulários e fluxo preservado

Nenhuma dependência foi adicionada ou atualizada. Foram reutilizados Input, Label e Button do projeto, Lucide e as APIs nativas de formulário/React. React Hook Form e Zod não estavam instalados; o fluxo existente é demonstrativo, sem contrato de autenticação para justificar uma nova camada de formulário ou serviço.

A validação usa `required` e `ValidityState`, com mensagens próprias no envio, limpeza durante a digitação, foco no primeiro erro, `aria-invalid` e `aria-describedby`. Não há alteração de senha, trim, política de criação de senha ou gravação de credenciais. Os formulários declaram POST para não colocar campos sensíveis na URL antes da hidratação.

O login continua redirecionando para `/dashboard`, exatamente como o ViewModel anterior. O loading acompanha a navegação real com `useTransition`, sem temporizadores artificiais. “Lembrar-me” continua sendo uma opção visual, sem criar persistência de sessão.

Os dois links de recuperação navegam para `/recuperar-senha`; nenhum deles dispara envio. Após um e-mail válido, a interface informa que o serviço ainda está indisponível e que nenhum e-mail foi enviado. Essa limitação foi confirmada pelo usuário.

`RecoverySuccess` está integrado à condição `status === "sent"`, reservada a uma futura resposta bem-sucedida do serviço. O fluxo atual nunca define esse estado. A apresentação foi verificada isoladamente, sem simular sucesso no produto. Sua mensagem não revela a existência de uma conta.

Não foi criada uma redefinição fictícia de senha. Não foram alteradas rotas privadas, perfis de acesso, autorização ou regras de sessão.

## Movimento

O controlador reutiliza `useMotionPreference` do projeto e a Web Animations API do navegador: foto 420 ms, título 450 ms, versículo 450 ms com atraso de 50 ms e formulário 300 ms. A navegação entre as duas rotas anima somente o formulário por 200 ms; o painel e a fotografia permanecem montados. A preferência do sistema e a preferência manual existente são respeitadas, inclusive na rolagem do link de pular para o formulário.

## Verificação

- `npm.cmd run lint`: passou; o script do projeto executa `tsc --noEmit`.
- `npm.cmd run typecheck`: passou.
- `npm.cmd run build`: passou no Next.js 16.3.5.
- `git diff --check`: passou.
- Playwright em Edge isolado, usando build de produção: 309 de 309 verificações passaram, sem exceções do navegador. Resultados completos em `qa-results.json` e script reproduzível em `qa.cjs`.
- Confirmação: cinco verificações de renderização do componente em `confirmation-fixture-results.json`. O fixture não faz requisição, não altera a aplicação e não comprova envio de e-mail.

As duas rotas foram capturadas em 320×568, 360×800, 390×844, 430×932, 768×1024, 1024×768, 1280×720, 1440×810, 1440×900 e 1920×1080. Verificados: ausência de overflow horizontal, foto carregada, tipografia, inputs de 16 px, áreas de toque, crescimento natural, posição do rodapé e traçado acima do título. Em 1440×810, ambas cabem sem rolagem adicional.

Também foram verificados erros de preenchimento/formato, mostrar e ocultar senha sem perder o valor, checkbox, prevenção de duplo envio durante navegação, retorno ao login, histórico do navegador, persistência do shell, teclado, link de pular conteúdo, preferências de movimento, saída HTML sem JavaScript e viewport reduzida de 320×360. Isso simula menor área disponível; não representa um teste com teclado físico de um aparelho móvel.

A Home manteve seu conteúdo principal. O diff das páginas públicas e da área privada não contém mudanças fora do escopo; a alteração pública intencional é o rótulo do Footer. Não há comparação pixel a pixel reivindicada.

Contrastes calculados em superfícies sólidas (`contrast.json`): título 12,60:1, descrição 6,37:1, erro 5,90:1 e botão 12,99:1. A leitura sobre fotografia foi conferida nas capturas.

## Capturas principais

- [Login desktop](login-1440x810.png) e [mobile](login-390x844.png).
- [Recuperação desktop](recuperar-senha-1440x810.png) e [mobile](recuperar-senha-390x844.png).
- [Validação](login-validation.png) e [carregamento da navegação](login-navigation-loading.png).
- [Serviço indisponível desktop](recovery-unavailable-desktop.png) e [mobile](recovery-unavailable-mobile.png).
- Confirmação visual isolada: [desktop](confirmation-fixture-1440x810.png) e [mobile](confirmation-fixture-390x844.png).

## Integração pendente

Autenticação real, verificação de credenciais, persistência de sessão e envio de recuperação continuam sem backend, conforme o comportamento original e a decisão do usuário. A confirmação só deve ser ativada depois de uma resposta real de recuperação. Carregamento, erros de rede e tokens de redefinição deverão acompanhar o serviço quando ele existir.

O versículo foi mantido conforme o texto fornecido. A edição bíblica deverá ser confirmada antes de publicação. Esta entrega é local; não houve publicação ou commit.
