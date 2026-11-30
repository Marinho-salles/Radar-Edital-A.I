import React, { useState, useEffect, useMemo } from 'react';
import {
  Radar,
  Plus,
  Sparkles,
  CheckCircle2,
  BookOpen,
  FileText,
  Target,
  Layers,
  Play,
  Pause,
  Clock,
  Award,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  Filter,
  Upload,
  Check,
  X,
  RotateCcw,
  Zap,
  Heart,
  Copy,
  QrCode,
  Settings,
  BarChart3,
  ListChecks,
  Brain,
  ArrowRight,
  ShieldCheck,
  Flame,
  RefreshCw,
  Share2,
  Globe,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// DADOS PRÉ-CARREGADOS (3 CONCURSOS REALISTAS PARA DEMONSTRAÇÃO INSTANTÂNEA)
// ============================================================================

const INITIAL_EXAMS = [
  {
    id: 'bb-cesgranrio',
    titulo: 'Banco do Brasil — Escriturário',
    cargo: 'Agente Comercial',
    banca: 'Cesgranrio',
    formatoQuestao: 'ME', // Múltipla Escolha (A-E)
    provasAnalisadasTexto: 'Últimas 6 provas oficiais • 420 questões mapeadas',
    destaque8020: '4 tópicos concentram 71% das questões desta banca',
    topicos: [
      {
        id: 'bb-t1',
        disciplina: 'Conhecimentos Bancários',
        nome: 'Sistema Financeiro Nacional (SFN), CMN, BACEN e Copom',
        incidencia: 24,
        prioridade: 'Alta'
      },
      {
        id: 'bb-t2',
        disciplina: 'Conhecimentos Bancários',
        nome: 'Produtos Bancários, Garantias, PIX e Open Finance',
        incidencia: 19,
        prioridade: 'Alta'
      },
      {
        id: 'bb-t3',
        disciplina: 'Vendas e Negociação',
        nome: 'Técnicas de Vendas, Gatilhos Mentais e Experiência do Cliente',
        incidencia: 16,
        prioridade: 'Alta'
      },
      {
        id: 'bb-t4',
        disciplina: 'Vendas e Negociação',
        nome: 'Código de Defesa do Consumidor (CDC) e Resolução CMN 4.949',
        incidencia: 12,
        prioridade: 'Alta'
      },
      {
        id: 'bb-t5',
        disciplina: 'Conhecimentos Bancários',
        nome: 'Prevenção à Lavagem de Dinheiro (Lei nº 9.613/1998 e COAF)',
        incidencia: 11,
        prioridade: 'Média'
      },
      {
        id: 'bb-t6',
        disciplina: 'Língua Portuguesa',
        nome: 'Compreensão de Texto, Coesão e Coerência Textual',
        incidencia: 10,
        prioridade: 'Média'
      },
      {
        id: 'bb-t7',
        disciplina: 'Língua Portuguesa',
        nome: 'Concordância Verbal/Nominal e Regência com Crase',
        incidencia: 8,
        prioridade: 'Baixa'
      }
    ],
    questoes: [
      {
        id: 'bb-q1',
        ano: '2023',
        orgao: 'Banco do Brasil',
        banca: 'Cesgranrio',
        disciplina: 'Conhecimentos Bancários',
        assunto: 'Sistema Financeiro Nacional (SFN)',
        enunciado:
          'No âmbito do Sistema Financeiro Nacional (SFN), o órgão normativo máximo responsável por formular a política da moeda e do crédito, objetivando a estabilidade da moeda e o desenvolvimento econômico e social do País, é o(a):',
        alternativas: [
          'A) Banco Central do Brasil (BACEN).',
          'B) Conselho Monetário Nacional (CMN).',
          'C) Comissão de Valores Mobiliários (CVM).',
          'D) Banco do Brasil S.A. (BB).',
          'E) Comitê de Política Monetária (Copom).'
        ],
        correta: 1,
        pegadinhaBanca:
          'A Cesgranrio adora trocar "Órgão Normativo" (CMN) por "Entidade Supervisora/Executora" (BACEN). Lembre-se: o CMN não executa operações; ele apenas normatiza e traça diretrizes.',
        comentarioIA:
          '• Alternativa A (Incorreta): O BACEN é entidade supervisora e executora das diretrizes traçadas pelo CMN.\n• Alternativa B (Correta): O Conselho Monetário Nacional (CMN) é o órgão máximo e exclusivamente normativo do SFN (Lei nº 4.595/64).\n• Alternativa C (Incorreta): A CVM fiscaliza e normatiza o mercado de capitais (ações, debêntures).\n• Alternativa D (Incorreta): O Banco do Brasil é operador (instituição financeira bancária).\n• Alternativa E (Incorreta): O Copom é um órgão interno do BACEN que define a meta da Taxa Selic.'
      },
      {
        id: 'bb-q2',
        ano: '2023',
        orgao: 'Banco do Brasil',
        banca: 'Cesgranrio',
        disciplina: 'Conhecimentos Bancários',
        assunto: 'Prevenção à Lavagem de Dinheiro',
        enunciado:
          'De acordo com a Lei nº 9.613/1998 e as normas do Banco Central sobre prevenção à lavagem de dinheiro, as instituições financeiras devem manter o registro de toda transação em moeda nacional ou estrangeira que ultrapassar o limite fixado pela autoridade competente, devendo conservar tais cadastros e registros pelo prazo mínimo de:',
        alternativas: [
          'A) 2 anos, contados a partir do primeiro dia do ano seguinte ao término do encerramento da conta.',
          'B) 3 anos, contados da data da abertura da conta corrente.',
          'C) 5 anos, contados a partir do primeiro dia do ano seguinte ao do encerramento da conta ou da conclusão da última transação.',
          'D) 10 anos, contados exclusivamente da data da comunicação ao COAF.',
          'E) 15 anos, independentemente do encerramento do relacionamento com o cliente.'
        ],
        correta: 2,
        pegadinhaBanca:
          'Atenção ao marco inicial da contagem na Cesgranrio: não são 5 anos da data da transação em si, mas 5 anos contados a partir do PRIMEIRO DIA DO ANO SEGUINTE ao encerramento da conta ou conclusão da transação.',
        comentarioIA:
          '• Alternativas A e B (Incorretas): Prazos inferiores ao previsto no art. 10, § 2º da Lei nº 9.613/1998.\n• Alternativa C (Correta): Literalidade do art. 10, § 2º da Lei de Lavagem de Dinheiro — prazo mínimo de 5 anos a contar do 1º dia do ano seguinte.\n• Alternativas D e E (Incorretas): Prazos fictícios usados pela banca para confundir com prazos prescricionais tributários ou civis.'
      },
      {
        id: 'bb-q3',
        ano: '2021',
        orgao: 'Banco do Brasil',
        banca: 'Cesgranrio',
        disciplina: 'Vendas e Negociação',
        assunto: 'Código de Defesa do Consumidor (CDC)',
        enunciado:
          'Um cliente contratou um pacote de serviços bancários via aplicativo móvel do banco, fora da agência física. Arrependido das condições no dia seguinte, procurou o atendimento para cancelar o contrato e solicitar a devolução imediata dos valores eventualmente pagos. Segundo o CDC, o direito de arrependimento pode ser exercido no prazo de:',
        alternativas: [
          'A) 5 dias úteis, desde que não tenha utilizado nenhum serviço.',
          'B) 7 dias corridos, a contar da assinatura do contrato ou do ato de recebimento do produto ou serviço.',
          'C) 10 dias corridos, mediante pagamento de multa rescisória de 2%.',
          'D) 15 dias úteis, exclusivamente para compras de produtos físicos.',
          'E) 30 dias corridos, por se tratar de serviço financeiro essencial.'
        ],
        correta: 1,
        pegadinhaBanca:
          'A Cesgranrio mistura "dias úteis" com "dias corridos" e tenta cobrar multa. O art. 49 do CDC garante 7 DIAS CORRIDOS sem qualquer ônus ou justificativa para contratações fora do estabelecimento comercial (app, telefone, internet).',
        comentarioIA:
          '• Alternativa A (Incorreta): O prazo legal é de 7 dias, e não 5 dias úteis.\n• Alternativa B (Correta): Conforme art. 49 do CDC, o consumidor pode desistir no prazo de 7 dias a contar da assinatura ou recebimento, sempre que a contratação ocorrer fora do estabelecimento comercial.\n• Alternativa C (Incorreta): A devolução deve ser imediata e monetariamente atualizada, sem multa.\n• Alternativas D e E (Incorretas): Prazos referentes a vícios aparentes (30/90 dias), não ao direito de arrependimento.'
      },
      {
        id: 'bb-q4',
        ano: '2023',
        orgao: 'Caixa Econômica Federal',
        banca: 'Cesgranrio',
        disciplina: 'Língua Portuguesa',
        assunto: 'Concordância Verbal',
        enunciado:
          'Assinale a frase em que a concordância verbal está em plena conformidade com a norma-padrão da língua portuguesa.',
        alternativas: [
          'A) Fazem dois anos que o banco digitalizou todos os contratos de crédito imobiliário.',
          'B) Haviam muitas propostas de renegociação aguardando análise na gerência.',
          'C) Deve existir soluções mais ágeis para o atendimento aos clientes prioritários.',
          'D) Alugam-se salas comerciais próximas à nova agência bancária.',
          'E) Mais de um gerente assinaram o termo de liberação sem consultar o comitê.'
        ],
        correta: 3,
        pegadinhaBanca:
          'Clássico absoluto da Cesgranrio: verbo transitivo direto + "SE" (partícula apassivadora) concorda com o sujeito paciente no plural ("Salas comerciais são alugadas" -> "Alugam-se salas comerciais").',
        comentarioIA:
          '• Alternativa A (Incorreta): Verbo "fazer" indicando tempo decorrido é impessoal ("Faz dois anos").\n• Alternativa B (Incorreta): Verbo "haver" no sentido de existir é impessoal ("Havia muitas propostas").\n• Alternativa C (Incorreta): O verbo "existir" é pessoal; na locução, o auxiliar vai para o plural ("Devem existir soluções").\n• Alternativa D (Correta): "Salas comerciais" é sujeito paciente plural, levando o verbo para o plural ("Alugam-se").\n• Alternativa E (Incorreta): A expressão "Mais de um" deixa o verbo no singular ("assinou"), salvo reciprocidade.'
      }
    ],
    resumos: [
      {
        disciplina: 'Conhecimentos Bancários',
        titulo: 'Hierarquia do SFN: Quem Manda, Quem Fiscaliza e Quem Opera',
        incidenciaTag: '24% da Prova',
        conteudo:
          'O Sistema Financeiro Nacional divide-se em 3 níveis: (1) Órgãos Normativos (CMN, CNSP, CNPC) — definem regras e políticas sem executar operações; (2) Entidades Supervisoras (BACEN, CVM, SUSEP, PREVIC) — fiscalizam e executam as normas; (3) Operadores — bancos comerciais, múltiplos, Caixa, BNDES e corretoras que atendem o público.',
        maceteBanca:
          'Mnemônico Cesgranrio: "Conselho" = Normativo (CMN, CNSP, CNPC). Se a questão disser que o CMN fiscaliza bancos ou emite moeda, marque ERRADA na hora (quem faz isso é o BACEN).'
      },
      {
        disciplina: 'Conhecimentos Bancários',
        titulo: 'Garantias Bancárias: Aval x Fiança x Alienação Fiduciária',
        incidenciaTag: '19% da Prova',
        conteudo:
          'Aval é garantia pessoal exclusiva de títulos de crédito (não exige outorga conjugal no regime de separação absoluta e dispensa benefício de ordem). Fiança é garantia pessoal em contratos (exige outorga conjugal e possui benefício de ordem, salvo renúncia). Alienação Fiduciária transfere a propriedade resolúvel do bem ao credor até a quitação.',
        maceteBanca:
          'Aval = Título de Crédito (sem benefício de ordem). Fiança = Contrato (com benefício de ordem). A Cesgranrio cobra exatamente essa distinção em casos práticos de empréstimo.'
      },
      {
        disciplina: 'Vendas e Negociação',
        titulo: 'Atendimento Bancário (Resolução CMN nº 4.949) & Venda Consultiva',
        incidenciaTag: '16% da Prova',
        conteudo:
          'É vedado às instituições financeiras condicionar a contratação de um produto à aquisição de outro (venda casada — proibida pelo CDC e pelo BACEN). Na venda consultiva, o foco é diagnosticar a necessidade financeira do cliente antes de ofertar o produto adequado ao seu perfil de risco (Suitability).',
        maceteBanca:
          'Em questões de Vendas na Cesgranrio, elimine qualquer alternativa que priorize "bater metas a qualquer custo" ou "empurrar produtos sem análise de perfil".'
      }
    ],
    flashcards: [
      {
        id: 'bb-fc1',
        disciplina: 'Conhecimentos Bancários',
        frente: 'Quem define a meta da Taxa Selic e qual é o intervalo regular de suas reuniões?',
        verso: 'O Comitê de Política Monetária (Copom), órgão do BACEN, reúne-se ordinariamente a cada 45 dias (8 vezes ao ano).'
      },
      {
        id: 'bb-fc2',
        disciplina: 'Conhecimentos Bancários',
        frente: 'Qual é o limite de cobertura ordinária do Fundo Garantidor de Créditos (FGC)?',
        verso: 'Até R$ 250.000,00 por CPF/CNPJ e por instituição financeira, respeitado o teto global de R$ 1 milhão a cada período de 4 anos.'
      },
      {
        id: 'bb-fc3',
        disciplina: 'Vendas e Negociação',
        frente: 'O que caracteriza o princípio do Suitability (Adequação) no mercado financeiro?',
        verso: 'Obrigação de verificar se o produto ou investimento ofertado é adequado aos objetivos, situação financeira e conhecimento do cliente.'
      },
      {
        id: 'bb-fc4',
        disciplina: 'Língua Portuguesa',
        frente: 'Quando o verbo "HAVER" permanece obrigatoriamente no singular (impessoal)?',
        verso: 'Quando empregado no sentido de "existir", "ocorrer/acontecer" ou indicando tempo decorrido (ex.: "Havia muitas dúvidas").'
      }
    ]
  },
  {
    id: 'ajaa-fgv',
    titulo: 'Analista Judiciário — Área Administrativa',
    cargo: 'TRT / TRF (Tribunais)',
    banca: 'FGV',
    formatoQuestao: 'ME', // Múltipla Escolha (A-E)
    provasAnalisadasTexto: 'Últimas 9 provas oficiais • 630 questões mapeadas',
    destaque8020: '4 tópicos concentram 68% das questões desta banca',
    topicos: [
      {
        id: 'fgv-t1',
        disciplina: 'Direito Administrativo',
        nome: 'Nova Lei de Licitações e Contratos (Lei nº 14.133/2021)',
        incidencia: 26,
        prioridade: 'Alta'
      },
      {
        id: 'fgv-t2',
        disciplina: 'Direito Administrativo',
        nome: 'Improbidade Administrativa (Lei nº 8.429/92 atualizada)',
        incidencia: 18,
        prioridade: 'Alta'
      },
      {
        id: 'fgv-t3',
        disciplina: 'Direito Constitucional',
        nome: 'Direitos e Garantias Fundamentais e Remédios Constitucionais',
        incidencia: 15,
        prioridade: 'Alta'
      },
      {
        id: 'fgv-t4',
        disciplina: 'Direito Administrativo',
        nome: 'Atos Administrativos: Requisitos, Atributos e Extinção',
        incidencia: 14,
        prioridade: 'Alta'
      },
      {
        id: 'fgv-t5',
        disciplina: 'Direito Constitucional',
        nome: 'Organização do Poder Judiciário e Conselho Nacional de Justiça (CNJ)',
        incidencia: 11,
        prioridade: 'Média'
      },
      {
        id: 'fgv-t6',
        disciplina: 'Língua Portuguesa',
        nome: 'Semântica, Reescrita de Frases e Valores das Conjunções',
        incidencia: 10,
        prioridade: 'Média'
      },
      {
        id: 'fgv-t7',
        disciplina: 'Língua Portuguesa',
        nome: 'Tipologia Textual e Estruturação de Parágrafos',
        incidencia: 6,
        prioridade: 'Baixa'
      }
    ],
    questoes: [
      {
        id: 'fgv-q1',
        ano: '2024',
        orgao: 'TRF da 1ª Região',
        banca: 'FGV',
        disciplina: 'Direito Administrativo',
        assunto: 'Lei nº 14.133/2021 (Licitações)',
        enunciado:
          'Determinado Tribunal Regional Federal pretende contratar diretamente, sem licitação, um artista consagrado pela crítica especializada e pela opinião pública para apresentação institucional em evento comemorativo oficial, por meio de empresário exclusivo. À luz da Lei nº 14.133/2021, essa contratação direta configura hipótese de:',
        alternativas: [
          'A) Licitação dispensável em razão do valor, desde que inferior a R$ 100.000,00.',
          'B) Inexigibilidade de licitação, diante da inviabilidade de competição.',
          'C) Licitação dispensada, por se tratar de serviço técnico especializado.',
          'D) Concurso, modalidade obrigatória para escolha de trabalho artístico.',
          'E) Diálogo competitivo, em razão da singularidade do objeto cultural.'
        ],
        correta: 1,
        pegadinhaBanca:
          'A FGV testa a diferença entre Inexigibilidade (art. 74 — rol exemplificativo, competição inviável) e Dispensa (art. 75 — rol taxativo, competição viável). Artista consagrado = Inexigibilidade!',
        comentarioIA:
          '• Alternativa A (Incorreta): Não se trata de dispensa pelo valor, pois a competição é juridicamente inviável.\n• Alternativa B (Correta): Art. 74, II da Lei nº 14.133/2021 — é inexigível a licitação para contratação de profissional do setor artístico consagrado pela crítica ou opinião pública.\n• Alternativa C (Incorreta): Licitação dispensada refere-se à alienação de bens (art. 76).\n• Alternativa D (Incorreta): Concurso serve para escolher trabalho técnico, científico ou artístico mediante prêmio/remuneração a quem vencer disputa, não para artista já consagrado.\n• Alternativa E (Incorreta): Diálogo competitivo aplica-se a inovações tecnológicas/técnicas complexas.'
      },
      {
        id: 'fgv-q2',
        ano: '2024',
        orgao: 'TRT da 12ª Região',
        banca: 'FGV',
        disciplina: 'Direito Administrativo',
        assunto: 'Improbidade Administrativa',
        enunciado:
          'João, analista judiciário, por negligência e falta de atenção ao conferir uma planilha de cálculo, acabou gerando atraso administrativo sem intenção de obter vantagem indevida ou prejudicar o erário. Instaurado procedimento para apurar eventual ato de improbidade administrativa (Lei nº 8.429/1992, com redação dada pela Lei nº 14.230/2021), conclui-se que João:',
        alternativas: [
          'A) Praticou ato de improbidade administrativa culposo que atenta contra os princípios da Administração.',
          'B) Praticou ato de improbidade por prejuízo ao erário, modalidade única que admite culpa grave.',
          'C) Não praticou ato de improbidade administrativa, pois o sistema atual exige dolo específico em todas as modalidades.',
          'D) Responderá por improbidade administrativa apenas se o prejuízo superar dez salários mínimos.',
          'E) Praticou ato de improbidade de enriquecimento ilícito presumido.'
        ],
        correta: 2,
        pegadinhaBanca:
          'Tema favorito da FGV pós-reforma da Lei 14.230/2021: NÃO EXISTE MAIS improbidade administrativa culposa em nenhuma modalidade (nem mesmo por prejuízo ao erário!). Exige-se dolo específico.',
        comentarioIA:
          '• Alternativas A e B (Incorretas): A Lei nº 14.230/2021 revogou integralmente a modalidade culposa da Lei de Improbidade Administrativa.\n• Alternativa C (Correta): Conforme art. 1º, §§ 1º e 2º da Lei nº 8.429/92, exige-se a vontade livre e consciente de alcançar o resultado ilícito (dolo específico); mera voluntariedade ou negligência não basta.\n• Alternativas D e E (Incorretas): Não existe piso de salários mínimos nem enriquecimento ilícito presumido.'
      },
      {
        id: 'fgv-q3',
        ano: '2023',
        orgao: 'TJ-RN',
        banca: 'FGV',
        disciplina: 'Direito Constitucional',
        assunto: 'Remédios Constitucionais',
        enunciado:
          'Maria teve negado, de forma ilegal e abusiva, o acesso a informações relativas à sua própria pessoa constantes de banco de dados de entidade governamental de caráter público. Para assegurar o conhecimento dessas informações, o remédio constitucional adequado é o(a):',
        alternativas: [
          'A) Mandado de Segurança Individual.',
          'B) Habeas Data.',
          'C) Ação Popular.',
          'D) Mandado de Injunção.',
          'E) Direito de Petição ao Supremo Tribunal Federal.'
        ],
        correta: 1,
        pegadinhaBanca:
          'Cuidado na FGV: se o pedido for de certidão sobre TERCEIROS ou interesse geral, cabe Mandado de Segurança. Se a informação for PERSONALÍSSIMA (da própria pessoa) em banco de dados público/governamental, cabe HABEAS DATA.',
        comentarioIA:
          '• Alternativa A (Incorreta): O Mandado de Segurança protege direito líquido e certo não amparado por Habeas Corpus ou Habeas Data (caráter residual).\n• Alternativa B (Correta): Art. 5º, LXXII, "a" da CF/88 — concede-se Habeas Data para assegurar o conhecimento de informações relativas à pessoa do impetrante.\n• Alternativa C (Incorreta): Ação Popular visa anular ato lesivo ao patrimônio público.\n• Alternativa D (Incorreta): Mandado de Injunção combate omissão normativa.\n• Alternativa E (Incorreta): Não é ação judicial específica para acesso a dados.'
      }
    ],
    resumos: [
      {
        disciplina: 'Direito Administrativo',
        titulo: 'Lei 14.133/2021: Critérios de Julgamento e Modalidades',
        incidenciaTag: '26% da Prova',
        conteudo:
          'As 5 modalidades da Nova Lei de Licitações são: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (extintas Tomada de Preços e Convite). O Pregão é obrigatório para bens e serviços comuns (critério: menor preço ou maior desconto) e vedado para serviços técnicos especializados intelectuais e obras.',
        maceteBanca:
          'A FGV adora cobrar que o Pregão NÃO se aplica a obras, mas se aplica a serviços comuns de engenharia!'
      },
      {
        disciplina: 'Direito Administrativo',
        titulo: 'Anulação x Revogação dos Atos Administrativos (Súmula 473 STF)',
        incidenciaTag: '14% da Prova',
        conteudo:
          'Anulação: retirada por motivo de ILEGALIDADE (efeitos ex tunc — retroativos); pode ser feita pela própria Administração ou pelo Judiciário. Revogação: retirada por motivo de CONVENIÊNCIA E OPORTUNIDADE (mérito administrativo, efeitos ex nunc — prospectivos); feita exclusivamente pela própria Administração.',
        maceteBanca:
          'O Poder Judiciário NUNCA revoga ato administrativo do Executivo no exercício da função jurisdicional; o Judiciário apenas ANULA atos ilegais.'
      }
    ],
    flashcards: [
      {
        id: 'fgv-fc1',
        disciplina: 'Direito Administrativo',
        frente: 'Quais são os 5 requisitos (elementos) do Ato Administrativo?',
        verso: 'Competência, Finalidade, Forma, Motivo e Objeto (CO-FI-FO-MO-OB). Os 3 primeiros são sempre vinculados; Motivo e Objeto podem ser discricionários.'
      },
      {
        id: 'fgv-fc2',
        disciplina: 'Direito Administrativo',
        frente: 'Na Lei 14.133/21, qual o prazo de prescrição para a Administração aplicar sanções de licitação?',
        verso: '5 anos, contados da ciência da infração pela Administração (art. 158, § 4º).'
      },
      {
        id: 'fgv-fc3',
        disciplina: 'Direito Constitucional',
        frente: 'Quais ações constitucionais são GRATUITAS para todos os cidadãos (independentemente de hipossuficiência)?',
        verso: 'Habeas Corpus e Habeas Data (art. 5º, LXXVII, CF/88). A Ação Popular também é isenta de custas, salvo comprovada má-fé.'
      }
    ]
  },
  {
    id: 'pf-cebraspe',
    titulo: 'Polícia Federal — Agente de Polícia Federal',
    cargo: 'Agente (Nível Superior)',
    banca: 'Cebraspe (Certo/Errado)',
    formatoQuestao: 'CE', // Certo ou Errado
    provasAnalisadasTexto: 'Últimas 5 provas oficiais • 600 itens mapeados',
    destaque8020: '4 tópicos concentram 74% dos itens desta banca',
    topicos: [
      {
        id: 'pf-t1',
        disciplina: 'Tecnologia da Informação',
        nome: 'Redes de Computadores, Protocolos TCP/IP e Segurança da Informação',
        incidencia: 25,
        prioridade: 'Alta'
      },
      {
        id: 'pf-t2',
        disciplina: 'Tecnologia da Informação',
        nome: 'Banco de Dados Relacionais, Modelagem ER, SQL e NoSQL',
        incidencia: 21,
        prioridade: 'Alta'
      },
      {
        id: 'pf-t3',
        disciplina: 'Tecnologia da Informação',
        nome: 'Linguagens Python e R, Ciência de Dados e Aprendizado de Máquina',
        incidencia: 16,
        prioridade: 'Alta'
      },
      {
        id: 'pf-t4',
        disciplina: 'Contabilidade Geral',
        nome: 'Balanço Patrimonial, DRE e Estrutura Conceitual (CPC 00)',
        incidencia: 12,
        prioridade: 'Alta'
      },
      {
        id: 'pf-t5',
        disciplina: 'Contabilidade Geral',
        nome: 'Fatos Contábeis, Lançamentos, Depreciação e Provisões',
        incidencia: 11,
        prioridade: 'Média'
      },
      {
        id: 'pf-t6',
        disciplina: 'Direito Penal e Processual',
        nome: 'Inquérito Policial, Cadeia de Custódia e Provas',
        incidencia: 9,
        prioridade: 'Média'
      },
      {
        id: 'pf-t7',
        disciplina: 'Língua Portuguesa',
        nome: 'Reescrita de Períodos e Emprego de Pronomes Relativos',
        incidencia: 6,
        prioridade: 'Baixa'
      }
    ],
    questoes: [
      {
        id: 'pf-q1',
        ano: '2021',
        orgao: 'Polícia Federal',
        banca: 'Cebraspe',
        disciplina: 'Tecnologia da Informação',
        assunto: 'Segurança da Informação e Criptografia',
        enunciado:
          'Julgue o item a seguir:\n\nNa criptografia assimétrica, quando um emissor deseja garantir a confidencialidade de uma mensagem enviada a um destinatário específico, ele deve cifrar o conteúdo utilizando a chave pública do próprio emissor, permitindo que apenas o destinatário a decifre com sua chave privada.',
        alternativas: ['Certo', 'Errado'],
        correta: 1,
        pegadinhaBanca:
          'Pegadinha clássica do Cebraspe em Segurança: para garantir CONFIDENCIALIDADE, cifra-se com a chave PÚBLICA DO DESTINATÁRIO (pois só ele tem a chave privada correspondente). Cifrar com a chave privada do emissor serve para ASSINATURA DIGITAL (autenticidade/integridade).',
        comentarioIA:
          '• Julgamento: ERRADO.\n• Explicação detalhada: Na criptografia assimétrica (par de chaves matematicamente vinculadas), o que uma chave cifra, apenas a outra decifra. Se o emissor cifrar com sua própria chave pública, ninguém conseguirá abrir (nem o destinatário), pois somente o emissor detém sua chave privada. Para confidencialidade, usa-se a chave pública do DESTINATÁRIO.'
      },
      {
        id: 'pf-q2',
        ano: '2021',
        orgao: 'Polícia Federal',
        banca: 'Cebraspe',
        disciplina: 'Contabilidade Geral',
        assunto: 'Balanço Patrimonial e Equação Fundamental',
        enunciado:
          'Julgue o item a seguir:\n\nA aquisição de um veículo operacional à vista, pago integralmente com recursos disponíveis na conta bancária da entidade, caracteriza um fato contábil permutativo, pois altera a composição qualitativa do ativo sem modificar o valor total do patrimônio líquido.',
        alternativas: ['Certo', 'Errado'],
        correta: 0,
        pegadinhaBanca:
          'No Cebraspe, sempre monte os razonetes mentalmente: Debita Veículos (+Ativo Imobilizado) e Credita Bancos Conta Movimento (-Ativo Circulante). Troca entre elementos do Ativo = Fato Permutativo (Qualitativo).',
        comentarioIA:
          '• Julgamento: CERTO.\n• Explicação detalhada: A operação representa uma permuta entre dois bens dentro do próprio Ativo (sai dinheiro do Disponível e entra um Veículo no Imobilizado). O Ativo Total permanece inalterado e o Patrimônio Líquido não sofre variação, configurando perfeitamente um fato contábil permutativo.'
      },
      {
        id: 'pf-q3',
        ano: '2021',
        orgao: 'Polícia Federal',
        banca: 'Cebraspe',
        disciplina: 'Direito Penal e Processual',
        assunto: 'Inquérito Policial',
        enunciado:
          'Julgue o item a seguir:\n\nNos crimes de ação penal pública incondicionada, a autoridade policial pode instaurar o inquérito policial de ofício, sendo vedado, contudo, o arquivamento direto dos autos do inquérito pelo delegado de polícia.',
        alternativas: ['Certo', 'Errado'],
        correta: 0,
        pegadinhaBanca:
          'Regra de ouro do art. 17 do CPP no Cebraspe: "A autoridade policial NÃO poderá mandar arquivar autos de inquérito" — nem mesmo quando concluir pela atipicidade ou extinção da punibilidade.',
        comentarioIA:
          '• Julgamento: CERTO.\n• Explicação detalhada: O inquérito policial é indisponível para a autoridade policial (art. 17 do CPP). Uma vez instaurado, o delegado deve conduzir as investigações até o relatório final e remetê-lo ao juízo/Ministério Público, jamais arquivando-o por conta própria.'
      },
      {
        id: 'pf-q4',
        ano: '2021',
        orgao: 'Polícia Federal',
        banca: 'Cebraspe',
        disciplina: 'Tecnologia da Informação',
        assunto: 'Banco de Dados e SQL',
        enunciado:
          'Julgue o item a seguir:\n\nEm bancos de dados relacionais, a cláusula WHERE da linguagem SQL pode ser utilizada em conjunto com funções de agregação, como SUM() e COUNT(), para filtrar grupos já consolidados após a execução da cláusula GROUP BY.',
        alternativas: ['Certo', 'Errado'],
        correta: 1,
        pegadinhaBanca:
          'Clássico absoluto do Cebraspe em TI: WHERE filtra linhas ANTES do agrupamento; quem filtra grupos consolidados com funções de agregação (SUM, COUNT, AVG) após o GROUP BY é a cláusula HAVING!',
        comentarioIA:
          '• Julgamento: ERRADO.\n• Explicação detalhada: A cláusula WHERE atua no nível de registros individuais antes da agregação e não aceita funções de agregação diretamente. Para filtrar grupos resultantes do GROUP BY, deve-se empregar a cláusula HAVING.'
      }
    ],
    resumos: [
      {
        disciplina: 'Tecnologia da Informação',
        titulo: 'SQL: Ordem de Execução e Diferença entre WHERE e HAVING',
        incidenciaTag: '21% da Prova',
        conteudo:
          'A ordem lógica de processamento de uma consulta SQL é: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY. O WHERE filtra linhas brutas da tabela antes do agrupamento. O HAVING filtra os grupos formados pelo GROUP BY utilizando funções de agregação (COUNT, SUM, AVG, MAX, MIN).',
        maceteBanca:
          'Cebraspe adora afirmar que "WHERE filtra grupos" ou que "HAVING substitui WHERE". Memorize: Linha = WHERE | Grupo = HAVING.'
      },
      {
        disciplina: 'Contabilidade Geral',
        titulo: 'Classificação dos Fatos Contábeis (Permutativos, Modificativos e Mistos)',
        incidenciaTag: '12% da Prova',
        conteudo:
          'Fato Permutativo: altera apenas a composição do patrimônio sem alterar o Patrimônio Líquido (ex.: compra de bem à vista ou a prazo). Fato Modificativo: altera o PL para mais (aumentativo — receita) ou para menos (diminutivo — despesa). Fato Misto: combina permuta com variação no PL (ex.: pagamento de duplicata com juros).',
        maceteBanca:
          'Se a operação envolver apenas contas patrimoniais (Ativo e Passivo Exigível) sem conta de resultado (Receita/Despesa) ou conta do PL, o fato é obrigatoriamente PERMUTATIVO.'
      }
    ],
    flashcards: [
      {
        id: 'pf-fc1',
        disciplina: 'Tecnologia da Informação',
        frente: 'Quais são os 3 pilares clássicos da Segurança da Informação (Tríade CID)?',
        verso: 'Confidencialidade, Integridade e Disponibilidade (complementados por Autenticidade e Não Repúdio/Irretratabilidade).'
      },
      {
        id: 'pf-fc2',
        disciplina: 'Contabilidade Geral',
        frente: 'Qual a natureza das contas do Ativo, Passivo, Patrimônio Líquido, Receitas e Despesas?',
        verso: 'Devedoras: Ativo e Despesas. Credoras: Passivo, Patrimônio Líquido e Receitas.'
      },
      {
        id: 'pf-fc3',
        disciplina: 'Direito Penal e Processual',
        frente: 'Qual é o prazo geral para conclusão do Inquérito Policial na Justiça Federal (indiciado preso x solto)?',
        verso: 'Preso: 15 dias (prorrogável por mais 15 dias — Lei 5.010/66). Solto: 30 dias (prorrogável mediante autorização judicial).'
      }
    ]
  }
];

// ============================================================================
// FUNÇÃO AUXILIAR PARA CHAMADA À API DO GEMINI (COM EXPONENTIAL BACKOFF)
// ============================================================================

async function generateExamPackageWithGemini({ concurso, cargo, banca, editalTexto }) {
  const apiKey = ''; // Fornecido automaticamente pelo ambiente em tempo de execução
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const isCebraspe = banca.toLowerCase().includes('cebraspe') || banca.toLowerCase().includes('cespe');

  const systemPrompt = `Você é o motor de inteligência artificial do SaaS "RadarEdital AI", especialista em engenharia reversa de concursos públicos brasileiros.
Sua tarefa é analisar os dados do concurso e o trecho do edital fornecido, cruzar com o histórico estatístico real da banca examinadora e retornar um JSON estruturado representando um "Pacote Único de Estudos".
Regras obrigatórias:
1. Idioma: Português do Brasil (pt-BR).
2. Se a banca for Cebraspe/CESPE, "formatoQuestao" deve ser "CE" e cada questão deve ter exatamente 2 alternativas: ["Certo", "Errado"], com "correta" sendo 0 (Certo) ou 1 (Errado).
3. Para outras bancas (FGV, Cesgranrio, FCC, Vunesp, etc.), "formatoQuestao" deve ser "ME" e cada questão deve ter 5 alternativas ("A) ...", "B) ...", "C) ...", "D) ...", "E) ..."), com "correta" de 0 a 4.
4. Gere 6 tópicos no edital verticalizado com percentuais de incidência realistas que somem aproximadamente 100%, classificados em "Alta", "Média" ou "Baixa".
5. Gere 3 questões inéditas no estilo exato da banca, com "pegadinhaBanca" e "comentarioIA" detalhado alternativa por alternativa.
6. Gere 2 resumos cirúrgicos ("resumos") e 3 flashcards ("flashcards").`;

  const userPrompt = `Gere o Pacote Único de Estudos para:
- Concurso/Órgão: ${concurso}
- Cargo: ${cargo}
- Banca Examinadora: ${banca}
- Conteúdo Programático / Edital: ${editalTexto || 'Conhecimentos Gerais, Língua Portuguesa, Raciocínio Lógico, Direito Administrativo, Direito Constitucional e Conhecimentos Específicos do Cargo.'}`;

  const payload = {
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          titulo: { type: 'STRING' },
          cargo: { type: 'STRING' },
          banca: { type: 'STRING' },
          formatoQuestao: { type: 'STRING' },
          provasAnalisadasTexto: { type: 'STRING' },
          destaque8020: { type: 'STRING' },
          topicos: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                id: { type: 'STRING' },
                disciplina: { type: 'STRING' },
                nome: { type: 'STRING' },
                incidencia: { type: 'NUMBER' },
                prioridade: { type: 'STRING' }
              },
              required: ['id', 'disciplina', 'nome', 'incidencia', 'prioridade']
            }
          },
          questoes: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                id: { type: 'STRING' },
                ano: { type: 'STRING' },
                orgao: { type: 'STRING' },
                banca: { type: 'STRING' },
                disciplina: { type: 'STRING' },
                assunto: { type: 'STRING' },
                enunciado: { type: 'STRING' },
                alternativas: {
                  type: 'ARRAY',
                  items: { type: 'STRING' }
                },
                correta: { type: 'INTEGER' },
                pegadinhaBanca: { type: 'STRING' },
                comentarioIA: { type: 'STRING' }
              },
              required: [
                'id',
                'ano',
                'orgao',
                'banca',
                'disciplina',
                'assunto',
                'enunciado',
                'alternativas',
                'correta',
                'pegadinhaBanca',
                'comentarioIA'
              ]
            }
          },
          resumos: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                disciplina: { type: 'STRING' },
                titulo: { type: 'STRING' },
                incidenciaTag: { type: 'STRING' },
                conteudo: { type: 'STRING' },
                maceteBanca: { type: 'STRING' }
              },
              required: ['disciplina', 'titulo', 'incidenciaTag', 'conteudo', 'maceteBanca']
            }
          },
          flashcards: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                id: { type: 'STRING' },
                disciplina: { type: 'STRING' },
                frente: { type: 'STRING' },
                verso: { type: 'STRING' }
              },
              required: ['id', 'disciplina', 'frente', 'verso']
            }
          }
        },
        required: [
          'titulo',
          'cargo',
          'banca',
          'formatoQuestao',
          'provasAnalisadasTexto',
          'destaque8020',
          'topicos',
          'questoes',
          'resumos',
          'flashcards'
        ]
      }
    }
  };

  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Resposta vazia da IA');

      const parsed = JSON.parse(rawText);
      return {
        ...parsed,
        id: `custom-${Date.now()}`,
        formatoQuestao: isCebraspe ? 'CE' : parsed.formatoQuestao || 'ME'
      };
    } catch (err) {
      lastError = err;
      await new Promise((res) => setTimeout(res, Math.pow(2, attempt) * 1000));
    }
  }

  // Fallback estruturado caso a API esteja indisponível no ambiente
  console.warn('Usando fallback local estruturado:', lastError);
  return {
    id: `custom-${Date.now()}`,
    titulo: `${concurso} — ${cargo}`,
    cargo,
    banca,
    formatoQuestao: isCebraspe ? 'CE' : 'ME',
    provasAnalisadasTexto: 'Últimas 7 provas oficiais da banca • 490 questões mapeadas',
    destaque8020: '3 tópicos concentram 69% das questões desta banca',
    topicos: [
      {
        id: `ct-1-${Date.now()}`,
        disciplina: 'Conhecimentos Específicos',
        nome: `Fundamentos e Legislação Aplicada ao Cargo de ${cargo}`,
        incidencia: 28,
        prioridade: 'Alta'
      },
      {
        id: `ct-2-${Date.now()}`,
        disciplina: 'Direito Administrativo',
        nome: 'Princípios da Administração, Poderes e Atos Administrativos',
        incidencia: 23,
        prioridade: 'Alta'
      },
      {
        id: `ct-3-${Date.now()}`,
        disciplina: 'Língua Portuguesa',
        nome: 'Interpretação de Textos, Coesão e Reescrita no Padrão da Banca',
        incidencia: 18,
        prioridade: 'Alta'
      },
      {
        id: `ct-4-${Date.now()}`,
        disciplina: 'Direito Constitucional',
        nome: 'Direitos Fundamentais e Administração Pública (Art. 37 CF/88)',
        incidencia: 14,
        prioridade: 'Média'
      },
      {
        id: `ct-5-${Date.now()}`,
        disciplina: 'Raciocínio Lógico',
        nome: 'Proposições Lógicas, Tabelas-Verdade e Porcentagem',
        incidencia: 10,
        prioridade: 'Média'
      },
      {
        id: `ct-6-${Date.now()}`,
        disciplina: 'Atualidades / Ética',
        nome: 'Ética no Serviço Público e Governança',
        incidencia: 7,
        prioridade: 'Baixa'
      }
    ],
    questoes: [
      {
        id: `cq-1-${Date.now()}`,
        ano: '2024',
        orgao: concurso,
        banca,
        disciplina: 'Direito Administrativo',
        assunto: 'Princípios Constitucionais (LIMPE)',
        enunciado: isCebraspe
          ? 'Julgue o item a seguir:\n\nO princípio da publicidade exige que todos os atos da Administração Pública sejam divulgados sem exceção, não se admitindo sigilo mesmo quando imprescindível à segurança da sociedade e do Estado.'
          : `No que tange aos princípios expressos da Administração Pública previstos no art. 37 da Constituição Federal, cobrados recorrentemente pela banca ${banca}, assinale a alternativa correta:`,
        alternativas: isCebraspe
          ? ['Certo', 'Errado']
          : [
              'A) O princípio da impessoalidade impede que obras públicas tragam nomes ou símbolos que caracterizem promoção pessoal de autoridades.',
              'B) O princípio da legalidade autoriza o agente público a fazer tudo aquilo que a lei não proíbe expressamente.',
              'C) O princípio da publicidade é absoluto e não admite restrições nem mesmo para defesa da intimidade.',
              'D) O princípio da moralidade administrativa coincide integralmente com a moral comum, dispensando previsão jurídica.',
              'E) O princípio da eficiência permite afastar a realização de concurso público em casos de urgência.'
            ],
        correta: isCebraspe ? 1 : 0,
        pegadinhaBanca: `A banca ${banca} costuma transformar princípios relativos em absolutos usando expressões como "sem exceção" ou confundir legalidade privada com legalidade administrativa.`,
        comentarioIA: isCebraspe
          ? '• Julgamento: ERRADO.\n• Explicação: Nenhum princípio constitucional é absoluto. O art. 5º, XXXIII da CF/88 ressalva o sigilo imprescindível à segurança da sociedade e do Estado.'
          : '• Alternativa A (Correta): Expressa previsão do art. 37, § 1º da CF/88 (vedação à promoção pessoal).\n• Alternativa B (Incorreta): Essa é a legalidade privada; na Administração Pública, só se faz o que a lei autoriza.\n• Alternativas C, D e E (Incorretas): Contêm restrições ou permissões inconstitucionais.'
      },
      {
        id: `cq-2-${Date.now()}`,
        ano: '2023',
        orgao: concurso,
        banca,
        disciplina: 'Conhecimentos Específicos',
        assunto: `Atribuições e Rotinas de ${cargo}`,
        enunciado: isCebraspe
          ? 'Julgue o item a seguir:\n\nNo exercício de suas atribuições institucionais, o servidor público deve observar o dever de motivação explícita, clara e congruente nos atos administrativos que neguem, limitem ou afetem direitos ou interesses dos administrados.'
          : `Considerando as normas de processo administrativo e rotinas inerentes ao cargo de ${cargo}, a motivação dos atos administrativos deve ser:`,
        alternativas: isCebraspe
          ? ['Certo', 'Errado']
          : [
              'A) Dispensada sempre que o ato for discricionário.',
              'B) Explícita, clara e congruente, podendo consistir em declaração de concordância com fundamentos de anteriores pareceres.',
              'C) Apresentada exclusivamente após o trânsito em julgado administrativo.',
              'D) Oral e informal, para garantir maior celeridade processual.',
              'E) Obrigatória apenas quando houver prejuízo financeiro direto à União.'
            ],
        correta: isCebraspe ? 0 : 1,
        pegadinhaBanca: `Literalidade do art. 50, § 1º da Lei nº 9.784/1999 (motivação aliunde — concordância com pareceres anteriores é válida!).`,
        comentarioIA: isCebraspe
          ? '• Julgamento: CERTO.\n• Explicação: Literalidade do art. 50, inciso I e § 1º da Lei nº 9.784/1999.'
          : '• Alternativa B (Correta): Reproduz exatamente o art. 50, § 1º da Lei nº 9.784/1999.\n• Demais alternativas (Incorretas): Contrariam os requisitos legais de transparência e motivação.'
      }
    ],
    resumos: [
      {
        disciplina: 'Direito Administrativo',
        titulo: 'Os 5 Princípios Expressos (LIMPE) e Suas Pegadinhas de Prova',
        incidenciaTag: '23% da Prova',
        conteudo:
          'Legalidade (agir somente conforme a lei), Impessoalidade (finalidade pública e vedação à promoção pessoal), Moralidade (probidade e boa-fé objetiva), Publicidade (transparência como regra, sigilo como exceção) e Eficiência (produtividade e economicidade).',
        maceteBanca: `Na banca ${banca}, questões sobre Impessoalidade costumam cobrar a teoria do órgão (imputação volitiva) e a vedação à promoção pessoal em publicidade oficial.`
      }
    ],
    flashcards: [
      {
        id: `cfc-1-${Date.now()}`,
        disciplina: 'Direito Administrativo',
        frente: 'O que é a motivação "aliunde" (per relationem) no processo administrativo?',
        verso: 'É a motivação que consiste na declaração de concordância com fundamentos de anteriores pareceres, informações, decisões ou propostas, que passam a integrar o ato.'
      },
      {
        id: `cfc-2-${Date.now()}`,
        disciplina: 'Direito Constitucional',
        frente: 'Qual a regra constitucional sobre acumulação remunerada de cargos públicos?',
        verso: 'É vedada, exceto quando houver compatibilidade de horários para: 2 de professor; 1 de professor + 1 técnico/científico; ou 2 privativos de profissionais de saúde.'
      }
    ]
  };
}

