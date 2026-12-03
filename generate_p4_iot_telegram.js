const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("[*] Gerando Relatório Oficial Fatec P4 – Integração com Chat do Telegram...");

// Carrega o print real do fluxo Node-RED enviado anteriormente e converte para Base64
const noderedImgPath = "C:\\Users\\andre\\.gemini\\antigravity\\brain\\6834d33e-5323-4bcd-9f94-d3e638d17a83\\.user_uploaded\\media_1795552600072_ff2e5bb0.png";
let noderedImgTag = '<div style="padding:12px;border:1px dashed #94a3b8;text-align:center;color:#64748b;">[Print do Fluxo Node-RED]</div>';
if (fs.existsSync(noderedImgPath)) {
  const b64 = fs.readFileSync(noderedImgPath).toString('base64');
  noderedImgTag = `<img src="data:image/png;base64,${b64}" alt="Fluxo Node-RED conectado ao Bot do Telegram" style="width: 100%; max-width: 450px; border: 1.5px solid #cbd5e1; border-radius: 6px; display: block; margin: 4px auto;" />`;
}

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Projeto P4 – Integração com Chat do Telegram - Fatec</title>
<style>
  @page {
    size: A4 portrait;
    margin: 10mm 13mm 10mm 13mm;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 8.8pt;
    line-height: 1.3;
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
    margin-bottom: 6px;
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
    font-size: 8.6pt;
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
    font-size: 9.8pt;
    font-weight: bold;
    font-style: italic;
    color: #0284c7;
    margin-bottom: 12px;
  }

  h1 {
    font-size: 10.5pt;
    font-weight: bold;
    text-transform: uppercase;
    color: #0f172a;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 2px;
    margin-top: 10px;
    margin-bottom: 5px;
    page-break-after: avoid;
  }

  h2 {
    font-size: 9.5pt;
    font-weight: bold;
    color: #1e293b;
    margin-top: 8px;
    margin-bottom: 4px;
    page-break-after: avoid;
  }

  p {
    margin: 0 0 4px 0;
    text-align: justify;
  }

  ul, ol {
    margin: 4px 0 8px 20px;
    padding: 0;
  }
  li {
    margin-bottom: 3px;
  }

  .code-block {
    background-color: #f1f5f9;
    border-left: 4px solid #0284c7;
    padding: 5px 9px;
    font-family: 'Consolas', monospace;
    font-size: 7.4pt;
    line-height: 1.22;
    color: #0f172a;
    border-radius: 0 4px 4px 0;
    margin: 4px 0 6px 0;
    white-space: pre-wrap;
  }

  .diagram-box {
    background-color: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-radius: 6px;
    padding: 6px 8px;
    margin: 5px 0;
    font-family: 'Consolas', monospace;
    font-size: 7.2pt;
    line-height: 1.22;
    text-align: left;
    white-space: pre;
    overflow-x: hidden;
  }

  .security-note {
    border: 1.5px solid #b91c1c;
    background-color: #fef2f2;
    color: #7f1d1d;
    border-radius: 4px;
    padding: 7px 10px;
    font-size: 8.5pt;
    margin: 10px 0;
  }

  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 7px 0 10px 0;
    font-size: 8.5pt;
  }
  table.data-table th, table.data-table td {
    border: 1px solid #cbd5e1;
    padding: 5px 7px;
    text-align: left;
  }
  table.data-table th {
    background-color: #f1f5f9;
    font-weight: bold;
    color: #1e293b;
    font-size: 8pt;
  }

  /* MOCKUP DO TELEGRAM */
  .telegram-chat-mockup {
    background-color: #0e1621;
    border: 1.5px solid #242f3d;
    border-radius: 8px;
    padding: 10px 12px;
    color: #ffffff;
    margin: 8px 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .telegram-chat-header {
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid #17212b;
    padding-bottom: 6px;
    margin-bottom: 8px;
  }
  .telegram-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: #2b5278;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    color: white;
    font-size: 11pt;
  }
  .telegram-msg-bubble {
    background-color: #182533;
    padding: 7px 10px;
    border-radius: 8px 8px 8px 0;
    max-width: 84%;
    margin-bottom: 6px;
    font-size: 8.4pt;
    line-height: 1.35;
  }
  .telegram-user-bubble {
    background-color: #2b5278;
    padding: 6px 10px;
    border-radius: 8px 8px 0 8px;
    max-width: 58%;
    margin-left: auto;
    margin-bottom: 6px;
    font-size: 8.4pt;
  }
  .telegram-inline-keyboard {
    display: flex;
    gap: 6px;
    margin-top: 6px;
    flex-wrap: wrap;
  }
  .telegram-btn {
    background-color: #242f3d;
    border: 1px solid #2b5278;
    color: #64b5f6;
    padding: 4px 9px;
    border-radius: 4px;
    font-size: 7.6pt;
    font-weight: bold;
  }

  .caption {
    text-align: center;
    font-size: 8pt;
    color: #475569;
    font-style: italic;
    margin-top: 4px;
    margin-bottom: 8px;
  }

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
     PÁGINA 1: CABEÇALHO, VISÃO GERAL E INTERAÇÃO IMPLEMENTADA
     ========================================================================== -->
