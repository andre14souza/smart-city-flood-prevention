const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("[*] Gerando Relatório Oficial Fatec P4 (IA) – IA Generativa no Projeto de IoT...");

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Projeto P4 (IA) – IA Generativa no Projeto de IoT - Fatec</title>
<style>
  @page {
    size: A4 portrait;
    margin: 11mm 13mm 11mm 13mm;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9.2pt;
    line-height: 1.34;
    color: #1e293b;
    background: #ffffff;
    margin: 0;
    padding: 0;
  }

  .page-break {
    page-break-before: always;
    break-before: page;
  }

  .avoid-break {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  /* CABEÇALHO PADRÃO FATEC */
  .fatec-logo-container {
    text-align: right;
    margin-bottom: 5px;
  }
  .fatec-logo-text {
    font-size: 16pt;
    font-weight: 900;
    color: #b91c1c;
    display: inline-block;
    border-bottom: 2px solid #b91c1c;
  }
  .fatec-logo-sub {
    font-size: 7.5pt;
    color: #475569;
    display: block;
    margin-top: 1px;
    text-transform: uppercase;
  }

  .fatec-header-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 10px;
  }
  .fatec-header-table th, .fatec-header-table td {
    border: 1.5px solid #0f172a;
    padding: 4px 8px;
    font-size: 8.8pt;
  }
  .fatec-top-title {
    text-align: center;
    font-weight: bold;
    font-size: 11pt;
    background-color: #f8fafc;
    padding: 5px !important;
  }
  .fatec-sub-top {
    font-size: 9.2pt;
    font-style: italic;
    font-weight: normal;
  }

  .project-main-title {
    text-align: center;
    font-size: 12pt;
    font-weight: bold;
    text-transform: uppercase;
    margin: 8px 0 3px 0;
    color: #0f172a;
  }
  .project-pipeline-subtitle {
    text-align: center;
    font-size: 9.5pt;
    font-weight: bold;
    font-style: italic;
    color: #0284c7;
    margin-bottom: 12px;
  }

  .context-box {
    border-left: 4px solid #0284c7;
    background-color: #f0f9ff;
    padding: 8px 12px;
    margin-bottom: 12px;
    font-size: 9.2pt;
    border-radius: 0 4px 4px 0;
  }

  h1 {
    font-size: 11pt;
    font-weight: bold;
    text-transform: uppercase;
    color: #0f172a;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 3px;
    margin-top: 15px;
    margin-bottom: 8px;
    page-break-after: avoid;
  }

  h2 {
    font-size: 10pt;
    font-weight: bold;
    color: #1e293b;
    margin-top: 10px;
    margin-bottom: 5px;
    page-break-after: avoid;
  }

  p {
    margin: 0 0 7px 0;
    text-align: justify;
  }

  ul, ol {
    margin: 4px 0 8px 20px;
    padding: 0;
  }
  li {
    margin-bottom: 4px;
  }

  .diagram-box {
    background-color: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-radius: 6px;
    padding: 7px 9px;
    margin: 6px 0 8px 0;
    font-family: 'Consolas', monospace;
    font-size: 7.2pt;
    line-height: 1.24;
    text-align: left;
    white-space: pre;
    overflow-x: hidden;
  }

  .code-block {
    background-color: #f1f5f9;
    border-left: 4px solid #0284c7;
    padding: 6px 9px;
    font-family: 'Consolas', monospace;
    font-size: 7.5pt;
    line-height: 1.26;
    color: #0f172a;
    border-radius: 0 4px 4px 0;
    margin: 5px 0 8px 0;
    white-space: pre-wrap;
  }

  .response-box {
    background-color: #f0fdf4;
    border: 1.5px solid #86efac;
    border-left: 4px solid #16a34a;
    padding: 7px 10px;
    border-radius: 0 6px 6px 0;
    font-size: 8.4pt;
    line-height: 1.32;
    margin: 5px 0 8px 0;
  }

  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 6px 0 9px 0;
    font-size: 8.1pt;
  }
  table.data-table th, table.data-table td {
    border: 1px solid #cbd5e1;
    padding: 4px 6px;
    text-align: left;
    vertical-align: top;
  }
  table.data-table th {
    background-color: #f1f5f9;
    font-weight: bold;
    color: #1e293b;
    font-size: 8pt;
    text-transform: uppercase;
  }

  .badge {
    display: inline-block;
    padding: 2px 6px;
    font-size: 7.4pt;
    font-weight: bold;
    border-radius: 3px;
    color: #ffffff;
  }
  .bg-red { background-color: #dc2626; }
  .bg-amber { background-color: #d97706; }
  .bg-blue { background-color: #2563eb; }

  .page-footer-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 16px;
    border-top: 1.5px solid #111111;
  }
  .page-footer-table td {
    border: 1px solid #cbd5e1;
    padding: 4px 8px;
    font-size: 7.5pt;
    font-weight: bold;
    color: #475569;
  }
</style>
</head>
<body>

<!-- ==========================================================================
     PÁGINA 1: CABEÇALHO E CASOS DE USO DE IA GENERATIVA
     ========================================================================== -->
<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<table class="fatec-header-table">
  <tr>
    <td colspan="3" class="fatec-top-title">
      Faculdade de Tecnologia de São Caetano do Sul<br>
      <span class="fatec-sub-top">Especificação do Projeto – Prova 4 (IA)</span>
    </td>
  </tr>
  <tr>
    <td style="width: 60%;">
      <strong>Alunos:</strong><br>
      • André Alexandria de Souza<br>
      • Eduardo Barros Reis<br>
      • Maicon Pereira Veloso
    </td>
    <td colspan="2"><strong>R.A.:</strong></td>
  </tr>
  <tr>
    <td><strong>Disciplina:</strong> Inteligência Artificial e Aprendizagem de Máquina</td>
    <td colspan="2"><strong>Data:</strong> 02/12/2026</td>
  </tr>
  <tr>
    <td><strong>Prof.:</strong> Thiago Inocêncio</td>
    <td colspan="2"><strong>Turno:</strong> Noturno</td>
  </tr>
  <tr>
    <td><strong>Curso:</strong> Análise e Desenvolvimento de Sistemas</td>
    <td style="width: 20%; text-align: center;"><strong>Nota:</strong></td>
    <td style="width: 20%; background-color: #f8fafc;"></td>
  </tr>
</table>

<div class="project-main-title">PROJETO P4 (IA) – IA GENERATIVA NO PROJETO DE IoT</div>
<div class="project-pipeline-subtitle">Sensores → MQTT → Node-RED → InfluxDB → Modelo de IA generativa (LLM) → Usuário</div>

<div class="context-box">
  <strong>Contexto da Solução:</strong> O projeto do grupo monitora galerias pluviais urbanas (<em>bueiro_01 – Vale do Anhangabaú, SP</em>, com profundidade total de 200 cm) para prevenção proativa de enchentes. Atualmente, os dados fluem via MQTT até o Node-RED, são gravados no <strong>InfluxDB 2.x</strong> (bucket <code>smart_city_telemetry</code>) e consultados via botões fixos no bot do Telegram (<code>@iot_enchentes_bot</code>). A presente proposta descreve a evolução desse ecossistema com a incorporação de um <strong>Modelo de Linguagem Grande (LLM)</strong> como camada cognitiva de interpretação e apoio à decisão.
</div>

<h1>1. CASOS DE USO DE IA GENERATIVA NO PROJETO</h1>
<p>
  Atualmente, o operador da Defesa Civil precisa interpretar números isolados (<code>distancia_cm</code>, <code>lamina_agua_cm</code> e <code>ocupacao_pct</code>) ou navegar por menus estáticos. A integração de IA Generativa agrega inteligência semântica ao pipeline em dois cenários principais:
</p>

<h2>1.1 Caso de Uso 1 (Bot do Telegram): Consultas em Linguagem Natural e Explicação de Alertas</h2>
<ul>
  <li><strong>Motivação:</strong> Em situações de chuva intensa, operadores em campo precisam de respostas diretas sem decorar comandos ou interpretar séries numéricas brutas.</li>
  <li><strong>Funcionamento:</strong> Pelo próprio chat do bot <code>@iot_enchentes_bot</code>, o agente envia uma pergunta aberta — por exemplo: <em>"Como evoluiu o bueiro do Anhangabaú na última hora? Há risco de transbordar nos próximos 15 minutos?"</em> ou <em>"Explique por que o alerta crítico disparou agora"</em>.</li>
  <li><strong>Valor Agregado:</strong> O Node-RED consulta a janela temporal recente no InfluxDB (ex.: últimos 30–60 minutos), envia a série histórica ao LLM e devolve uma explicação contextualizada indicando velocidade de elevação da lâmina d'água (cm/min), tendência (subida ou escoamento) e recomendação prática de ação (ex.: interdição preventiva ou apenas vigilância).</li>
</ul>

<h2>1.2 Caso de Uso 2 (Automação Operacional): Resumo Diário Hidrometeorológico e Diagnóstico de Obstrução</h2>
<ul>
  <li><strong>Motivação:</strong> Equipes de manutenção e engenharia urbana precisam identificar tendências de médio prazo que passam despercebidas em leituras instantâneas (como assoreamento progressivo ou entupimento parcial da boca de lobo por detritos).</li>
  <li><strong>Funcionamento:</strong> Todos os dias às 07h00 (ou automaticamente após o encerramento de um episódio de nível <code>CRÍTICO</code> ≥ 80%), um nó <code>inject</code> agendado no Node-RED executa uma query Flux agregada das últimas 24 horas no InfluxDB (mínima, média, máxima, duração acima de 50% e eventos de falha de watchdog) e aciona o LLM para redigir um <strong>Boletim Técnico Diário</strong>.</li>
  <li><strong>Valor Agregado:</strong> O modelo identifica padrões narrativos — por exemplo, quando a galeria demora mais que o normal para escoar após o pico de chuva — e sugere o despacho preventivo de caminhão de hidrojateamento antes do próximo temporal, enviando o boletim pronto ao canal da equipe.</li>
</ul>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 (IA) – Pág. 1</td>
  </tr>
</table>

<!-- ==========================================================================
     PÁGINA 2: ARQUITETURA E ESCOLHA DO MODELO
     ========================================================================== -->
<div class="page-break"></div>

<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<h1>2. ARQUITETURA DE INTEGRAÇÃO E ESCOLHA DO MODELO</h1>

<h2>2.1 Onde o Modelo Entra no Sistema</h2>
<p>
  O modelo de IA generativa <strong>não substitui</strong> a coleta determinística nem os alertas críticos de segurança (como o watchdog de 1 minuto ou o disparo imediato ao atingir 80% de ocupação). Ele é posicionado como um <strong>serviço de camada superior orquestrado pelo Node-RED</strong>, atuando sob demanda (mensagens livres no Telegram) ou por agendamento (resumo diário), sempre fundamentado nos dados reais consultados no <strong>InfluxDB 2.x</strong>:
</p>

<div class="diagram-box">
+---------------------------------------------------------------------------------------------------+
|                      ARQUITETURA PROPOSTA COM IA GENERATIVA (SMART CITY FLOOD)                    |
+---------------------------------------------------------------------------------------------------+

  [1. SENSOR / SIMULADOR]       [2. BROKER MQTT]        [3. NODE-RED (ETL)]        [4. INFLUXDB 2.x]
   bueiro_01 (a cada 3s)  --->  Mosquitto (1883)  --->  Formatador Campos   --->  smart_city_telemetry
                                                              |   ^               (medicoes_pluviais)
                                                              |   |
                 +--------------------------------------------+   | Query Flux (janela 1h / 24h)
                 |                                                |
                 v                                                |
  [5. ORQUESTRADOR COGNITIVO NO NODE-RED]                         |
   - Gatilho A: Texto livre do usuário no Telegram ---------------+
   - Gatilho B: Agendamento diário (07:00) ou pós-alerta crítico
   - Nó 'function': Injeta JSON agregado + System Prompt (sem segredos/chatId)
   - Nó 'http request' (HTTPS POST): Envia requisição autenticada via Env Var
                 |                                                ^
                 v (JSON Prompt)                                  | (Texto Estruturado)
  [6. API DO MODELO LLM: GOOGLE GEMINI 2.5 FLASH] ----------------+
                 |
                 v
  [7. TELEGRAM SENDER (@iot_enchentes_bot)] ---> [ OPERADOR DA DEFESA CIVIL / MANUTENÇÃO ]
+---------------------------------------------------------------------------------------------------+
</div>

<h2>2.2 Modelo Selecionado e Justificativa Técnica</h2>
<p>
  O serviço proposto para integração via nó <code>http request</code> (REST API HTTPS) no Node-RED é o <strong>Google Gemini 2.5 Flash</strong> (via Google Gemini API). A Tabela 1 resume os critérios que justificam essa escolha frente a alternativas de mercado:
</p>

<table class="data-table avoid-break">
  <thead>
    <tr>
      <th style="width: 24%;">Critério</th>
      <th>Justificativa para o Google Gemini 2.5 Flash</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Baixa Latência</strong></td>
      <td>Projetado para alta velocidade de inferência (~0,6s a 1,2s), garantindo que o operador no Telegram receba respostas quase instantâneas durante ocorrências críticas de alagamento.</td>
    </tr>
    <tr>
      <td><strong>Custo-Benefício</strong></td>
      <td>Custo por milhão de tokens muito inferior ao de modelos pesados de raciocínio, viabilizando dezenas de consultas diárias no Telegram e boletins automáticos com impacto financeiro mínimo.</td>
    </tr>
    <tr>
      <td><strong>Aderência a Contexto JSON</strong></td>
      <td>Interpreta com alta precisão séries temporais em JSON exportadas pelo InfluxDB 2.x (campos <code>lamina_agua_cm</code>, <code>ocupacao_pct</code> e timestamps), respeitando instruções rígidas para não extrapolar dados.</td>
    </tr>
    <tr>
      <td><strong>Desacoplamento via HTTP</strong></td>
      <td>Como a chamada ocorre por REST padrão no Node-RED, a arquitetura permite alternar futuramente para modelos locais (ex.: <em>Llama 3.1 8B via Ollama</em> na própria EC2) sem reescrever o fluxo MQTT/InfluxDB.</td>
    </tr>
  </tbody>
</table>

<p>
  <strong>Segurança na Chamada:</strong> A chave da API do LLM nunca é declarada no código do fluxo nem em relatórios; ela deve residir exclusivamente em variável de ambiente do servidor Node-RED (<code>process.env.LLM_API_KEY</code>) injetada apenas no cabeçalho HTTP em tempo de execução.
</p>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 (IA) – Pág. 2</td>
  </tr>
</table>

<!-- ==========================================================================
     PÁGINA 3: EXEMPLO DE PROMPT E RESPOSTA + RISCOS E MITIGAÇÕES
     ========================================================================== -->
<div class="page-break"></div>

<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<h1>3. EXEMPLO DE PROMPT E RESPOSTA ESPERADA</h1>
<p>
  Quando o operador envia no Telegram a pergunta <em>"Como está a situação do bueiro do Anhangabaú nos últimos 15 minutos? Devo interditar a via?"</em>, o Node-RED consulta o InfluxDB 2.x (bucket <code>smart_city_telemetry</code>), monta o prompt abaixo em um nó <code>function</code> e o envia ao modelo com temperatura baixa (<code>0.2</code>).
</p>

<p><strong>A) Prompt Enviado ao Modelo (System + User Prompt com Dados dos Sensores):</strong></p>
<div class="code-block"><strong>[SYSTEM PROMPT]</strong>
Você é o assistente técnico do Sistema de Monitoramento Pluvial (SIMP-SP). Responda em português de forma objetiva e clara para operadores da Defesa Civil.
REGRAS:
1. Baseie-se EXCLUSIVAMENTE nos dados JSON fornecidos abaixo. Nunca invente valores.
2. Classificação oficial da galeria (200 cm): NORMAL (&lt; 50%), ATENÇÃO (50% a 79,9%), CRÍTICO (&ge; 80%).
3. Calcule a tendência comparando a leitura inicial e a final da janela. Se faltar dado, informe explicitamente.

<strong>[USER PROMPT]</strong>
Pergunta do operador no Telegram: "Como está a situação do bueiro do Anhangabaú nos últimos 15 minutos? Devo interditar a via?"

Dados reais extraídos do InfluxDB 2.x (sensor_id: "bueiro_01", local: "Vale do Anhangabau - SP"):
{
  "profundidade_total_cm": 200.0,
  "leituras_recentes": [
    { "hora": "20:45", "lamina_agua_cm": 112.0, "ocupacao_pct": 56.0, "distancia_cm": 88.0, "status": "ATENCAO" },
    { "hora": "20:50", "lamina_agua_cm": 134.5, "ocupacao_pct": 67.3, "distancia_cm": 65.5, "status": "ATENCAO" },
    { "hora": "20:55", "lamina_agua_cm": 152.0, "ocupacao_pct": 76.0, "distancia_cm": 48.0, "status": "ATENCAO" },
    { "hora": "21:00", "lamina_agua_cm": 168.0, "ocupacao_pct": 84.0, "distancia_cm": 32.0, "status": "CRITICO" }
  ]
}</div>

<p><strong>B) Resposta Esperada do Modelo (enviada de volta ao chat do Telegram):</strong></p>
<div class="response-box avoid-break">
  🚨 <strong>Situação Atual – Bueiro 01 (Vale do Anhangabaú - SP): CRÍTICO (84,0%)</strong><br><br>
  • <strong>Leitura mais recente (21:00):</strong> Lâmina d'água de <strong>168,0 cm</strong> (restam apenas 32,0 cm até o topo da galeria de 200 cm).<br>
  • <strong>Evolução nos últimos 15 minutos:</strong> O nível subiu <strong>+56,0 cm</strong> desde as 20:45 (56,0% → 84,0%), com taxa média de elevação de <strong>3,73 cm/min</strong>.<br>
  • <strong>Recomendação Operacional:</strong> <strong>Sim, iniciar preparação imediata para interdição preventiva</strong> da via e redirecionamento do tráfego. Mantendo o ritmo atual de subida, a galeria pode atingir capacidade máxima em menos de 9 minutos.
