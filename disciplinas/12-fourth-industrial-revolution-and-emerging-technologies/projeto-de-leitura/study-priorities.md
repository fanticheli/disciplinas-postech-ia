# 🎯 Disciplina 12 · O que vale estudar

> Análise de prioridade (opinião fundamentada no guia e na prática atual), não conteúdo da apostila. Premissas: engenheiro de software backend (TypeScript/Node e Python, APIs em nuvem AWS, Postgres, filas e jobs) com LLMs em produção, automação de fluxos e uso intenso de agentes de código; objetivo de se tornar engenheiro de IA aplicada especialista (construir, avaliar, operar e governar), não pesquisador de modelos.

## Veredito
É a disciplina mais introdutória da pós: quatro aulas curtas de slides, sem código, com definições, listas de benefícios e desafios e quatro casos práticos. Quase tudo é vocabulário e contexto de negócio. O que vale para quem implementa está concentrado no caso da falha não prevista (05), que ensina "dado coletado não é dado usado", e em três padrões de dados que os casos sugerem sem desenvolver: telemetria idempotente, rastreamento por eventos e consentimento por finalidade.
Nota: ⭐⭐ (2/5). O conteúdo é correto, mas raso e cheio de afirmações sem dados; o ganho técnico vem das pontes que o guia acrescenta, não da apostila.
Mais útil para quem vai trabalhar com indústria, logística ou IoT, ou precisa conversar com operação e negócio sobre transformação digital.

## Mapa de prioridade por tópico

| Tópico | Dia a dia | Especialista | Veredito |
|---|---|---|---|
| [00 · O que é a Indústria 4.0](./00-what-is-industry-4-0.md) | ⚪ | ⚪ | Conhecer (para a prova) |
| [01 · As quatro revoluções industriais](./01-the-four-industrial-revolutions.md) | ⚪ | ⚪ | Conhecer (para a prova) |
| [02 · Desafios e caso TecMec](./02-challenges-and-the-tecmec-case.md) | 🟡 | 🟡 | Conhecer (o roteiro tecnologia + processo + pessoas) |
| [03 · IoT e computação em nuvem](./03-iot-and-cloud-computing.md) | 🟡 | 🟡 | Conhecer (ingestão idempotente vale fazer se você lida com telemetria) |
| [04 · Big Data, IA e análise de dados](./04-big-data-ai-and-data-analysis.md) | 🟡 | 🟡 | Conhecer (a ponte com extração por LLM é a parte útil) |
| [05 · Caso da falha não prevista](./05-the-unpredicted-failure-case.md) | 🟢 | 🟢 | Implementar (alerta com dono e ação) |
| [06 · Logística 4.0 e integração](./06-logistics-4-0-and-system-integration.md) | ⚪ | 🟡 | Conhecer |
| [07 · Cobots, impressão 3D e servitização](./07-collaborative-robots-3d-printing-and-servitization.md) | ⚪ | ⚪ | Pular (fique com "sem redesenho de processo, a tecnologia não entrega") |
| [08 · Rastreamento e caso do CD](./08-real-time-tracking-and-the-distribution-center-case.md) | 🟡 | 🟡 | Conhecer (o modelo de eventos vale para qualquer rastreamento) |
| [09 · Indústria criativa e economia digital](./09-creative-industry-and-digital-economy.md) | ⚪ | ⚪ | Pular |
| [10 · Ética, sustentabilidade e caso EcoModa](./10-ethics-sustainability-and-the-ecomoda-case.md) | 🟡 | 🟢 | Implementar só a parte de privacidade (consentimento por finalidade) |
| [11 · Mercado de trabalho e competências](./11-labor-market-and-new-skills.md) | ⚪ | 🟡 | Conhecer |
| [12 · Revisão integrada e podcast](./12-integrated-review-and-podcast.md) | 🟡 | 🟡 | Conhecer (é a melhor revisão para a prova) |

Separação: **implementável** = o alerta acionável do 05 e o consentimento por finalidade do 10, mais os padrões de dados do 03 e do 08 se você trabalha com telemetria ou rastreamento. **Contexto e prova** = 00, 01, 02, 06, 07, 09, 11 e 12.

## ✅ Implemente no dia a dia

1. **Todo sinal monitorado tem regra, dono e ação**
   - Por quê: o caso 05 é o erro mais comum em qualquer sistema com telemetria, inclusive LLM em produção: o dado existe, ninguém o lê. Na prática, o que a comunidade faz: alerta acionável com runbook, medindo falso positivo.
   - Primeiro passo mínimo: liste as métricas que seu serviço já coleta (latência, erro, tokens, custo) e, para cada uma, escreva limiar, dono, canal e ação esperada. Apague o alerta que ninguém sabe o que fazer quando dispara.
   - Quando não adotar: métrica só exploratória, consultada em investigação, não precisa de alerta.
   - Tópicos: [05](./05-the-unpredicted-failure-case.md), [03](./03-iot-and-cloud-computing.md).

