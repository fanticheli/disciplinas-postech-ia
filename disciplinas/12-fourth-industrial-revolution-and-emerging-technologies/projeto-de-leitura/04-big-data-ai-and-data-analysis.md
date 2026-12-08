# 04 · Big Data, IA e análise de dados na manufatura

> **Aula 2 · Blocos 1 a 3** · Leitura: ~8 min · Bloco: Tecnologias: IoT, nuvem, dados e IA

## 🎯 Em uma frase
**Big Data** é analisar grandes volumes de dados para achar padrões; **IA e Machine Learning** criam sistemas que decidem de forma autônoma. A **análise de dados** junta técnicas estatísticas, algoritmos de ML e visualização para transformar **dados brutos em informação operacional**: previsão de falhas, controle de qualidade, personalização e gargalos logísticos. A aula recomenda adotar IA de forma **incremental**.

---

## 👵 Explicando para a vovó

Uma costureira experiente sabe, pelo barulho, que a máquina vai dar problema. Ela aprendeu isso ouvindo a máquina por anos.

Big Data e IA fazem o mesmo com números: guardam o "barulho" de milhares de máquinas, aprendem como ele fica antes de quebrar e avisam a tempo. Mas, se ninguém olhar o aviso, de nada adianta.

---

## 🔧 Tecnicamente

### O que é
- **Big Data:** grandes volumes de dados de fontes diversas (sensores, máquinas, sistemas de gestão e até redes sociais) para identificar padrões e gerar insights (Almeida, 2019). O podcast lembra os "Vs" clássicos: **volume, velocidade e variedade**.
- **IA e Machine Learning:** sistemas inteligentes e autônomos; aplicações em manutenção preditiva, controle de qualidade e personalização. Fábricas tornam-se flexíveis e responsivas.
- **Dados estruturados:** cabem num modelo predefinido (tabelas, campos), fáceis de buscar e analisar. **Dados não estruturados:** sem formato rígido (textos, imagens, áudios, vídeos). Combinar os dois gera insights novos.
- **Técnicas e ferramentas:** estatística, algoritmos de ML e visualização de dados; resultado é transformar dado bruto em informação que orienta a operação.

### Como funciona
- **Aplicações da análise de dados:** monitoramento e previsão (desempenho de equipamentos, manutenção); qualidade e eficiência (identificar falhas, prever defeitos, melhorar processos); logística e cadeia de suprimentos (achar gargalos, reduzir custos).
- **Impactos na manufatura:** a IA transforma funções humanas e operacionais; avanços aumentam poder computacional e volume de dados; a **abordagem incremental** é a mais eficaz para implantar IA (Rizvi et al., 2021).
- **IoT + IA:** a IoT coleta dados e permite controle remoto; a IA automatiza processos e decide de forma autônoma, com impacto direto na eficiência e mais controle da produção.
- **Podcast:** a personalização que parece "premonição" não vem do celular ouvindo conversas (mito), e sim de algoritmos que analisam padrões de clique, localização e busca; análise de sentimento em redes sociais já influencia o design de produtos. O podcast cita redução de até 30% do tempo de máquina parada com manutenção preditiva "em alguns setores", número de uma fonte não identificada.
- **Ponte com IA generativa (minha análise):** na indústria, boa parte do dado não estruturado está em texto livre (ordens de manutenção, relatórios de turno, e-mails de cliente). Um LLM com saída validada por schema pode extrair campos estruturados desses textos e juntá-los à telemetria, que é exatamente a combinação de estruturado e não estruturado que a aula cita.

### Onde aplicar
- Começar por um caso de uso estreito (uma máquina, uma falha recorrente) antes de "IA na fábrica inteira".
- Classificar as fontes de dados em estruturadas e não estruturadas e decidir como cada uma será tratada.
- Montar painel de indicadores antes de qualquer modelo: o que não é medido não é previsto.

### Vantagens e limites
**Vantagens**
- Reaproveita dados que a operação já gera.
- Abordagem incremental reduz risco e mostra valor cedo.
- Combina sinais de fontes diferentes para decisões melhores.

**Limites**
- Exige dado limpo, rotulado e com histórico; a aula não discute qualidade de dados.
- Modelos degradam quando a operação muda; não há menção a monitoramento do modelo.
- Números de ganho (como os 30%) aparecem sem fonte verificável.

### 🚫 Armadilhas
- Acumular dado sem pergunta de negócio (data lake vira data swamp).
- Pular o baseline simples: uma regra de limiar às vezes resolve antes do ML.
- Confundir correlação em dashboard com causa da falha.
- Esquecer que dado de rede social e de cliente traz questões de privacidade (ver [ética e sustentabilidade](./10-ethics-sustainability-and-the-ecomoda-case.md)).

> 💡 **Dica:** Pergunta clássica: "dados não estruturados" incluem textos, imagens, áudios e vídeos; "estruturados" se encaixam em modelo predefinido.

---

## 🧩 Cola rápida

| Termo | O que é |
|-------|---------|
| Big Data | Grandes volumes de dados analisados para encontrar padrões |
| Vs do Big Data | Volume, velocidade e variedade (os clássicos citados no podcast) |
| Machine Learning | Algoritmos que aprendem padrões a partir de dados |
| Dado estruturado | Segue modelo predefinido (tabela, campos) |
| Dado não estruturado | Sem formato rígido: texto, imagem, áudio, vídeo |
| Abordagem incremental | Implantar IA por etapas, começando pequeno |
| BI | Business Intelligence: painéis e indicadores para decisão |

---

## 💻 No curso

Aparece nos Blocos 1 a 3 da Aula 2; o Bloco 3 ("O papel da análise de dados") traz técnicas, tipos de dados e aplicações. O podcast acrescenta os Vs do Big Data, o mito do celular que escuta e a análise de sentimento.

---

## 🔗 Para ir além
- [Rizvi et al.: AI and its applications in Indian manufacturing, a review (Springer, 2021)](https://doi.org/10.1007/978-981-33-4795-3_76)
- [Almeida: Indústria 4.0, princípios básicos, aplicabilidade e implantação na área industrial (Érica, 2019)](https://app.minhabiblioteca.com.br/reader/books/9788536530451/)
- [Sacomano, Gonçalves e Bonilla: Indústria 4.0, conceitos e fundamentos (Blucher, 2018)](https://app.minhabiblioteca.com.br/reader/books/9788521213710/)

---

⬅️ [03 · IoT e computação em nuvem: conectar, rastrear e processar sob demanda](./03-iot-and-cloud-computing.md)  ·  [05 · Caso da falha não prevista: sensores funcionando, dados sem análise](./05-the-unpredicted-failure-case.md) ➡️
