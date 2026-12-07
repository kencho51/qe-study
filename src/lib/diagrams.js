/** Inline SVG / flowchart snippets. */
export function renderDiagram(name) {
  const map = {
    layers: layersSvg,
    mux: muxSvg,
    httpTimeline: httpSvg,
    httpPersistent: httpPersistentSvg,
    tcpReliable: tcpSvg,
    tcpHandshake: handshakeSvg,
    renoFlow: renoSvg,
    forwardRoute: forwardSvg,
    natFlow: natSvg,
    wifiAccess: wifiSvg,
    bayesFlow: bayesSvg,
    margin: marginSvg,
    kernelMap: kernelSvg,
    adaboost: adaSvg,
    emLoop: emSvg,
    mlp: mlpSvg,
    cnnStack: cnnSvg,
    diagFlow: diagSvg,
    delayPipe: delaySvg,
    backprop: backpropSvg,
    examPick: examSvg,
  };
  const fn = map[name];
  if (!fn) return `<div class="diagram-card muted">Unknown diagram: ${name}</div>`;
  return `<div class="diagram-card">${fn()}</div>`;
}

function wrap(title, inner, h = 220) {
  return `<div class="diagram"><div class="diagram-title">${title}</div><svg viewBox="0 0 640 ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg></div>`;
}

function box(x, y, w, h, label, fill = '#e8eef7') {
  const lines = String(label).split('\\n');
  const texts = lines
    .map((t, i) => {
      const dy = (i - (lines.length - 1) / 2) * 14;
      return `<text x="${x + w / 2}" y="${y + h / 2 + 4 + dy}" text-anchor="middle" font-size="12" fill="#1b2b40">${t}</text>`;
    })
    .join('');
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="#2c4a6e"/>${texts}`;
}

function arrow(x1, y1, x2, y2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2c4a6e" stroke-width="2" marker-end="url(#arrowHead)"/>`;
}

function defs() {
  return `<defs><marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2c4a6e"/></marker></defs>`;
}

function layersSvg() {
  return wrap('Internet protocol stack (top-down)', `${defs()}
    ${box(200, 10, 240, 32, 'Application', '#d9ecff')}
    ${box(200, 50, 240, 32, 'Transport (TCP/UDP)', '#cfe3fb')}
    ${box(200, 90, 240, 32, 'Network (IP)', '#c0d8f5')}
    ${box(200, 130, 240, 32, 'Link', '#b1cef0')}
    ${box(200, 170, 240, 32, 'Physical', '#a3c4ea')}`);
}

function delaySvg() {
  return wrap('Packet delay along one hop', `${defs()}
    ${box(20, 80, 100, 50, 'Arrive', '#e8eef7')}
    ${arrow(130, 105, 160, 105)}
    ${box(160, 80, 90, 50, 'Proc', '#d9ecff')}
    ${arrow(260, 105, 290, 105)}
    ${box(290, 80, 90, 50, 'Queue', '#ffe8cc')}
    ${arrow(390, 105, 420, 105)}
    ${box(420, 80, 90, 50, 'Tx L/R', '#cfe3fb')}
    ${arrow(520, 105, 550, 105)}
    ${box(550, 80, 70, 50, 'Prop', '#d9f5e5')}
    <text x="320" y="190" text-anchor="middle" font-size="12" fill="#5a6a7a">d_nodal ≈ d_proc + d_queue + d_trans + d_prop</text>`);
}

function muxSvg() {
  return wrap('Statistical multiplexing on a shared link', `${defs()}
    ${box(40, 30, 100, 36, 'User 1')}
    ${box(40, 80, 100, 36, 'User 2')}
    ${box(40, 130, 100, 36, 'User N')}
    ${arrow(150, 48, 250, 100)}
    ${arrow(150, 98, 250, 110)}
    ${arrow(150, 148, 250, 120)}
    ${box(250, 85, 130, 50, 'Router queue', '#ffe8cc')}
    ${arrow(390, 110, 470, 110)}
    ${box(470, 85, 130, 50, 'Link rate R', '#d9f5e5')}
    <text x="320" y="200" text-anchor="middle" font-size="12" fill="#5a6a7a">Queue grows when aggregate active rate &gt; R</text>`);
}