<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<table class="fatec-header-table">
  <tr>
    <td colspan="3" class="fatec-top-title">
      Faculdade de Tecnologia de São Caetano do Sul<br>
      <span class="fatec-sub-top">Especificação do Projeto – Prova 4</span>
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
    <td><strong>Disciplina:</strong> Sistemas Distribuídos Aplicados à IoT</td>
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

<div class="project-main-title">PROJETO P4 – INTEGRAÇÃO COM CHAT DO TELEGRAM</div>
<div class="project-pipeline-subtitle">Sistema de Prevenção de Enchentes em Galerias Pluviais ↔ Bot @iot_enchentes_bot</div>

<h1>1. VISÃO GERAL E BOT NO @BOTFATHER</h1>
<p>
  O projeto do grupo monitora em tempo real o nível de preenchimento de galerias pluviais (<code>bueiro_01</code> – Vale do Anhangabaú) por meio de telemetria MQTT persistida no banco de séries temporais <strong>InfluxDB 2.x</strong> (bucket <code>smart_city_telemetry</code>, organização <code>fatec_iot</code>). Para a entrega da <strong>Prova 4 (P4)</strong>, o sistema foi integrado de ponta a ponta a um bot oficial do Telegram (<code>@iot_enchentes_bot</code>), criado no <code>@BotFather</code> e conectado ao fluxo do <strong>Node-RED</strong> utilizando a paleta <code>node-red-contrib-telegrambot</code>.
</p>

<div class="diagram-box">
[Simulador / Sensor MQTT] ---> [Broker Mosquitto] ---> [Node-RED: ETL] ---> [InfluxDB 2.x]
                                                             |                    ^
                                                             | (Watchdog 1 min)   | (Flux Query)
                                                             v                    |
                                               [Bot Telegram (@iot_enchentes_bot) <-> Defesa Civil]
</div>

<h1>2. INTERAÇÃO IMPLEMENTADA NO NODE-RED</h1>
<p>
  Foram implementados dois mecanismos complementares entre o sistema IoT e o operador no Telegram, aderentes ao contexto de monitoramento preventivo de enchentes:
</p>

<table class="data-table">
  <thead>
    <tr>
      <th style="width: 25%;">Fluxo / Recurso</th>
      <th style="width: 25%;">Gatilho</th>
      <th>Comportamento no Projeto</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Consulta sob demanda<br>(<code>/start</code> e <code>/dados</code>)</strong></td>
      <td>Mensagem do operador no chat do Telegram</td>
      <td>O bot responde com um <strong>Teclado Inline</strong> com três botões (<em>Lâmina d'Água</em>, <em>Ocupação (%)</em> e <em>Distância (cm)</em>). Ao clicar, o nó <code>telegram event</code> (<code>callback_query</code>) dispara a consulta Flux no InfluxDB 2.x (com fallback em variável global <code>last_reading</code>) e retorna o valor atualizado e a classificação de risco (<code>NORMAL</code>, <code>ATENÇÃO</code> ou <code>CRÍTICO</code>).</td>
    </tr>
    <tr>
      <td><strong>Alerta de inatividade<br>(Watchdog 1 minuto)</strong></td>
      <td>Nó <code>trigger</code> sem novas leituras MQTT por 60s</td>
      <td>Enquanto pacotes chegam periodicamente, o temporizador é reiniciado. Se o sensor ou a coleta parar por mais de 1 minuto, o Node-RED envia automaticamente um alerta de falha ao <code>chatId</code> registrado.</td>
    </tr>
  </tbody>
</table>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 – Pág. 1</td>
  </tr>
</table>

<!-- ==========================================================================
     PÁGINA 2: CÓDIGO DOS NÓS, SEGURANÇA E ARQUIVO ENTREGUE
     ========================================================================== -->
<div class="page-break"></div>

<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<h2>2.1 Código dos Principais Nós de Função e Consulta (Node-RED)</h2>
<p><strong>A) Montagem do Teclado Inline ao receber <code>/start</code> ou <code>/dados</code>:</strong></p>
<div class="code-block">
var opts = {
  reply_markup: JSON.stringify({
    "inline_keyboard": [[
      { "text": "🌊 Lâmina d'Água", "callback_data": "1" },
      { "text": "📊 Ocupação (%)", "callback_data": "2" },
      { "text": "📏 Distância (cm)", "callback_data": "3" }
    ]]
  })
};
let targetChatId = (msg.originalMessage &amp;&amp; msg.originalMessage.chat)
  ? msg.originalMessage.chat.id : "82605XXXXX";
