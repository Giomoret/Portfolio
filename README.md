# Giovanni Alvarenga Moretto

![Giovanni Moretto](https://giomoret.github.io/Portfolio/img/Giovanni_Moretto.png)

## Introdução

Meu nome é Giovanni Alvarenga Moretto e curso Análise e Desenvolvimento de Sistemas (ADS) na Fatec Professor Jessen Vidal, em São José dos Campos. Comecei minha formação em computação no Instituto Federal Catarinense, em Blumenau, onde cursei Ciência da Computação entre 2022 e 2025. Em 2025, ingressei na Fatec para me aprofundar em desenvolvimento de software e aplicar o que aprendi sobre programação, estruturas de dados e bancos de dados em projetos de equipe.

Em paralelo à graduação, sou bolsista de iniciação científica no Instituto Nacional de Pesquisas Espaciais (INPE). No projeto MAPAQUALI, converto para Python rotinas de processamento de parâmetros de qualidade da água. Também testo e documento essas rotinas para facilitar o uso pela equipe de pesquisa.

## Contatos

- [GitHub](https://github.com/Giomoret)
- [LinkedIn](https://www.linkedin.com/in/giovanni-moretto-02b754271/)
- [E-mail](mailto:moretto.gio@gmail.com)
- [Portfólio pessoal](https://giomoret.github.io/Portfolio/)

## Meus Principais Conhecimentos

- **Python e Flask** para desenvolvimento web e automação de rotinas de processamento de dados.
- **Java e JavaFX** para aplicações desktop, interfaces declarativas em FXML e integração de eventos com controladores.
- **HTML, CSS, JavaScript, TypeScript e React** para interfaces, navegação, formulários e visualização de dados.
- **SQL, MySQL e PostgreSQL** para modelagem relacional, persistência e consultas.
- **Git, GitHub e Scrum** para versionamento, colaboração e organização das entregas.

Busco aprofundar arquitetura de aplicações, testes de integração e recuperação de informações para aplicações com inteligência artificial.

## Meus Projetos

[Portfólio acadêmico em PDF — versão parcial, 1º ao 4º semestre](docs/portfolio-academico.pdf)

### Primeiro semestre (2025-1) — Sistema de Gestão de Atestados Médicos

**Cliente.** Trabalhamos para a Fatec São José dos Campos, por meio do CADI (Centro de Aprendizagem em Desenvolvimento e Integração), departamento de extensão da instituição. Recebemos os requisitos do professor Antonio Egydio São Thiago Graça.

**Problema.** Nosso desafio era ajudar a instituição a organizar os atestados enviados pelos estudantes, facilitar a comunicação com professores e coordenação e acompanhar as avaliações individuais de integrantes de equipes Scrum.

**Solução.** Desenvolvemos uma aplicação web para envio e consulta de atestados em PDF, triagem administrativa e consulta de relatórios. Na mesma plataforma, reunimos cadastro de equipes e registro de avaliações de seus membros.

[Repositório GitHub](https://github.com/Galaticos-API/API-1)

![Tela de envio e acompanhamento de atestados](assets/api-1-atestados.png)

#### Tecnologias Utilizadas

Utilizamos as seguintes tecnologias no projeto.

- **Python e Flask** para rotas, formulários e tratamento de requisições no servidor.
- **HTML, CSS, Bootstrap e JavaScript** para estrutura, apresentação e interação das telas.
- **JSON e arquivos de texto** para armazenamento de registros da aplicação.
- **Figma** para o wireframe inicial. **Git e GitHub** para versionamento e documentação de sprints.

#### Contribuições Pessoais

- **Papel no Scrum — Scrum Master.** Acompanhei o andamento do projeto e atualizei no README a situação da terceira sprint e os registros da entrega. [Registro da Sprint 3](https://github.com/Galaticos-API/API-1/commit/7d3c58d6b909312a5f9ae2ce40a5377b2763c6d5)
- **Responsividade.** Adicionei media queries à folha de estilos para reorganizar a grade inicial em uma coluna em telas estreitas. Em alterações seguintes, ajustei a quebra de texto e corrigi a largura da barra de navegação em relação ao cabeçalho. [Grade responsiva](https://github.com/Galaticos-API/API-1/commit/b0b03d59d) · [Quebra de texto](https://github.com/Galaticos-API/API-1/commit/2b5a50c16) · [Barra de navegação](https://github.com/Galaticos-API/API-1/commit/d7279de4b)

#### Hard Skills

| Tecnologia | Nível atual |
| --- | --- |
| CSS | Uso com autonomia |
| Git e GitHub | Uso com autonomia |

#### Soft Skills

- **Organização.** Ao registrar a conclusão da terceira sprint no README, mantive no repositório uma referência comum para consultar o andamento da entrega.
- **Atenção a detalhes.** Refinei a responsividade em etapas, tratando separadamente a disposição da grade, o transbordamento de texto e a largura da navegação em telas menores.

### Segundo semestre (2025-2) — Sistema de Plano de Desenvolvimento Individual

**Cliente.** Trabalhamos com a área de Recursos Humanos da Youtan, empresa de tecnologia e desenvolvimento de software.

**Problema.** Encontramos um cenário em que o RH mantinha Planos de Desenvolvimento Individual (PDIs) em planilhas separadas, o que dificultava a consulta ao histórico dos colaboradores, o acompanhamento de metas e a geração de relatórios.

**Solução.** Desenvolvemos uma aplicação desktop que centraliza usuários, PDIs, objetivos, metas e avaliações de competências. Na interface, incluímos opções para acompanhar os planos e exportar dados dos objetivos para planilha.

[Repositório GitHub](https://github.com/Galaticos-API/API-2) · [Manual do usuário](https://docs.google.com/document/d/1LdOXG7TXHtEoyGheWn9J4pO0AUEJYLoVHNaBGOxyOOE/edit)

#### Tecnologias Utilizadas

Utilizamos as seguintes tecnologias no projeto.

- **Java, JavaFX e FXML** para lógica da aplicação, controladores e definição das telas desktop.
- **CSS do JavaFX** para a apresentação de listas, modais e demais componentes.
- **MySQL e JDBC** para persistência relacional e comunicação entre a aplicação Java e o banco de dados.
- **Apache POI** para gerar planilhas XLSX. **Maven** para gerenciar dependências e a compilação. **Git e GitHub** para versionamento.

#### Contribuições Pessoais

- **Papel no Scrum — Desenvolvedor.** Implementei a primeira versão da listagem de usuários com um `TableView`, colunas ligadas às propriedades do modelo `Usuario` e um controlador associado ao FXML. Também trabalhei na apresentação do menu, das listas e dos modais de cadastro. [Listagem de usuários](https://github.com/Galaticos-API/API-2/commit/235996e3d) · [Menu inicial](https://github.com/Galaticos-API/API-2/commit/07fb03ef7) · [Estilos dos modais](https://github.com/Galaticos-API/API-2/commit/d44ad5910)
- **Tratamento de erros no login.** Alterei o controlador de login e implementei um modal de erro com controlador, FXML e folha de estilos próprios. [Tratamento de erros](https://github.com/Galaticos-API/API-2/commit/f4932d037)
- **Exportação de objetivos.** Adicionei o botão de exportação à tela de objetivos, conectei-o ao controlador e integrei o Apache POI para gerar arquivos `.xlsx`. Usei o seletor de arquivos do JavaFX para que o usuário escolha o local de gravação. [Exportação XLSX](https://github.com/Galaticos-API/API-2/commit/337502493)

#### Hard Skills

| Tecnologia | Nível atual |
| --- | --- |
| Java, JavaFX e FXML | Uso com autonomia |
| CSS do JavaFX | Uso com autonomia |
| Apache POI e Maven | Uso com autonomia |
| Git e GitHub | Uso com autonomia |

#### Soft Skills

- **Foco no usuário.** Trabalhei o feedback visual do login com um modal dedicado e integrei a exportação à própria tela de objetivos, com escolha do destino do arquivo e confirmação de sucesso.
- **Resolução de problemas.** Para atender à necessidade de analisar objetivos em planilha, integrei o seletor de arquivos do JavaFX, a geração do XLSX no controlador e as dependências do Apache POI no Maven.

### Terceiro semestre (2026-1) — Mapa de Oportunidade para Crédito Inclusivo

**Cliente.** Trabalhamos com a DM, empresa de serviços financeiros que atua no mercado de cartões e crédito.

**Problema.** Nosso objetivo era ajudar a empresa a identificar regiões com potencial para expansão sustentável de crédito para públicos pouco atendidos. Para a análise, precisávamos utilizar dados públicos do Banco Central do Brasil e considerar indicadores como saldo da carteira, inadimplência e comportamento regional.

**Solução.** Desenvolvemos um painel web com mapa do Brasil, filtros, gráficos e ranking por Índice de Oportunidade Inclusiva. Incluímos simulações de risco por Monte Carlo. No manual, descrevemos o login como simulado e o assistente da demonstração como baseado em dados simulados e palavras-chave.

[Repositório GitHub](https://github.com/Galaticos-API/API-3) · [Manual do usuário](https://github.com/Galaticos-API/API-3/blob/main/DOCS/manual_usuario.md)

![Painel do Mapa de Oportunidades com indicadores e simulação de Monte Carlo](assets/api-3-dashboard.png)

#### Tecnologias Utilizadas

Utilizamos as seguintes tecnologias no projeto.

- **React, TypeScript, Tailwind CSS e Vite** para componentes, estilização e execução do protótipo de interface.
- **react-simple-maps e Recharts** para o mapa geográfico em SVG e gráficos do protótipo.
- **Python e FastAPI** para coleta, tratamento e disponibilização de dados. **SQLite** para persistência local. **Docker Compose** para executar front-end e back-end juntos, conforme o manual de instalação.
- **SGS do Banco Central** como fonte pública de séries temporais. **Figma** para apoiar a prototipação das telas.

#### Contribuições Pessoais

- **Papel no Scrum — Desenvolvedor.** No diretório `Prototype`, substituí a representação do mapa por marcadores isolados por um SVG geográfico com `react-simple-maps`. Ajustei o layout em tema escuro, a apresentação dos cartões de indicadores e o painel de informações da região ao lado do ranking. [Mapa e dashboard](https://github.com/Galaticos-API/API-3/commit/1703351d3)
- **Documentação técnica do protótipo.** Registrei em `Prototype/prompt.md` as orientações usadas na geração da interface, incluindo a pilha de front-end, a estrutura do painel e os componentes esperados. [Especificação do protótipo](https://github.com/Galaticos-API/API-3/commit/0a7ec6f4c)

#### Hard Skills

| Tecnologia | Nível atual |
| --- | --- |
| React, TypeScript e Tailwind CSS | Uso com autonomia |
| react-simple-maps e Recharts | Uso com ajuda |
| Vite | Uso com autonomia |

#### Soft Skills

- **Comunicação técnica.** Versionei as orientações de geração do painel junto ao protótipo. Assim, a equipe passou a ter acesso ao artefato que descrevia as decisões de interface e as bibliotecas selecionadas.
- **Adaptabilidade.** Para representar os territórios com maior clareza, adotei uma biblioteca cartográfica e ajustei o painel para mostrar o mapa, os indicadores e o detalhamento regional na mesma visualização.

### Quarto semestre (2026-2) — Sinapse

**Cliente.** Trabalhamos com a PRO4TECH, fábrica de software que atua no desenvolvimento de soluções digitais com equipes Scrum e esteira DevOps.

**Problema.** Nosso desafio era ajudar a PRO4TECH a estruturar requisitos de maneira consistente e recuperar informações de projetos anteriores. A dispersão de documentos e decisões dificultava o reaproveitamento de conhecimento e a identificação de profissionais com experiência relevante.

**Solução.** Desenvolvemos uma plataforma web com backlog hierárquico, validação de especificações e acervo pesquisável. Incluímos um copiloto para auxiliar na revisão de requisitos. No chat, usamos recuperação de informações para responder com citações do acervo, respeitando as permissões de acesso.

[Repositório GitHub](https://github.com/Galaticos-API/API-4) · [Relatório de regressão final](https://github.com/Galaticos-API/API-4/blob/main/docs/qa/S3-17-release-final.md)

![GIF do fluxo principal do Sinapse](https://raw.githubusercontent.com/Galaticos-API/API-4/main/docs/media/sinapse-workflow.gif)

[Abrir GIF do fluxo principal do Sinapse](https://github.com/Galaticos-API/API-4/blob/main/docs/media/sinapse-workflow.gif)

#### Tecnologias Utilizadas

Utilizamos as seguintes tecnologias no projeto.

- **React, TypeScript e Vite** para a aplicação web, formulários, busca e chat. **Vitest e Testing Library** para testes de componentes.
- **Node.js, Express e TypeScript** para a API REST, sessões, autorização e processamento em segundo plano.
- **PostgreSQL e pgvector** para persistência relacional e recuperação textual e vetorial.
- **Python, FastAPI, pypdf e python-docx** para o serviço de IA e extração de texto dos documentos.
- **Ollama, bge-m3 e Qwen 2.5** para geração local de embeddings e de respostas.
- **Docker Compose** para executar os serviços em conjunto. **GitHub Actions** para integração contínua e execução de testes.

#### Contribuições Pessoais

- **Papel no Scrum — Desenvolvedor.** Implementei login, logout, recuperação de sessão, proteção de rotas e retorno ao destino original no front-end. Também integrei a listagem e o formulário de projetos ao contrato do servidor, com tratamento dos estados vazio, carregando, inválido e erro. [Autenticação](https://github.com/Galaticos-API/API-4/commit/703916051) · [Formulário de projetos](https://github.com/Galaticos-API/API-4/commit/d75d8326f)
- **Backlog e acervo.** Implementei o arquivamento em cascata com prévia de impacto e participei da carga inicial do acervo. Contribuí para a ingestão assíncrona de documentos, a sincronização do índice de itens e decisões e a busca que abre o resultado na fonte correspondente. [Arquivamento](https://github.com/Galaticos-API/API-4/commit/2fa3da0bd) · [Carga inicial](https://github.com/Galaticos-API/API-4/commit/3c050c25a) · [Ingestão](https://github.com/Galaticos-API/API-4/commit/da75dbefc) · [Indexação](https://github.com/Galaticos-API/API-4/commit/3672ad0b3) · [Busca](https://github.com/Galaticos-API/API-4/commit/f49b997aa)
- **Copiloto.** Contribuí para os modos que identificam lacunas na especificação e padronizam o texto por nível do backlog. Participei de verificações que cobrem a indisponibilidade do serviço de IA durante a edição. [Modos do copiloto](https://github.com/Galaticos-API/API-4/commit/746fb6ebc)
- **Chat com evidências.** Trabalhei na validação da cobertura das respostas, na indicação de evidência insuficiente, na busca limitada aos projetos autorizados e na navegação pelas citações. Como registrei nas minhas atividades, também participei da conclusão da busca por experiência profissional (S3-11), que relaciona profissionais, projetos e evidências disponíveis no acervo. [Validação de evidências](https://github.com/Galaticos-API/API-4/commit/485f3d708) · [Busca autorizada](https://github.com/Galaticos-API/API-4/commit/ff19d6153) · [Escopo e citações na interface](https://github.com/Galaticos-API/API-4/commit/302189b0c)

#### Hard Skills

| Tecnologia | Nível atual |
| --- | --- |
| React, TypeScript e Vite | Uso com autonomia |
| Node.js e Express | Uso com autonomia |
| PostgreSQL | Uso com autonomia |
| pgvector e Ollama | Uso com ajuda |
| Python e FastAPI | Uso com autonomia |
| Vitest, Testing Library, Docker Compose e GitHub Actions | Uso com autonomia |

#### Soft Skills

- **Colaboração.** Alinhei a autenticação da interface ao contrato do servidor e integrei a tela de projetos a esse fluxo, conciliando proteção de rotas, permissões e tratamento dos estados do formulário. [Integração da autenticação](https://github.com/Galaticos-API/API-4/commit/cf2ce2646)
- **Pensamento crítico.** Ao revisar as respostas do chat, tratei situações em que as fontes cobriam apenas parte da pergunta. Ajustei a validação de cobertura e os testes de regressão para que o chat informasse ao usuário quando o acervo era insuficiente. [Ajuste e testes de cobertura](https://github.com/Galaticos-API/API-4/commit/485f3d708)
