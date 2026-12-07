import koiAero from "../assets/koi-aero.png";
import koiCenso from "../assets/koi-censo.jpg";
import aerocode from "../assets/aerocode.png";
import motoristasAgregados from "../assets/motoristas-agregados.png";

export const projects = [
  {
    id: 1,
    title: "Análise do Censo 2022 em São José dos Campos",
    status: "Concluído",
    image: koiCenso,

    description:
      "Análise interativa dos dados dos Censos 2010 e 2022, com indicadores sobre população jovem, emprego, renda, escolaridade e distribuição etária em São José dos Campos e municípios próximos.",

    context:
      "Projeto desenvolvido para apoiar a Secretaria de Planejamento Urbano de São José dos Campos na transformação de tabelas do Censo do IBGE em informações visuais para análise municipal. O estudo dá destaque à população jovem, de 15 a 29 anos, e compara os dados de 2010 e 2022.",

    challenge:
      "Tratar e padronizar tabelas do IBGE de diferentes anos e temas para produzir indicadores comparáveis e apresentar os resultados de forma clara, permitindo observar a estrutura etária e aspectos de emprego, renda e escolaridade entre São José dos Campos, o estado e municípios da região.",

    action:
      "Atuei como Product Owner, refinando e priorizando o backlog, alinhando o escopo e as entregas com a equipe e organizando a documentação e as demonstrações das sprints. Também contribuí no desenvolvimento: estruturei e tornei responsivo o site em Flask, integrei gráficos interativos do Plotly preparados no Google Colab e desenvolvi páginas e análises como a pirâmide etária e a proporção de jovens.",

    result:
      "O site apresenta visualizações interativas para seis temas: proporção de jovens, jovens empregados, nível de instrução, distribuição etária, formação superior em Ciência da Computação e distribuição salarial. Os gráficos permitem comparar dados de 2010 e 2022 e consultar análises documentadas em notebook e planilhas. O backlog do projeto registra 15 histórias de usuário concluídas em três sprints.",

    softSkills: [
      "Atuação como Product Owner, refinando e priorizando o backlog do projeto",
      "Alinhamento de escopo e entregas com a equipe e organização das demonstrações das sprints",
      "Organização da documentação do projeto e comunicação das análises por meio de visualizações",
    ],

    hardSkills: [
      "Tratamento e padronização de tabelas censitárias com Pandas e NumPy",
      "Análise comparativa de indicadores demográficos e socioeconômicos entre 2010 e 2022",
      "Criação de visualizações interativas com Plotly e integração de gráficos exportados em JSON",
      "Desenvolvimento de páginas web com Flask, Jinja2, HTML e CSS",
      "Estruturação de layout responsivo e templates reutilizáveis",
    ],

    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Plotly",
      "Flask",
      "Jinja2",
      "HTML",
      "CSS",
      "JavaScript",
      "Google Colab",
      "Git",
    ],

    contributionDesc: "Contribuições em destaque:",

    contribution: [
      "Como Product Owner, refinei e priorizei o backlog, alinhei as entregas com a equipe e organizei a documentação e as demonstrações das sprints.",
      "Estruturei o layout responsivo do site e organizei os templates Flask para reutilizar a estrutura comum entre as páginas de análise.",
      "Integrei ao site os gráficos interativos feitos no Google Colab com Plotly, carregando as visualizações exportadas em JSON.",
      "Desenvolvi a visualização da pirâmide etária e sua análise comparativa entre 2010 e 2022.",
      "Contribuí para as páginas e visualizações de proporção de jovens, distribuição etária, renda e formação em Ciência da Computação.",
      "Organizei no repositório de documentação o notebook de análise e as planilhas utilizadas nos indicadores do Censo.",
    ],

    github: "https://github.com/koitech-API/ProjectAPI",
    demo: "https://www.youtube.com/watch?v=WkD1yPfPB5A",
  },

  {
    id: 2,
    title: "Plataforma de Conteúdo Técnico de Normas Aeronáuticas",
    status: "Concluído",
    image: koiAero,

    description:
      "Plataforma para cadastrar, consultar e rastrear normas aeronáuticas, com versões em PDF, referências, tags e solicitações de conteúdo.",

    context:
      "Projeto institucional desenvolvido para uma organização que utiliza normas técnicas em atividades de engenharia. A solução é dividida em três repositórios: documentação, servidor e aplicação web.",

    challenge:
      "Tornar mais rápida a localização das normas e manter sua rastreabilidade, incluindo histórico de versões, arquivos PDF, relações entre normas, classificação por tags e acesso controlado por perfil.",

    action:
      "Atuei como Product Owner, alinhando requisitos e definindo o escopo e as prioridades com o cliente e a equipe, além de organizar o backlog do projeto. Também contribuí no código: desenvolvi telas e fluxos de busca, consulta de normas e versões, cadastro, solicitações e administração de usuários; no servidor, implementei login com JWT, upload de PDFs de versões e endpoints de solicitação de normas.",

    result:
      "A plataforma reúne cadastro e pesquisa de normas por código, título, área, órgão emissor e tags; permite consultar versões e normas referenciadas, manter documentos PDF e encaminhar solicitações de novas normas e notas para análise. O produto foi organizado em três sprints, com 19 histórias de usuário registradas como concluídas no backlog do projeto.",

    softSkills: [
      "Atuação como Product Owner, alinhando requisitos e escopo com o cliente e a equipe",
      "Organização e priorização do backlog e acompanhamento das histórias e entregas",
      "Colaboração com a equipe no desenvolvimento da solução distribuída em diferentes repositórios",
    ],

    hardSkills: [
      "Desenvolvimento de interfaces responsivas para pesquisa, cadastro e consulta de normas com React e TypeScript",
      "Implementação de endpoints REST para solicitações de normas com Node.js e Fastify",
      "Implementação de fluxos de cadastro e consulta de versões, incluindo upload e exibição de PDFs",
      "Implementação de autenticação JWT e permissões de acesso por perfil",
      "Integração entre aplicação web e servidor organizados em repositórios separados",
    ],

    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Docker",
      "React Router",
      "JWT",
      "Git",
      "JavaScript",
      "HTML5",
      "CSS",
    ],

    contributionDesc: "Contribuições em destaque:",

    contribution: [
      "Como Product Owner, alinhei requisitos com o cliente e a equipe, organizei e priorizei o backlog e acompanhei as histórias ao longo das entregas.",
      "Desenvolvi interfaces de pesquisa, cadastro e visualização de normas, com filtros por título, código, área e órgão emissor, além de navegação por versões e normas referenciadas.",
      "Implementei fluxos de cadastro e consulta de versões, incluindo upload e exibição de arquivos PDF e tratamento do status de versões obsoletas.",
      "Implementei no servidor o login com JWT e endpoints para criar e atualizar solicitações de normas.",
      "Desenvolvi telas de solicitação, análise e aprovação ou rejeição de normas, além de fluxos de cadastro, edição e consulta de usuários.",
      "Ajustei a aplicação e o servidor para aplicar as permissões de acesso por perfil nas páginas e operações de normas.",
    ],

    github: "https://github.com/KoiTech-Aero",
    demo: "https://www.youtube.com/watch?v=eS4vuLcupuk",
  },

  {
    id: 3,
    title: "Aerocode",
    status: "Concluído",
    image: aerocode,

    description:
      "Sistema web full stack para gerenciar a produção de uma fabricante fictícia de aeronaves, do cadastro de aeronaves ao acompanhamento de etapas, peças, testes e relatórios.",

    context:
      "Projeto acadêmico full stack que simula a operação de uma fabricante de aeronaves. Reúne dados de aeronaves, funcionários, etapas de produção, peças, testes e relatórios em uma aplicação com perfis de administrador, engenheiro e operador.",

    challenge:
      "Manter os registros relacionados e aplicar regras de negócio coerentes ao fluxo de produção, como transições válidas de status, responsáveis obrigatórios em etapas concluídas, integridade dos testes e acesso conforme a função de cada usuário.",

    action:
      "Estruturei o back-end em rotas, controllers, services e repositories, com persistência em MySQL via Prisma. Implementei autenticação JWT, hash de senhas com Bcrypt e autorização por perfil (RBAC), além de interfaces React para os principais fluxos de cadastro, listagem e detalhes. Também medi o desempenho das consultas da API com Autocannon.",

    result:
      "A aplicação centraliza o acompanhamento da produção, com regras para o avanço de etapas, peças e testes, geração de relatórios e controle de acesso por perfil. O projeto inclui documentação de instalação, estrutura, entidades e regras de negócio, além de um relatório de desempenho que mede latência, processamento e resposta em sete endpoints, com cenários de 1, 5 e 10 usuários simultâneos.",

    softSkills: [
      "Levantamento de requisitos e organização das tarefas necessárias ao projeto",
      "Análise crítica do desempenho da aplicação com base em testes de carga",
      "Elaboração de documentação técnica sobre regras de negócio, uso da aplicação e análise de desempenho",
    ],

    hardSkills: [
      "Estruturação de APIs REST em camadas com rotas, controllers, services e repositories",
      "Persistência de dados em MySQL com Prisma ORM",
      "Implementação de autenticação JWT, hash de senhas com Bcrypt e autorização por perfil (RBAC)",
      "Desenvolvimento de interfaces com React, TypeScript e Tailwind CSS",
      "Execução de testes de carga em endpoints com Autocannon",
    ],

    tech: [
      "Node.js",
      "TypeScript",
      "Prisma ORM",
      "MySQL",
      "Fastify",
      "Vite",
      "React",
      "JavaScript",
      "React Router",
      "Axios",
      "Tailwind CSS",
      "Bcrypt",
      "Autocannon",
      "JSON Web Token",
    ],

    contributionDesc: "Contribuições em destaque:",

    contribution: [
      "Estruturei o back-end em rotas, controllers, services e repositories e implementei persistência MySQL com Prisma.",
      "Implementei endpoints e regras de negócio para aeronaves, funcionários, usuários, etapas, peças, testes e relatórios.",
      "Desenvolvi login com JWT, hash de senhas com Bcrypt e proteção de rotas por perfil de acesso (RBAC).",
      "Implementei interfaces e fluxos de cadastro, listagem, edição e detalhes para aeronaves, usuários, etapas, peças, testes e relatórios.",
      "Modelei e apliquei regras de transição dos status de produção, validação de vínculos e proteção da integridade de etapas e testes.",
      "Realizei testes de carga com Autocannon em sete endpoints, simulando 1, 5 e 10 usuários simultâneos, e documentei os resultados de latência, processamento e resposta.",
    ],

    github: "https://github.com/hiGuigo/aerocode",
    demo: "#",
  },

  {
    id: 4,
    title: "Plataforma de Controle de Motoristas Agregados",
    status: "Concluído",
    image: motoristasAgregados,

    description:
      "Plataforma para acompanhar viagens, utilização e rentabilidade de motoristas agregados, apoiando decisões operacionais de uma transportadora.",

    context:
      "Projeto em equipe desenvolvido para a Newelog. A plataforma consolida dados operacionais para dar visibilidade à atividade, disponibilidade e retorno financeiro dos motoristas agregados.",

    challenge:
      "Integrar dados de viagens e manifestos a indicadores claros de utilização e rentabilidade, com fluxos adequados para gestores e operadores.",

    action:
      "Contribuí no back-end e no front-end: implementei importação de manifestos no microserviço operacional, recursos de análise de utilização e rentabilidade, e telas e filtros para acompanhar e comparar o desempenho dos motoristas.",

    result:
      "A plataforma oferece importação de manifestos, acompanhamento de viagens e indicadores como utilização, frequência e rentabilidade, além de recursos para comparar e filtrar o desempenho dos motoristas.",

    softSkills: [
      "Colaboração com a equipe em sprints, seguindo práticas ágeis e cerimônias do Scrum",
      "Organização e acompanhamento de tarefas no Jira, atendendo aos requisitos e prazos acordados",
      "Abertura a feedbacks e participação em code reviews para aprimorar a qualidade das entregas",
    ],

    hardSkills: [
      "Implementação de endpoints HTTP seguindo princípios REST com Java e Spring Boot",
      "Desenvolvimento de interfaces web com React, TypeScript e Tailwind CSS",
      "Criação de consultas e manipulação de dados relacionais com PostgreSQL e Spring Data JPA",
      "Criação de testes automatizados para validar endpoints e comportamentos implementados",
    ],

    tech: [
      "Java 21",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "PostgreSQL",
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Flyway",
      "Docker Compose",
      "Gradle",
      "JUnit",
      "Git",
    ],

    contributionDesc: "Minhas contribuições:",

    contribution: [
      "Implementei a importação de manifestos no microserviço operacional, incluindo integração com o serviço de relatórios, mapeamento dos dados e testes do serviço.",
      "Criei a visualização gráfica da porcentagem de utilização dos motoristas, com consulta dos dados e filtros por período.",
      "Corrigi cálculos e regras de utilização e frequência dos motoristas, alinhando os dados exibidos entre front-end e back-end.",
      "Implementei endpoints e consultas de rentabilidade média por motorista e desenvolvi a tela de comparação de desempenho.",
      "Ajustei métricas exibidas na listagem de viagens, incluindo quilometragem e remoção de campos de estimativa.",
      "Implementei endpoint, filtros e modal de filtros para o ranking de motoristas, com testes e ajustes a partir de code review.",
    ],

    github: "https://github.com/OmniDevsOficial/API-Logistica",
    demo: "https://www.youtube.com/watch?v=ub_1o-uZBoA",
  },
];