2. **Privacidade como requisito de sistema: finalidade, consentimento e retenção**
   - Por quê: o caso EcoModa mostra a crítica à coleta sem transparência; a resposta da aula ("consentimento informado") só funciona se o código souber o que cada pessoa autorizou. Isso vale para qualquer feature com IA que use dado pessoal.
   - Primeiro passo mínimo: para uma feature com IA, registre finalidade, base legal, dados usados e retenção; se a base for consentimento, guarde data e versão do texto e cheque antes de usar o dado.
   - Quando não adotar: dado necessário ao contrato (entrega, cobrança) não depende de consentimento; não crie fricção sem motivo. Dado sensível pede avaliação jurídica, não só o registro.
   - Tópico: [10](./10-ethics-sustainability-and-the-ecomoda-case.md).

## 🔬 Aprofunde (rumo a especialista)

1. **Telemetria de dispositivos: ingestão idempotente e séries temporais**
   - Por que diferencia: reenvio, atraso e relógio errado são a regra em IoT; quem projeta a chave natural e separa horário medido de horário recebido evita métricas e alertas falsos.
   - Estudar além da aula: documentação de uma base de séries temporais ou da extensão que você usaria em Postgres, e padrões de mensageria com entrega pelo menos uma vez (minha análise; a aula não trata).
   - Praticar: grave leituras com `ON CONFLICT DO NOTHING` na chave dispositivo, métrica e horário medido, reenvie o mesmo lote e confira que nada muda.
   - Tópico: [03](./03-iot-and-cloud-computing.md).

2. **Dado não estruturado da operação como insumo para IA**
   - Por que diferencia: a aula cita a combinação de dado estruturado e não estruturado; extrair campos de texto livre com LLM, schema e evidência literal é uma aplicação direta do que você já faz.
   - Estudar: as disciplinas 02 (saída estruturada) e 09 (avaliação) da pós.
   - Praticar: extraia modo de falha e tempo parado de 50 ordens de manutenção ou tickets, revise 30 à mão e meça o acerto por campo.
   - Tópicos: [04](./04-big-data-ai-and-data-analysis.md), [05](./05-the-unpredicted-failure-case.md).

3. **Rastreamento como fluxo de eventos**
   - Por que diferencia: posição atual derivada de eventos deduplicados e ordenados vale para RFID, entregas, status de pedido e etapas de um agente.
   - Estudar: event sourcing e funções de janela em SQL (`lag`, `DISTINCT ON`).
   - Praticar: a prática de RFID do site, adaptada a um fluxo seu (por exemplo, status de um job).
   - Tópico: [08](./08-real-time-tracking-and-the-distribution-center-case.md).

## 🧂 Pode ficar no superficial
- **Definições e linha do tempo (00, 01):** decore o mínimo para a prova (Hannover 2011, vapor, eletricidade, computador, integração digital e física).
- **Cobots, impressão 3D e servitização (07):** fique com a lição do podcast: o desafio é redesenhar o processo e treinar as pessoas, não a máquina.
- **Indústria criativa (09):** contexto; a questão útil (autoria e propriedade intelectual com IA generativa) a aula não desenvolve.
- **Mercado de trabalho (11):** retenha a divisão entre competências técnicas e transversais; a aplicação para quem programa está na "minha análise" do tópico.
- **Logística 4.0 e integração vertical e horizontal (06):** conheça os termos; o ponto prático (identificador comum entre sistemas e integração com legado) você já pratica em backend.

## ⚠️ Cuidados e lacunas
- Muitas afirmações dos slides não trazem dados ("os benefícios superam os obstáculos", ganhos de eficiência). O número de 30% de redução de máquina parada vem do podcast, atribuído a uma fonte não identificada.
- Os PDFs não numeram as aulas; a ordem do guia segue a progressão do conteúdo.
- A disciplina não trata edge computing, segurança de dispositivos IoT, qualidade de dados, monitoramento de modelo nem LGPD pelo nome. Os complementos do guia estão marcados como "Para além da aula".
- As resoluções dos casos listam tecnologias sem ordem de implantação, orçamento nem métrica de sucesso. Minha análise: em prova, siga a resolução da apostila; na prática, comece medindo.
- A prova desta disciplina ainda não foi importada; a página de prova comentada está aguardando o material.

## ✔️ Como saber que aprendeu
- Consigo explicar, com o caso 05, por que coletar dados não é monitorar, e mostrar um alerta meu que tem limiar, dono, canal e ação.
- Uma feature minha com dado pessoal tem finalidade, base legal e retenção registradas, e o código checa o consentimento antes de usar o dado.
- Consigo responder sem consultar: tecnologia-marco de cada revolução, o grande desafio da 4.0, a diferença entre dado estruturado e não estruturado, para que servem RFID e QR Code e por que digitalizar não é automaticamente sustentável.

Veja também a [trilha consolidada](../../study-roadmap.md).
