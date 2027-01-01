# Stark Industries — Developer Division · Victor Ramos

Portfólio de Victor Ramos com interface inspirada em HUDs futuristas. Todos os gráficos (reator, painéis, esquemas) são SVG/CSS originais.

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS 3 · Motion · Lucide

## Rodar
```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```

## Versões visuais
A rota `/` é a versão atual. As três novas ficam em rotas próprias, para comparar lado a lado:
- `/montagem`: versão combinada, com a armadura metade pintada e metade desenho técnico, e o caminho dos dados de cada projeto.
- `/montagem-2`: a Montagem com nova primeira tela: nome, função e contato em destaque.
- `/armadura`: vermelho e dourado, peitoral ilustrado.
- `/prancheta`: desenho técnico, com o fluxo de dados de cada projeto.
- `/torre`: cidade ao entardecer, um andar por projeto.

Os textos delas estão em `lib/versoes.ts`; links e destaques vêm de `lib/content.ts`.

## Editar conteúdo
Todo o texto e os links estão em `lib/content.ts`.
- `links.email`: preencha para ativar o canal de e-mail no Contato.
- `links.resume`: coloque o PDF em `public/` e informe o caminho para ativar o currículo.
- `missionLog`: adicione ano de início do curso e experiências.

## Acessibilidade e desempenho
- Intro pulável (botão, Esc ou Enter), exibida uma vez por sessão e omitida com `prefers-reduced-motion`.
- Animações só com `transform`/`opacity`; `MotionConfig reducedMotion="user"`.
- Cursor HUD opcional (botão na barra), só em dispositivos com mouse.
