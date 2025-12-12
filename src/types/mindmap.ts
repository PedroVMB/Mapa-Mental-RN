export interface MindMapNode {
  id: string;
  title: string;
  description: string;
  children?: MindMapNode[];
  color?: "neural-blue" | "neural-purple" | "neural-teal";
  icon?: string;
}

export const sncData: MindMapNode = {
  id: "sistema-nervoso",
  title: "Sistema Nervoso",
  description: "O Sistema Nervoso (SN) é responsável por controlar, coordenar e integrar todas as funções do corpo humano. Ele recebe estímulos internos e externos, processa essas informações e gera respostas adequadas, garantindo o funcionamento equilibrado e adaptativo do organismo. Principais funções: receber estímulos do ambiente (sensibilidade), processar informações (integração) e gerar respostas motoras ou fisiológicas (ação).",
  color: "neural-blue",
  children: [
    {
      id: "funcoes-sistema-nervoso",
      title: "Funções do Sistema Nervoso",
      description: "O sistema nervoso é responsável por três funções fundamentais que trabalham de forma integrada para garantir a adaptação e sobrevivência do organismo.",
      color: "neural-teal",
      children: [
        {
          id: "percepcao",
          title: "Percepção",
          description: "Receber estímulos do ambiente e do corpo através dos receptores sensoriais. Capta informações externas (luz, som, toque) e internas (dor, temperatura, posição corporal).",
        },
        {
          id: "integracao",
          title: "Integração",
          description: "Processar as informações recebidas no sistema nervoso central. Analisa, interpreta e decide qual a melhor resposta para cada estímulo recebido.",
        },
        {
          id: "resposta",
          title: "Resposta",
          description: "Gerar respostas adequadas aos estímulos através de ações motoras (movimentos) ou fisiológicas (secreções glandulares, alterações cardíacas). Executa a ação decidida pelo sistema nervoso.",
        },
      ],
    },
    {
      id: "neuronios",
      title: "Neurônios",
      description: "Os neurônios são as unidades funcionais do sistema nervoso, responsáveis por gerar e transmitir impulsos nervosos. Transformam estímulos em impulsos elétricos e transmitem mensagens rapidamente pelo corpo através de sinais elétricos e químicos, facilitando a comunicação entre diferentes partes do corpo e o sistema nervoso central.",
      color: "neural-blue",
      icon: "neuronio-estrutura.jpg",
      children: [
        {
          id: "dendritos",
          title: "Dendritos",
          description: "Prolongamentos ramificados que recebem estímulos de outros neurônios ou células sensoriais. Aumentam a área de superfície para recepção de sinais nervosos.",
        },
        {
          id: "corpo-celular",
          title: "Corpo Celular (Soma)",
          description: "Contém o núcleo e organelas celulares. Coordena toda a atividade metabólica da célula nervosa e integra os sinais recebidos pelos dendritos.",
        },
        {
          id: "axonio",
          title: "Axônio",
          description: "Prolongamento único e longo que conduz o impulso nervoso (potencial de ação) do corpo celular até outras células - neurônios, músculos ou glândulas. Pode ser mielinizado para condução mais rápida.",
        },
        {
          id: "sinapses",
          title: "Sinapses",
          description: "As sinapses são junções especializadas entre os neurônios, onde ocorre a transmissão do impulso nervoso. Cada neurônio pode formar milhares de sinapses, facilitando uma rede complexa de comunicação no sistema nervoso. Essa plasticidade sináptica é fundamental para aprendizagem e memória.",
          icon: "sinapse.jpg",
          children: [
            {
              id: "tipos-sinapses",
              title: "Tipos de Sinapses",
              description: "As sinapses podem ser classificadas com base no mecanismo de transmissão do impulso nervoso.",
              children: [
                {
                  id: "sinapse-quimica",
                  title: "Sinapse Química",
                  description: "Tipo mais comum de sinapse. Usa neurotransmissores para transmitir o sinal pela fenda sináptica. Os neurotransmissores são liberados pelo neurônio pré-sináptico e se ligam a receptores no neurônio pós-sináptico.",
                  children: [
                    {
                      id: "sinapse-excitatoria",
                      title: "Excitatória",
                      description: "Causa despolarização da membrana pós-sináptica, aumentando a probabilidade de gerar um potencial de ação (impulso nervoso). Facilita a transmissão do sinal nervoso.",
                    },
                    {
                      id: "sinapse-inibitoria",
                      title: "Inibitória",
                      description: "Causa hiperpolarização da membrana pós-sináptica, diminuindo a probabilidade de gerar um potencial de ação. Bloqueia ou reduz a transmissão do impulso nervoso, sendo essencial para o controle e regulação da atividade neural.",
                    },
                  ],
                },
                {
                  id: "sinapse-eletrica",
                  title: "Sinapse Elétrica",
                  description: "Não usa neurotransmissores. A comunicação ocorre diretamente por gap junctions (junções comunicantes), permitindo a passagem de íons entre os neurônios. Proporciona resposta rápida e simultânea, sendo importante para sincronização de atividade neural.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "celulas-glia",
      title: "Células da Glia (Neuróglia)",
      description: "As células da glia dão suporte, nutrição, proteção e isolamento aos neurônios. São essenciais para o funcionamento saudável do tecido nervoso e superam os neurônios em número.",
      color: "neural-purple",
      icon: "celulas-glia.jpg",
      children: [
        {
          id: "glia-snc",
          title: "Células da Glia no SNC",
          description: "Células de suporte especializadas do sistema nervoso central",
          children: [
            {
              id: "astrocitos",
              title: "Astrócitos",
              description: "Nutrem neurônios, regulam o ambiente químico extracelular, participam da barreira hematoencefálica e da cicatrização do tecido nervoso. Tem formato estrelado com prolongamentos.",
              // icon: "astrocitos.jpg",
            },
            {
              id: "oligodendrocitos",
              title: "Oligodendrócitos",
              description: "Produzem e mantêm a bainha de mielina que envolve os axônios no SNC, acelerando a condução dos impulsos nervosos. Um oligodendrócito pode mielinizar vários axônios.",
              // icon: "oligodendrocitos.jpg",
            },
            {
              id: "microglias",
              title: "Micróglias",
              description: "Células imunológicas do SNC. Realizam a defesa contra patógenos, removem restos celulares (fagocitose) e participam de processos inflamatórios e reparadores.",
              // icon: "microglias.jpg",
            },
            {
              id: "ependimarias",
              title: "Células Ependimárias",
              description: "Revestem os ventrículos cerebrais e o canal central da medula. Produzem e regulam o líquido cefalorraquidiano (LCR) que protege e nutre o SNC.",
              // icon: "ependimarias.jpg",
            },
          ],
        },
        {
          id: "glia-snp",
          title: "Células da Glia no SNP",
          description: "Células de suporte especializadas do sistema nervoso periférico",
          children: [
            {
              id: "schwann",
              title: "Células de Schwann",
              description: "Formam a bainha de mielina nos nervos periféricos, isolando e acelerando a condução nervosa. Cada célula de Schwann mieliniza apenas um segmento de um axônio. Também auxiliam na regeneração de nervos lesionados.",
            },
            {
              id: "satelites",
              title: "Células Satélites",
              description: "Envolvem e sustentam os corpos celulares dos neurônios nos gânglios nervosos do SNP. Regulam o microambiente ao redor dos neurônios ganglionares e fornecem suporte metabólico.",
            },
          ],
        },
      ],
    },
    {
      id: "snc",
      title: "Sistema Nervoso Central (SNC)",
      description: "Composto pelo encéfalo e medula espinal, o SNC é o centro de processamento e comando do corpo. Responsável pelo processamento de informações, controle motor, funções cognitivas, memória, emoções e coordenação de todas as atividades corporais.",
      color: "neural-blue",
      icon: "snc-visao-geral.jpg",
      children: [
        {
          id: "encefalo",
          title: "Encéfalo",
          description: "Localizado dentro da caixa craniana, o encéfalo é a estrutura mais complexa do SNC. É dividido em três partes principais: cérebro, cerebelo e tronco encefálico. Responsável por pensamento, memória, emoções, controle motor e processamento sensorial.",
          color: "neural-purple",
          children: [
            {
              id: "cerebro",
              title: "Cérebro",
              description: "Maior parte do encéfalo, responsável por pensamento, memória, linguagem, emoção, movimentos voluntários e interpretação sensorial. Dividido em dois hemisférios conectados pelo corpo caloso.",
              color: "neural-blue",
              children: [
                {
                  id: "lobos-cerebrais",
                  title: "Lobos Cerebrais",
                  description: "Divisões anatômicas e funcionais do córtex cerebral. Cada lobo possui funções especializadas no processamento de informações.",
                  icon: "lobos-cerebrais.jpg",
                  children: [
                    {
                      id: "lobo-frontal",
                      title: "Lobo Frontal – 'Comando e Ação'",
                      description: "Função principal: controle motor, planejamento, raciocínio, comportamento e fala. Áreas importantes: Córtex motor primário (controla movimentos voluntários), Área de Broca (produção da fala), Córtex pré-frontal (tomada de decisão, personalidade e julgamento). Lesão: impulsividade, dificuldade de fala, perda de coordenação motora fina.",
                    },
                    {
                      id: "lobo-parietal",
                      title: "Lobo Parietal – 'Sensação e Percepção'",
                      description: "Função principal: recebe e interpreta informações sensoriais (tato, dor, temperatura, pressão). Áreas importantes: Córtex somatossensorial (percepção tátil do corpo), Integração sensorial (reconhecimento de formas e orientação espacial). Lesão: dificuldade em reconhecer objetos pelo toque (agnosia tátil), desorientação espacial.",
                    },
                    {
                      id: "lobo-temporal",
                      title: "Lobo Temporal – 'Audição e Memória'",
                      description: "Função principal: audição, compreensão da linguagem e memória. Áreas importantes: Área de Wernicke (compreensão da linguagem), Hipocampo (formação de memórias). Lesão: dificuldade em entender a fala (afasia de Wernicke), perda de memória.",
                    },
                    {
                      id: "lobo-occipital",
                      title: "Lobo Occipital – 'Visão'",
                      description: "Função principal: processamento visual. Áreas importantes: Córtex visual primário (identifica formas, cores e movimento). Lesão: cegueira cortical (sem danos nos olhos), alucinações visuais.",
                    },
                    {
                      id: "lobo-insular",
                      title: "Lobo Insular (Ínsula) – 'Consciência Interna'",
                      description: "Função principal: percepção corporal interna (fome, sede, dor visceral), emoções e empatia. Lesão: alterações emocionais, dificuldade de percepção corporal.",
                    },
                    {
                      id: "giro-pre-central",
                      title: "Giro Pré-Central",
                      description: "Localizado no lobo frontal, controla os movimentos voluntários do corpo. É o córtex motor primário.",
                      icon: "giro-pre-central.jpg",
                    },
                    {
                      id: "giro-pos-central",
                      title: "Giro Pós-Central",
                      description: "Localizado no lobo parietal, recebe e interpreta estímulos sensoriais como toque, dor, pressão e temperatura. É o córtex somatossensorial primário.",
                      icon: "giro-pos-central.jpg",
                    },
                  ],
                },
            {
              id: "nucleos-base",
              title: "Núcleos da Base",
              description: "Controle motor fino, aprendizagem de habilidades motoras",
              children: [
                {
                  id: "striatum",
                  title: "Estriado",
                  description: "Núcleo caudado e putâmen - coordenação de movimentos",
                },
                {
                  id: "globo-palido",
                  title: "Globo Pálido",
                  description: "Regulação do tônus muscular e movimentos",
                },
                {
                  id: "substantia-nigra",
                  title: "Substância Negra",
                  description: "Produção de dopamina, crucial para movimento",
                },
              ],
            },
            {
              id: "sistema-limbico",
              title: "Sistema Límbico",
              description: "Emoções, memória e comportamento",
              children: [
                {
                  id: "hipocampo",
                  title: "Hipocampo",
                  description: "Formação de memórias declarativas e espaciais",
                },
                {
                  id: "amigdala",
                  title: "Amígdala",
                  description: "Processamento de emoções, especialmente medo e ansiedade",
                },
                {
                  id: "talamo",
                  title: "Tálamo",
                  description: "Estação de retransmissão sensorial para o córtex",
                },
                {
                  id: "hipotalamo",
                  title: "Hipotálamo",
                  description: "Regulação hormonal, temperatura, fome e sede",
                },
              ],
            },
          ],
        },
            {
              id: "cerebelo",
              title: "Cerebelo",
              description: "Localizado na fossa posterior do crânio. Coordena os movimentos voluntários, mantém o equilíbrio e a postura. Corrige erros motores e mantém a precisão e suavidade dos movimentos. Fundamental para aprendizagem motora.",
              color: "neural-teal",
              children: [
            {
              id: "vermis",
              title: "Vérmis Cerebelar",
              description: "Controle postural e movimentos axiais",
            },
            {
              id: "hemisferios-cerebelares",
              title: "Hemisférios Cerebelares",
              description: "Coordenação de movimentos dos membros",
            },
            {
              id: "nucleos-cerebelares",
              title: "Núcleos Cerebelares Profundos",
              description: "Fastigial, interpósito e denteado - saída cerebelar",
            },
          ],
        },
            {
              id: "tronco-encefalico",
              title: "Tronco Encefálico",
              description: "Conecta o cérebro à medula espinal. Controla funções vitais automáticas como respiração, batimentos cardíacos e pressão arterial. Serve como via de comunicação entre cérebro, cerebelo e medula. Composto por mesencéfalo, ponte e bulbo raquidiano.",
              color: "neural-purple",
              children: [
                {
                  id: "mesencefalo",
                  title: "Mesencéfalo",
                  description: "Parte superior do tronco. Controla movimentos oculares, reflexos visuais e auditivos. Contém a substância negra (dopamina) e núcleos importantes para o controle motor.",
                },
                {
                  id: "ponte",
                  title: "Ponte",
                  description: "Parte média do tronco. Conecta o cérebro ao cerebelo, transmite informações motoras e sensoriais. Participa do controle da respiração e dos movimentos faciais.",
                },
                {
                  id: "bulbo",
                  title: "Bulbo Raquidiano (Medula Oblonga)",
                  description: "Parte inferior do tronco, conecta-se à medula espinal. Centro de controle das funções vitais: respiração, frequência cardíaca, pressão arterial, deglutição e vômito. Lesões podem ser fatais.",
                },
              ],
            },
          ],
        },
        {
          id: "medula-espinhal",
          title: "Medula Espinhal",
          description: "Via de transmissão entre corpo e encéfalo, reflexos espinhais",
          color: "neural-teal",
          children: [
            {
              id: "segmentos-medulares",
              title: "Segmentos Medulares",
              description: "Organização metamérica da medula",
              children: [
                {
                  id: "cervical",
                  title: "Cervical (C1-C8)",
                  description: "Controle de membros superiores, diafragma e pescoço",
                },
                {
                  id: "toracica",
                  title: "Torácica (T1-T12)",
                  description: "Controle do tronco e sistema nervoso autônomo",
                },
                {
                  id: "lombar",
                  title: "Lombar (L1-L5)",
                  description: "Controle de membros inferiores",
                },
                {
                  id: "sacral",
                  title: "Sacral (S1-S5)",
                  description: "Controle de funções vesicais, intestinais e sexuais",
                },
              ],
            },
            {
              id: "substancia-cinzenta",
              title: "Substância Cinzenta",
              description: "Corpos celulares de neurônios",
              children: [
                {
                  id: "corno-anterior",
                  title: "Corno Anterior",
                  description: "Neurônios motores - controle da musculatura esquelética",
                },
                {
                  id: "corno-posterior",
                  title: "Corno Posterior",
                  description: "Recepção de informações sensoriais",
                },
                {
                  id: "corno-lateral",
                  title: "Corno Lateral",
                  description: "Sistema nervoso autônomo (T1-L2)",
                },
              ],
            },
            {
              id: "substancia-branca",
              title: "Substância Branca",
              description: "Feixes de axônios mielinizados - vias ascendentes e descendentes",
              children: [
                {
                  id: "vias-ascendentes",
                  title: "Vias Ascendentes",
                  description: "Transmitem informações sensoriais ao encéfalo",
                },
                {
                  id: "vias-descendentes",
                  title: "Vias Descendentes",
                  description: "Transmitem comandos motores do encéfalo",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "arterias-cerebrais",
      title: "Artérias Cerebrais - Irrigação do Encéfalo",
      description: "O encéfalo necessita de alto suprimento de sangue, pois consome cerca de 20% do oxigênio corporal e grande quantidade de glicose. Sua irrigação provém de dois sistemas arteriais principais (carotídeo e vertebrobasilar), que se conectam formando o Círculo Arterial de Willis, garantindo circulação colateral e fluxo sanguíneo contínuo.",
      color: "neural-blue",
      icon: "arterias-cerebrais-completo.jpg",
      children: [
        {
          id: "circulacao-anterior",
          title: "Sistema Carotídeo (Circulação Anterior)",
          description: "Origina-se das artérias carótidas internas. Responsável pela irrigação de aproximadamente 80% do cérebro, incluindo a maior parte dos hemisférios cerebrais. Principais ramos: Artéria Cerebral Anterior (ACA) e Artéria Cerebral Média (ACM).",
          color: "neural-purple",
          children: [
            {
              id: "carotida-interna",
              title: "Artéria Carótida Interna",
              description: "Principal artéria de suprimento cerebral anterior",
              // icon: "carotida-interna.jpg",
              children: [
                {
                  id: "carotida-segmentos",
                  title: "Segmentos da Carótida Interna",
                  description: "C1 (cervical), C2 (petroso), C3 (lacerum), C4 (cavernoso), C5 (clinoide), C6 (oftálmico), C7 (comunicante)",
                },
                {
                  id: "carotida-ramos",
                  title: "Ramos Principais",
                  description: "Artéria oftálmica, artéria comunicante posterior, artéria coroidea anterior, bifurcação em A1 (ACA) e M1 (ACM)",
                },
                {
                  id: "carotida-territorio",
                  title: "Território de Irrigação",
                  description: "Maior parte dos hemisférios cerebrais (2/3 anteriores), gânglios da base, cápsula interna, olho e órbita",
                },
              ],
            },
            {
              id: "cerebral-anterior",
              title: "Artéria Cerebral Anterior (ACA)",
              description: "Irriga faces medial e superior do cérebro",
              // icon: "cerebral-anterior.jpg",
              children: [
                {
                  id: "aca-segmentos",
                  title: "Segmentos da ACA",
                  description: "A1 (horizontal/pré-comunicante), A2 (vertical/pós-comunicante), A3 (caloso-marginal)",
                },
                {
                  id: "aca-ramos",
                  title: "Ramos Principais",
                  description: "Artéria comunicante anterior, artérias orbitofrontais, frontopolares, caloso-marginais, pericalosas",
                },
                {
                  id: "aca-territorio",
                  title: "Território de Irrigação",
                  description: "Face medial dos lobos frontal e parietal, córtex motor/sensitivo medial (membros inferiores), corpo caloso anterior",
                },
                {
                  id: "aca-clinica",
                  title: "Manifestações Clínicas de Oclusão",
                  description: "Paresia/plegia de membro inferior contralateral, alterações de comportamento e julgamento, incontinência urinária, apraxia de marcha",
                },
              ],
            },
            {
              id: "cerebral-media",
              title: "Artéria Cerebral Média (ACM)",
              description: "Maior artéria cerebral, irriga maior parte da face lateral do cérebro",
              color: "neural-teal",
              // icon: "cerebral-media.jpg",
              children: [
                {
                  id: "acm-segmentos",
                  title: "Segmentos da ACM",
                  description: "M1 (esfenoidal/horizontal), M2 (insular/silviano), M3 (opercular), M4 (cortical/terminal)",
                },
                {
                  id: "acm-ramos",
                  title: "Ramos Principais",
                  description: "Artérias lenticuloestriadas (perfurantes), ramos temporais, frontais, parietais, angular",
                },
                {
                  id: "acm-territorio",
                  title: "Território de Irrigação",
                  description: "Face lateral dos lobos frontal, parietal e temporal; ínsula; gânglios da base; cápsula interna; corona radiata",
                },
                {
                  id: "acm-clinica",
                  title: "Manifestações Clínicas de Oclusão",
                  description: "Hemiplegia contralateral (face e braço > perna), hemianestesia, hemianopsia homônima, afasia (hemisfério dominante), negligência (hemisfério não-dominante)",
                },
              ],
            },
          ],
        },
        {
          id: "circulacao-posterior",
          title: "Sistema Vertebrobasilar (Circulação Posterior)",
          description: "Formado pela união das artérias vertebrais, que originam a artéria basilar. Principais ramos: Artéria cerebral posterior (irriga o lobo occipital - visão) e parte inferior do lobo temporal. Artérias cerebelares (superior, inferior anterior e inferior posterior) que irrigam o cerebelo.",
          color: "neural-teal",
          // icon: "sistema-vertebrobasilar.jpg",
          children: [
            {
              id: "vertebral",
              title: "Artérias Vertebrais",
              description: "Origem da circulação posterior cerebral",
              children: [
                {
                  id: "vertebral-segmentos",
                  title: "Segmentos das Vertebrais",
                  description: "V1 (pré-foraminal), V2 (foraminal/C6-C2), V3 (atlantic/extraespinhal), V4 (intradural até confluência)",
                },
                {
                  id: "vertebral-ramos",
                  title: "Ramos Principais",
                  description: "Artéria espinhal anterior, artéria espinhal posterior, PICA (cerebelar póstero-inferior)",
                },
                {
                  id: "vertebral-territorio",
                  title: "Território de Irrigação",
                  description: "Bulbo (medula oblonga), cerebelo inferior, medula espinhal cervical superior",
                },
              ],
            },
            {
              id: "basilar",
              title: "Artéria Basilar",
              description: "Formada pela união das vertebrais, irriga tronco cerebral",
              // icon: "arteria-basilar.jpg",
              children: [
                {
                  id: "basilar-ramos",
                  title: "Ramos Principais",
                  description: "Artérias pontinas, AICA (cerebelar ântero-inferior), SCA (cerebelar superior), artérias cerebrais posteriores (bifurcação terminal)",
                },
                {
                  id: "basilar-territorio",
                  title: "Território de Irrigação",
                  description: "Ponte, cerebelo (superior e anterior), mesencéfalo, tálamo posterior, lobos occipitais",
                },
                {
                  id: "basilar-clinica",
                  title: "Manifestações Clínicas de Oclusão",
                  description: "Tetraplegia, paralisia de nervos cranianos, alteração de consciência, síndrome locked-in (oclusão proximal grave)",
                },
              ],
            },
            {
              id: "cerebral-posterior",
              title: "Artéria Cerebral Posterior (ACP)",
              description: "Irriga lobos occipitais e face inferior do lobo temporal",
              // icon: "cerebral-posterior.jpg",
              children: [
                {
                  id: "acp-segmentos",
                  title: "Segmentos da ACP",
                  description: "P1 (pré-comunicante/mesencefálico), P2 (pós-comunicante/ambient), P3 (quadrigeminal), P4 (cortical/calcarina)",
                },
                {
                  id: "acp-ramos",
                  title: "Ramos Principais",
                  description: "Artérias tálamo-perfurantes, tálamo-geniculadas, coroideas posteriores, temporais inferiores, calcarinas, parieto-occipitais",
                },
                {
                  id: "acp-territorio",
                  title: "Território de Irrigação",
                  description: "Lobo occipital, face inferior do lobo temporal, tálamo, mesencéfalo, plexo coroide dos ventrículos laterais",
                },
                {
                  id: "acp-clinica",
                  title: "Manifestações Clínicas de Oclusão",
                  description: "Hemianopsia homônima contralateral, cegueira cortical (bilateral), alexia sem agrafia, prosopagnosia, amnésia (se afetar hipocampo)",
                },
              ],
            },
          ],
        },
        {
          id: "poligono-willis",
          title: "Polígono de Willis",
          description: "Sistema anastomótico que conecta circulações anterior e posterior",
          color: "neural-purple",
          children: [
            {
              id: "poligono-estrutura",
              title: "Estrutura do Polígono",
              description: "Formado por: ACAs, ACA comunicante anterior, ACIs, comunicantes posteriores, ACPs (P1). Forma um anel vascular na base do cérebro",
            },
            {
              id: "poligono-funcao",
              title: "Função",
              description: "Circulação colateral entre territórios vasculares. Proteção contra isquemia em caso de oclusão de uma artéria principal. Apenas 20-25% da população tem polígono completo e funcional",
            },
            {
              id: "poligono-variacoes",
              title: "Variações Anatômicas",
              description: "Hipoplasia/aplasia de comunicante posterior (comum), hipoplasia de A1, origem fetal da ACP (da carótida interna), duplicações, fenestrations",
            },
            {
              id: "poligono-clinica",
              title: "Importância Clínica",
              description: "Aneurismas (85% ocorrem no polígono), circulação colateral em estenoses/oclusões, planejamento de procedimentos neurovasculares",
            },
          ],
        },
      ],
    },
    {
      id: "lesoes-neurologicas",
      title: "Lesões Neurológicas",
      description: "Principais patologias que afetam o sistema nervoso central",
      color: "neural-purple",
      children: [
        {
          id: "avc",
          title: "AVC - Acidente Vascular Cerebral",
          description: "Interrupção do fluxo sanguíneo cerebral, causando morte de neurônios",
          color: "neural-purple",
          // icon: "avc-illustration.jpg",
          children: [
            {
              id: "avc-onde",
              title: "Onde Acontece",
              description: "Ocorre no cérebro, podendo afetar artérias de qualquer região cerebral. Mais comum na artéria cerebral média, lobos frontal, parietal e temporal",
            },
            {
              id: "avc-como",
              title: "Como Acontece",
              description: "AVC Isquêmico (87%): bloqueio de artéria por trombo ou êmbolo. AVC Hemorrágico (13%): rompimento de vaso sanguíneo com sangramento cerebral",
            },
            {
              id: "avc-porque",
              title: "Por Que Acontece",
              description: "Fatores de risco: hipertensão arterial, diabetes, colesterol alto, tabagismo, sedentarismo, obesidade, fibrilação atrial, idade avançada, histórico familiar",
            },
            {
              id: "avc-tratamento",
              title: "Tratamentos",
              description: "Fase aguda: trombólise (até 4.5h), trombectomia mecânica. Reabilitação: fisioterapia motora, fonoaudiologia, terapia ocupacional, neuropsicologia. Prevenção secundária: controle de fatores de risco",
            },
          ],
        },
        {
          id: "tce",
          title: "TCE - Traumatismo Cranioencefálico",
          description: "Lesão cerebral causada por trauma externo na cabeça",
          color: "neural-teal",
          // icon: "tce-illustration.jpg",
          children: [
            {
              id: "tce-onde",
              title: "Onde Acontece",
              description: "Afeta principalmente lobos frontal e temporal (áreas mais vulneráveis). Pode causar lesões focais (contusões, hematomas) ou difusas (lesão axonal difusa)",
            },
            {
              id: "tce-como",
              title: "Como Acontece",
              description: "Trauma direto (impacto na cabeça) ou indireto (aceleração/desaceleração). Causa lesão primária (no momento) e secundária (edema, isquemia posterior)",
            },
            {
              id: "tce-porque",
              title: "Por Que Acontece",
              description: "Principais causas: acidentes de trânsito, quedas (especialmente idosos), agressões físicas, acidentes esportivos, acidentes de trabalho",
            },
            {
              id: "tce-tratamento",
              title: "Tratamentos",
              description: "Leve: observação, repouso. Moderado/Grave: controle de pressão intracraniana, cirurgia (se necessário), UTI. Reabilitação: fisioterapia, terapia ocupacional, fonoaudiologia, neuropsicologia",
            },
          ],
        },
        {
          id: "parkinson",
          title: "Doença de Parkinson",
          description: "Doença neurodegenerativa que afeta os movimentos",
          color: "neural-blue",
          // icon: "parkinson-illustration.jpg",
          children: [
            {
              id: "parkinson-onde",
              title: "Onde Acontece",
              description: "Substância negra (mesencéfalo) e núcleos da base. Ocorre degeneração dos neurônios dopaminérgicos, especialmente na substância negra pars compacta",
            },
            {
              id: "parkinson-como",
              title: "Como Acontece",
              description: "Morte progressiva de neurônios dopaminérgicos. Acúmulo de proteína alfa-sinucleína formando corpos de Lewy. Redução de 60-80% da dopamina antes dos sintomas aparecerem",
            },
            {
              id: "parkinson-porque",
              title: "Por Que Acontece",
              description: "Causa ainda não totalmente conhecida. Fatores: genéticos (10-15% casos familiares), ambientais (exposição a pesticidas, metais pesados), idade (risco aumenta após 60 anos), estresse oxidativo",
            },
            {
              id: "parkinson-tratamento",
              title: "Tratamentos",
              description: "Medicamentoso: Levodopa, agonistas dopaminérgicos, inibidores MAO-B e COMT. Cirúrgico: estimulação cerebral profunda (DBS). Reabilitação: fisioterapia, fonoaudiologia (disartria, disfagia), terapia ocupacional",
            },
          ],
        },
        {
          id: "ataxia",
          title: "Ataxia Cerebelar",
          description: "Distúrbio de coordenação motora causado por disfunção cerebelar",
          color: "neural-teal",
          // icon: "ataxia-illustration.jpg",
          children: [
            {
              id: "ataxia-onde",
              title: "Onde Acontece",
              description: "Cerebelo (hemisférios cerebelares, vérmis, pedúnculos) e suas conexões. Pode afetar vias espinocerebelares e córtico-cerebelares",
            },
            {
              id: "ataxia-como",
              title: "Como Acontece",
              description: "Degeneração ou lesão de neurônios cerebelares (células de Purkinje). Interrupção de circuitos de coordenação motora. Pode ser progressiva (degenerativa) ou aguda (lesional)",
            },
            {
              id: "ataxia-porque",
              title: "Por Que Acontece",
              description: "Genéticas: ataxias hereditárias (Friedrich, espinocerebelares). Adquiridas: AVC cerebelar, tumores, alcoolismo crônico, deficiência de vitamina B12/E, infecções, esclerose múltipla",
            },
            {
              id: "ataxia-tratamento",
              title: "Tratamentos",
              description: "Tratar causa base quando possível. Reabilitação: fisioterapia intensiva (treino de equilíbrio, marcha, coordenação), terapia ocupacional, fonoaudiologia. Dispositivos assistivos: bengalas, andadores",
            },
          ],
        },
        {
          id: "esclerose-multipla",
          title: "Esclerose Múltipla",
          description: "Doença autoimune que ataca a mielina do sistema nervoso central",
          color: "neural-purple",
          // icon: "esclerose-multipla-illustration.jpg",
          children: [
            {
              id: "em-onde",
              title: "Onde Acontece",
              description: "Substância branca do cérebro, medula espinhal e nervos ópticos. Lesões (placas) em múltiplas áreas: periventricular, corpo caloso, tronco cerebral, cerebelo, medula espinhal",
            },
            {
              id: "em-como",
              title: "Como Acontece",
              description: "Sistema imune ataca a bainha de mielina (desmielinização). Inflamação leva à formação de placas escleróticas. Interrupção da condução nervosa, com sintomas variáveis conforme localização das lesões",
            },
            {
              id: "em-porque",
              title: "Por Que Acontece",
              description: "Doença autoimune de causa desconhecida. Fatores: genéticos (HLA-DRB1), ambientais (baixa vitamina D, infecção por vírus Epstein-Barr), geográficos (mais comum longe do Equador), mais em mulheres (2-3:1)",
            },
            {
              id: "em-tratamento",
              title: "Tratamentos",
              description: "Modificadores da doença: interferons, acetato de glatirâmero, natalizumabe, fingolimode. Surtos: corticoides. Sintomático: espasticidade, fadiga, dor. Reabilitação: fisioterapia, terapia ocupacional, fonoaudiologia",
            },
          ],
        },
      ],
    },
  ],
};

