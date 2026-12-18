# ApexMetrics

Explore classificações, equipes, circuitos e evolução do campeonato de Fórmula 1. Angular e Express conectam uma API própria às fontes Jolpica F1 e OpenF1.

**Estado:** projeto de portfólio publicado; sem telemetria ao vivo.

[**Aplicação na Vercel**](https://fullstack-formula1.vercel.app/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![Apresentação de ApexMetrics em dispositivos](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/apexmetrics-devices.webp)

## O projeto

Reúne dados esportivos em uma interface de consulta, com normalização das respostas e tratamento de falhas parciais. Projeto independente, sem afiliação à Formula 1, equipes ou pilotos.

## Demonstração

1. [Abra o painel](https://fullstack-formula1.vercel.app/dashboard) e veja quem lidera a temporada.
2. Em [Estatísticas](https://fullstack-formula1.vercel.app/statistics), escolha dois pilotos e compare a evolução dos pontos.
3. Copie o endereço da página para compartilhar o duelo com os mesmos pilotos selecionados.

## Funcionalidades

- **Painel:** líderes do campeonato, classificação, próximo GP e evolução de pontos.
- **Pilotos:** busca, perfil selecionável e comparação de pontos entre companheiros.
- **Equipes:** classificação, ficha técnica, pilotos, carros e logos coloridos.
- **Calendário:** circuitos, programação das sessões, sprints e contagem regressiva.
- **Estatísticas:** histórico acumulado, comparação livre entre dois pilotos, ranking das últimas cinco corridas e distância para o líder de cada etapa, com gráficos e tabelas de consulta.
- **Personalização:** favoritos, fonte, contraste e fuso horário, salvos no navegador.
- **Navegação:** layout para celular, perfis compartilháveis pela URL e suporte ao teclado.

## Tecnologias e decisões

| Tecnologia ou fonte       | Responsabilidade                                                      |
| ------------------------- | --------------------------------------------------------------------- |
| Angular                   | Componentes standalone, Signals, rotas sob demanda e integração HTTP. |
| TypeScript                | Contratos e tipos do frontend e do backend.                           |
| Node.js + Express         | Endpoints, regras de negócio e normalização dos dados externos.       |
| API própria               | Catálogo editorial de equipes e circuitos, organizado por temporada.  |
| Jolpica F1                | Classificações, calendário e resultados de corridas e sprints.        |
| OpenF1                    | URLs das fotos dos pilotos.                                           |
| Vitest + Node Test Runner | Testes do frontend, backend e pacote Vercel.                          |
| Prettier + GitHub Actions | Formatação compartilhada e verificações automatizadas.                |
| Vercel                    | Frontend estático e API Node no mesmo domínio.                        |

Jolpica e OpenF1 são fontes independentes, não APIs oficiais da Formula 1. Imagens dos carros, logos e traçados são arquivos estáticos; nossa API fornece suas URLs. Os gráficos são calculados a partir dos resultados recebidos.

## Decisões técnicas

### Análises de pilotos

Na página de estatísticas, escolha quaisquer dois pilotos com resultados publicados na mesma temporada. A comparação mostra a classificação disponível e os pontos calculados pelos resultados separadamente, além de vitórias, pódios de GPs e evolução de pontos. O botão de troca inverte o duelo; o mesmo piloto não pode ocupar os dois lados.

O ranking recente soma os pontos dos últimos cinco GPs publicados e das sprints correspondentes. A distância para o líder usa o maior acumulado dos resultados **em cada etapa**, incluindo empates; zero indica liderança. As telas explicam a diferença entre pontos calculados e ajustes exclusivos do campeonato.

A seleção pode ser compartilhada pela URL: `/statistics?analysis=comparison&driverA=max_verstappen&driverB=leclerc`. As outras análises usam `analysis=recent` e `analysis=gap`. As novas análises carregam independentemente do resumo de estatísticas; dados ausentes são indicados na interface.

### Organização e integração

- **Backend intermediário:** reúne as fontes, transforma as respostas e mantém o Angular separado das particularidades dos provedores.
- **Clientes HTTP separados:** Jolpica e OpenF1 possuem regras próprias de consulta e validação. Fotos indisponíveis não bloqueiam a classificação.
- **Validação em execução:** os campos externos consumidos são verificados antes do mapeamento; tipos TypeScript não substituem essa etapa.
- **Cache e deduplicação:** reduzem chamadas repetidas. Consultas concorrentes ao mesmo recurso podem compartilhar a requisição em andamento.
- **Carregamento independente:** equipes e circuitos preservam os dados carregados quando a outra consulta falha; a nova tentativa busca o recurso pendente.
- **Catálogo por temporada:** dados editoriais ficam em arquivos tipados. Um ano sem cadastro retorna 404, sem reaproveitar silenciosamente informações de outra temporada.
- **Deploy na mesma origem:** a Vercel serve o Angular e encaminha `/api/v1` à função Express. O navegador não depende de um endereço localhost em produção.

O deploy está definido em `vercel.json`, com importação pela raiz do repositório. Veja o [guia de publicação na Vercel](docs/DEPLOY_VERCEL.md).

## Arquitetura

```mermaid
flowchart LR
    Angular[Frontend Angular] -->|HTTP /api/v1| Backend[Backend Node e Express]
    Backend --> Catalogo[Catálogo próprio por temporada]
    Backend --> Jolpica[Jolpica: classificações e resultados]
    Backend --> OpenF1[OpenF1: fotos dos pilotos]
    Catalogo --> Assets[URLs de imagens estáticas]
```

O Angular conversa com nosso backend. Controllers cuidam de HTTP; services concentram regras e integrações; clientes separados consultam os provedores. O frontend recebe contratos normalizados, em vez de depender diretamente dos formatos externos.

```text
Frontend/src/app/
  features/           Páginas e interações por funcionalidade
  core/models/        Contratos usados pelo frontend
  core/services/      HTTP, estado compartilhado e preferências
  shared/             Componentes e estilos reutilizáveis
Backend/src/
  routes/             URLs da API
  controllers/        Entrada, validação de parâmetros e resposta HTTP
  services/           Domínio, clientes externos, validadores e cache
  config/seasons/     Cadastros editoriais por temporada
  types/              Contratos do backend e das fontes externas
api/                  Entrada da função Node na Vercel
hosting/              Testes do pacote Vercel
docs/                 Guias e capturas do projeto
```

Consulte os [endpoints e exemplos da API](docs/API.md).

## Executar localmente

**Pré-requisitos:** Node.js **24.x**, npm e acesso à internet para consultar as fontes externas.

Na raiz do repositório, instale as dependências:

```powershell
npm ci
npm ci --prefix Backend
npm ci --prefix Frontend
```

Em um terminal, inicie a API:

```powershell
npm run dev --prefix Backend
```

Em outro terminal, inicie o frontend:

```powershell
npm start --prefix Frontend
```

Abra [http://localhost:4200](http://localhost:4200). A API responde em [http://localhost:3333/api/v1](http://localhost:3333/api/v1), e o proxy do Angular encaminha as consultas de `/api/v1` ao backend.

### Variáveis de ambiente

Os valores padrão permitem executar sem criar um `.env`. Para personalizar, copie `Backend/.env.example` para `Backend/.env` e inicie o backend dentro de `Backend`, para que o dotenv carregue esse arquivo:

```powershell
cd Backend
npm run dev
```

| Variável          | Padrão                           | Finalidade                                      |
| ----------------- | -------------------------------- | ----------------------------------------------- |
| `PORT`            | `3333`                           | Porta do backend local.                         |
| `CORS_ORIGIN`     | `http://localhost:4200`          | Origem permitida para consultas entre domínios. |
| `F1_API_BASE_URL` | `https://api.jolpi.ca/ergast/f1` | Origem da Jolpica usada pelo backend.           |

Não é necessária chave de API para as consultas utilizadas. Arquivos `.env` não devem ser enviados ao Git. Se mudar a porta local da API, ajuste também `Frontend/proxy.conf.json`.

## Validação

Execute os comandos abaixo a partir da raiz:

```powershell
# Regras de domínio e integrações do backend
npm test --prefix Backend

# Comportamento do frontend e consultas HTTP simuladas
npm test --prefix Frontend -- --watch=false

# Build de produção e testes do pacote Vercel
npm run build:vercel
npm run test:vercel

# Conferência de formatação
npm run format:check
```

Para aplicar a formatação, use `npm run format`. O GitHub Actions verifica formatação, builds e testes. Os testes cobrem, entre outros casos, respostas externas inválidas, falhas parciais, concorrência, pontos das sprints e seleção do catálogo por temporada. Eles não substituem a revisão no navegador ou a verificação em produção.

## Limites atuais

- A atualização e a disponibilidade dos dados dependem das fontes externas. Não há transmissão nem telemetria ao vivo.
- O cache é em memória por instância: pode desaparecer em reinícios e não é compartilhado entre instâncias da Vercel.
- O histórico exige várias consultas no primeiro acesso. A soma dos resultados pode diferir de ajustes aplicados exclusivamente à classificação do campeonato.
- O catálogo editorial disponível é de **2026**. Fichas técnicas e assets precisam de revisão para novas temporadas.
- Preferências ficam no navegador. Não há conta própria, sincronização entre dispositivos, banco de dados ou CRUD público do catálogo.
- A versão Vercel renderiza as páginas no cliente. Ainda não existe uma suíte completa de testes de ponta a ponta nem uma auditoria formal de acessibilidade.
- O build possui um aviso de tamanho do CSS da landing, abaixo do limite que impede a compilação.

## Minha contribuição e aprendizados

Desenvolvimento de integração Full Stack com catálogo por temporada, clientes de fontes externas, contratos normalizados e análises de resultados. As decisões acima documentam os compromissos da implementação. IA foi utilizada como apoio ao desenvolvimento e à revisão, incluindo testes e integração de APIs.

## Próximos passos

A prioridade é melhorar a navegação por teclado, a persistência das preferências e a recuperação quando uma fonte de dados falha.

### Painéis em estudo

A primeira proposta é uma **Central de Corrida** para acompanhar como cada piloto saiu da posição de largada e chegou ao resultado final. O primeiro passo será verificar a cobertura dos dados por volta em GPs já encerrados. Uma mudança de posição pode resultar de uma parada ou abandono, por isso o painel deverá distinguir essas situações de uma ultrapassagem confirmada.

| Painel      | Pergunta que a análise deve responder                                                           |
| ----------- | ----------------------------------------------------------------------------------------------- |
| Performance | Qual piloto manteve o ritmo mais regular em voltas comparáveis?                                 |
| Estratégias | Como a escolha de pneus e o momento das paradas afetaram a posição na pista?                    |
| Campeonato  | Como ficaria a classificação em diferentes cenários de chegada?                                 |
| Circuitos   | Como os resultados de um piloto variaram no mesmo circuito ao longo dos anos?                   |
| Telemetria  | Em quais trechos de uma volta registrada os pilotos aceleraram ou frearam em pontos diferentes? |
| Histórico   | Como o desempenho de uma equipe mudou de uma temporada para outra?                              |

Esses painéis ainda não estão disponíveis. A implementação depende da cobertura histórica e dos limites de consulta das fontes. A proposta de telemetria usa sessões encerradas.

## Créditos e fontes

Desenvolvido por **Cauã Rodolpho**.

Ferramentas de IA foram utilizadas como apoio ao desenvolvimento e à revisão de soluções, incluindo testes e integração de APIs.

- [Perfil no GitHub](https://github.com/CauaRodolpho)
- [Código-fonte](https://github.com/CauaRodolpho/FullStack-Formula1)
- [Sugestões e problemas](https://github.com/CauaRodolpho/FullStack-Formula1/issues)

Dados fornecidos por [Jolpica F1](https://github.com/jolpica/jolpica-f1) e [OpenF1](https://openf1.org/). As fontes das imagens e dos traçados estão registradas em [ASSETS.md](ASSETS.md) e nos manifests de `Frontend/public`.

Projeto independente de portfólio, sem afiliação à Formula 1, equipes ou pilotos. Marcas e imagens pertencem aos respectivos titulares; a indicação de origem não concede uma licença de redistribuição.

## Capturas complementares

### Notebook

![Notebook](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/apexmetrics-notebook.webp)

### Tablet

![Tablet](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/apexmetrics-tablet.webp)

### Celular

![Celular](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/apexmetrics-phone.webp)

## Autor e uso

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