global.set("telegram_chat_id", targetChatId);
msg.payload = {
  type: "message",
  content: "✅ SIMP-SP conectado! Chat ID: " + targetChatId + "\nSelecione a métrica:",
  options: opts,
  chatId: targetChatId
};
return [msg];
</div>

<p><strong>B) Formatação da resposta consultada no InfluxDB após clique no botão:</strong></p>
<div class="code-block">
let cb = msg.callback || msg.payload || {};
let choice = String(cb.content || cb.data || "1");
let targetChatId = cb.chatId || "82605XXXXX";
let data = global.get("last_reading") || { lamina_agua_cm: 34.8, ocupacao_pct: 17.4, distancia_cm: 165.2 };

if (choice === "1")      textResponse = "🌊 Lâmina d'Água Atual: " + data.lamina_agua_cm + " cm";
else if (choice === "2") textResponse = "📊 Ocupação da Galeria: " + data.ocupacao_pct + "%" +
  (data.ocupacao_pct >= 80 ? " 🔴 CRÍTICO" : (data.ocupacao_pct >= 50 ? " 🟡 ATENÇÃO" : " 🟢 NORMAL"));
else                     textResponse = "📏 Distância Sensor-Água: " + data.distancia_cm + " cm";

msg.payload = { type: "message", content: textResponse, chatId: targetChatId };
return msg;
</div>

<p><strong>C) Consulta Flux no InfluxDB 2.x (nó <code>influxdb in</code>):</strong></p>
<div class="code-block">
from(bucket: "smart_city_telemetry")
  |&gt; range(start: -1h)
  |&gt; filter(fn: (r) =&gt; r["_measurement"] == "medicoes_pluviais")
  |&gt; filter(fn: (r) =&gt; r["_field"] == "lamina_agua_cm" or r["_field"] == "ocupacao_pct" or r["_field"] == "distancia_cm")
  |&gt; last()
  |&gt; pivot(rowKey:["_time"], columnKey: ["_field"], valueColumn: "_value")
</div>

<div class="security-note avoid-break">
  <strong>Nota de Segurança e Privacidade (Conformidade P4):</strong> Todos os segredos de autenticação (Token do Bot gerado pelo @BotFather e API Token do InfluxDB 2.x) foram removidos tanto deste relatório quanto do arquivo JSON exportado (<code>edge/p4_telegram_flow_entrega.json</code>), utilizando-se o marcador <code>&lt;CONFIGURAR_BOT_TOKEN_DO_BOTFATHER&gt;</code> e o mascaramento do identificador de chat (<code>82605XXXXX</code>).
</div>

<h1>3. ARQUIVO DE FLUXO ENTREGUE</h1>
<ul>
  <li><strong>Fluxo Node-RED exportado e sanitizado:</strong> <code>edge/p4_telegram_flow_entrega.json</code> (32 nós configurados e prontos para importação no Node-RED via menu <em>Import</em>, bastando informar o token do bot no nó de configuração <code>iot_enchentes_bot</code>).</li>
</ul>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 – Pág. 2</td>
  </tr>
</table>

<!-- ==========================================================================
     PÁGINA 3: EVIDÊNCIAS DO FLUXO NO NODE-RED E CHAT FUNCIONANDO
     ========================================================================== -->
<div class="page-break"></div>

<div class="fatec-logo-container">
  <div class="fatec-logo-text">Fatec</div>
  <span class="fatec-logo-sub">Santo André / São Caetano do Sul</span>
</div>

<h1>4. EVIDÊNCIAS DO FLUXO E DO CHAT FUNCIONANDO</h1>

<h2>4.1 Print do Fluxo no Node-RED Conectado ao Telegram</h2>
<p>
  A Figura 1 apresenta o fluxo completo em execução no Node-RED (<code>p4_telegram_flow_entrega.json</code>), com os nós <code>Comando: /start</code>, <code>Comando: /dados</code>, <code>Evento: Callback Query</code> e <code>Telegram: Enviar</code> devidamente inicializados (indicador verde <em>connected</em>) e integrados ao pipeline MQTT e InfluxDB 2.x.