function httpSvg() {
  return wrap('Non-persistent object fetch (RTT view)', `${defs()}
    <text x="40" y="40" font-size="13" fill="#1b2b40">Client</text>
    <text x="480" y="40" font-size="13" fill="#1b2b40">Server</text>
    <line x1="80" y1="50" x2="80" y2="200" stroke="#aaa"/>
    <line x1="520" y1="50" x2="520" y2="200" stroke="#aaa"/>
    <path d="M80 70 H520" stroke="#2c4a6e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="65" text-anchor="middle" font-size="11">SYN</text>
    <path d="M520 95 H80" stroke="#2c4a6e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="90" text-anchor="middle" font-size="11">SYN-ACK</text>
    <path d="M80 120 H520" stroke="#2c4a6e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="115" text-anchor="middle" font-size="11">ACK + HTTP GET</text>
    <path d="M520 155 H80" stroke="#2f6f4e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="150" text-anchor="middle" font-size="11">HTTP response / object</text>
    <text x="300" y="195" text-anchor="middle" font-size="12" fill="#5a6a7a">≈ 2 RTT (+ transmission) per object if non-persistent</text>`, 220);
}

function httpPersistentSvg() {
  return wrap('Persistent: reuse connection for later objects', `${defs()}
    ${box(40, 40, 160, 50, 'TCP setup once', '#ffe8cc')}
    ${arrow(210, 65, 260, 65)}
    ${box(260, 40, 140, 50, 'GET HTML', '#cfe3fb')}
    ${arrow(410, 65, 460, 65)}
    ${box(460, 40, 140, 50, 'GET obj…', '#d9f5e5')}
    <text x="320" y="140" text-anchor="middle" font-size="12" fill="#5a6a7a">Later objects skip new handshakes</text>
    <text x="320" y="165" text-anchor="middle" font-size="12" fill="#5a6a7a">Parallel connections overlap remaining RTTs</text>`);
}

function tcpSvg() {
  return wrap('TCP reliability toolkit', `${defs()}
    ${box(30, 40, 130, 50, 'Seq numbers', '#e8eef7')}
    ${box(180, 40, 130, 50, 'ACKs', '#e8eef7')}
    ${box(330, 40, 130, 50, 'Checksum', '#e8eef7')}
    ${box(480, 40, 130, 50, 'Timers / RTX', '#e8eef7')}
    ${box(180, 130, 280, 50, 'Reliable byte stream over IP', '#d9f5e5')}
    ${arrow(95, 95, 250, 130)}
    ${arrow(245, 95, 300, 130)}
    ${arrow(395, 95, 340, 130)}
    ${arrow(545, 95, 400, 130)}`);
}

function handshakeSvg() {
  return wrap('TCP three-way handshake', `${defs()}
    <text x="80" y="40" font-size="13">Client</text>
    <text x="520" y="40" font-size="13">Server</text>
    <line x1="100" y1="50" x2="100" y2="190" stroke="#aaa"/>
    <line x1="500" y1="50" x2="500" y2="190" stroke="#aaa"/>
    <path d="M100 70 H500" stroke="#2c4a6e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="65" text-anchor="middle" font-size="12">SYN</text>
    <path d="M500 110 H100" stroke="#2c4a6e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="105" text-anchor="middle" font-size="12">SYN+ACK</text>
    <path d="M100 150 H500" stroke="#2c4a6e" fill="none" marker-end="url(#arrowHead)"/>
    <text x="300" y="145" text-anchor="middle" font-size="12">ACK</text>`);
}

function renoSvg() {
  return wrap('TCP Reno control flow', `${defs()}
    ${box(40, 80, 120, 44, 'Slow start', '#d9ecff')}
    ${arrow(170, 102, 230, 102)}
    ${box(230, 80, 150, 44, 'Cong. avoid.', '#cfe3fb')}
    ${arrow(390, 102, 450, 70)}
    ${arrow(390, 102, 450, 140)}
    ${box(450, 40, 150, 44, 'Fast recovery', '#ffe8cc')}
    ${box(450, 130, 150, 44, 'Timeout → SS', '#ffd0d0')}
    <text x="300" y="200" text-anchor="middle" font-size="12" fill="#5a6a7a">Triple-dup ACK vs timeout decide the branch</text>`);
}

