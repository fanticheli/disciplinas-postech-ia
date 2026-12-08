# 05 · Caso da falha não prevista: sensores funcionando, dados sem análise

> **Aula 2 · Blocos 4 e 5** · Leitura: ~6 min · Bloco: Tecnologias: IoT, nuvem, dados e IA

## 🎯 Em uma frase
Uma fábrica de componentes eletrônicos com IoT, nuvem e análise de dados teve uma linha parada por falha de máquina. Os **sensores funcionavam**, mas **os dados não eram analisados**, **não havia alertas** para situações de risco e a nuvem era usada **só como armazenamento**. A solução: ML sobre o histórico, BI com indicadores em tempo real, alertas automáticos e treinamento da equipe.

---

## 👵 Explicando para a vovó

É como ter um detector de fumaça sem bateria no alarme: o sensor até percebe a fumaça, mas ninguém ouve nada.

Pior ainda: é ter a câmera de segurança gravando tudo, mas ninguém assistir. Depois do roubo, a gravação está lá, mas já é tarde.

---

## 🔧 Tecnicamente

### O que é
- **Situação:** linha interrompida por falha de máquina; o gerente diz que a IoT deveria ter previsto. A investigação mostra sensores funcionando, dados sem análise correta e nenhum alerta configurado para situações de risco.
- **Diagnóstico da resolução:** investimento em tecnologia sem configurar fluxos de monitoramento e análise; dados captados sem sistema de alerta baseado em **padrões de anomalia**; nuvem usada **só para armazenar**, não para processamento inteligente.
- **Lição central:** coleta de dados não é monitoramento. Entre o sensor e a decisão há uma cadeia (processar, detectar, alertar, agir) e ela quebrou no meio.

### Como funciona
- **Soluções propostas:** algoritmos de Machine Learning para identificar padrões de falha a partir dos dados históricos; ferramentas de BI e visualização para indicadores críticos em tempo real; **alertas automáticos** a partir dos dados de IoT; treinamento da equipe para interpretar as informações e reagir preventivamente.
- **Benefícios esperados:** menos tempo de inatividade, melhor aproveitamento dos dados já coletados, decisões mais rápidas e assertivas, mais competitividade e eficiência da linha.
- **Minha análise (ordem prática):** antes do ML, ligue alertas por limiar e por taxa de variação nas grandezas que os técnicos já conhecem (temperatura, vibração, corrente). Isso entrega valor em dias e gera os rótulos (alerta certo ou falso) que o modelo vai precisar depois.
- **Minha análise (o elo que costuma faltar):** todo alerta precisa de dono, canal e ação esperada. Alerta sem responsável vira ruído; alerta demais vira fadiga e é ignorado. Meça a taxa de falso positivo e a antecedência média do aviso.
- **Ponte com sistemas de IA (minha análise):** é o mesmo erro de quem coloca LLM em produção com logs, mas sem métrica, alerta nem dono: a telemetria existe e ninguém a lê. Observabilidade só vale com alerta acionável.

### Onde aplicar
- Auditar um sistema que "já coleta tudo": para cada dado, perguntar quem lê, com que regra e o que acontece quando passa do limite.
- Definir alertas com responsável e runbook antes de pensar em modelo preditivo.
- Usar o histórico de falhas reais para validar se o alerta teria avisado a tempo.

### Vantagens e limites
**Vantagens**
- Caso realista e transferível para qualquer sistema com telemetria.
- Mostra que o problema raramente é o sensor; é o processo em volta dele.

**Limites**
- A resolução pula do diagnóstico para ML sem passar por regras simples.
- Não discute falso positivo, fadiga de alerta nem quem responde ao alerta.

### 🚫 Armadilhas
- Culpar a tecnologia ("a IoT não funciona") quando faltou configurar análise e alerta.
- Usar a nuvem como arquivo morto.
- Criar alerta sem dono, sem canal e sem ação esperada.
- Pular o treinamento: a equipe precisa saber interpretar e reagir.

> 💡 **Dica:** Frase para guardar: sensor funcionando não é falha prevista. Faltava a cadeia coletar → analisar → alertar → agir.

---

## 🧩 Cola rápida

| Termo | O que é |
|-------|---------|
| Padrão de anomalia | Comportamento fora do normal que antecede a falha |
| Alerta automatizado | Notificação disparada por regra ou modelo sobre os dados |
| BI | Ferramentas de painel e indicadores para acompanhar em tempo real |
| Tempo de inatividade | Período em que a máquina ou a linha fica parada |
| Fadiga de alerta | Excesso de avisos que leva a equipe a ignorá-los (complemento) |

---

## 💻 No curso

Bloco 4 (prática em ação) da Aula 2, com proposta de resolução em três partes: análise do problema, soluções possíveis e benefícios esperados. O Bloco 5 consolida a aula. O exercício com código de alerta por anomalia está em Práticas.

---

## 🔗 Para ir além
- [Maschietto et al.: Arquitetura e infraestrutura de IoT (SAGAH, 2021)](https://app.minhabiblioteca.com.br/reader/books/9786556901947/)
- [Rizvi et al.: AI and its applications in Indian manufacturing, a review (Springer, 2021)](https://doi.org/10.1007/978-981-33-4795-3_76)
- [Almeida: Indústria 4.0, princípios básicos, aplicabilidade e implantação na área industrial (Érica, 2019)](https://app.minhabiblioteca.com.br/reader/books/9788536530451/)

---

⬅️ [04 · Big Data, IA e análise de dados na manufatura](./04-big-data-ai-and-data-analysis.md)  ·  [06 · Logística 4.0, integração de sistemas e simulação](./06-logistics-4-0-and-system-integration.md) ➡️