</div>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 (IA) – Pág. 3</td>
  </tr>
</table>

<!-- ==========================================================================
     PÁGINA 4: RISCOS E FORMAS DE REDUÇÃO + CONFORMIDADE
     ========================================================================== -->
<div class="page-break"></div>

<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<h1>4. ANÁLISE DE RISCOS E FORMAS DE REDUÇÃO</h1>
<p>
  Embora a IA generativa agregue clareza operacional, sua adoção em sistemas críticos de monitoramento urbano exige controles explícitos para mitigar três riscos fundamentais:
</p>

<table class="data-table avoid-break">
  <thead>
    <tr>
      <th style="width: 20%;">Risco</th>
      <th style="width: 34%;">Impacto no Projeto de Enchentes</th>
      <th>Forma de Redução (Mitigação Arquitetural)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><span class="badge bg-red">Respostas Incorretas</span><br><strong>(Alucinações)</strong></td>
      <td>O modelo pode inventar medições, errar cálculos matemáticos ou classificar um nível ≥ 80% como normal, induzindo falha na interdição da via.</td>
      <td><strong>1) Isolamento do alarme crítico:</strong> Alertas automáticos de nível crítico e watchdog continuam 100% determinísticos no Node-RED, sem depender do LLM.<br>
      <strong>2) Grounding + Temperatura baixa:</strong> Configurar <code>temperature = 0.1–0.2</code>, calcular médias e taxas de subida no Node-RED/Flux antes de enviar ao modelo e instruir resposta conservadora caso falte algum dado.</td>
    </tr>
    <tr>
      <td><span class="badge bg-amber">Privacidade dos Dados</span></td>
      <td>Vazamento de identificadores pessoais dos agentes no Telegram (<code>chatId</code>, nomes), IPs internos da EC2 ou segredos de API para serviços externos.</td>
      <td><strong>1) Sanitização prévia no Node-RED:</strong> Remover <code>chatId</code>, nomes de operadores, IPs e tokens antes de montar o payload enviado à API do LLM (enviar apenas <code>sensor_id</code> anônimo e séries numéricas).<br>
      <strong>2) Segredos fora do código:</strong> Usar variáveis de ambiente e APIs com política de não retenção para treinamento (ou inferência local via Ollama caso haja dados sensíveis).</td>
    </tr>
    <tr>
      <td><span class="badge bg-blue">Custo Operacional</span></td>
      <td>Como o sensor gera leituras a cada 3 segundos (28.800 pacotes/dia), chamar o LLM a cada mensagem ou enviar séries brutas multiplicaria o consumo de tokens.</td>
      <td><strong>1) Acionamento por evento/demanda:</strong> Nunca chamar a IA no fluxo contínuo de 3s; acionar apenas por comando do usuário (com <em>rate limit</em> por minuto) ou no resumo diário.<br>
      <strong>2) Agregação prévia no InfluxDB:</strong> Usar <code>aggregateWindow(every: 15m, fn: mean)</code> no Flux para condensar 24h em ~96 pontos, reduzindo o tamanho do prompt em mais de 95%.</td>
    </tr>
  </tbody>