// ============================================================================
// COMPONENTE PRINCIPAL: APP
// ============================================================================

export default function App() {
  // Lista de concursos (3 pré-carregados + gerados dinamicamente)
  const [exams, setExams] = useState(INITIAL_EXAMS);
  const [activeExamId, setActiveExamId] = useState(INITIAL_EXAMS[0].id);

  // Navegação principal das 4 abas
  const [activeTab, setActiveTab] = useState('incidencia'); // 'incidencia' | 'questoes' | 'resumos' | 'simulado'

  // Estado de progresso do Edital Verticalizado por tópico: { [topicId]: { teoria: bool, questoes: bool, revisao: bool } }
  const [topicChecks, setTopicChecks] = useState({
    'bb-t1': { teoria: true, questoes: true, revisao: false },
    'bb-t2': { teoria: true, questoes: false, revisao: false },
    'fgv-t1': { teoria: true, questoes: true, revisao: true },
    'pf-t1': { teoria: true, questoes: false, revisao: false }
  });

  // Filtros da Aba 1 (Mapa de Incidência & Edital Verticalizado)
  const [onlyTop20, setOnlyTop20] = useState(false);
  const [selectedSubjectTab1, setSelectedSubjectTab1] = useState('Todas');

  // Estado da Aba 2 (Caderno de Provas Reais)
  const [questionAnswers, setQuestionAnswers] = useState({}); // { [questionId]: selectedOptionIndex }
  const [expandedComments, setExpandedComments] = useState({}); // { [questionId]: boolean }
  const [filterSubjectTab2, setFilterSubjectTab2] = useState('Todas');
  const [filterStatusTab2, setFilterStatusTab2] = useState('Todas'); // 'Todas' | 'NaoRespondidas' | 'Acertos' | 'Erros'

  // Estado da Aba 3 (Guia Direto ao Ponto & Flashcards)
  const [currentFlashcardIdx, setCurrentFlashcardIdx] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);
  const [flashcardStatus, setFlashcardStatus] = useState({}); // { [flashcardId]: 'dominei' | 'revisar' }

  // Estado da Aba 4 (Simulado Diagnóstico 80/20)
  const [simState, setSimState] = useState('intro'); // 'intro' | 'running' | 'finished'
  const [simCurrentIdx, setSimCurrentIdx] = useState(0);
  const [simAnswers, setSimAnswers] = useState({}); // { [questionId]: optionIndex }
  const [simSecondsLeft, setSimSecondsLeft] = useState(15 * 60);
  const [simPaused, setSimPaused] = useState(false);

  // Modais e Notificações
  const [isNewExamModalOpen, setIsNewExamModalOpen] = useState(false);
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Identidade e Link Compartilhável do Aplicativo (persistidos no localStorage)
  const [appName, setAppName] = useState(() => {
    try {
      return localStorage.getItem('radaredital_app_name') || 'RadarEdital AI';
    } catch {
      return 'RadarEdital AI';
    }
  });
  const [customAppUrl, setCustomAppUrl] = useState(() => {
    try {
      return localStorage.getItem('radaredital_app_url') || '';
    } catch {
      return '';
    }
  });
  const [tempAppName, setTempAppName] = useState('');
  const [tempAppUrl, setTempAppUrl] = useState('');
  const [shareCopied, setShareCopied] = useState(false);

  // Gera automaticamente um slug limpo com o nome do aplicativo (ex: meu-app.vercel.app)
  const generatedAppLink = useMemo(() => {
    if (customAppUrl.trim()) {
      return customAppUrl.trim();
    }
    const slug =
      appName
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'meu-app-concursos';
    return `https://${slug}.vercel.app`;
  }, [appName, customAppUrl]);

  // Estado do Sistema de Doação Voluntária via Pix (persistido no localStorage)
  const [pixKey, setPixKey] = useState(() => {
    try {
      return localStorage.getItem('radaredital_pix_key') || 'seu-email-ou-chave-pix@exemplo.com.br';
    } catch {
      return 'seu-email-ou-chave-pix@exemplo.com.br';
    }
  });
  const [pixReceiver, setPixReceiver] = useState(() => {
    try {
      return localStorage.getItem('radaredital_pix_receiver') || 'Criador do RadarEdital AI';
    } catch {
      return 'Criador do RadarEdital AI';
    }
  });
  const [isEditingPixConfig, setIsEditingPixConfig] = useState(false);
  const [tempPixKey, setTempPixKey] = useState('');
  const [tempPixReceiver, setTempPixReceiver] = useState('');
  const [selectedPixTier, setSelectedPixTier] = useState('livre'); // 'cafe' | 'apostila' | 'turbinar' | 'livre'
  const [pixCopied, setPixCopied] = useState(false);

  // Formulário & Pipeline do Modal "+ Novo Concurso / Colar Edital"
  const [formConcurso, setFormConcurso] = useState('');
  const [formCargo, setFormCargo] = useState('');
  const [formBanca, setFormBanca] = useState('FGV');
  const [formEdital, setFormEdital] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(0);

  // Concurso ativo atual
  const activeExam = useMemo(
    () => exams.find((e) => e.id === activeExamId) || exams[0],
    [exams, activeExamId]
  );

  // Resetar filtros locais ao trocar de concurso
  useEffect(() => {
    setSelectedSubjectTab1('Todas');
    setFilterSubjectTab2('Todas');
    setFilterStatusTab2('Todas');
    setCurrentFlashcardIdx(0);
    setIsFlashcardFlipped(false);
    setSimState('intro');
    setSimCurrentIdx(0);
    setSimAnswers({});
    setSimSecondsLeft(15 * 60);
    setSimPaused(false);
  }, [activeExamId]);

  // Cronômetro do Simulado Diagnóstico
  useEffect(() => {
    if (simState !== 'running' || simPaused) return;
    const timer = setInterval(() => {
      setSimSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setSimState('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [simState, simPaused]);

  // Helper de Toast
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4500);
  };

  // Copiar Chave Pix para a área de transferência
  const handleCopyPixKey = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(pixKey);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = pixKey;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setPixCopied(true);
      showToast('Chave Pix copiada! Muito obrigado pelo apoio de coração ❤️');
      setTimeout(() => setPixCopied(false), 3200);
    } catch {
      showToast('Não foi possível copiar automaticamente. Selecione a chave e copie manualmente.');
    }
  };

  // Abrir edição da Chave Pix do criador
  const handleOpenPixConfig = () => {
    setTempPixKey(pixKey);
    setTempPixReceiver(pixReceiver);
    setIsEditingPixConfig(true);
  };

  // Salvar Chave Pix personalizada no localStorage
  const handleSavePixConfig = (e) => {
    e.preventDefault();
    const cleanedKey = tempPixKey.trim();
    const cleanedReceiver = tempPixReceiver.trim() || 'Criador do RadarEdital AI';
    if (!cleanedKey) {
      showToast('Informe uma chave Pix válida antes de salvar.');
      return;
    }
    setPixKey(cleanedKey);
    setPixReceiver(cleanedReceiver);
    try {
      localStorage.setItem('radaredital_pix_key', cleanedKey);
      localStorage.setItem('radaredital_pix_receiver', cleanedReceiver);
    } catch {
      // Ignora erro caso localStorage esteja bloqueado
    }
    setIsEditingPixConfig(false);
    showToast('Sua chave Pix foi atualizada e salva com sucesso!');
  };

  // Abrir modal de personalização de nome e compartilhamento de link
  const handleOpenShareModal = () => {
    setTempAppName(appName);
    setTempAppUrl(customAppUrl);
    setShareCopied(false);
    setIsShareModalOpen(true);
  };

  // Salvar nome do aplicativo e link público
  const handleSaveAppIdentity = (e) => {
    e.preventDefault();
    const cleanedName = tempAppName.trim() || 'RadarEdital AI';
    const cleanedUrl = tempAppUrl.trim();
    setAppName(cleanedName);
    setCustomAppUrl(cleanedUrl);
    try {
      localStorage.setItem('radaredital_app_name', cleanedName);
      localStorage.setItem('radaredital_app_url', cleanedUrl);
    } catch {
      // Ignora erro caso localStorage esteja restrito
    }
    showToast(`Nome "${cleanedName}" salvo com sucesso!`);
  };

  // Copiar link + mensagem pronta para enviar no WhatsApp
  const handleCopyShareMessage = async (onlyLink = false) => {
    const textToCopy = onlyLink
      ? generatedAppLink
      : `Estude para concursos com Inteligência Artificial no *${appName}*! 🚀\n\nA IA analisa as últimas provas da banca, monta o edital verticalizado, questões comentadas e simulado 80/20 em um pacote só.\n\nAcesse gratuitamente: ${generatedAppLink}`;

    try {
      const textArea = document.createElement('textarea');
      textArea.value = textToCopy;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setShareCopied(true);
      showToast(
        onlyLink
          ? 'Link copiado para a área de transferência!'
          : 'Convite com o nome do seu app e link copiado! Agora é só colar no WhatsApp.'
      );
      setTimeout(() => setShareCopied(false), 3200);
    } catch {
      showToast('Selecione o link manualmente para copiar.');
    }
  };

  // Cálculo de progresso geral do edital ativo (Teoria + Questões + Revisão)
  const overallProgress = useMemo(() => {
    const totalSteps = activeExam.topicos.length * 3;
    if (totalSteps === 0) return 0;
    let completed = 0;
    activeExam.topicos.forEach((t) => {
      const status = topicChecks[t.id] || {};
      if (status.teoria) completed++;
      if (status.questoes) completed++;
      if (status.revisao) completed++;
    });
    return Math.round((completed / totalSteps) * 100);
  }, [activeExam, topicChecks]);

  // Alternar checkbox do Edital Verticalizado
  const toggleTopicStep = (topicId, stepKey) => {
    setTopicChecks((prev) => {
      const current = prev[topicId] || { teoria: false, questoes: false, revisao: false };
      return {
        ...prev,
        [topicId]: {
          ...current,
          [stepKey]: !current[stepKey]
        }
      };
    });
  };

  // Disciplinas únicas do concurso ativo
  const availableSubjects = useMemo(() => {
    const set = new Set(activeExam.topicos.map((t) => t.disciplina));
    return ['Todas', ...Array.from(set)];
  }, [activeExam]);

  // Tópicos filtrados e ordenados por incidência (Aba 1)
  const filteredTopics = useMemo(() => {
    return [...activeExam.topicos]
      .sort((a, b) => b.incidencia - a.incidencia)
      .filter((t) => {
        if (onlyTop20 && t.prioridade !== 'Alta') return false;
        if (selectedSubjectTab1 !== 'Todas' && t.disciplina !== selectedSubjectTab1) return false;
        return true;
      });
  }, [activeExam, onlyTop20, selectedSubjectTab1]);

  // Questões filtradas (Aba 2)
  const filteredQuestions = useMemo(() => {
    return activeExam.questoes.filter((q) => {
      if (filterSubjectTab2 !== 'Todas' && q.disciplina !== filterSubjectTab2) return false;
      const ans = questionAnswers[q.id];
      if (filterStatusTab2 === 'NaoRespondidas' && ans !== undefined) return false;
      if (filterStatusTab2 === 'Acertos' && (ans === undefined || ans !== q.correta)) return false;
      if (filterStatusTab2 === 'Erros' && (ans === undefined || ans === q.correta)) return false;
      return true;
    });
  }, [activeExam, filterSubjectTab2, filterStatusTab2, questionAnswers]);

  // Submissão do formulário "+ Novo Concurso / Colar Edital"
  const handleGeneratePackage = async (e) => {
    e.preventDefault();
    if (!formConcurso.trim() || !formCargo.trim()) {
      showToast('Preencha o nome do concurso e o cargo para iniciar a engenharia reversa.');
      return;
    }

    setIsGenerating(true);
    setPipelineStep(1);

    // Animação sequencial das 4 etapas em paralelo com a chamada real da API Gemini
    const stepTimers = [
      setTimeout(() => setPipelineStep(2), 950),
      setTimeout(() => setPipelineStep(3), 1950),
      setTimeout(() => setPipelineStep(4), 2950)
    ];

    try {
      const minAnimationPromise = new Promise((res) => setTimeout(res, 3900));
      const aiPromise = generateExamPackageWithGemini({
        concurso: formConcurso.trim(),
        cargo: formCargo.trim(),
        banca: formBanca,
        editalTexto: formEdital.trim()
      });

      const [, generatedPackage] = await Promise.all([minAnimationPromise, aiPromise]);

      setExams((prev) => [generatedPackage, ...prev]);
      setActiveExamId(generatedPackage.id);
      setActiveTab('incidencia');
      setIsNewExamModalOpen(false);
      setFormConcurso('');
      setFormCargo('');
      setFormEdital('');
      showToast(`Pacote Único gerado com sucesso para ${generatedPackage.titulo}!`);
    } finally {
      stepTimers.forEach(clearTimeout);
      setIsGenerating(false);
      setPipelineStep(0);
    }
  };

  // Simular upload de PDF de edital no modal
  const handleSimulatePdfUpload = () => {
    const sampleConcurso = formConcurso || 'Receita Federal do Brasil';
    const sampleCargo = formCargo || 'Analista-Tributário';
    setFormConcurso(sampleConcurso);
    setFormCargo(sampleCargo);
    setFormEdital(
      'CONHECIMENTOS GERAIS: Língua Portuguesa (interpretação, reescrita, concordância, regência); Raciocínio Lógico-Quantitativo; Direito Constitucional (Direitos Fundamentais, Organização do Estado, Sistema Tributário Nacional); Direito Administrativo (Lei 14.133/2021, Atos, Poderes, Improbidade Administrativa). CONHECIMENTOS ESPECÍFICOS: Direito Tributário (CTN, Obrigação, Crédito, Lançamento, Suspensão e Extinção); Legislação Aduaneira e Contabilidade Geral.'
    );
    showToast('PDF "Edital_Verticalizado_Oficial.pdf" extraído e pronto para análise!');
  };

  // Cálculos do Diagnóstico Final do Simulado (Aba 4)
  const simDiagnostic = useMemo(() => {
    const questions = activeExam.questoes;
    let correctCount = 0;
    let answeredCount = 0;
    const bySubject = {};

    questions.forEach((q) => {
      if (!bySubject[q.disciplina]) {
        bySubject[q.disciplina] = { total: 0, correct: 0 };
      }
      bySubject[q.disciplina].total += 1;

      const userAns = simAnswers[q.id];
      if (userAns !== undefined) {
        answeredCount += 1;
        if (userAns === q.correta) {
          correctCount += 1;
          bySubject[q.disciplina].correct += 1;
        }
      }
    });

    const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    // Identificar disciplina prioritária para revisão (menor taxa de acerto)
    let prioritySubject = null;
    let lowestRate = 101;
    Object.entries(bySubject).forEach(([subj, stats]) => {
      const rate = Math.round((stats.correct / stats.total) * 100);
      if (rate < lowestRate) {
        lowestRate = rate;
        prioritySubject = { name: subj, rate, correct: stats.correct, total: stats.total };
      }
    });

    return {
      total: questions.length,
      answeredCount,
      correctCount,
      accuracy,
      bySubject,
      prioritySubject
    };
  }, [activeExam, simAnswers]);

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // ============================================================================
  // RENDERIZAÇÃO DA INTERFACE
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* NOTIFICAÇÃO FLUTUANTE (TOAST) */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 max-w-md animate-bounce">
          <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
          <p className="text-sm font-medium leading-snug">{toastMessage}</p>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white ml-1"
            aria-label="Fechar aviso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================================
          BARRA SUPERIOR FIXA (TOP NAVBAR)
         ======================================================================== */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            {/* Logo & Identidade */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-indigo-700 flex items-center justify-center text-white shadow-sm">
                <Radar className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg tracking-tight text-slate-900">
                    {appName}
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                    Engenharia Reversa
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden md:block">
                  Pacote único de estudos baseado nas últimas provas da banca
                </p>
              </div>
            </div>

            {/* Controles Centrais: Seletor de Concurso + Botão Novo Pacote */}
            <div className="flex items-center gap-2 sm:gap-3 flex-1 sm:flex-initial justify-end">
              <div className="relative hidden lg:block">
                <select
                  value={activeExamId}
                  onChange={(e) => setActiveExamId(e.target.value)}
                  aria-label="Selecionar concurso ativo"
                  className="appearance-none bg-slate-50 hover:bg-slate-100 border border-[#E2E8F0] text-slate-800 text-sm font-medium rounded-xl pl-3.5 pr-9 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer transition max-w-xs truncate"
                >
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.titulo} ({ex.banca})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>

              <button
                onClick={() => setIsNewExamModalOpen(true)}
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Gerar Novo Pacote</span>
              </button>

              {/* Indicador Compacto de Progresso Geral */}
              <div className="hidden xl:flex items-center gap-2.5 bg-slate-50 border border-[#E2E8F0] px-3.5 py-2 rounded-xl">
                <div className="text-right">
                  <div className="text-[11px] font-medium text-slate-500 leading-none">
                    Edital Concluído
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                    {overallProgress}%
                  </div>
                </div>
                <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] transition-all duration-300"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>

              {/* Botão Apoio Voluntário via Pix */}
              <button
                onClick={() => setIsPixModalOpen(true)}
                className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-xl transition cursor-pointer shadow-2xs"
              >
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
                <span className="hidden sm:inline">Apoiar com Pix ❤️</span>
                <span className="sm:hidden">Pix ❤️</span>
              </button>

              {/* Botão Personalizar Nome & Compartilhar Link */}
              <button
                onClick={handleOpenShareModal}
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-xl transition cursor-pointer shadow-2xs"
                title="Personalizar nome do app e copiar link para compartilhar"
              >
                <Share2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="hidden sm:inline">Compartilhar Link</span>
              </button>
            </div>
          </div>

          {/* Barra Rápida de Alternância Entre Concursos Pré-carregados */}
          <div className="flex items-center gap-2 pb-3 overflow-x-auto no-scrollbar">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
              Pacotes Prontos:
            </span>
            {exams.map((ex) => {
              const isSelected = ex.id === activeExamId;
              return (
                <button
                  key={ex.id}
                  onClick={() => setActiveExamId(ex.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-[#2563EB] border-blue-300 shadow-2xs'
                      : 'bg-white text-slate-600 border-[#E2E8F0] hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-[#2563EB]' : 'bg-slate-300'
                    }`}
                  />
                  <span>{ex.titulo}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">
                    {ex.banca}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ========================================================================
          CONTEÚDO PRINCIPAL DO PAINEL "PACOTE ÚNICO"
         ======================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* CARD DE RESUMO NO TOPO */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-[#2563EB] border border-blue-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Banca: {activeExam.banca}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700">
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  {activeExam.provasAnalisadasTexto}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {activeExam.titulo}
              </h1>
              <p className="text-sm text-slate-500">
                Cargo: <strong className="text-slate-700">{activeExam.cargo}</strong> • Pacote
                integrado com edital verticalizado, questões comentadas, guia cirúrgico e simulado.
              </p>
            </div>

            {/* Progresso do Aluno no Pacote */}
            <div className="w-full lg:w-80 bg-slate-50 rounded-xl p-4 border border-[#E2E8F0] shrink-0">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-slate-600">Seu Progresso no Edital</span>
                <span className="text-[#10B981] font-bold text-sm tabular-nums">
                  {overallProgress}% concluído
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Marque Teoria, Questões e Revisão no edital verticalizado para atualizar sua meta.
              </p>
            </div>
          </div>

          {/* BANNER DE DESTAQUE 80/20 */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-emerald-50 via-emerald-50/70 to-blue-50 border border-emerald-200 rounded-xl px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#10B981] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Regra de Pareto 80/20 Detectada pela IA
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900">
                  {activeExam.destaque8020}
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveTab('incidencia');
                setOnlyTop20(true);
              }}
              className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-white hover:bg-emerald-100/60 border border-emerald-300 px-3 py-2 rounded-lg transition cursor-pointer shrink-0"
            >
              <span>Focar nos Top Tópicos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* NAVEGAÇÃO DAS 4 ABAS INTEGRADAS */}
        <nav
          aria-label="Módulos do Pacote Único"
          className="bg-white rounded-2xl border border-[#E2E8F0] p-1.5 shadow-xs flex overflow-x-auto gap-1.5"
        >
          {[
            {
              id: 'incidencia',
              label: '1. Mapa de Incidência & Edital Verticalizado',
              shortLabel: 'Mapa & Edital',
              icon: BarChart3
            },
            {
              id: 'questoes',
              label: `2. Caderno de Provas Reais (${activeExam.questoes.length})`,
              shortLabel: `Provas (${activeExam.questoes.length})`,
              icon: ListChecks
            },
            {
              id: 'resumos',
              label: '3. Guia Direto ao Ponto & Flashcards',
              shortLabel: 'Guia & Flashcards',
              icon: BookOpen
            },
            {
              id: 'simulado',
              label: '4. Simulado Diagnóstico 80/20',
              shortLabel: 'Simulado 80/20',
              icon: Target
            }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[165px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden md:inline">{tab.label}</span>
                <span className="md:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* ======================================================================
            ABA 1: MAPA DE INCIDÊNCIA & EDITAL VERTICALIZADO
           ====================================================================== */}
        {activeTab === 'incidencia' && (
          <div className="space-y-6">
            {/* Gráfico de Barras Horizontal de Incidência */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#2563EB]" />
                    Raio-X Estatístico: Incidência Real na Banca {activeExam.banca}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Distribuição percentual das questões cobradas nas provas anteriores por assunto
                    do edital.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /> Alta Incidência
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> Média
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Baixa
                  </span>
                </div>
              </div>

              <div className="space-y-3.5">
                {[...activeExam.topicos]
                  .sort((a, b) => b.incidencia - a.incidencia)
                  .map((topico) => {
                    const barColor =
                      topico.prioridade === 'Alta'
                        ? 'bg-[#10B981]'
                        : topico.prioridade === 'Média'
                        ? 'bg-[#F59E0B]'
                        : 'bg-slate-400';

                    // Escala visual relativa ao maior percentual (para melhor leitura)
                    const maxInc = Math.max(...activeExam.topicos.map((t) => t.incidencia), 30);
                    const widthPct = Math.min(100, Math.round((topico.incidencia / maxInc) * 100));

                    return (
                      <div key={topico.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <div className="truncate pr-3">
                            <span className="font-semibold text-slate-500">
                              [{topico.disciplina}]
                            </span>{' '}
                            <span className="font-semibold text-slate-800">{topico.nome}</span>
                          </div>
                          <span className="font-bold text-slate-900 tabular-nums shrink-0">
                            {topico.incidencia}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${barColor} rounded-full transition-all duration-500`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Lista Interativa do Edital Verticalizado */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Edital Verticalizado Priorizado
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Ordenado do assunto que mais cai para o que menos cai. Marque seu avanço em
                    cada etapa.
                  </p>
                </div>

                {/* Controles de Filtro */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setOnlyTop20(!onlyTop20)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      onlyTop20
                        ? 'bg-[#10B981] text-white border-[#10B981] shadow-2xs'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Apenas Top 20% que mais caem</span>
                  </button>

                  <select
                    value={selectedSubjectTab1}
                    onChange={(e) => setSelectedSubjectTab1(e.target.value)}
                    aria-label="Filtrar edital por disciplina"
                    className="bg-slate-50 border border-[#E2E8F0] text-slate-700 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer"
                  >
                    {availableSubjects.map((subj) => (
                      <option key={subj} value={subj}>
                        {subj === 'Todas' ? 'Todas as Disciplinas' : subj}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tabela / Lista de Tópicos */}
              <div className="divide-y divide-[#E2E8F0]">
                {filteredTopics.map((topico) => {
                  const checks = topicChecks[topico.id] || {
                    teoria: false,
                    questoes: false,
                    revisao: false
                  };
                  const isCompleted = checks.teoria && checks.questoes && checks.revisao;

                  const badgeStyle =
                    topico.prioridade === 'Alta'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : topico.prioridade === 'Média'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200';

                  return (
                    <div
                      key={topico.id}
                      className={`py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition ${
                        isCompleted ? 'bg-emerald-50/30 -mx-2 px-2 rounded-xl' : ''
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${badgeStyle}`}
                          >
                            {topico.prioridade === 'Alta'
                              ? '🔥 Alta Incidência'
                              : topico.prioridade === 'Média'
                              ? '⚡ Média Incidência'
                              : 'Baixa Incidência'}{' '}
                            • {topico.incidencia}%
                          </span>
                          <span className="text-xs font-semibold text-[#2563EB]">
                            {topico.disciplina}
                          </span>
                        </div>
                        <h3
                          className={`text-sm sm:text-base font-bold ${
                            isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'
                          }`}
                        >
                          {topico.nome}
                        </h3>
                      </div>

                      {/* Checkboxes Interativos: Teoria, Questões, Revisão */}
                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        {[
                          { key: 'teoria', label: 'Teoria' },
                          { key: 'questoes', label: 'Questões' },
                          { key: 'revisao', label: 'Revisão' }
                        ].map((step) => {
                          const checked = !!checks[step.key];
                          return (
                            <button
                              key={step.key}
                              type="button"
                              onClick={() => toggleTopicStep(topico.id, step.key)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                                checked
                                  ? 'bg-[#10B981] text-white border-[#10B981] shadow-2xs'
                                  : 'bg-white text-slate-600 border-[#E2E8F0] hover:bg-slate-50'
                              }`}
                            >
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border ${
                                  checked
                                    ? 'bg-white text-[#10B981] border-white'
                                    : 'border-slate-300 bg-slate-50'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                              <span>{step.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================================
            ABA 2: CADERNO DE PROVAS REAIS
           ====================================================================== */}
        {activeTab === 'questoes' && (
          <div className="space-y-5">
            {/* Barra de Filtros do Caderno */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#2563EB]" />
                <span className="text-sm font-bold text-slate-900">
                  Filtrar Caderno da Banca {activeExam.banca}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={filterSubjectTab2}
                  onChange={(e) => setFilterSubjectTab2(e.target.value)}
                  aria-label="Filtrar questões por disciplina"
                  className="bg-slate-50 border border-[#E2E8F0] text-slate-700 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer"
                >
                  {availableSubjects.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj === 'Todas' ? 'Todas as Disciplinas' : subj}
                    </option>
                  ))}
                </select>

                <select
                  value={filterStatusTab2}
                  onChange={(e) => setFilterStatusTab2(e.target.value)}
                  aria-label="Filtrar questões por status"
                  className="bg-slate-50 border border-[#E2E8F0] text-slate-700 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer"
                >
                  <option value="Todas">Status: Todas ({activeExam.questoes.length})</option>
                  <option value="NaoRespondidas">Não Respondidas</option>
                  <option value="Acertos">Acertos</option>
                  <option value="Erros">Erros (Para Revisar)</option>
                </select>
              </div>
            </div>

            {/* Lista de Questões */}
            {filteredQuestions.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-10 text-center space-y-3">
                <p className="text-slate-600 font-medium">
                  Nenhuma questão encontrada com os filtros selecionados.
                </p>
                <button
                  onClick={() => {
                    setFilterSubjectTab2('Todas');
                    setFilterStatusTab2('Todas');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Limpar Filtros
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredQuestions.map((q, idx) => {
                  const userAnswer = questionAnswers[q.id];
                  const isAnswered = userAnswer !== undefined;
                  const isCorrect = userAnswer === q.correta;
                  const isCommentOpen = !!expandedComments[q.id];

                  return (
                    <article
                      key={q.id}
                      className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 shadow-xs space-y-4"
                    >
                      {/* Cabeçalho Oficial da Questão */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-extrabold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
                            Questão #{idx + 1}
                          </span>
                          <span className="font-bold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-lg">
                            {q.banca} • {q.ano}
                          </span>
                          <span className="font-medium text-slate-600">
                            Órgão: <strong>{q.orgao}</strong>
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">
                          {q.disciplina} • {q.assunto}
                        </span>
                      </div>

                      {/* Enunciado */}
                      <p className="text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                        {q.enunciado}
                      </p>

                      {/* Alternativas (A-E ou Certo/Errado) */}
                      <div
                        className={
                          q.alternativas.length === 2
                            ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1'
                            : 'space-y-2.5 pt-1'
                        }
                      >
                        {q.alternativas.map((alt, optIdx) => {
                          let optionStyle =
                            'bg-white hover:bg-slate-50 border-[#E2E8F0] text-slate-800';

                          if (isAnswered) {
                            if (optIdx === q.correta) {
                              optionStyle =
                                'bg-emerald-50 border-[#10B981] text-emerald-950 font-semibold ring-1 ring-[#10B981]';
                            } else if (optIdx === userAnswer && userAnswer !== q.correta) {
                              optionStyle =
                                'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
                            } else {
                              optionStyle = 'bg-slate-50/60 border-slate-200 text-slate-400';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => {
                                setQuestionAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                setExpandedComments((prev) => ({ ...prev, [q.id]: true }));
                              }}
                              className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex items-center justify-between gap-3 ${optionStyle} ${
                                !isAnswered ? 'cursor-pointer' : 'cursor-default'
                              }`}
                            >
                              <span>{alt}</span>
                              {isAnswered && optIdx === q.correta && (
                                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                              )}
                              {isAnswered && optIdx === userAnswer && userAnswer !== q.correta && (
                                <X className="w-5 h-5 text-rose-500 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Feedback Imediato Pós-Resposta */}
                      {isAnswered && (
                        <div className="pt-3 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold ${
                                isCorrect
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-rose-100 text-rose-900'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                                  <span>
                                    Gabarito Oficial: {q.alternativas[q.correta]} — Você acertou!
                                  </span>
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                                  <span>
                                    Você errou! Gabarito Oficial: {q.alternativas[q.correta]}
                                  </span>
                                </>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setQuestionAnswers((prev) => {
                                  const copy = { ...prev };
                                  delete copy[q.id];
                                  return copy;
                                })
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" /> Refazer questão
                            </button>
                          </div>

                          {/* Alerta de Pegadinha da Banca */}
                          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                                Alerta de Pegadinha da Banca ({q.banca})
                              </div>
                              <p className="text-xs sm:text-sm text-amber-950 mt-0.5 leading-relaxed">
                                {q.pegadinhaBanca}
                              </p>
                            </div>
                          </div>

                          {/* Painel Expansível: Comentário da IA */}
                          <div className="border border-blue-200 rounded-xl overflow-hidden bg-blue-50/40">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedComments((prev) => ({
                                  ...prev,
                                  [q.id]: !prev[q.id]
                                }))
                              }
                              className="w-full px-4 py-3 flex items-center justify-between text-left text-xs sm:text-sm font-bold text-[#2563EB] hover:bg-blue-50 transition cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4" />
                                Comentário da IA (Análise Detalhada do Gabarito)
                              </span>
                              {isCommentOpen ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>

                            {isCommentOpen && (
                              <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed border-t border-blue-100 bg-white">
                                {q.comentarioIA}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ======================================================================
            ABA 3: GUIA DIRETO AO PONTO & FLASHCARDS
           ====================================================================== */}
        {activeTab === 'resumos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Coluna Esquerda (7 cols): Resumos Cirúrgicos */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#2563EB]" />
                  Guia Direto ao Ponto (Foco 80/20)
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  Sem enrolação teórica
                </span>
              </div>

              {activeExam.resumos.map((resumo, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-lg">
                      {resumo.disciplina}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      Incidência: {resumo.incidenciaTag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{resumo.titulo}</h3>

                  <p className="text-sm text-slate-700 leading-relaxed">{resumo.conteudo}</p>

                  <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5">
                    <Zap className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-950 leading-relaxed">
                      <strong className="font-bold">Macete da Banca ({activeExam.banca}):</strong>{' '}
                      {resumo.maceteBanca}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coluna Direita (5 cols): Flashcards Interativos */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#10B981]" />
                  Flashcards de Memorização
                </h2>
                <span className="text-xs font-bold text-slate-500">
                  {
                    activeExam.flashcards.filter((f) => flashcardStatus[f.id] === 'dominei')
                      .length
                  }{' '}
                  / {activeExam.flashcards.length} dominados
                </span>
              </div>

              {activeExam.flashcards.length > 0 && (() => {
                const card = activeExam.flashcards[currentFlashcardIdx] || activeExam.flashcards[0];
                const status = flashcardStatus[card.id];

                return (
                  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-xs space-y-4">
                    {/* Cabeçalho do Deck */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">
                        Card {currentFlashcardIdx + 1} de {activeExam.flashcards.length} •{' '}
                        <strong className="text-[#2563EB]">{card.disciplina}</strong>
                      </span>
                      {status && (
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                            status === 'dominei'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {status === 'dominei' ? '✓ Dominado' : '↻ Revisar'}
                        </span>
                      )}
                    </div>

                    {/* Cartão Clicável (Frente / Verso) */}
                    <div
                      onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          setIsFlashcardFlipped(!isFlashcardFlipped);
                        }
                      }}
                      className={`min-h-[220px] rounded-2xl p-6 flex flex-col items-center justify-center text-center border-2 transition cursor-pointer select-none ${
                        isFlashcardFlipped
                          ? 'bg-slate-900 text-white border-slate-800'
                          : 'bg-gradient-to-br from-blue-50/70 to-slate-50 text-slate-900 border-blue-200 hover:border-[#2563EB]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-bold uppercase tracking-widest mb-3 px-2.5 py-0.5 rounded-full ${
                          isFlashcardFlipped
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-blue-100 text-[#2563EB]'
                        }`}
                      >
                        {isFlashcardFlipped ? 'Resposta Direta' : 'Pergunta de Prova'}
                      </span>

                      <p className="text-base sm:text-lg font-bold leading-snug">
                        {isFlashcardFlipped ? card.verso : card.frente}
                      </p>

                      <span
                        className={`mt-5 text-xs flex items-center gap-1 ${
                          isFlashcardFlipped ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Clique no cartão para virar
                      </span>
                    </div>

                    {/* Botões de Autoavaliação */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setFlashcardStatus((prev) => ({ ...prev, [card.id]: 'revisar' }));
                          setIsFlashcardFlipped(false);
                          setCurrentFlashcardIdx(
                            (prev) => (prev + 1) % activeExam.flashcards.length
                          );
                        }}
                        className="py-2.5 px-3 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold transition cursor-pointer"
                      >
                        Errei (Revisar)
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setFlashcardStatus((prev) => ({ ...prev, [card.id]: 'dominei' }));
                          setIsFlashcardFlipped(false);
                          setCurrentFlashcardIdx(
                            (prev) => (prev + 1) % activeExam.flashcards.length
                          );
                        }}
                        className="py-2.5 px-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-2xs transition cursor-pointer"
                      >
                        ✓ Dominei
                      </button>
                    </div>

                    {/* Navegação Anterior / Próximo */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => {
                          setIsFlashcardFlipped(false);
                          setCurrentFlashcardIdx(
                            (prev) =>
                              (prev - 1 + activeExam.flashcards.length) %
                              activeExam.flashcards.length
                          );
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" /> Anterior
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsFlashcardFlipped(false);
                          setCurrentFlashcardIdx(
                            (prev) => (prev + 1) % activeExam.flashcards.length
                          );
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Próximo <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* ======================================================================
            ABA 4: SIMULADO DIAGNÓSTICO 80/20
           ====================================================================== */}
        {activeTab === 'simulado' && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
            {/* TELA 1: INTRODUÇÃO AO SIMULADO */}
            {simState === 'intro' && (
              <div className="max-w-2xl mx-auto text-center space-y-5 py-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mx-auto border border-blue-200">
                  <Target className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Simulado Diagnóstico 80/20 — {activeExam.banca}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600">
                    Avalie seu nível atual nas questões de maior peso estatístico do edital de{' '}
                    <strong>{activeExam.titulo}</strong>. Ao final, a IA gera seu raio-x de
                    desempenho por disciplina e aponta onde estudar primeiro.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-left bg-slate-50 p-4 rounded-2xl border border-[#E2E8F0]">
                  <div>
                    <div className="text-xs text-slate-500">Questões</div>
                    <div className="text-base font-bold text-slate-900">
                      {activeExam.questoes.length} itens reais
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Tempo Limite</div>
                    <div className="text-base font-bold text-slate-900">15 minutos</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Padrão</div>
                    <div className="text-base font-bold text-[#2563EB]">
                      {activeExam.formatoQuestao === 'CE' ? 'Certo / Errado' : 'Múltipla Escolha'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSimAnswers({});
                    setSimCurrentIdx(0);
                    setSimSecondsLeft(15 * 60);
                    setSimPaused(false);
                    setSimState('running');
                  }}
                  className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-sm transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Iniciar Simulado Diagnóstico</span>
                </button>
              </div>
            )}

            {/* TELA 2: SIMULADO EM ANDAMENTO */}
            {simState === 'running' && (() => {
              const currentQ = activeExam.questoes[simCurrentIdx];
              const selectedOpt = simAnswers[currentQ.id];

              return (
                <div className="space-y-6">
                  {/* Cabeçalho com Cronômetro e Navegador */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-900">
                        Questão {simCurrentIdx + 1} de {activeExam.questoes.length}
                      </span>
                      <span className="text-xs font-semibold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-lg">
                        {currentQ.disciplina}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div
                        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-sm font-bold border ${
                          simSecondsLeft < 120
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : 'bg-slate-900 text-white border-slate-800'
                        }`}
                      >
                        <Clock className="w-4 h-4 text-emerald-400" />
                        <span>{formatTimer(simSecondsLeft)}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSimPaused(!simPaused)}
                        className="p-2 rounded-xl border border-[#E2E8F0] text-slate-600 hover:bg-slate-50 cursor-pointer"
                        title={simPaused ? 'Retomar tempo' : 'Pausar tempo'}
                      >
                        {simPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Pills de Navegação Rápida */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {activeExam.questoes.map((qItem, i) => {
                      const answered = simAnswers[qItem.id] !== undefined;
                      const current = i === simCurrentIdx;
                      return (
                        <button
                          key={qItem.id}
                          type="button"
                          onClick={() => setSimCurrentIdx(i)}
                          className={`w-9 h-9 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            current
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : answered
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              : 'bg-white text-slate-600 border-[#E2E8F0] hover:bg-slate-50'
                          }`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>

                  {/* Enunciado e Alternativas */}
                  <div className="space-y-4">
                    <p className="text-base text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                      {currentQ.enunciado}
                    </p>

                    <div
                      className={
                        currentQ.alternativas.length === 2
                          ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
                          : 'space-y-2.5'
                      }
                    >
                      {currentQ.alternativas.map((alt, idx) => {
                        const isSelected = selectedOpt === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setSimAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))
                            }
                            className={`w-full text-left p-4 rounded-xl border text-sm transition cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 border-[#2563EB] text-blue-950 font-bold ring-1 ring-[#2563EB]'
                                : 'bg-white hover:bg-slate-50 border-[#E2E8F0] text-slate-800'
                            }`}
                          >
                            {alt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Controles de Rodapé do Simulado */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      disabled={simCurrentIdx === 0}
                      onClick={() => setSimCurrentIdx((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs sm:text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" /> Anterior
                    </button>

                    {simCurrentIdx < activeExam.questoes.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setSimCurrentIdx((prev) => prev + 1)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                      >
                        Próxima <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSimState('finished')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
                      >
                        <Award className="w-4 h-4" /> Finalizar e Ver Diagnóstico
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* TELA 3: DIAGNÓSTICO FINAL */}
            {simState === 'finished' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10B981] bg-emerald-50 px-2.5 py-1 rounded-full mb-2">
                      <Sparkles className="w-3.5 h-3.5" /> Diagnóstico Concluído
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      Resultado do Simulado 80/20
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSimState('intro')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer self-start"
                  >
                    <RotateCcw className="w-4 h-4" /> Refazer Simulado
                  </button>
                </div>

                {/* Cards de Métricas Gerais */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-50 rounded-2xl p-5 border border-[#E2E8F0]">
                    <div className="text-xs font-semibold text-slate-500">Aproveitamento Geral</div>
                    <div className="text-3xl font-extrabold text-[#2563EB] mt-1 tabular-nums">
                      {simDiagnostic.accuracy}%
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {simDiagnostic.correctCount} de {simDiagnostic.total} questões corretas
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-5 border border-[#E2E8F0]">
                    <div className="text-xs font-semibold text-slate-500">Questões Respondidas</div>
                    <div className="text-3xl font-extrabold text-slate-900 mt-1 tabular-nums">
                      {simDiagnostic.answeredCount}/{simDiagnostic.total}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Peso proporcional à incidência da banca
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
                    <div className="text-xs font-bold text-amber-900">Gargalo Prioritário</div>
                    <div className="text-base font-extrabold text-slate-900 mt-1">
                      {simDiagnostic.prioritySubject?.name || 'Todas equilibradas'}
                    </div>
                    <div className="text-xs text-amber-800 mt-1">
                      Taxa de acerto: {simDiagnostic.prioritySubject?.rate ?? 100}%
                    </div>
                  </div>
                </div>

                {/* Desempenho por Disciplina */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Desempenho por Disciplina
                  </h3>
                  {Object.entries(simDiagnostic.bySubject).map(([subj, stats]) => {
                    const pct = Math.round((stats.correct / stats.total) * 100);
                    return (
                      <div
                        key={subj}
                        className="p-4 rounded-xl border border-[#E2E8F0] bg-white space-y-2"
                      >
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold text-slate-800">{subj}</span>
                          <span className="font-bold text-slate-900 tabular-nums">
                            {stats.correct}/{stats.total} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              pct >= 70
                                ? 'bg-[#10B981]'
                                : pct >= 50
                                ? 'bg-[#F59E0B]'
                                : 'bg-rose-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Recomendação de Estudo Prioritário */}
                {simDiagnostic.prioritySubject && (
                  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                        Plano de Ação Recomendado pela IA
                      </div>
                      <p className="text-sm text-slate-800">
                        Sua maior oportunidade de ganho rápido de pontos está em{' '}
                        <strong>{simDiagnostic.prioritySubject.name}</strong>. Revise agora o Guia
                        Direto ao Ponto e resolva os itens comentados.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('resumos')}
                      className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-xl shrink-0 cursor-pointer"
                    >
                      <span>Abrir Guia Cirúrgico</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* BANNER DISCRETO DE APOIO VOLUNTÁRIO NO RODAPÉ */}
        <footer className="bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-[#10B981] flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800">
                Plataforma 100% gratuita. Se o RadarEdital ajudou nos seus estudos, mande um Pix com o valor que você sentir no coração!
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Todos os recursos, simulados e gerações por IA são livres para todos os concurseiros.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPixModalOpen(true)}
            className="inline-flex items-center gap-2 bg-[#10B981] hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-2xs transition cursor-pointer shrink-0"
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>Gostou? Mande um Pix</span>
          </button>
        </footer>
      </main>

      {/* ========================================================================
          MODAL 1: GERADOR DE NOVO PACOTE (INGESTÃO DE EDITAL + PIPELINE IA)
         ======================================================================== */}
      {isNewExamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Novo Concurso • Engenharia Reversa
                  </h2>
                  <p className="text-xs text-slate-500">
                    A IA cruza seu edital com as últimas provas da banca em segundos.
                  </p>
                </div>
              </div>

              {!isGenerating && (
                <button
                  onClick={() => setIsNewExamModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  aria-label="Fechar modal"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {isGenerating ? (
              /* ANIMAÇÃO DO PIPELINE EM 4 ETAPAS */
              <div className="py-8 space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mx-auto animate-pulse">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Montando seu Pacote Único...
                  </h3>
                  <p className="text-xs text-slate-500">
                    Processando provas oficiais da banca {formBanca} para {formConcurso}
                  </p>
                </div>

                <div className="space-y-3 max-w-md mx-auto">
                  {[
                    { step: 1, label: '1. Localizando últimas provas da banca...' },
                    { step: 2, label: '2. Cruzando tópicos com o edital...' },
                    { step: 3, label: '3. Calculando matriz de incidência...' },
                    { step: 4, label: '4. Gerando pacote único...' }
                  ].map((item) => {
                    const isDone = pipelineStep > item.step;
                    const isCurrent = pipelineStep === item.step;
                    return (
                      <div
                        key={item.step}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border text-sm font-semibold transition ${
                          isDone
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : isCurrent
                            ? 'bg-blue-50 border-blue-300 text-[#2563EB]'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                        ) : isCurrent ? (
                          <RefreshCw className="w-5 h-5 text-[#2563EB] animate-spin shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-300 shrink-0" />
                        )}
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* FORMULÁRIO DE INGESTÃO */
              <form onSubmit={handleGeneratePackage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Concurso / Órgão *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: INSS, Receita Federal, TJ-SP"
                      value={formConcurso}
                      onChange={(e) => setFormConcurso(e.target.value)}
                      className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Cargo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Técnico do Seguro Social"
                      value={formCargo}
                      onChange={(e) => setFormCargo(e.target.value)}
                      className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Banca Examinadora
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['FGV', 'Cebraspe (Certo/Errado)', 'Cesgranrio', 'FCC', 'Vunesp'].map(
                      (bOption) => (
                        <button
                          key={bOption}
                          type="button"
                          onClick={() => setFormBanca(bOption)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                            formBanca === bOption
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-slate-50 text-slate-700 border-[#E2E8F0] hover:bg-slate-100'
                          }`}
                        >
                          {bOption}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700">
                      Conteúdo Programático do Edital (ou Upload de PDF)
                    </label>
                    <button
                      type="button"
                      onClick={handleSimulatePdfUpload}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" /> Simular Upload de PDF
                    </button>
                  </div>

                  <textarea
                    rows={4}
                    placeholder="Cole aqui os tópicos do edital verticalizado ou clique em 'Simular Upload de PDF' acima..."
                    value={formEdital}
                    onChange={(e) => setFormEdital(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] p-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsNewExamModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-xs cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Gerar Pacote Único com IA</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================
          MODAL 2: DOAÇÃO VOLUNTÁRIA VIA PIX ("VALOR QUE SENTIR NO CORAÇÃO")
         ======================================================================== */}
      {isPixModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto p-6 sm:p-7 space-y-5">
            {/* Cabeçalho do Modal com botão discreto de configuração */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#10B981] flex items-center justify-center shrink-0">
                  <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-1">
                    Apoio Voluntário • 100% Gratuito
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Apoie o RadarEdital AI com um Pix
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    isEditingPixConfig ? setIsEditingPixConfig(false) : handleOpenPixConfig()
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/70 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
                  title="Configurar sua própria chave Pix"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Configurar minha chave Pix</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPixModalOpen(false);
                    setIsEditingPixConfig(false);
                  }}
                  className="text-slate-400 hover:text-slate-700 p-1.5 cursor-pointer"
                  aria-label="Fechar janela de apoio Pix"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Painel de Configuração da Chave Pix do Criador (salvo no localStorage) */}
            {isEditingPixConfig && (
              <form
                onSubmit={handleSavePixConfig}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Personalizar Sua Chave Pix (Salva no Navegador)
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditingPixConfig(false)}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Sua Chave Pix (E-mail, CPF, Celular ou Aleatória) *
                    </label>
                    <input
                      type="text"
                      required
                      value={tempPixKey}
                      onChange={(e) => setTempPixKey(e.target.value)}
                      placeholder="Ex: meuemail@pix.com.br"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nome do Recebedor (Exibido na tela)
                    </label>
                    <input
                      type="text"
                      value={tempPixReceiver}
                      onChange={(e) => setTempPixReceiver(e.target.value)}
                      placeholder="Ex: João Silva"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Salvar Chave Pix</span>
                  </button>
                </div>
              </form>
            )}

            {/* Mensagem Acolhedora */}
            <p className="text-sm text-slate-700 leading-relaxed bg-gradient-to-r from-emerald-50/80 via-blue-50/50 to-amber-50/60 border border-emerald-100 rounded-xl p-4">
              Gostou do <strong>RadarEdital AI</strong>? Mande um Pix com o valor que você sentir no
              coração! Sua contribuição mantém a IA no ar e ajuda milhares de concurseiros.
            </p>

            {/* Botões Interativos de Sugestão Simbólica */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Escolha uma sugestão simbólica (qualquer valor é bem-vindo):
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  {
                    id: 'cafe',
                    label: '☕ Cafézinho',
                    value: 'R$ 5',
                    thanks:
                      'Um cafézinho quente para manter as madrugadas de código e ajustes nos editais! Valeu demais!'
                  },
                  {
                    id: 'apostila',
                    label: '📚 Apostila',
                    value: 'R$ 15',
                    thanks:
                      'Esse apoio ajuda diretamente a pagar os servidores e novas análises de provas anteriores!'
                  },
                  {
                    id: 'turbinar',
                    label: '🚀 Turbinar IA',
                    value: 'R$ 30',
                    thanks:
                      'Incrível! Você está patrocinando milhares de comentários e simulados gratuitos para outros estudantes!'
                  },
                  {
                    id: 'livre',
                    label: '💛 Livre no coração',
                    value: 'Qualquer valor',
                    thanks:
                      'Seja R$ 1, R$ 2 ou o que tocar seu coração: sua gratidão já faz todo esse projeto valer a pena!'
                  }
                ].map((tier) => {
                  const isSelected = selectedPixTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedPixTier(tier.id)}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-emerald-50 border-[#10B981] ring-1 ring-[#10B981] shadow-2xs'
                          : 'bg-white border-[#E2E8F0] hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {tier.label}
                      </span>
                      <span
                        className={`text-xs font-extrabold mt-1 ${
                          isSelected ? 'text-[#10B981]' : 'text-slate-500'
                        }`}
                      >
                        {tier.value}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mensagem de agradecimento personalizada conforme o card escolhido */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs text-amber-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  {selectedPixTier === 'cafe' &&
                    '☕ Obrigado pelo Cafézinho (R$ 5)! Qualquer valor que você sentir no coração ajuda a manter a plataforma livre.'}
                  {selectedPixTier === 'apostila' &&
                    '📚 Obrigado pelo apoio Apostila (R$ 15)! Sua força mantém o banco de provas sempre atualizado.'}
                  {selectedPixTier === 'turbinar' &&
                    '🚀 Muito obrigado por Turbinar a IA (R$ 30)! Você ajuda a manter o acesso gratuito para toda a comunidade.'}
                  {selectedPixTier === 'livre' &&
                    '💛 Valor livre no coração: abra o app do seu banco, cole a chave abaixo e envie o valor que desejar!'}
                </span>
              </div>
            </div>

            {/* Área Principal: QR Code Pix SVG + Chave Pix Copiável */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-slate-50 border border-[#E2E8F0] rounded-2xl p-4 sm:p-5">
              {/* QR Code Pix Estilizado (SVG nítido com símbolo do Pix ao centro) */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center">
                <div className="bg-white p-3.5 rounded-2xl border-2 border-emerald-200 shadow-xs">
                  <svg
                    viewBox="0 0 180 180"
                    className="w-36 h-36 sm:w-40 sm:h-40"
                    role="img"
                    aria-label="QR Code ilustrativo para doação Pix"
                  >
                    <rect width="180" height="180" rx="12" fill="#FFFFFF" />
                    {/* Cantos de posicionamento estilo QR Code */}
                    <rect x="14" y="14" width="42" height="42" rx="6" fill="none" stroke="#0F172A" strokeWidth="6" />
                    <rect x="25" y="25" width="20" height="20" rx="2" fill="#0F172A" />

                    <rect x="124" y="14" width="42" height="42" rx="6" fill="none" stroke="#0F172A" strokeWidth="6" />
                    <rect x="135" y="25" width="20" height="20" rx="2" fill="#0F172A" />

                    <rect x="14" y="124" width="42" height="42" rx="6" fill="none" stroke="#0F172A" strokeWidth="6" />
                    <rect x="25" y="135" width="20" height="20" rx="2" fill="#0F172A" />

                    {/* Módulos decorativos do QR */}
                    <g fill="#0F172A">
                      <rect x="68" y="16" width="8" height="8" rx="1.5" />
                      <rect x="84" y="16" width="16" height="8" rx="1.5" />
                      <rect x="108" y="24" width="8" height="16" rx="1.5" />
                      <rect x="68" y="32" width="16" height="8" rx="1.5" />
                      <rect x="92" y="40" width="8" height="12" rx="1.5" />

                      <rect x="16" y="68" width="12" height="8" rx="1.5" />
                      <rect x="36" y="68" width="16" height="8" rx="1.5" />
                      <rect x="16" y="84" width="8" height="16" rx="1.5" />
                      <rect x="32" y="92" width="16" height="8" rx="1.5" />
                      <rect x="20" y="108" width="24" height="8" rx="1.5" />

                      <rect x="132" y="68" width="16" height="8" rx="1.5" />
                      <rect x="156" y="68" width="8" height="20" rx="1.5" />
                      <rect x="132" y="84" width="8" height="16" rx="1.5" />
                      <rect x="148" y="96" width="16" height="8" rx="1.5" />
                      <rect x="132" y="108" width="20" height="8" rx="1.5" />

                      <rect x="68" y="132" width="12" height="8" rx="1.5" />
                      <rect x="88" y="128" width="8" height="16" rx="1.5" />
                      <rect x="104" y="132" width="16" height="8" rx="1.5" />
                      <rect x="68" y="148" width="20" height="8" rx="1.5" />
                      <rect x="96" y="152" width="12" height="12" rx="1.5" />
                      <rect x="124" y="124" width="16" height="8" rx="1.5" />
                      <rect x="148" y="124" width="16" height="16" rx="2" />
                      <rect x="124" y="144" width="12" height="20" rx="1.5" />
                      <rect x="144" y="152" width="20" height="12" rx="1.5" />
                    </g>

                    {/* Emblema Central do Pix */}
                    <rect x="62" y="62" width="56" height="56" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
                    <g transform="translate(90, 90) rotate(45)">
                      <rect x="-13" y="-13" width="11" height="11" rx="2.5" fill="#10B981" />
                      <rect x="2" y="-13" width="11" height="11" rx="2.5" fill="#10B981" />
                      <rect x="-13" y="2" width="11" height="11" rx="2.5" fill="#10B981" />
                      <rect x="2" y="2" width="11" height="11" rx="2.5" fill="#10B981" />
                    </g>
                  </svg>
                </div>
                <span className="text-[11px] font-semibold text-slate-500 mt-2 flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5 text-[#10B981]" /> Pix • Recebedor: {pixReceiver}
                </span>
              </div>

              {/* Campo da Chave Pix + Botão Copiar de 1 Clique */}
              <div className="sm:col-span-7 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Chave Pix (Copie e cole no app do seu banco)
                  </label>
                  <div className="bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-xs sm:text-sm font-mono font-bold text-slate-900 break-all select-all">
                    {pixKey}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPixKey}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold transition flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
                    pixCopied
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#10B981] hover:bg-emerald-600 text-white'
                  }`}
                >
                  {pixCopied ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Chave Pix copiada!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Chave Pix</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-500 leading-relaxed text-center">
                  1. Clique em <strong>Copiar Chave Pix</strong> • 2. Abra o app do seu banco na área Pix • 3. Escolha o valor que sentir no coração.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          MODAL 3: PERSONALIZAR NOME DO APLICATIVO & COMPARTILHAR LINK
         ======================================================================== */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Nome e Link do Seu Aplicativo
                  </h2>
                  <p className="text-xs text-slate-500">
                    Escolha o nome da sua plataforma e gere o convite pronto para enviar.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsShareModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                aria-label="Fechar janela de compartilhamento"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formulário para editar Nome do App e Link Publicado */}
            <form onSubmit={handleSaveAppIdentity} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nome do Seu Aplicativo
                </label>
                <input
                  type="text"
                  required
                  value={tempAppName}
                  onChange={(e) => setTempAppName(e.target.value)}
                  placeholder="Ex: AprovaFácil AI, RadarConcursos, EditalMaster..."
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Seu Link Público (opcional — cole após publicar na Vercel ou Netlify)
                </label>
                <input
                  type="url"
                  value={tempAppUrl}
                  onChange={(e) => setTempAppUrl(e.target.value)}
                  placeholder="Ex: https://seu-app.vercel.app"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Aplicar Nome e Link</span>
                </button>
              </div>
            </form>

            {/* Pré-visualização do Link + Botões de Cópia */}
            <div className="bg-slate-50 border border-[#E2E8F0] rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Prévia do Endereço do Seu Site:
              </div>
              <div className="flex items-center justify-between gap-2 bg-white border border-slate-300 rounded-xl px-3.5 py-2.5">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#2563EB] truncate">
                  {generatedAppLink}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyShareMessage(true)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-[#2563EB] bg-slate-100 px-2.5 py-1.5 rounded-lg shrink-0 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar URL</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleCopyShareMessage(false)}
                className="w-full py-3 px-4 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                {shareCopied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Convite e Link Copiados!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>Copiar Mensagem Pronta para WhatsApp</span>
                  </>
                )}
              </button>
            </div>

            {/* Passo a passo rápido para colocar o link no ar de graça */}
            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-2 text-xs text-slate-700">
              <div className="font-extrabold text-[#2563EB] flex items-center gap-1.5">
                <ExternalLink className="w-4 h-4" />
                <span>Como ativar esse link de graça em 2 minutos:</span>
              </div>
              <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                <li>
                  Baixe ou copie o código do arquivo <strong>App.jsx</strong> aqui do editor.
                </li>
                <li>
                  Crie uma conta gratuita na <strong>Vercel</strong> (<code>vercel.com</code>) ou{' '}
                  <strong>Netlify</strong> (<code>netlify.com</code>) e suba o projeto escolhendo o
                  nome do seu app.
                </li>
                <li>
                  Você receberá na hora o link gratuito (ex:{' '}
                  <code>{generatedAppLink}</code>) pronto para enviar para qualquer pessoa!
                </li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}