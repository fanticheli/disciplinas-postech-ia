# 03 · IoT e computação em nuvem: conectar, rastrear e processar sob demanda

> **Aula 2 · Blocos 1 e 2** · Leitura: ~7 min · Bloco: Tecnologias: IoT, nuvem, dados e IA

## 🎯 Em uma frase
A **IoT** conecta máquinas, sensores e dispositivos para **coletar e trocar dados em tempo real** em toda a cadeia de valor, com monitoramento, controle remoto e rastreabilidade. A **computação em nuvem** dá a infraestrutura para **armazenar e processar** esses dados com **escalabilidade, flexibilidade e acesso sob demanda**. Juntas, permitem detectar uma falha iminente e abrir manutenção automaticamente.

---

## 👵 Explicando para a vovó

A IoT são os "dedos-duros" da casa: o termômetro que conta a temperatura, o medidor que conta quanta água gastou, a câmera que conta quem chegou. Cada um fala o tempo todo.

A nuvem é um caderno gigante guardado fora de casa, que nunca enche e que qualquer pessoa da família consegue ler de onde estiver. Os dedos-duros escrevem no caderno, e alguém (ou um programa) lê e avisa quando algo está estranho.

---

## 🔧 Tecnicamente

### O que é
- **IoT na Indústria 4.0:** interconexão de dispositivos e sistemas, comunicação em tempo real para monitorar e controlar processos remotamente e uso dos dados para automação (Sacomano et al., 2018). Benefícios: manutenção preditiva, otimização de recursos e eficiência operacional (Almeida, 2019).
- **Rastreabilidade na cadeia de suprimentos:** acompanhar o produto da produção à entrega, com mais visibilidade e controle, menos perdas e mais satisfação do cliente.
- **Nuvem:** infraestrutura para armazenar e processar os dados da IoT; escalabilidade, flexibilidade e acesso de qualquer lugar; recursos **sob demanda**, sem investimento excessivo em infraestrutura própria; facilita colaboração entre partes da cadeia.
- **Indústria 4.0 como nova era:** a Aula 2 reforça a mudança de paradigma, com sistemas ciberfísicos, IoT, nuvem e Big Data promovendo automação, otimização e novos modelos de negócio.

### Como funciona
- **Fluxo típico:** sensor mede (vibração, temperatura, consumo) → o dado sobe pela rede → a nuvem armazena e processa → regras ou modelos detectam padrão → sistema dispara uma ação (alerta, ordem de manutenção).
- **Exemplo de abertura da aula:** em smart factories, sensores identificam uma falha iminente e acionam **ordem de manutenção preventiva em tempo real**, processada e gerenciada na nuvem, sem intervenção humana, reduzindo paradas não planejadas e custo operacional.
- **Aplicações da integração IoT + nuvem:** monitoramento remoto, gestão de ativos, análise preditiva e otimização de processos (Almeida, 2019), com implantação rápida e sem grande investimento em infraestrutura. Resultado: a empresa se adapta rápido ao mercado.
- **Para além da aula:** em fábrica, nem tudo pode depender da nuvem. Latência, custo de banda e falta de conexão levam a processar parte dos dados perto da máquina (**edge computing**) e mandar para a nuvem só o agregado ou o evento relevante. A apostila não trata disso, mas é a pergunta prática que aparece primeiro.

### Onde aplicar
- Projetar ingestão de telemetria: identificador do dispositivo, carimbo de tempo, unidade de medida e tolerância a mensagem duplicada ou atrasada.
- Escolher o que processar no dispositivo, no gateway e na nuvem conforme latência e custo.
- Usar rastreabilidade de ponta a ponta para responder "onde está e por onde passou" cada lote.

### Vantagens e limites
**Vantagens**
- Nuvem troca investimento inicial (CAPEX) por custo de uso (OPEX) e escala sob demanda.
- Dados de toda a cadeia num lugar só facilitam colaboração e análise.
- IoT dá visibilidade contínua sobre ativos que antes eram vistos só em inspeção.

**Limites**
- Mais dispositivos conectados ampliam a superfície de ataque.
- Dependência de conectividade e do fornecedor de nuvem.
- Volume alto de dados gera custo de armazenamento e de tráfego se não houver filtro.

### 🚫 Armadilhas
- Usar a nuvem só como depósito, sem processamento nem alerta (é exatamente o erro do [caso da falha não prevista](./05-the-unpredicted-failure-case.md)).
- Esquecer sincronização de relógio e unidade de medida entre sensores.
- Confiar que "sem intervenção humana" é sempre desejável; ação automática precisa de limite e de registro.

---

## 🧩 Cola rápida

| Termo | O que é |
|-------|---------|
| IoT | Internet das Coisas: dispositivos e sensores conectados trocando dados |
| Sensor / atuador | Sensor mede o mundo físico; atuador age sobre ele |
| Computação em nuvem | Armazenamento e processamento remotos, sob demanda e escaláveis |
| Escalabilidade | Crescer ou reduzir recursos conforme a carga |
| Rastreabilidade | Saber a origem e o caminho de um produto ao longo da cadeia |
| Gestão de ativos | Acompanhar estado, uso e manutenção dos equipamentos |
| Edge computing | Processar perto do dispositivo para reduzir latência e tráfego (complemento) |

---

## 💻 No curso

Blocos 1 e 2 da Aula 2 (Inovação e tecnologia aplicada à Indústria 4.0). A abertura "Vamos refletir?" traz o exemplo da manutenção preventiva disparada pela IoT e gerida na nuvem.

---

## 🔗 Para ir além
- [Sinclair: IoT, como usar a internet das coisas para alavancar seus negócios (2018)](https://plataforma.bvirtual.com.br)
- [Maschietto et al.: Arquitetura e infraestrutura de IoT (SAGAH, 2021)](https://app.minhabiblioteca.com.br/reader/books/9786556901947/)
- [Almeida: Indústria 4.0, princípios básicos, aplicabilidade e implantação na área industrial (Érica, 2019)](https://app.minhabiblioteca.com.br/reader/books/9788536530451/)

---

⬅️ [02 · Desafios da Indústria 4.0 e o caso TecMec](./02-challenges-and-the-tecmec-case.md)  ·  [04 · Big Data, IA e análise de dados na manufatura](./04-big-data-ai-and-data-analysis.md) ➡️