</table>

<h2>4.1 Prova de Conceito Implementada e Síntese de Aderência</h2>
<p>
  Além da especificação arquitetural, a integração foi implementada como Prova de Conceito funcional no fluxo Node-RED do projeto (<code>edge/p4_telegram_flow_entrega.json</code>), adicionando o comando <code>/ia &lt;pergunta&gt;</code>, o botão inline <strong>🤖 Análise IA (Gemini)</strong> no menu <code>/dados</code> e o agendamento diário às 07h00 via nós <code>influxdb in</code> → <code>function</code> (montagem do prompt sanitizado com variável de ambiente <code>GEMINI_API_KEY</code>) → <code>http request</code> (API REST do Gemini 2.5 Flash) → <code>telegram sender</code>. A solução preserva o pipeline determinístico de alertas críticos e garante precisão, privacidade e controle de custo.
</p>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 (IA) – Pág. 4</td>
  </tr>
</table>

</body>
</html>`;

const htmlPath = path.join(__dirname, 'RELATORIO_P4_IA_GENERATIVA.html');
const pdfPath = path.join(__dirname, 'RELATORIO_P4_IA_GENERATIVA.pdf');
const chromeTmp = path.join(__dirname, '.chrome_p4_ia_tmp');

fs.writeFileSync(htmlPath, html, 'utf8');
if (!fs.existsSync(chromeTmp)) fs.mkdirSync(chromeTmp, { recursive: true });

const chromeExe = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const cmd = `"${chromeExe}" --headless=new --disable-gpu --no-sandbox --disable-software-rasterizer --no-pdf-header-footer --user-data-dir="${chromeTmp}" --print-to-pdf="${pdfPath}" "${htmlPath}"`;

try {
  execSync(cmd, { stdio: 'inherit' });
  if (fs.existsSync(pdfPath)) {
    const s = fs.statSync(pdfPath);
    console.log(`[✓] PDF P4 IA gerado: ${pdfPath} (${s.size} bytes)`);
  }
} finally {
  try { fs.rmSync(chromeTmp, { recursive: true, force: true }); } catch (e) {}
}