function forwardSvg() {
  return wrap('Routing vs forwarding', `${defs()}
    ${box(40, 60, 200, 60, 'Routing protocols\\ncompute tables', '#e8eef7')}
    ${arrow(250, 90, 320, 90)}
    ${box(320, 60, 140, 60, 'Forwarding\\ntable', '#ffe8cc')}
    ${arrow(470, 90, 530, 90)}
    ${box(530, 60, 90, 60, 'Send on\\nout-link', '#d9f5e5')}
    <text x="140" y="170" text-anchor="middle" font-size="12" fill="#5a6a7a">control plane</text>
    <text x="500" y="170" text-anchor="middle" font-size="12" fill="#5a6a7a">data plane action</text>`);
}

function natSvg() {
  return wrap('NAT translation idea', `${defs()}
    ${box(30, 70, 140, 50, 'Private host\\n10.0.0.5:4000', '#e8eef7')}
    ${arrow(180, 95, 230, 95)}
    ${box(230, 60, 180, 70, 'NAT table\\nrewrite src', '#ffe8cc')}
    ${arrow(420, 95, 470, 95)}
    ${box(470, 70, 140, 50, 'Public\\nIP:port', '#d9f5e5')}
    <text x="320" y="180" text-anchor="middle" font-size="12" fill="#5a6a7a">Return packets match the table and map back</text>`);
}

function wifiSvg() {
  return wrap('Wi‑Fi access idea (CSMA/CA)', `${defs()}
    ${box(60, 70, 140, 50, 'Sense channel', '#e8eef7')}
    ${arrow(210, 95, 270, 95)}
    ${box(270, 70, 160, 50, 'Avoid collision', '#ffe8cc')}
    ${arrow(440, 95, 500, 95)}
    ${box(500, 70, 110, 50, 'ACK', '#d9f5e5')}
    <text x="320" y="170" text-anchor="middle" font-size="12" fill="#5a6a7a">Optional RTS/CTS for hidden terminals</text>`);
}

function bayesSvg() {
  return wrap('Bayes classification flow', `${defs()}
    ${box(40, 80, 100, 44, 'Prior P(C)', '#e8eef7')}
    ${box(160, 80, 140, 44, 'Likelihood P(x|C)', '#e8eef7')}
    ${arrow(310, 102, 360, 102)}
    ${box(360, 80, 140, 44, 'Posterior P(C|x)', '#cfe3fb')}
    ${arrow(510, 102, 560, 102)}
    ${box(560, 80, 60, 44, 'argmax', '#d9f5e5')}`);
}

function marginSvg() {
  return wrap('Max-margin intuition', `
    <line x1="80" y1="180" x2="280" y2="40" stroke="#2c4a6e" stroke-width="3"/>
    <line x1="110" y1="190" x2="310" y2="50" stroke="#88a" stroke-dasharray="6 4"/>
    <line x1="50" y1="170" x2="250" y2="30" stroke="#88a" stroke-dasharray="6 4"/>
    <circle cx="120" cy="80" r="6" fill="#2a7"/>
    <circle cx="150" cy="120" r="6" fill="#2a7"/>
    <circle cx="240" cy="150" r="6" fill="#c33"/>
    <circle cx="280" cy="110" r="6" fill="#c33"/>
    <text x="400" y="100" font-size="13" fill="#1b2b40">Wider margin → more robust separator</text>
    <text x="400" y="125" font-size="12" fill="#5a6a7a">Soft margin allows a few violations</text>`);
}

function kernelSvg() {
  return wrap('Kernel map sketch', `${defs()}
    ${box(60, 70, 180, 70, 'Input space\\n(not linearly separable)', '#ffe8cc')}
    ${arrow(260, 105, 330, 105)}
    ${box(330, 70, 220, 70, 'Feature space via k(x,x′)\\n(linear separator possible)', '#d9f5e5')}`);
}

function adaSvg() {
  return wrap('AdaBoost idea', `${defs()}
    ${box(40, 80, 120, 50, 'Weak learner', '#e8eef7')}
    ${arrow(170, 105, 220, 105)}
    ${box(220, 80, 160, 50, 'Upweight errors', '#ffe8cc')}
    ${arrow(390, 105, 440, 105)}
    ${box(440, 80, 160, 50, 'Strong vote', '#d9f5e5')}`);
}

