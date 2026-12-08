PRACTICE.push({
 "disc": "12",
 "intro": "A disciplina é conceitual e não tem código no curso. As práticas abaixo traduzem os quatro casos da apostila (TecMec, a falha não prevista, o centro de distribuição e a EcoModa) para o que um engenheiro de software faria: medir antes de comprar tecnologia, ligar dado a alerta com dono, ingerir telemetria de forma idempotente, extrair dado estruturado de texto com schema, rastrear por eventos, começar previsão por baseline e tratar privacidade como requisito de sistema.",
 "items": [
  {
   "id": "P12-01",
   "title": "Diagnóstico de maturidade e escolha da linha piloto",
   "topics": [
    "D12-00",
    "D12-02"
   ],
   "cenario": "A TecMec quer \"virar 4.0\", mas registra a produção à mão e não sabe onde perde mais matéria-prima. O gerente pede uma lista de tecnologias; falta saber por onde começar.",
   "passos": [
    "Pontue a operação nas cinco dimensões do checklist (dados, integração, análise e ação, pessoas, segurança).",
    "Meça refugo e tempo de parada por linha durante duas semanas, mesmo que em planilha.",
    "Escolha a linha piloto: maior perda <b>e</b> algum dado já disponível.",
    "Defina a métrica de sucesso antes de comprar qualquer coisa (por exemplo, refugo de 6% para 4% em 3 meses).",
    "Só então selecione a tecnologia que ataca a causa medida (sensor, integração com MES, alerta).",
    "Inclua operadores na escolha e no treinamento desde o início."
   ],
   "code": {
    "lang": "text",
    "src": "INDUSTRY 4.0 READINESS (score 0 = absent, 1 = partial, 2 = in place)\n\nDATA\n  production records are digital, not on paper ........ _\n  machines report status automatically ................ _\n  scrap and downtime are measured per line ............ _\nINTEGRATION\n  shop floor data reaches MES/ERP without retyping ..... _\n  suppliers and customers share orders electronically . _\nANALYSIS AND ACTION\n  dashboards show critical KPIs in near real time ..... _\n  alerts have an owner and an expected action ......... _\nPEOPLE AND CULTURE\n  training plan exists for the new tools .............. _\n  operators took part in choosing the pilot ........... _\nSECURITY\n  connected equipment is inventoried and segmented .... _\n\nPILOT CHOICE: line with the highest scrap or downtime AND score >= 1 in DATA"
   },
   "resultado": "Um piloto pequeno, com linha de base medida e meta escrita, em vez de cinco tecnologias compradas ao mesmo tempo.",
   "quandoNao": [
    "Operação já instrumentada e integrada: vá direto ao problema de análise ou de alerta.",
    "Quando a perda é claramente de processo (setup errado, matéria-prima ruim) e não de falta de dado."
   ],
   "armadilha": "Escolher a tecnologia pela vitrine do fornecedor antes de medir onde está a perda."
  },
  {
   "id": "P12-02",
   "title": "Alerta de anomalia sobre telemetria de máquina",
   "topics": [
    "D12-05",
    "D12-03",
    "D12-04"
   ],
   "cenario": "Sensores de vibração enviam leituras para a nuvem, mas ninguém é avisado quando algo sai do normal. Uma máquina quebrou e o histórico mostrava a subida dias antes.",
   "passos": [
    "Comece com um limite absoluto que os técnicos já conhecem (o valor a partir do qual a vibração é perigosa).",
    "Acrescente detecção relativa: z-score da leitura contra uma janela móvel da própria máquina.",
    "Mantenha uma janela por máquina; máquinas diferentes têm normais diferentes.",
    "Mande cada alerta para um dono com canal e ação esperada (inspecionar, reduzir carga, parar).",
    "Rode o detector sobre o histórico das falhas reais e meça antecedência e falso positivo.",
    "Ajuste limiar e janela até a taxa de falso positivo ser tolerável para a equipe."
   ],
   "code": {
    "lang": "python",
    "src": "from collections import deque\nfrom dataclasses import dataclass\nfrom statistics import mean, pstdev\n\n\n@dataclass(frozen=True)\nclass Reading:\n    machine_id: str\n    timestamp: str\n    vibration_mm_s: float\n\n\n@dataclass(frozen=True)\nclass Alert:\n    machine_id: str\n    timestamp: str\n    reason: str\n    value: float\n\n\nclass VibrationMonitor:\n    def __init__(self, hard_limit: float, window_size: int = 60, z_threshold: float = 3.0):\n        self.hard_limit = hard_limit\n        self.z_threshold = z_threshold\n        self.windows: dict[str, deque[float]] = {}\n        self.window_size = window_size\n\n    def check(self, reading: Reading) -> Alert | None:\n        window = self.windows.setdefault(reading.machine_id, deque(maxlen=self.window_size))\n        alert = self._evaluate(reading, window)\n        window.append(reading.vibration_mm_s)\n        return alert\n\n    def _evaluate(self, reading: Reading, window: deque[float]) -> Alert | None:\n        value = reading.vibration_mm_s\n        if value >= self.hard_limit:\n            return Alert(reading.machine_id, reading.timestamp, \"hard_limit\", value)\n        if len(window) < window.maxlen:\n            return None\n        spread = pstdev(window)\n        if spread == 0:\n            return None\n        z_score = (value - mean(window)) / spread\n        if z_score >= self.z_threshold:\n            return Alert(reading.machine_id, reading.timestamp, \"anomaly\", value)\n        return None"
   },
   "resultado": "Os dados que já eram coletados passam a gerar aviso antecipado, com antecedência e falso positivo medidos no histórico.",
   "quandoNao": [
    "Grandeza sem relação conhecida com a falha: um z-score sobre ela só gera ruído.",
    "Quando o fornecedor do equipamento já entrega alerta calibrado e validado; integre em vez de reinventar."
   ],
   "armadilha": "Criar alerta sem dono e sem ação esperada; em poucas semanas a equipe passa a ignorá-lo."
  },
  {
   "id": "P12-03",
   "title": "Ingestão idempotente de leituras de sensores",
   "topics": [
    "D12-03"
   ],
   "cenario": "Gateways reenviam leituras quando a conexão cai e as mensagens chegam fora de ordem. O painel mostra picos falsos porque a mesma leitura foi gravada duas vezes.",
   "passos": [
    "Defina a identidade natural da leitura: dispositivo, métrica e horário da medição (não o horário de chegada).",
    "Use essa identidade como chave primária e grave com <code>ON CONFLICT DO NOTHING</code>.",
    "Guarde a unidade de medida em cada linha e o horário de recebimento separado do horário medido.",
    "Agregue por minuto para o painel; a leitura bruta fica para investigação.",
    "Teste reenviando o mesmo lote duas vezes e confira que a contagem não muda."
   ],
   "code": {
    "lang": "sql",
    "src": "CREATE TABLE sensor_reading (\n  device_id     text        NOT NULL,\n  measured_at   timestamptz NOT NULL,\n  metric        text        NOT NULL,\n  value         double precision NOT NULL,\n  unit          text        NOT NULL,\n  received_at   timestamptz NOT NULL DEFAULT now(),\n  PRIMARY KEY (device_id, metric, measured_at)\n);\n\nINSERT INTO sensor_reading (device_id, measured_at, metric, value, unit)\nVALUES ($1, $2, $3, $4, $5)\nON CONFLICT (device_id, metric, measured_at) DO NOTHING\nRETURNING device_id;\n\nSELECT device_id,\n       date_trunc('minute', measured_at) AS minute,\n       avg(value) AS avg_value,\n       max(value) AS max_value,\n       count(*)   AS samples\nFROM sensor_reading\nWHERE metric = 'vibration_mm_s'\n  AND measured_at >= now() - interval '1 hour'\nGROUP BY device_id, minute\nORDER BY device_id, minute;"
   },
   "resultado": "Reenvio e atraso de mensagens deixam de distorcer métricas e alertas.",
   "quandoNao": [
    "Sensor sem relógio confiável: a chave por horário medido gera colisão; use número de sequência do dispositivo.",
    "Volume muito alto: uma base de séries temporais ou retenção com agregação pode ser melhor que uma tabela única."
   ],
   "armadilha": "Usar o horário de chegada como chave; cada reenvio vira uma leitura nova."
  },
  {
   "id": "P12-04",
   "title": "Extrair dado estruturado de ordens de manutenção com LLM",
   "topics": [
    "D12-04",
    "D12-05"
   ],
   "cenario": "As causas de falha estão em texto livre nas ordens de manutenção. Sem elas estruturadas, não há rótulo para validar alertas nem treinar modelo.",
   "passos": [
    "Defina o schema com os campos que a análise precisa (máquina, modo de falha, tempo parado, peça trocada).",
    "Use enum fechado para o modo de falha, com a opção <code>unknown</code>.",
    "Peça ao modelo um trecho literal de evidência e confira que ele existe no texto original.",
    "Descarte (e conte) as extrações que falham no schema ou na evidência; não tente adivinhar.",
    "Revise uma amostra de 30 extrações à mão antes de usar o resultado em análise."
   ],
   "code": {
    "lang": "python",
    "src": "from enum import Enum\n\nfrom pydantic import BaseModel, Field, ValidationError\n\n\nclass FailureMode(str, Enum):\n    bearing = \"bearing\"\n    overheating = \"overheating\"\n    electrical = \"electrical\"\n    misalignment = \"misalignment\"\n    unknown = \"unknown\"\n\n\nclass WorkOrderFacts(BaseModel):\n    machine_id: str = Field(pattern=r\"^M-\\d{3}$\")\n    failure_mode: FailureMode\n    downtime_minutes: int = Field(ge=0, le=10080)\n    part_replaced: str | None = None\n    evidence: str = Field(min_length=5, description=\"verbatim excerpt from the note\")\n\n\nEXTRACTION_PROMPT = (\n    \"Extraia os fatos da ordem de manutenção abaixo. \"\n    \"Use apenas o que está escrito; se a causa não estiver clara, use 'unknown'. \"\n    \"Em 'evidence', copie o trecho literal que sustenta a causa.\\n\\n{note}\"\n)\n\n\ndef parse_work_order(raw_json: str, note: str) -> WorkOrderFacts | None:\n    try:\n        facts = WorkOrderFacts.model_validate_json(raw_json)\n    except ValidationError:\n        return None\n    if facts.evidence not in note:\n        return None\n    return facts"
   },
   "resultado": "Um histórico de falhas estruturado, ligado à telemetria, que serve de rótulo para alertas e modelos.",
   "quandoNao": [
    "Quando o sistema de manutenção já tem campos estruturados preenchidos com qualidade.",
    "Poucas dezenas de ordens: classificar à mão é mais rápido e mais confiável."
   ],
   "armadilha": "Aceitar a saída do modelo sem validar schema e evidência; a causa inventada contamina toda a análise seguinte."
  },
  {
   "id": "P12-05",
   "title": "Posição atual de itens a partir de leituras RFID",
   "topics": [
    "D12-08",
    "D12-06"
   ],
   "cenario": "No centro de distribuição, antenas RFID leem a mesma etiqueta várias vezes por segundo e leituras chegam fora de ordem. O painel mostra o item em duas zonas.",
   "passos": [
    "Grave cada leitura como evento (etiqueta, leitor, zona, horário) com chave natural para descartar duplicata exata.",
    "Colapse leituras consecutivas na mesma zona: só a mudança de zona é movimento.",
    "Derive a posição atual como a última movimentação por etiqueta.",
    "Defina um tempo máximo sem leitura para marcar o item como \"posição desconhecida\".",
    "Use o histórico de movimentos para medir tempo de separação e reorganizar o layout."
   ],
   "code": {
    "lang": "sql",
    "src": "CREATE TABLE rfid_read (\n  tag_id      text        NOT NULL,\n  reader_id   text        NOT NULL,\n  zone        text        NOT NULL,\n  read_at     timestamptz NOT NULL,\n  PRIMARY KEY (tag_id, reader_id, read_at)\n);\n\nWITH collapsed AS (\n  SELECT tag_id, zone, read_at,\n         lag(zone) OVER (PARTITION BY tag_id ORDER BY read_at) AS previous_zone\n  FROM rfid_read\n  WHERE read_at >= now() - interval '24 hours'\n),\nmovements AS (\n  SELECT tag_id, zone, read_at\n  FROM collapsed\n  WHERE previous_zone IS DISTINCT FROM zone\n)\nSELECT DISTINCT ON (tag_id) tag_id, zone AS current_zone, read_at AS since\nFROM movements\nORDER BY tag_id, read_at DESC;"
   },
   "resultado": "Uma posição por item, confiável para o painel, e um histórico de movimentos que alimenta a reorganização do armazém.",
   "quandoNao": [
    "Itens de baixo valor e alto giro, em que código de barras na conferência resolve.",
    "Ambiente com muito metal ou líquido sem teste de leitura no local."
   ],
   "armadilha": "Tratar cada leitura bruta como verdade; ruído de antena vira item \"teleportando\" entre zonas."
  },
  {
   "id": "P12-06",
   "title": "Previsão de demanda começando por baseline",
   "topics": [
    "D12-08",
    "D12-04"
   ],
   "cenario": "O varejo quer machine learning para prever demanda e reorganizar estoque, mas ninguém sabe quanto erra hoje.",
   "passos": [
    "Monte a série diária de vendas por produto ou categoria.",
    "Calcule dois baselines: sazonal ingênuo (mesmo dia da semana anterior) e média móvel de 7 dias.",
    "Faça backtest nas últimas 4 semanas e registre o erro médio absoluto de cada um.",
    "Só traga um modelo de ML se ele bater o melhor baseline no mesmo backtest.",
    "Use o erro medido para dimensionar estoque de segurança."
   ],
   "code": {
    "lang": "python",
    "src": "from statistics import mean\n\n\ndef seasonal_naive(history: list[float], season: int = 7) -> float:\n    if len(history) < season:\n        raise ValueError(\"history shorter than one season\")\n    return history[-season]\n\n\ndef moving_average(history: list[float], window: int = 7) -> float:\n    if len(history) < window:\n        raise ValueError(\"history shorter than window\")\n    return mean(history[-window:])\n\n\ndef mean_absolute_error(actual: list[float], predicted: list[float]) -> float:\n    return mean(abs(a - p) for a, p in zip(actual, predicted, strict=True))\n\n\ndef backtest(history: list[float], forecaster, horizon: int = 28) -> float:\n    predictions = [forecaster(history[:cut]) for cut in range(len(history) - horizon, len(history))]\n    return mean_absolute_error(history[-horizon:], predictions)"
   },
   "resultado": "Um número de erro para comparar qualquer modelo futuro e uma previsão útil já no primeiro dia.",
   "quandoNao": [
    "Produto novo, sem histórico: use análogos ou julgamento do comprador.",
    "Demanda dominada por promoção ou evento: o baseline precisa de calendário de eventos."
   ],
   "armadilha": "Apresentar a acurácia do modelo sem compará-la com o baseline ingênuo."
  },
  {
   "id": "P12-07",
   "title": "Matriz de competências e plano de requalificação",
   "topics": [
    "D12-11",
    "D12-07",
    "D12-10"
   ],
   "cenario": "Com cobots e sensores chegando, funcionários da EcoModa e do centro de distribuição temem ser substituídos e a empresa não encontra gente com as novas competências.",
   "passos": [
    "Liste as funções afetadas e estime a parcela de trabalho rotineiro de cada uma.",
    "Para cada função, escreva o que será automatizado e qual passa a ser o foco humano.",
    "Associe uma trilha de treinamento técnica e as competências transversais.",
    "Comunique o plano antes da chegada da tecnologia, com participação das pessoas afetadas.",
    "Revise a matriz a cada 6 meses ou quando uma ferramenta nova chegar à função."
   ],
   "code": {
    "lang": "text",
    "src": "ROLE                 TODAY (routine share)   AUTOMATED BY            NEW FOCUS                         TRAINING\npicker               80% walking/scanning    cobot + RFID            exceptions, quality check         cobot operation, handheld apps\nline operator        60% manual logging      sensors + MES           alarm response, root cause        reading dashboards, basic stats\nmaintenance tech     50% fixed schedules     predictive alerts       diagnosis, alert tuning           vibration analysis, CMMS\nplanner              70% spreadsheets        demand forecast         scenario review, supplier talks   forecasting basics, BI\n\nTRANSVERSAL FOR ALL: problem solving, collaboration, continuous learning\nREVIEW: every 6 months or when a new tool reaches the role"
   },
   "resultado": "Requalificação planejada junto com a automação, reduzindo resistência e a falta de profissionais.",
   "quandoNao": [
    "Automação pontual que não muda o conteúdo de nenhuma função.",
    "Como substituto de decisão sobre quadro de pessoal; a matriz não resolve demissões já decididas."
   ],
   "armadilha": "Treinar depois que a tecnologia chegou, quando a resistência já se instalou."
  },
  {
   "id": "P12-08",
   "title": "Consentimento por finalidade na coleta de dados de clientes",
   "topics": [
    "D12-10"
   ],
   "cenario": "A EcoModa coleta dados de clientes para personalizar peças com IA e é criticada por falta de transparência. A política de privacidade existe, mas o sistema não sabe o que cada cliente autorizou.",
   "passos": [
    "Liste as finalidades de uso (entrega, recomendação por IA, marketing) e a base legal de cada uma.",
    "Para cada finalidade, registre só os dados necessários e o prazo de retenção.",
    "Guarde o consentimento por finalidade com data e versão do texto apresentado.",
    "Faça o código checar a finalidade antes de usar o dado (sem consentimento, sem recomendação personalizada).",
    "Ofereça revogação simples e apague ou anonimize ao fim da retenção."
   ],
   "code": {
    "lang": "json",
    "src": "{\n  \"customer_id\": \"c-1029\",\n  \"purposes\": [\n    {\n      \"purpose\": \"order_fulfillment\",\n      \"legal_basis\": \"contract\",\n      \"data\": [\"name\", \"address\", \"email\"],\n      \"retention_days\": 1825\n    },\n    {\n      \"purpose\": \"ai_size_recommendation\",\n      \"legal_basis\": \"consent\",\n      \"data\": [\"height_cm\", \"preferred_fit\"],\n      \"granted\": true,\n      \"granted_at\": \"2026-12-01T14:03:00Z\",\n      \"notice_version\": \"2026-11\",\n      \"retention_days\": 365\n    },\n    {\n      \"purpose\": \"marketing_profiling\",\n      \"legal_basis\": \"consent\",\n      \"data\": [\"purchase_history\", \"clicks\"],\n      \"granted\": false\n    }\n  ]\n}"
   },
   "resultado": "Transparência verificável: dá para responder ao cliente o que foi coletado, para quê e com que autorização.",
   "quandoNao": [
    "Dados estritamente necessários ao contrato (entrega) não dependem de consentimento; não peça o que a base legal já cobre.",
    "Este registro não substitui avaliação jurídica sobre LGPD para dados sensíveis."
   ],
   "armadilha": "Um único \"aceito os termos\" para todas as finalidades; não é consentimento informado por finalidade."
  }
 ]
});
