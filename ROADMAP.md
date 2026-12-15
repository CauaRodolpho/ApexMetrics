# Roadmap — ApexMetrics

**Base:** revisão exploratória de 14/12/2026 e leitura do código atual. **Estado:** parcialmente implementado; aceite integral ainda depende de homologação.

[Aplicação na Vercel](https://fullstack-formula1.vercel.app/) · [README](README.md) · [Padrão de documentação](docs/README_GUIDE.md) · [Revisão de origem](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md)

Preservar o fluxo de dados que funcionou e corrigir acessibilidade, preferências e cenários de falha das fontes.

## Prioridades e aceite

### F01 · P2 — Pular para o conteúdo sem trocar de rota

- [ ] Implementação e validação pendentes.
- **Como implementar:** Localizar o skip link no shell Angular e corrigir a âncora/foco para o conteúdo da rota corrente.
- **Aceite:** Em /dashboard, /drivers e /statistics, Tab+Enter leva ao conteúdo sem abrir a landing.
- **Dependências:** Nenhuma dependência externa.

### F02 · P2 — Favoritos normalizados

- [ ] Implementação e validação pendentes.
- **Como implementar:** Revisar o serviço de catálogo e `Frontend/src/app/features/settings/settings.ts`: usar IDs estáveis, migrar aliases locais e eliminar opções duplicadas.
- **Aceite:** “Red Bull Racing (atual)” e “Red Bull” não aparecem como escolhas equivalentes; favorito salvo sobrevive ao reload.
- **Dependências:** Confirmar mapeamento de IDs das fontes sem alterar dados esportivos.

### F03 · P2 — Perfil de exemplo explícito

- [ ] Implementação e validação pendentes.
- **Como implementar:** Rotular a identidade local de exemplo ou iniciar como visitante; manter claro que não é login em conta de terceiros.
- **Aceite:** Primeiro acesso explica a personalização local; mudança de nome aparece apenas no próprio navegador.
- **Dependências:** Definir a apresentação desejada do perfil padrão.

### F04 · P1 — Cache e falhas de fontes testados

- [ ] Implementação e validação pendentes.
- **Como implementar:** Testar backend com timeout, fonte parcial, resposta vazia e payload inválido; manter origem, horário e estado de atualização claros.
- **Aceite:** Erro em uma fonte não apaga dados úteis das demais; dados antigos são identificados como cache.
- **Dependências:** Fixtures versionadas; não depender de API externa ao vivo na suíte.

### F05 · P2 — Comparações e gráficos consistentes

- [ ] Implementação e validação pendentes.
- **Como implementar:** Expandir specs para trocar pilotos, compartilhar URL, impedir duplicados e conferir tabela/gráfico em pontuação ausente e mudança de temporada.
- **Aceite:** URL reaberta restaura a comparação; tabela e gráfico usam os mesmos dados.
- **Dependências:** Comparar uma amostra com as fontes antes de declarar exatidão da temporada.

### F06 · P2 — Acessibilidade e responsividade

- [ ] Implementação e validação pendentes.
- **Como implementar:** Conferir tabelas, contraste, fonte ampliada, navegação lateral e gráficos por teclado em telas estreitas.
- **Aceite:** Conteúdo permanece acessível com zoom e movimento reduzido; rolagem de gráfico não desloca a página inteira.
- **Dependências:** Dispositivo físico/leitor de tela para concluir homologação.

## Como vamos implementar

1. Reproduzir o problema na versão publicada e registrar entrada, resultado atual e resultado esperado.
2. Abrir uma branch curta por grupo de mudanças, por exemplo `fix/ID-descricao`, a partir da main atual. Evitar misturar várias aplicações em uma correção.
3. Alterar a fonte da regra antes de ajustar só o texto visual; incluir teste de regressão quando houver cálculo, permissão, contrato ou persistência.
4. Executar os comandos existentes do projeto e o cenário manual da tarefa; usar dados sintéticos e ambiente separado para operações persistentes.
5. Revisar o diff, publicar preview quando disponível e validar o fluxo. Após integração, aguardar deploy e executar smoke no endereço publicado.
6. Atualizar este roadmap e o README com evidência: commit/PR, comandos/resultados, ambiente e data. Manter pendente o que depende de operação externa ou teste real.

### Critério comum de conclusão

Uma tarefa só fica concluída com comportamento aceito, verificação correspondente e documentação atualizada. Build verde sozinho não comprova integração, entrega de e-mail, segurança ou acessibilidade.

Matriz de interface planejada: 320, 390, 768, 1024 e 1440 pixels; teclado, foco, zoom, temas existentes e movimento reduzido. Testar também teclado virtual/toque em dispositivo físico. Não registrar essa matriz como aprovada antes de executá-la.

## Sequência

- **Etapa 1:** regras e consistência — tarefas P1 e dependências que impedem resultado correto.
- **Etapa 2:** experiência e resiliência — tarefas P2 de fluxo, conteúdo e falhas externas.
- **Etapa 3:** homologação — testes completos, acessibilidade, mobile físico e evidências.

Não há prazo fechado nem tarefas de aplicativo concluídas por esta atualização documental. A estimativa deve ser feita após reproduzir o cenário e conferir dependências.

## Comandos de validação

`npm --prefix Backend test`, `npm --prefix Frontend test -- --watch=false`, `npm run test:vercel`, `npm run build:vercel` e `npm run format:check`; instalar dependências de cada camada antes.

Os comandos foram conferidos nos manifests. Esta rodada documental não executou novamente builds e suítes de todas as aplicações.

## Execução de 14/12/2026

Skip link mantém rota; aliases de equipe normalizados; Visitante/Perfil local como padrão; testes de preferências e foco.

22 testes backend, 30 frontend antes de restaurar também a regressão existente de colapso, 2 hosting; build passou.

Comparações já possuíam regressões para URL, duplicatas, troca e falta de pontos. Homologação física e comparação com fonte ao vivo continuam pendentes.

Os itens sem aceite integral permanecem abertos. Evidências em `docs/IMPLEMENTATION-2026-12-14.md`.