function emSvg() {
  return wrap('EM / k-means style loop', `${defs()}
    ${box(80, 80, 160, 50, 'E / Assign', '#e8eef7')}
    ${arrow(250, 105, 310, 105)}
    ${box(310, 80, 160, 50, 'M / Update', '#cfe3fb')}
    <path d="M390 140 C390 180 160 180 160 140" fill="none" stroke="#2c4a6e" stroke-width="2" marker-end="url(#arrowHead)"/>
    <text x="270" y="200" text-anchor="middle" font-size="12" fill="#5a6a7a">Repeat until stable</text>`);
}

function mlpSvg() {
  return wrap('MLP sketch', `${defs()}
    ${box(40, 40, 90, 140, 'Input x', '#e8eef7')}
    ${box(180, 40, 110, 140, 'Hidden\\nReLU…', '#cfe3fb')}
    ${box(340, 40, 110, 140, 'Hidden', '#cfe3fb')}
    ${box(500, 60, 110, 100, 'Softmax\\np(y|x)', '#d9f5e5')}
    ${arrow(140, 110, 175, 110)}
    ${arrow(300, 110, 335, 110)}
    ${arrow(460, 110, 495, 110)}`);
}

function backpropSvg() {
  return wrap('Forward loss, backward gradients', `${defs()}
    ${box(40, 90, 120, 40, 'Forward', '#cfe3fb')}
    ${arrow(170, 110, 230, 110)}
    ${box(230, 90, 120, 40, 'Loss', '#ffe8cc')}
    ${arrow(360, 110, 420, 110)}
    ${box(420, 90, 160, 40, 'Backprop grads', '#d9f5e5')}
    <text x="320" y="170" text-anchor="middle" font-size="12" fill="#5a6a7a">Chain rule through each layer</text>`);
}

function cnnSvg() {
  return wrap('CNN stack for QE answers', `${defs()}
    ${box(20, 80, 70, 50, 'Input', '#e8eef7')}
    ${box(110, 70, 80, 70, 'Conv+ReLU', '#cfe3fb')}
    ${box(210, 85, 70, 40, 'Pool', '#b1cef0')}
    ${box(300, 70, 80, 70, 'Conv+ReLU', '#cfe3fb')}
    ${box(400, 85, 70, 40, 'Pool', '#b1cef0')}
    ${box(490, 70, 60, 70, 'Flat', '#ffe8cc')}
    ${box(570, 70, 55, 70, 'FC+\\nsoft', '#d9f5e5')}
    ${arrow(95, 105, 108, 105)}
    ${arrow(195, 105, 208, 105)}
    ${arrow(285, 105, 298, 105)}
    ${arrow(385, 105, 398, 105)}
    ${arrow(475, 105, 488, 105)}
    ${arrow(555, 105, 568, 105)}
    <text x="320" y="190" text-anchor="middle" font-size="12" fill="#5a6a7a">Always tabulate sizes + receptive field</text>`);
}

function diagSvg() {
  return wrap('Training diagnosis flow', `${defs()}
    ${box(20, 80, 120, 50, 'Read curves', '#e8eef7')}
    ${arrow(150, 105, 190, 50)}
    ${arrow(150, 105, 190, 105)}
    ${arrow(150, 105, 190, 165)}
    ${box(190, 25, 150, 45, 'Overfit → regularise', '#ffd0d0')}
    ${box(190, 85, 170, 45, 'Underfit → capacity/train', '#ffe8cc')}
    ${box(190, 145, 200, 45, 'Mismatch → data/aug', '#cfe3fb')}
    ${box(430, 80, 180, 50, 'Re-evaluate on val', '#d9f5e5')}`);
}

function examSvg() {
  return wrap('Exam strategy snapshot', `${defs()}
    ${box(40, 60, 160, 70, 'Read 4 stems\\npick 2', '#e8eef7')}
    ${arrow(210, 95, 260, 95)}
    ${box(260, 60, 160, 70, 'CSN 5222\\n~55 min', '#cfe3fb')}
    ${arrow(430, 95, 480, 95)}
    ${box(480, 60, 140, 70, 'MNC 5489\\n~55 min', '#d9f5e5')}
    <text x="320" y="180" text-anchor="middle" font-size="12" fill="#5a6a7a">Pass line 54.5/100 · closed book · LT-5 14:00</text>`);
}