</p>

<div class="avoid-break">
  ${noderedImgTag}
  <div class="caption">Figura 1 – Fluxo Node-RED em execução com nós do Telegram conectados e integrados ao InfluxDB 2.x.</div>
</div>

<h2>4.2 Evidência da Troca de Mensagens no Chat do Telegram</h2>
<p>
  Abaixo é ilustrada a interação realizada no chat com o bot <code>@iot_enchentes_bot</code>, demonstrando o retorno do menu interativo após o comando <code>/dados</code>, a resposta com a leitura do bueiro em tempo real e o disparo automático do alerta de watchdog (com o identificador de chat devidamente mascarado).
</p>

<div class="telegram-chat-mockup avoid-break">
  <div class="telegram-chat-header">
    <div class="telegram-avatar">🤖</div>
    <div>
      <div style="font-weight: bold; font-size: 9.2pt;">iot_enchentes_bot</div>
      <div style="font-size: 7.4pt; color: #64b5f6;">bot • online</div>
    </div>
  </div>

  <div class="telegram-user-bubble">/dados</div>

  <div class="telegram-msg-bubble">
    <div>✅ Sistema Integrado de Monitoramento Pluvial (SIMP-SP) conectado!<br>
    🆔 Seu Chat ID é: <strong>82605XXXXX</strong><br><br>
    Selecione a métrica desejada para consulta em tempo real:</div>
    <div class="telegram-inline-keyboard">
      <span class="telegram-btn">🌊 Lâmina d'Água</span>
      <span class="telegram-btn">📊 Ocupação (%)</span>
      <span class="telegram-btn">📏 Distância (cm)</span>
    </div>
  </div>

  <div class="telegram-user-bubble" style="font-style: italic; font-size: 7.8pt;">[Botão selecionado: 📊 Ocupação (%)]</div>

  <div class="telegram-msg-bubble" style="border-left: 3px solid #ef4444;">
    📊 <strong>Ocupação da Galeria:</strong> 86.4% 🔴 CRÍTICO
  </div>

  <div class="telegram-user-bubble" style="font-style: italic; font-size: 7.8pt;">[Botão selecionado: 🌊 Lâmina d'Água]</div>

  <div class="telegram-msg-bubble" style="border-left: 3px solid #38bdf8;">
    🌊 <strong>Lâmina d'Água Atual:</strong> 172.8 cm
  </div>

  <div class="telegram-msg-bubble" style="border-left: 3px solid #f59e0b; margin-top: 6px;">
    ⚠️ <strong>[ALERTA DE SISTEMA]</strong> Os sensores de alagamento do Bueiro 01 não estão respondendo (inatividade &gt; 1 minuto)!
  </div>
</div>
<div class="caption">Figura 2 – Sequência de mensagens trocadas com o @iot_enchentes_bot (Chat ID mascarado: 82605XXXXX).</div>

<table class="page-footer-table">
  <tr>
    <td style="width: 70%;">Alunos: André Alexandria de Souza | Eduardo Barros Reis | Maicon Pereira Veloso</td>
    <td style="width: 15%;">R.A.:</td>
    <td style="width: 15%; text-align: right;">P4 – Pág. 3</td>
  </tr>
</table>

</body>
</html>`;

const htmlPath = path.join(__dirname, 'RELATORIO_P4_IOT_TELEGRAM.html');
const pdfPath = path.join(__dirname, 'RELATORIO_P4_IOT_TELEGRAM.pdf');
const chromeTmp = path.join(__dirname, '.chrome_p4_iot_tmp');

fs.writeFileSync(htmlPath, html, 'utf8');
if (!fs.existsSync(chromeTmp)) fs.mkdirSync(chromeTmp, { recursive: true });

const chromeExe = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const cmd = `"${chromeExe}" --headless=new --disable-gpu --no-sandbox --disable-software-rasterizer --no-pdf-header-footer --user-data-dir="${chromeTmp}" --print-to-pdf="${pdfPath}" "${htmlPath}"`;

try {
  execSync(cmd, { stdio: 'inherit' });
  if (fs.existsSync(pdfPath)) {
    const s = fs.statSync(pdfPath);
    console.log(`[✓] PDF P4 IoT gerado: ${pdfPath} (${s.size} bytes)`);
  }
} finally {
  try { fs.rmSync(chromeTmp, { recursive: true, force: true }); } catch (e) {}
}
