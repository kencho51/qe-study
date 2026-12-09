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
    storeForward: storeForwardSvg,
    delayTimeline: delayTimelineSvg,
    dijkstraStep: dijkstraSvg,
    subnetBits: subnetBitsSvg,
    slottedAloha: slottedAlohaSvg,
    gbnVsSr: gbnVsSrSvg,
    dnsIterative: dnsSvg,
    circuitPacket: circuitPacketSvg,
    imageToClassFlow: imageToClassFlowSvg,
    reluBeforeAfter: reluBeforeAfterSvg,
    maxpoolWindow: maxpoolWindowSvg,
    delayFourParts: delayFourPartsSvg,
    spatialSizeCalc: spatialSizeCalcSvg,
    receptiveFieldGrow: receptiveFieldGrowSvg,
    featureMapChannels: featureMapChannelsSvg,
    maxpoolDownsample: maxpoolDownsampleSvg,
    flattenProduct: flattenProductSvg,
    softmaxArgmax: softmaxArgmaxSvg,
    timeoutInterval: timeoutIntervalSvg,
    trainValCurves: trainValCurvesSvg,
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
  return wrap('NAT translation flow (out then back)', `${defs()}
    ${box(20, 30, 150, 44, 'Host 10.0.0.7:4500', '#e8eef7')}
    ${arrow(175, 52, 220, 52)}
    ${box(220, 20, 200, 64, 'NAT: src→198.51.100.9:61000\nstore table row', '#ffe8cc')}
    ${arrow(425, 52, 470, 52)}
    ${box(470, 30, 150, 44, 'Server 93.1.1.1:80', '#d9f5e5')}
    ${arrow(545, 90, 545, 120)}
    ${arrow(545, 130, 320, 150)}
    ${box(200, 140, 240, 50, 'Reply: dest 198.51.100.9:61000\n→ map back to 10.0.0.7:4500', '#cfe3fb')}
    <text x="320" y="220" text-anchor="middle" font-size="12" fill="#5a6a7a">Outbound rewrites source; inbound uses the table to restore the private dest</text>`, 240);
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
    ${box(552, 80, 80, 44, 'pick largest', '#d9f5e5')}`);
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

function storeForwardSvg() {
  return wrap('Store-and-forward: 3 packets across 2 links (pipelining)', `${defs()}
    <text x="40" y="28" font-size="12" fill="#1b2b40">Host A</text>
    <text x="300" y="28" font-size="12" fill="#1b2b40">Switch</text>
    <text x="540" y="28" font-size="12" fill="#1b2b40">Host B</text>
    <line x1="70" y1="40" x2="70" y2="210" stroke="#bbb"/>
    <line x1="320" y1="40" x2="320" y2="210" stroke="#bbb"/>
    <line x1="560" y1="40" x2="560" y2="210" stroke="#bbb"/>
    <rect x="80" y="50" width="220" height="18" fill="#4a90d9" opacity="0.85"/><text x="190" y="63" text-anchor="middle" font-size="11" fill="#fff">P1 on link1</text>
    <rect x="80" y="78" width="220" height="18" fill="#5cb85c" opacity="0.85"/><text x="190" y="91" text-anchor="middle" font-size="11" fill="#fff">P2 on link1</text>
    <rect x="80" y="106" width="220" height="18" fill="#f0ad4e" opacity="0.9"/><text x="190" y="119" text-anchor="middle" font-size="11" fill="#1b2b40">P3 on link1</text>
    <rect x="330" y="78" width="210" height="18" fill="#4a90d9" opacity="0.85"/><text x="435" y="91" text-anchor="middle" font-size="11" fill="#fff">P1 on link2</text>
    <rect x="330" y="106" width="210" height="18" fill="#5cb85c" opacity="0.85"/><text x="435" y="119" text-anchor="middle" font-size="11" fill="#fff">P2 on link2</text>
    <rect x="330" y="134" width="210" height="18" fill="#f0ad4e" opacity="0.9"/><text x="435" y="147" text-anchor="middle" font-size="11" fill="#1b2b40">P3 on link2</text>
    <text x="320" y="190" text-anchor="middle" font-size="12" fill="#5a6a7a">Last bit of last packet arrives after (N + P − 1)·(L/R)</text>
    <text x="320" y="210" text-anchor="middle" font-size="12" fill="#5a6a7a">Here N=2 links, P=3 packets → 4·(L/R)</text>`, 230);
}

function delayTimelineSvg() {
  return wrap('End-to-end delay timeline (one packet, two hops)', `${defs()}
    <text x="20" y="36" font-size="12">Sender</text>
    <text x="250" y="36" font-size="12">Router</text>
    <text x="480" y="36" font-size="12">Receiver</text>
    <line x1="40" y1="50" x2="40" y2="200" stroke="#bbb"/>
    <line x1="270" y1="50" x2="270" y2="200" stroke="#bbb"/>
    <line x1="500" y1="50" x2="500" y2="200" stroke="#bbb"/>
    <rect x="50" y="60" width="100" height="22" fill="#5cb85c"/><text x="100" y="75" text-anchor="middle" font-size="11" fill="#fff">tx L/R1</text>
    <rect x="150" y="60" width="70" height="22" fill="#6f7c91"/><text x="185" y="75" text-anchor="middle" font-size="11" fill="#fff">prop</text>
    <rect x="280" y="100" width="40" height="22" fill="#9ec5e8"/><text x="300" y="115" text-anchor="middle" font-size="10">proc</text>
    <rect x="325" y="100" width="55" height="22" fill="#f0ad4e"/><text x="352" y="115" text-anchor="middle" font-size="10">queue</text>
    <rect x="385" y="100" width="100" height="22" fill="#5cb85c"/><text x="435" y="115" text-anchor="middle" font-size="11" fill="#fff">tx L/R2</text>
    <rect x="485" y="140" width="70" height="22" fill="#6f7c91"/><text x="520" y="155" text-anchor="middle" font-size="11" fill="#fff">prop</text>
    <text x="270" y="195" text-anchor="middle" font-size="12" fill="#5a6a7a">Store-and-forward: hop2 tx starts only after whole packet arrived</text>`, 220);
}

function dijkstraSvg() {
  return wrap('Dijkstra idea: grow the finished set from the source', `${defs()}
    ${box(40, 30, 70, 40, 'u', '#d9f5e5')}
    ${box(200, 20, 70, 40, 'v', '#cfe3fb')}
    ${box(200, 100, 70, 40, 'w', '#ffe8cc')}
    ${box(380, 60, 70, 40, 'x', '#e8eef7')}
    <text x="155" y="35" font-size="12">2</text>
    <text x="155" y="105" font-size="12">5</text>
    <text x="310" y="55" font-size="12">3</text>
    <text x="310" y="115" font-size="12">1</text>
    <line x1="110" y1="50" x2="200" y2="40" stroke="#2c4a6e" stroke-width="2"/>
    <line x1="110" y1="50" x2="200" y2="120" stroke="#2c4a6e" stroke-width="2"/>
    <line x1="270" y1="40" x2="380" y2="70" stroke="#2c4a6e" stroke-width="2"/>
    <line x1="270" y1="120" x2="380" y2="90" stroke="#2c4a6e" stroke-width="2"/>
    <text x="40" y="160" font-size="12" fill="#2f6f4e">Finished N′ starts as {u}</text>
    <text x="40" y="180" font-size="12" fill="#5a6a7a">Always add unfinished node with smallest D(·), then update neighbours</text>
    <text x="40" y="200" font-size="12" fill="#5a6a7a">D(v)=min(D(v), D(w)+c(w,v)) after adding w</text>`, 220);
}

function subnetBitsSvg() {
  const bits = [];
  for (let i = 0; i < 32; i++) {
    const fill = i < 26 ? '#4a90d9' : '#f0ad4e';
    bits.push(`<rect x="${40 + i * 17}" y="55" width="15" height="36" fill="${fill}" stroke="#1b2b40"/>`);
  }
  return wrap('IPv4 /26 bit map (network vs host bits)', `${defs()}
    <text x="40" y="40" font-size="13" fill="#1b2b40">32 bits total</text>
    ${bits.join('')}
    <text x="40" y="120" font-size="12" fill="#4a90d9">First 26 bits = network / prefix (blue)</text>
    <text x="40" y="140" font-size="12" fill="#b36b00">Last 6 bits = host field (orange)</text>
    <text x="40" y="170" font-size="12" fill="#5a6a7a">2^6 = 64 addresses in the block · usable hosts = 64 − 2 = 62</text>
    <text x="40" y="195" font-size="12" fill="#5a6a7a">Example block starts: .0 / .64 / .128 / .192 inside a /24</text>`, 220);
}

function slottedAlohaSvg() {
  return wrap('Slotted ALOHA: one success needs exactly one transmitter', `${defs()}
    ${box(30, 40, 120, 40, 'Slot t', '#e8eef7')}
    ${box(30, 100, 120, 40, 'Slot t+1', '#e8eef7')}
    ${box(30, 160, 120, 40, 'Slot t+2', '#e8eef7')}
    ${box(200, 40, 180, 40, '2 stations send → collision', '#ffd0d0')}
    ${box(200, 100, 180, 40, 'Exactly 1 sends → SUCCESS', '#d9f5e5')}
    ${box(200, 160, 180, 40, '0 send → idle', '#cfe3fb')}
    <text x="420" y="90" font-size="12" fill="#5a6a7a">P(success one node)</text>
    <text x="420" y="110" font-size="12" fill="#1b2b40">= p(1−p)^{N−1}</text>
    <text x="420" y="150" font-size="12" fill="#5a6a7a">Max efficiency ≈ 1/e</text>
    <text x="420" y="170" font-size="12" fill="#1b2b40">≈ 0.37</text>`, 230);
}

function gbnVsSrSvg() {
  return wrap('GBN vs Selective Repeat after packet 2 is lost', `${defs()}
    <text x="40" y="36" font-size="13" fill="#1b2b40">Go-Back-N</text>
    <text x="360" y="36" font-size="13" fill="#1b2b40">Selective Repeat</text>
    ${box(30, 50, 250, 50, 'Resend 2,3,4… from loss', '#ffd0d0')}
    ${box(30, 120, 250, 50, 'Receiver window = 1\n(discard out-of-order)', '#ffe8cc')}
    ${box(350, 50, 250, 50, 'Resend only missing 2', '#d9f5e5')}
    ${box(350, 120, 250, 50, 'Receiver buffers\nout-of-order ACKs', '#cfe3fb')}
    <text x="320" y="210" text-anchor="middle" font-size="12" fill="#5a6a7a">Both use a send window; they differ on what is retransmitted and buffered</text>`, 230);
}

function dnsSvg() {
  return wrap('Iterative DNS timing sketch', `${defs()}
    ${box(20, 80, 100, 44, 'Client', '#e8eef7')}
    ${box(150, 80, 110, 44, 'Local DNS', '#cfe3fb')}
    ${box(300, 30, 90, 40, 'Root', '#ffe8cc')}
    ${box(300, 90, 90, 40, 'TLD', '#ffe8cc')}
    ${box(300, 150, 90, 40, 'Auth', '#d9f5e5')}
    ${arrow(125, 102, 148, 102)}
    ${arrow(265, 95, 298, 50)}
    ${arrow(265, 102, 298, 110)}
    ${arrow(265, 110, 298, 165)}
    <text x="470" y="100" font-size="12" fill="#5a6a7a">Sum the RTTs on</text>
    <text x="470" y="120" font-size="12" fill="#5a6a7a">each query leg</text>
    <text x="470" y="150" font-size="12" fill="#5a6a7a">Caching removes</text>
    <text x="470" y="170" font-size="12" fill="#5a6a7a">some legs</text>`, 220);
}

function circuitPacketSvg() {
  return wrap('Circuit reserve vs packet share', `${defs()}
    ${box(40, 40, 240, 70, 'Circuit: reserved slice\neven while idle', '#ffe8cc')}
    ${box(360, 40, 240, 70, 'Packet: send when active\nqueues if overload', '#cfe3fb')}
    <text x="320" y="150" text-anchor="middle" font-size="12" fill="#5a6a7a">Bursty users → packet switching can admit more users for same peak R</text>
    <text x="320" y="175" text-anchor="middle" font-size="12" fill="#5a6a7a">Cost: variable delay and possible loss when too many are active</text>`, 200);
}


function imageToClassFlowSvg() {
  return wrap('Photo numbers → class guess (follow left to right)', `${defs()}
    ${box(10, 70, 70, 55, 'Photo\\nRGB grid', '#e8eef7')}
    ${arrow(85, 97, 98, 97)}
    ${box(100, 55, 78, 85, 'Conv filter\\n+ ReLU', '#cfe3fb')}
    ${arrow(183, 97, 196, 97)}
    ${box(198, 70, 62, 55, 'MaxPool\\nshrink', '#b1cef0')}
    ${arrow(265, 97, 278, 97)}
    ${box(280, 70, 58, 55, 'Flatten\\nto list', '#ffe8cc')}
    ${arrow(343, 97, 356, 97)}
    ${box(358, 55, 70, 85, 'Dense\\nscores', '#f5e6c8')}
    ${arrow(433, 97, 446, 97)}
    ${box(448, 55, 78, 85, 'Softmax\\nshares', '#d9f5e5')}
    ${arrow(531, 97, 544, 97)}
    ${box(546, 70, 84, 55, 'Pick largest\\n= class', '#c8f0d8')}
    <text x="320" y="175" text-anchor="middle" font-size="12" fill="#5a6a7a">Everyday story: scan patches → keep strong signals → mix into 3 scores → turn into shares → choose the tallest share</text>
    <text x="320" y="198" text-anchor="middle" font-size="12" fill="#5a6a7a">Exam words: convolution, ReLU, MaxPool, flatten, dense/logits, softmax, predicted class (argmax)</text>`, 220);
}

function reluBeforeAfterSvg() {
  return wrap('ReLU: negatives become 0, positives stay', `${defs()}
    <text x="120" y="36" text-anchor="middle" font-size="13" fill="#1b2b40">Before ReLU</text>
    <text x="420" y="36" text-anchor="middle" font-size="13" fill="#1b2b40">After ReLU</text>
    ${box(40, 50, 160, 40, '-2.5   0.0   3.1', '#ffd0d0')}
    ${arrow(220, 70, 280, 70)}
    ${box(300, 50, 160, 40, '0.0   0.0   3.1', '#d9f5e5')}
    <text x="320" y="130" text-anchor="middle" font-size="12" fill="#5a6a7a">Rule you can say out loud: if number &lt; 0 → write 0; if number ≥ 0 → keep it</text>
    <text x="320" y="155" text-anchor="middle" font-size="12" fill="#5a6a7a">Exam word: ReLU activation (Rectified Linear Unit)</text>`, 180);
}

function maxpoolWindowSvg() {
  return wrap('MaxPool 2×2: keep only the largest number', `${defs()}
    <text x="150" y="34" text-anchor="middle" font-size="13" fill="#1b2b40">One 2×2 window</text>
    <rect x="90" y="50" width="50" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="115" y="75" text-anchor="middle" font-size="14">1</text>
    <rect x="140" y="50" width="50" height="40" fill="#9ec5ef" stroke="#2c4a6e"/><text x="165" y="75" text-anchor="middle" font-size="14">6</text>
    <rect x="90" y="90" width="50" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="115" y="115" text-anchor="middle" font-size="14">3</text>
    <rect x="140" y="90" width="50" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="165" y="115" text-anchor="middle" font-size="14">2</text>
    ${arrow(210, 95, 280, 95)}
    ${box(290, 70, 120, 50, 'Output = 6', '#d9f5e5')}
    <text x="320" y="160" text-anchor="middle" font-size="12" fill="#5a6a7a">If the whole map is 4×4 and windows do not overlap, you get a 2×2 result</text>
    <text x="320" y="185" text-anchor="middle" font-size="12" fill="#5a6a7a">Exam word: MaxPool / max pooling (often 2×2, stride 2)</text>`, 210);
}

function delayFourPartsSvg() {
  return wrap('Four delay pieces on one hop (add them)', `${defs()}
    ${box(20, 60, 130, 70, 'Processing\\nlook at header', '#e8eef7')}
    ${arrow(155, 95, 175, 95)}
    ${box(180, 60, 120, 70, 'Queuing\\nwait in line', '#ffe8cc')}
    ${arrow(305, 95, 325, 95)}
    ${box(330, 60, 130, 70, 'Transmission\\nL / R', '#cfe3fb')}
    ${arrow(465, 95, 485, 95)}
    ${box(490, 60, 130, 70, 'Propagation\\nd / s', '#d9f5e5')}
    <text x="320" y="170" text-anchor="middle" font-size="12" fill="#5a6a7a">Nodal delay ≈ processing + queuing + transmission + propagation</text>
    <text x="320" y="195" text-anchor="middle" font-size="12" fill="#5a6a7a">Transmission = push time onto the wire. Propagation = travel time across distance.</text>`, 220);
}

function spatialSizeCalcSvg() {
  return wrap('Valid convolution: how spatial size shrinks', `${defs()}
    <text x="40" y="36" font-size="13" fill="#1b2b40">Input grid (example 8 wide)</text>
    <rect x="40" y="50" width="320" height="40" fill="#e8eef7" stroke="#2c4a6e"/>
    <text x="200" y="75" text-anchor="middle" font-size="12" fill="#1b2b40">8 cells</text>
    <rect x="40" y="50" width="120" height="40" fill="#9ec5ef" opacity="0.55" stroke="#2c4a6e"/>
    <text x="100" y="115" text-anchor="middle" font-size="12" fill="#1b2b40">5×5 filter covers 5 cells</text>
    ${arrow(380, 70, 430, 70)}
    ${box(440, 45, 160, 50, 'Valid = no pad', '#ffe8cc')}
    <text x="320" y="150" text-anchor="middle" font-size="13" fill="#1b2b40">Formula: out = floor((in − kernel) / stride) + 1</text>
    <text x="320" y="175" text-anchor="middle" font-size="12" fill="#5a6a7a">Example: (256 − 5) / 1 + 1 = 252  ·  Valid means no extra border pixels</text>
    <text x="320" y="200" text-anchor="middle" font-size="12" fill="#5a6a7a">Spatial size = height and width of the output grid (not the channel count)</text>`, 220);
}

function receptiveFieldGrowSvg() {
  return wrap('Receptive field (RF): how much of the photo one cell sees', `${defs()}
    ${box(30, 40, 120, 90, 'Input\\nphoto', '#e8eef7')}
    ${box(190, 55, 110, 60, 'Early map\\nsmall RF', '#cfe3fb')}
    ${box(350, 45, 120, 80, 'Deeper map\\nlarger RF', '#9ec5ef')}
    ${box(510, 55, 110, 60, 'Late map\\nbig RF', '#d9f5e5')}
    ${arrow(155, 85, 185, 85)}
    ${arrow(305, 85, 345, 85)}
    ${arrow(475, 85, 505, 85)}
    <circle cx="85" cy="85" r="10" fill="#f0ad4e" stroke="#2c4a6e"/>
    <circle cx="245" cy="85" r="18" fill="none" stroke="#f0ad4e" stroke-width="3"/>
    <circle cx="410" cy="85" r="28" fill="none" stroke="#f0ad4e" stroke-width="3"/>
    <circle cx="565" cy="85" r="36" fill="none" stroke="#f0ad4e" stroke-width="3"/>
    <text x="320" y="170" text-anchor="middle" font-size="12" fill="#1b2b40">RF = receptive field. Orange rings grow as you stack conv / pool.</text>
    <text x="320" y="195" text-anchor="middle" font-size="12" fill="#5a6a7a">RF stays the same or grows. It does not shrink when you go deeper.</text>`, 220);
}

function featureMapChannelsSvg() {
  return wrap('Feature maps and channels', `${defs()}
    ${box(40, 50, 100, 100, 'Input\\nH×W×3', '#e8eef7')}
    ${arrow(150, 100, 190, 100)}
    <text x="220" y="40" font-size="12" fill="#1b2b40">One filter → one feature map</text>
    <rect x="200" y="55" width="70" height="90" fill="#cfe3fb" stroke="#2c4a6e"/>
    <rect x="280" y="55" width="70" height="90" fill="#9ec5ef" stroke="#2c4a6e"/>
    <rect x="360" y="55" width="70" height="90" fill="#7eb0e5" stroke="#2c4a6e"/>
    <text x="315" y="165" text-anchor="middle" font-size="12" fill="#1b2b40">Channels = how many maps (depth)</text>
    ${arrow(450, 100, 490, 100)}
    ${box(500, 55, 110, 90, 'Later:\\nsmaller H,W\\nmore channels', '#d9f5e5')}
    <text x="320" y="195" text-anchor="middle" font-size="12" fill="#5a6a7a">Typical CNN pattern: height and width shrink, channel count rises</text>`, 220);
}

function maxpoolDownsampleSvg() {
  return wrap('Max-pool 2×2 stride 2 downsamples', `${defs()}
    <text x="80" y="36" font-size="12" fill="#1b2b40">4×4 feature map</text>
    <rect x="40" y="50" width="40" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="60" y="75" text-anchor="middle" font-size="12">1</text>
    <rect x="80" y="50" width="40" height="40" fill="#9ec5ef" stroke="#2c4a6e"/><text x="100" y="75" text-anchor="middle" font-size="12">7</text>
    <rect x="120" y="50" width="40" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="140" y="75" text-anchor="middle" font-size="12">2</text>
    <rect x="160" y="50" width="40" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="180" y="75" text-anchor="middle" font-size="12">0</text>
    <rect x="40" y="90" width="40" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="60" y="115" text-anchor="middle" font-size="12">3</text>
    <rect x="80" y="90" width="40" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="100" y="115" text-anchor="middle" font-size="12">4</text>
    <rect x="120" y="90" width="40" height="40" fill="#9ec5ef" stroke="#2c4a6e"/><text x="140" y="115" text-anchor="middle" font-size="12">9</text>
    <rect x="160" y="90" width="40" height="40" fill="#cfe3fb" stroke="#2c4a6e"/><text x="180" y="115" text-anchor="middle" font-size="12">1</text>
    <rect x="40" y="50" width="80" height="80" fill="none" stroke="#f0ad4e" stroke-width="3"/>
    <rect x="120" y="50" width="80" height="80" fill="none" stroke="#5cb85c" stroke-width="3"/>
    ${arrow(230, 100, 300, 100)}
    ${box(320, 60, 100, 50, 'out 7', '#ffe8cc')}
    ${box(440, 60, 100, 50, 'out 9', '#d9f5e5')}
    <text x="320" y="160" text-anchor="middle" font-size="12" fill="#1b2b40">Keep the max in each 2×2 window. Grid becomes about half as tall and wide.</text>
    <text x="320" y="185" text-anchor="middle" font-size="12" fill="#5a6a7a">Also gives a little tolerance to small shifts (local translation tolerance).</text>`, 210);
}

function flattenProductSvg() {
  return wrap('Flatten length = H × W × C', `${defs()}
    ${box(60, 50, 140, 90, 'Feature volume\\nH × W × C', '#cfe3fb')}
    ${arrow(220, 95, 300, 95)}
    ${box(310, 50, 250, 90, 'One long vector\\nlength = H·W·C', '#d9f5e5')}
    <text x="320" y="180" text-anchor="middle" font-size="12" fill="#1b2b40">Example: 7×7×128 → flatten length 6272, then feed a dense (FC) layer</text>`, 210);
}

function softmaxArgmaxSvg() {
  return wrap('Softmax shares → pick the largest share', `${defs()}
    ${box(40, 60, 120, 70, 'Raw scores\\n2.0, 1.0, 0.1', '#e8eef7')}
    ${arrow(170, 95, 220, 95)}
    ${box(230, 50, 160, 90, 'Softmax\\n0.66, 0.24, 0.10\\n(sum = 1)', '#cfe3fb')}
    ${arrow(400, 95, 450, 95)}
    ${box(460, 60, 140, 70, 'Pick largest\\n→ metal', '#d9f5e5')}
    <text x="320" y="180" text-anchor="middle" font-size="12" fill="#5a6a7a">Softmax = turn scores into positive shares that add to 1. The last box picks the largest share.</text>`, 210);
}

function timeoutIntervalSvg() {
  return wrap('TCP TimeoutInterval from RTT estimates', `${defs()}
    ${box(40, 55, 150, 70, 'SampleRTT\\nthis round trip', '#e8eef7')}
    ${arrow(200, 90, 240, 90)}
    ${box(250, 40, 170, 100, 'EstimatedRTT\\n+ DevRTT\\n(smoothed)', '#cfe3fb')}
    ${arrow(430, 90, 470, 90)}
    ${box(480, 55, 140, 70, 'Timeout ≈\\nEst + 4·Dev', '#d9f5e5')}
    <text x="320" y="180" text-anchor="middle" font-size="12" fill="#1b2b40">TimeoutInterval should sit above EstimatedRTT by a DevRTT safety margin.</text>`, 210);
}

function trainValCurvesSvg() {
  return wrap('Read train vs validation curves', `${defs()}
    <text x="80" y="40" font-size="12" fill="#1b2b40">Loss ↓ is better</text>
    <polyline points="60,60 120,100 180,130 240,145 300,155" fill="none" stroke="#2f6f4e" stroke-width="3"/>
    <polyline points="60,70 120,95 180,90 240,70 300,40" fill="none" stroke="#8b2e2e" stroke-width="3"/>
    <text x="310" y="160" font-size="12" fill="#2f6f4e">train ↓</text>
    <text x="310" y="45" font-size="12" fill="#8b2e2e">val ↑ → overfit</text>
    ${box(400, 70, 200, 80, 'Fix: regularise,\\naugment, early stop,\\nmore data / simplify', '#ffe8cc')}
    <text x="320" y="200" text-anchor="middle" font-size="12" fill="#5a6a7a">Both high → underfit (need capacity or longer training). Train good, val bad → overfit.</text>`, 220);
}

