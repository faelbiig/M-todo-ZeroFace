
import type { Stage } from '../types';

export const quizData: Stage[] = [
  {
    "stage_id": "welcome",
    "stage_title": "Boas-vindas",
    "questions": [
      {
        "id": "q1",
        "variation": "A",
        "type": "single_choice",
        "question": "Pronto para descobrir o método que gera lucro no silêncio, sem aparecer?",
        "options": ["Sim, nasci pronto.", "Mostre-me como."],
        "ui_hint": "botões",
        "followup_microcopy": "Excelente. Vamos começar.",
        "score_weights": {"Sim, nasci pronto.": 2, "Mostre-me como.": 1},
        "suggested_thumbnail_text": "O Segredo da IA"
      },
      {
        "id": "q1",
        "variation": "B",
        "type": "single_choice",
        "question": "Quer saber se o Método ZeroFace é para você? Responda 3 perguntas.",
        "options": ["Vamos lá!", "Estou curioso."],
        "ui_hint": "botões",
        "followup_microcopy": "Leva menos de 60 segundos.",
        "score_weights": {"Vamos lá!": 2, "Estou curioso.": 1},
        "suggested_thumbnail_text": "Teste Rápido ZeroFace"
      },
      {
        "id": "q1",
        "variation": "C",
        "type": "single_choice",
        "question": "Acha que criar vídeos virais é só para quem aparece? Pense de novo.",
        "options": ["Prove.", "Quero ver."],
        "ui_hint": "botões",
        "followup_microcopy": "Você está prestes a ver a verdade.",
        "score_weights": {"Prove.": 2, "Quero ver.": 1},
        "suggested_thumbnail_text": "O Mito da Câmera"
      }
    ]
  },
  {
    "stage_id": "profile",
    "stage_title": "Identificação do perfil",
    "questions": [
      {
        "id": "q2",
        "variation": "A",
        "type": "single_choice",
        "question": "Qual sua principal ocupação hoje?",
        "options": ["Criador de Conteúdo", "Empreendedor / Dono de negócio", "Afiliado", "Explorando novas rendas"],
        "ui_hint": "botões",
        "followup_microcopy": "Interessante. Isso vai servir para você.",
        "score_weights": {"Criador de Conteúdo": 4, "Empreendedor / Dono de negócio": 5, "Afiliado": 4, "Explorando novas rendas": 3},
        "suggested_thumbnail_text": "Seu Perfil Ideal"
      },
      {
        "id": "q2",
        "variation": "B",
        "type": "single_choice",
        "question": "O que melhor descreve você agora?",
        "options": ["Já crio conteúdo", "Tenho um negócio online", "Busco uma renda extra", "Sou iniciante total"],
        "ui_hint": "botões",
        "followup_microcopy": "Perfeito. O método se adapta a isso.",
        "score_weights": {"Já crio conteúdo": 4, "Tenho um negócio online": 5, "Busco uma renda extra": 3, "Sou iniciante total": 2},
        "suggested_thumbnail_text": "Em Qual Nível Você Está?"
      },
      {
        "id": "q2",
        "variation": "C",
        "type": "single_choice",
        "question": "Como você planeja usar vídeos com IA?",
        "options": ["Para meu negócio", "Para criar um canal novo", "Como afiliado", "Ainda não sei"],
        "ui_hint": "botões",
        "followup_microcopy": "Visão clara. Vamos acelerar isso.",
        "score_weights": {"Para meu negócio": 5, "Para criar um canal novo": 4, "Como afiliado": 4, "Ainda não sei": 2},
        "suggested_thumbnail_text": "Sua Missão com IA"
      }
    ]
  },
  {
    "stage_id": "pain",
    "stage_title": "Descoberta de dor",
    "questions": [
      {
        "id": "q3",
        "variation": "A",
        "type": "single_choice",
        "question": "Qual o maior obstáculo que te impede de criar conteúdo em vídeo?",
        "options": ["Vergonha de aparecer", "Falta de tempo", "Falta de ideias", "Não sei editar"],
        "ui_hint": "botões",
        "followup_microcopy": "Isso está prestes a se tornar irrelevante.",
        "score_weights": {"Vergonha de aparecer": 5, "Falta de tempo": 4, "Falta de ideias": 3, "Não sei editar": 4},
        "suggested_thumbnail_text": "Seu Maior Obstáculo"
      },
      {
        "id": "q3",
        "variation": "B",
        "type": "single_choice",
        "question": "O que mais te frustra ao tentar crescer online?",
        "options": ["Poucas visualizações", "Não conseguir vender", "A concorrência", "A complexidade das ferramentas"],
        "ui_hint": "botões",
        "followup_microcopy": "Frustração é combustível. Vamos usá-lo.",
        "score_weights": {"Poucas visualizações": 4, "Não conseguir vender": 5, "A concorrência": 3, "A complexidade das ferramentas": 4},
        "suggested_thumbnail_text": "Fim da Frustração"
      },
      {
        "id": "q3",
        "variation": "C",
        "type": "single_choice",
        "question": "Se você pudesse eliminar UM problema na criação de vídeos, qual seria?",
        "options": ["A necessidade de aparecer", "O tempo gasto gravando", "A dificuldade de viralizar", "O custo de equipamentos"],
        "ui_hint": "botões",
        "followup_microcopy": "Considere esse problema resolvido.",
        "score_weights": {"A necessidade de aparecer": 5, "O tempo gasto gravando": 4, "A dificuldade de viralizar": 5, "O custo de equipamentos": 3},
        "suggested_thumbnail_text": "Elimine Seu Problema"
      }
    ]
  },
  {
    "stage_id": "method_intro",
    "stage_title": "Introdução sutil ao Método ZeroFace",
    "questions": [
      {
        "id": "q4",
        "variation": "A",
        "type": "single_choice",
        "question": "E se você pudesse criar vídeos virais, usando apenas IA, sem nunca mostrar o rosto?",
        "options": ["Seria um divisor de águas", "Parece bom demais", "Como isso funciona?"],
        "ui_hint": "botões",
        "followup_microcopy": "Não é mágica. É método.",
        "score_weights": {"Seria um divisor de águas": 5, "Parece bom demais": 3, "Como isso funciona?": 4},
        "suggested_thumbnail_text": "Vídeos Virais Sem Rosto"
      },
      {
        "id": "q4",
        "variation": "B",
        "type": "single_choice",
        "question": "Você acredita que é possível lucrar alto online no completo anonimato?",
        "options": ["Sim, e eu quero", "Tenho minhas dúvidas", "Não, é impossível"],
        "ui_hint": "botões",
        "followup_microcopy": "A realidade supera a crença.",
        "score_weights": {"Sim, e eu quero": 5, "Tenho minhas dúvidas": 3, "Não, é impossível": 1},
        "suggested_thumbnail_text": "Lucro no Anonimato"
      },
      {
        "id": "q4",
        "variation": "C",
        "type": "single_choice",
        "question": "Imagine automatizar 90% da sua criação de conteúdo. O que você faria com o tempo livre?",
        "options": ["Focaria em estratégia", "Criaria mais projetos", "Aproveitaria a vida"],
        "ui_hint": "botões",
        "followup_microcopy": "Essa é a liberdade que a IA proporciona.",
        "score_weights": {"Focaria em estratégia": 5, "Criaria mais projetos": 4, "Aproveitaria a vida": 3},
        "suggested_thumbnail_text": "Automação é Liberdade"
      }
    ]
  },
  {
    "stage_id": "proof",
    "stage_title": "Prova social rápida",
    "questions": [
      {
        "id": "q5",
        "variation": "A",
        "type": "single_choice",
        "question": "Pessoas comuns estão faturando R$5k, R$10k, R$20k por mês com o ZeroFace. Surpreso?",
        "options": ["Sim, quero entender como", "Um pouco, mas acredito", "Preciso ver para crer"],
        "ui_hint": "botões",
        "followup_microcopy": "Os resultados falam por si.",
        "score_weights": {"Sim, quero entender como": 5, "Um pouco, mas acredito": 4, "Preciso ver para crer": 3},
        "suggested_thumbnail_text": "Resultados Reais ZeroFace"
      },
      {
        "id": "q5",
        "variation": "B",
        "type": "single_choice",
        "question": "Se outros, sem experiência, conseguiram viralizar em 30 dias, por que você não conseguiria?",
        "options": ["Eu consigo, só preciso do caminho", "Não sei por onde começar", "Acho que falta algo"],
        "ui_hint": "botões",
        "followup_microcopy": "O caminho já existe. Você só precisa seguir.",
        "score_weights": {"Eu consigo, só preciso do caminho": 5, "Não sei por onde começar": 4, "Acho que falta algo": 3},
        "suggested_thumbnail_text": "Você é o Próximo"
      },
      {
        "id": "q5",
        "variation": "C",
        "type": "open",
        "question": "Qual valor mudaria seu jogo financeiro hoje? (por mês)",
        "placeholder": "Ex: R$ 5.000",
        "ui_hint": "input curto",
        "followup_microcopy": "Ok. É uma meta alcançável.",
        "score_weight": 5,
        "suggested_thumbnail_text": "Sua Meta de Lucro"
      }
    ]
  },
  {
    "stage_id": "goal",
    "stage_title": "Objetivo / resultado desejado",
    "questions": [
      {
        "id": "q6",
        "variation": "A",
        "type": "single_choice",
        "question": "Qual seu objetivo principal ao buscar uma nova fonte de renda?",
        "options": ["Liberdade financeira", "Segurança", "Realizar um sonho", "Ter mais tempo livre"],
        "ui_hint": "botões",
        "followup_microcopy": "Um propósito forte. A IA é a ferramenta.",
        "score_weights": {"Liberdade financeira": 5, "Segurança": 4, "Realizar um sonho": 5, "Ter mais tempo livre": 4},
        "suggested_thumbnail_text": "Seu Maior Objetivo"
      },
      {
        "id": "q6",
        "variation": "B",
        "type": "single_choice",
        "question": "O que você faria com seus primeiros R$10.000 gerados com IA?",
        "options": ["Investiria no negócio", "Pagaria dívidas", "Faria uma viagem", "Guardaria"],
        "ui_hint": "botões",
        "followup_microcopy": "Visualizar é o primeiro passo.",
        "score_weights": {"Investiria no negócio": 5, "Pagaria dívidas": 4, "Faria uma viagem": 3, "Guardaria": 4},
        "suggested_thumbnail_text": "Seus Primeiros R$10k"
      },
      {
        "id": "q6",
        "variation": "C",
        "type": "single_choice",
        "question": "Em quanto tempo você gostaria de atingir sua primeira meta de faturamento?",
        "options": ["30 dias", "3 meses", "6 meses"],
        "ui_hint": "botões",
        "followup_microcopy": "Ambição e método. Combinação poderosa.",
        "score_weights": {"30 dias": 5, "3 meses": 4, "6 meses": 3},
        "suggested_thumbnail_text": "Sua Linha do Tempo"
      }
    ]
  },
  {
    "stage_id": "final_segmentation",
    "stage_title": "Segmentação final e CTA personalizado",
    "questions": [
      {
        "id": "q7",
        "variation": "A",
        "type": "single_choice",
        "question": "Você está pronto para seguir um método testado e validado, passo a passo?",
        "options": ["Sim, estou 100% comprometido", "Sim, mas tenho algumas dúvidas", "Preciso de mais informações"],
        "ui_hint": "botões",
        "followup_microcopy": "Comprometimento é tudo.",
        "score_weights": {"Sim, estou 100% comprometido": 5, "Sim, mas tenho algumas dúvidas": 3, "Preciso de mais informações": 2},
        "suggested_thumbnail_text": "Você Está Pronto?"
      },
      {
        "id": "q7",
        "variation": "B",
        "type": "single_choice",
        "question": "O que te falta para começar a lucrar com IA AGORA?",
        "options": ["O método correto", "As ferramentas certas", "Confiança", "Um empurrão final"],
        "ui_hint": "botões",
        "followup_microcopy": "Tudo isso está a um clique de distância.",
        "score_weights": {"O método correto": 5, "As ferramentas certas": 5, "Confiança": 4, "Um empurrão final": 4},
        "suggested_thumbnail_text": "O Que Te Falta?"
      },
      {
        "id": "q7",
        "variation": "C",
        "type": "single_choice",
        "question": "Se tivéssemos uma vaga para você no Método ZeroFace hoje, você entraria?",
        "options": ["Com certeza!", "Provavelmente sim", "Talvez"],
        "ui_hint": "botões",
        "followup_microcopy": "A oportunidade aparece para quem está preparado.",
        "score_weights": {"Com certeza!": 5, "Provavelmente sim": 4, "Talvez": 2},
        "suggested_thumbnail_text": "A Vaga é Sua?"
      }
    ]
  },
  {
    "stage_id": "micro_quiz_checkout",
    "stage_title": "Micro-Quiz Checkout",
    "questions": [
      {
        "id": "mc1",
        "variation": "A",
        "type": "single_choice",
        "question": "Qual seu nível de comprometimento em gerar sua primeira renda com IA nos próximos 30 dias?",
        "options": ["Total, é minha prioridade", "Alto, estou focado", "Médio, estou explorando"],
        "ui_hint": "rating",
        "followup_microcopy": "Foco define o resultado.",
        "score_weights": {"Total, é minha prioridade": 5, "Alto, estou focado": 4, "Médio, estou explorando": 3},
        "suggested_thumbnail_text": "Seu Nível de Foco"
      },
      {
        "id": "mc2",
        "variation": "A",
        "type": "single_choice",
        "question": "O que te atraiu no Método ZeroFace?",
        "options": ["A promessa de não aparecer", "O potencial de lucro rápido", "A automação com IA"],
        "ui_hint": "botões",
        "followup_microcopy": "Você está no lugar certo.",
        "score_weights": {"A promessa de não aparecer": 5, "O potencial de lucro rápido": 4, "A automação com IA": 5},
        "suggested_thumbnail_text": "Por que ZeroFace?"
      },
      {
        "id": "mc3",
        "variation": "A",
        "type": "single_choice",
        "question": "Você se considera pronto para investir em um método que pode acelerar seus resultados em 10x?",
        "options": ["Sim, tempo é dinheiro", "Sim, cansei de tentar sozinho", "Ainda estou avaliando"],
        "ui_hint": "botões",
        "followup_microcopy": "Decisão inteligente.",
        "score_weights": {"Sim, tempo é dinheiro": 5, "Sim, cansei de tentar sozinho": 5, "Ainda estou avaliando": 2},
        "suggested_thumbnail_text": "Investir para Acelerar"
      }
    ]
  }
];
