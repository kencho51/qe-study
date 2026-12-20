/**
 * Gap-closing content after auditing 往年QE (2020, 2021, 2022, 2022-11)
 * and Kurose CN-7th solutions PDF (methods rewritten; not copied).
 */
export const gapLessons = {

  'n-primer': {
    id: 'n-primer',
    course: 'cs5222',
    title: 'CS5222 words you will need (absolute beginner)',
    minutes: 45,
    layout: 'focus',
    concepts: [
      {
        heading: 'Stay on this page',
        body: 'This lesson is a self-contained focus desk. The left side has delay, packet, TCP, and routing visuals plus short teaching chunks. The right rail has every exam word in plain language. You do not need Past-paper studio for vocabulary.',
      },
      {
        heading: 'What success looks like today',
        body: 'You can explain packet, the four delays, store-and-forward, RTT, cwnd, subnet usable hosts, NAT, Dijkstra vs distance vector, ALOHA, and GBN vs SR in your own words, and redo the tiny numeric table with the book closed.',
      },
    ],
    formulas: [
      'd_trans = L/R',
      'd_prop = d/s',
      'Usable hosts = 2^(host bits) − 2',
      'Multi-packet multi-link: T ≈ (N + P − 1)·(L/R)',
    ],
    worked: {
      title: 'Tiny checklist from this desk',
      steps: [
        'Write L/R for a 8,000-bit packet on 2 Mbps → 4 ms.',
        'Write usable hosts for /26 → 62.',
        'Say out loud: client can send data after ~1 RTT; server often gets it after ~1.5 RTT.',
      ],
    },
  },

  'm-primer': {
    id: 'm-primer',
    course: 'cs5489',
    title: 'CS5489 words you will need (absolute beginner)',
    minutes: 50,
    layout: 'focus',
    concepts: [
      {
        heading: 'Stay on this page',
        body: 'This lesson is a self-contained focus desk. The left side has the photo-to-class pipeline, architecture table, and tiny ReLU/MaxPool/softmax examples. The right rail has every exam word in plain language. You do not need Past-paper studio for vocabulary.',
      },
      {
        heading: 'What success looks like today',
        body: 'You can explain, in your own words, how a photo becomes numbers, how a CNN scans patches, how ReLU and MaxPool change numbers, how softmax makes shares that add to 1, and how we pick the largest share as the predicted class.',
      },
    ],
    formulas: [
      'out = floor((in + 2p − k)/s) + 1   (grid size after a filter/pool step)',
      'Flatten length = height × width × channels',
      'Predicted class = class with largest softmax probability',
    ],
    worked: {
      title: 'Tiny softmax check (on this desk)',
      steps: [
        'Raw scores 2.0, 1.0, 0.1 → after softmax about 0.66, 0.24, 0.10.',
        'They add to 1.',
        'Predicted class is the first one (largest share).',
      ],
    },
  },
  'n-segmentation': {
    id: 'n-segmentation',
    course: 'cs5222',
    title: 'Store-and-forward vs message segmentation',
    minutes: 40,
    concepts: [
      {
        heading: 'Why this appears on the QE',
        body: '2021 Q1a is a classic Kurose-style calculation: one long message versus many packets across store-and-forward hops. You must compute hop-by-hop transmission times and see pipelining savings.',
      },
      {
        heading: 'Method (original rewrite of the standard approach)',
        body: 'Without segmentation, each hop must fully receive the whole message before forwarding. Total time ≈ (#hops) · (L_message / R) when prop/queue/proc are ignored. With packets of size L_p, the first packet takes (#hops)·(L_p/R) to arrive; then roughly one packet completes every L_p/R. Last-packet arrival ≈ (#hops)·(L_p/R) + (N_packets−1)·(L_p/R).',
      },
      {
        heading: 'Pros / cons to memorise',
        body: 'Pros: lower end-to-end delay via pipelining; smaller retransmission units on bit errors; fairer queuing behind huge transfers. Cons: reordering/reassembly; more header overhead.',
      },
    ],
    formulas: [
      'No segmentation (ignore prop): T ≈ H · (L / R)',
      'With N packets of size Lp: T ≈ H·(Lp/R) + (N−1)·(Lp/R)',
    ],
    worked: {
      title: 'Original analogue: message vs packets',
      steps: [
        'Message M = 6×10^6 bits, R = 3 Mbps, H = 3 store-and-forward hops. Ignore prop/queue.',
        'No segmentation: time per hop = 6e6/3e6 = 2 s → total 3×2 = 6 s.',
        'Split into P = 300 packets of Lp = 20,000 bits: Lp/R = 20e3/3e6 ≈ 6.67 ms.',
        'Pipelined total ≈ (H + P − 1)·(Lp/R) = (3+300−1)·6.67 ms ≈ 2.01 s.',
        'Savings come from overlapping transmission of later packets on earlier links.',
      ],
    },
  },
  'n-cache-access': {
    id: 'n-cache-access',
    course: 'cs5222',
    title: 'Access-link delay and institutional web cache',
    minutes: 45,
    concepts: [
      {
        heading: 'QE pattern',
        body: '2020 Q1e uses the Kurose institutional network model: average access delay Δ/(1−Δβ) plus Internet RTT, then a cache miss-rate mix.',
      },
      {
        heading: 'Method',
        body: 'Δ = average object transmission time on the access link = (avg object bits) / (access rate). β = object arrival rate on that link. Traffic intensity ρ = Δβ. Access delay ≈ Δ/(1−ρ) for ρ<1. Total response ≈ access delay + Internet delay. With cache miss rate m: hits contribute ~0 LAN delay; misses see reduced intensity m·ρ on the access link, then average over hit/miss.',
      },
    ],
    formulas: [
      'Δ = L_avg / R_access',
      'access delay ≈ Δ / (1 − Δβ)   (for Δβ < 1)',
      'with cache miss rate m: use intensity m·Δβ for access delay on misses; average = (1−m)·0 + m·(access_miss + InternetDelay)',
    ],
    worked: {
      title: 'Original analogue: institutional cache delay',
      steps: [
        'Average object L = 500 kb = 5×10^5 bits. Access rate R = 10 Mbps. Arrival rate β = 12 /s. Internet delay = 2.5 s.',
        'Δ = 5e5/10e6 = 0.05 s. ρ = Δβ = 0.6. Access delay = 0.05/(1−0.6) = 0.125 s. Total without cache = 0.125+2.5 = 2.625 s.',
        'Miss rate m = 0.35: intensity on access link = 0.35·0.6 = 0.21. Access_miss = 0.05/(1−0.21) ≈ 0.063 s.',
        'Average response ≈ (1−0.35)·0 + 0.35·(0.063+2.5) ≈ 0.35·2.563 ≈ 0.90 s.',
      ],
    },
  },
  'n-http-tx': {
    id: 'n-http-tx',
    course: 'cs5222',
    title: 'HTTP timing with transmission delay',
    minutes: 40,
    concepts: [
      {
        heading: 'QE pattern',
        body: '2022-11 Q1b includes object sizes and link rate, not only RTT counts. Non-persistent serial needs a new TCP setup per object; persistent reuses the connection. Always add L/R when the paper gives sizes.',
      },
      {
        heading: 'Method',
        body: 'Non-persistent, 1 connection: for each object, about 2 RTT (handshake+GET/response) plus transmission of that object (and often the handshake ACKs are folded into the RTT accounting the paper expects). Persistent: one handshake for the base page, then one RTT+tx per additional object (no new handshake). Parallel non-persistent overlaps several handshakes/transfers up to the parallel limit.',
      },
    ],
    formulas: [
      'tx = L / R',
      'Non-persist serial (common exam accounting): Σ_objects (2·RTT + L_i/R) with DNS extra if required<br><span class="formula-note">In words (Σ = add up): for each object, add 2 RTTs plus that object’s transmission time L/R, then add those per-object totals for all objects.</span>',
      'Persistent (no DNS): (2·RTT + L_html/R) + Σ_extra (RTT + L_j/R)   [check the paper’s exact handshake counting]<br><span class="formula-note">In words (Σ = add up): pay 2 RTTs plus transmission for the HTML, then for each extra object add one RTT plus that object’s transmission time.</span>',
    ],
    worked: {
      title: 'Original analogue: HTML + 6 images with L/R',
      steps: [
        'RTT = 60 ms. R = 2 Mbps. HTML = 16,000 bits. Each of 6 images = 200,000 bits. Use decimal units.',
        'tx_html = 16000/2e6 = 8 ms. tx_img = 200000/2e6 = 100 ms.',
        'Non-persistent serial: 7 objects each cost about 2·RTT + tx_i = 120 ms + tx_i. Total = 7·120 + 8 + 6·100 = 840 + 8 + 600 = 1448 ms.',
        'Persistent (no parallel): 1·RTT handshake + (RTT+tx) per object ≈ 60 + 7·60 + 8 + 600 = 60+420+608 = 1088 ms (confirm the paper’s handshake counting).',
        'Always draw the timeline before multiplying.',
      ],
    },
  },
  'n-gbn-sr': {
    id: 'n-gbn-sr',
    course: 'cs5222',
    title: 'Go-Back-N vs Selective Repeat ACKs',
    minutes: 40,
    concepts: [
      {
        heading: 'Plain words first',
        body: 'Both protocols let the sender have several unacked packets in flight (a window). Go-Back-N: the receiver only keeps the next in-order packet; after a loss the sender rewinds and resends from that lost packet onward. Selective Repeat: the receiver can park out-of-order packets in a buffer; the sender retransmits only the missing ones.',
      },
      {
        heading: 'ACK behaviour to memorise',
        body: 'ACK convention on this page: GBN uses a cumulative ACK of the next expected in-order packet. After a hole, that cumulative ACK freezes. Some sample answers instead name the last packet received in order. In the first sentence of an exam answer, state which convention you are using. SR sends an ACK for each successfully received packet number, even if earlier numbers are still missing.',
      },
    ],
    formulas: [
      'GBN: cumulative ACK; loss freezes the cumulative point',
      'SR: per-packet ACK; only missing packets are retransmitted',
      'Utilisation idea: larger window helps up to about Bandwidth×RTT',
    ],
    diagram: 'gbnVsSr',
    worked: {
      title: 'Original analogue: window 5, lose packet 2',
      steps: [
        'Sender window N=5. Sends packets 0,1,2,3,4.',
        'Packets 0 and 1 arrive. Packet 2 is lost. Packets 3 and 4 arrive.',
        'GBN (next-expected ACK convention): receiver delivers 0,1 then discards 3 and 4 (waiting for 2). Sender keeps seeing cumulative ACK asking for 2. On timeout, resend 2,3,4 (and later new packets as the window allows). State this convention in the first sentence of an exam answer.',
        'SR: receiver ACKs 0,1,3,4 and buffers 3,4. On timeout, sender resends only 2. When 2 arrives, receiver delivers 2 then the buffered 3,4.',
      ],
    },
  },
  'n-aloha-mac': {
    id: 'n-aloha-mac',
    course: 'cs5222',
    title: 'ALOHA, slotted ALOHA, CSMA, CSMA/CD',
    minutes: 40,
    concepts: [
      {
        heading: 'QE pattern',
        body: '2021 Q1e is numerical slotted ALOHA efficiency for 4 nodes. 2022-11 Q1f asks short definitions of ALOHA, slotted ALOHA, CSMA, CSMA/CD.',
      },
      {
        heading: 'Slotted ALOHA efficiency (plain words)',
        body: 'Time is cut into slots. A slot succeeds only if exactly one station transmits. With N stations each transmitting with probability p, system success chance is N p (1−p)^{N−1}. Best p is about 1/N. Peak efficiency approaches 1/e ≈ 0.37 for large N. Pure ALOHA has a longer vulnerable period, so its peak is lower.',
      },
    ],
    formulas: [
      'P(success) = N p (1−p)^{N−1}',
      'p* = 1/N',
      'η_max = (1−1/N)^{N−1}',
    ],
    worked: {
      title: 'Original analogue: 5-node slotted ALOHA',
      steps: [
        'N=5 stations. Success probability η(p)=5p(1−p)^4.',
        'Optimal p* = 1/N = 0.2.',
        'η* = 5·0.2·(0.8)^4 = 1·0.4096 = 0.4096.',
        'As N grows, η* approaches 1/e ≈ 0.368.',
        'Pure ALOHA is lower because the vulnerable period is about two frame times.',
      ],
    },
  },
  'n-prefix-arp': {
    id: 'n-prefix-arp',
    course: 'cs5222',
    title: 'Longest-prefix tables and ARP/MAC framing',
    minutes: 40,
    concepts: [
      {
        heading: 'Prefix tables',
        body: '2021 Q1d and 2022 Q1d: given short prefixes on 8-bit addresses, list address ranges and counts per interface. Method: write all 8-bit strings matching the prefix; “Otherwise” gets the leftovers. Count = 2^{8−prefixlen}.',
      },
      {
        heading: 'ARP / same-subnet vs remote',
        body: '2022 Q1e: if destination is on another subnet, host sends to default router MAC with destination IP still the remote host. ARP is used for on-link next hops, not for far IP MACs across routers.',
      },
    ],
    formulas: [
      'Addresses covered by prefix of length ℓ in an n-bit space: 2^{n−ℓ}',
      'On-link delivery: dest MAC = target; remote: dest MAC = gateway, dest IP unchanged',
    ],
    worked: {
      title: 'Tiny 8-bit longest-prefix drill',
      steps: [
        'Prefixes 00→IF0, 01→IF1, 100→IF2, else IF3.',
        'IF0: 00000000–00111111 (64 addrs). IF1: 01000000–01111111 (64). IF2: 10000000–10011111 (32). IF3: remaining 96.',
      ],
    },
  },
  'n-e2e-numeric': {
    id: 'n-e2e-numeric',
    course: 'cs5222',
    title: 'End-to-end delay with prop, proc, and tx',
    minutes: 30,
    concepts: [
      {
        heading: 'QE pattern',
        body: '2022-11 Q1a and 2020 Q1c: sum transmission on each link, propagation on each link, and per-switch processing. Cut-through variants change when tx can start.',
      },
    ],
    formulas: [
      'Store-and-forward: d = Σ (L/R_i) + Σ (d_prop,i) + Σ d_proc<br><span class="formula-note">In words (Σ = add up): add the transmission time L/R of every link on the path, add the propagation time of every link, and add every processing delay.</span>',
      'd_prop = distance / s',
    ],
    worked: {
      title: 'Original analogue: three links with prop and proc',
      steps: [
        'Packet L = 10,000 bits. Three links each R = 5 Mbps. Two routers each add d_proc = 2 ms. Ignore queuing.',
        'Each transmission = L/R = 10000/5e6 = 0.002 s = 2 ms → three transmissions = 6 ms.',
        'Distances 800 km + 1200 km + 400 km = 2400 km = 2.4×10^6 m. Speed s = 2×10^8 m/s → prop = 2.4e6/2e8 = 0.012 s = 12 ms.',
        'Processing = 2×2 = 4 ms.',
        'Store-and-forward total ≈ 6 + 12 + 4 = 22 ms.',
      ],
    },
  },
  'm-5489-exam-pattern': {
    id: 'm-5489-exam-pattern',
    course: 'cs5489',
    title: 'CS5489 written exam pattern (architecture table)',
    minutes: 55,
    concepts: [
      {
        heading: 'Before this pattern lesson',
        body: 'Finish the CS5489 words lesson (m-primer) on the schedule first. Then copy the clear (b.1)–(b.4) block in Past-paper studio. This lesson is a short checklist, not a first vocabulary class.',
      },
      {
        heading: 'What every 往年QE part (b) shares',
        body: '2020 apple detector, 2021 dolphin ID, 2022 bottle classifier, 2022-11 parked-car detector: (1) design a CNN with sizes and receptive fields, (2) label-preserving augmentation, (3) loss and/or train/val diagnosis, (4) a systems twist (sliding window, embedded GPU, many-class ID, multi-task heads).',
      },
      {
        heading: 'How to write (b.1) under time pressure',
        body: 'Pick an input (often patch size ≈ box size, or 256×256 full image). Stack Conv–ReLU–Pool blocks, write H×W×C after each layer with out=floor((in+2p−k)/s)+1, track RF, flatten, Dense, Softmax(#classes). Justify RGB vs gray, kernel sizes, and why deeper layers see object parts.',
      },
    ],
    formulas: [
      'out = floor((in + 2p − k)/s) + 1',
      'Cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better.<br><span class="formula-note">Worked: if the true class got 0.70, loss = −log(0.70) ≈ 0.36 (good). If it got 0.20, loss = −log(0.20) ≈ 1.61 (bad). Why no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives. Exam symbol you may see: L = −Σ_c y_c log p_c.</span>',
      'Binary case may use sigmoid + BCE',
    ],
    worked: {
      title: 'Fresh analogue (not a past paper copy): factory fruit bruise detector',
      steps: [
        'Task: 128×128 RGB patch, 2 classes bruise/OK.',
        'Example stack: Conv5-16 valid → 124×124×16 (RF5); Pool2 → 62×62×16; Conv3-32 valid → 60×60×32; Pool2 → 30×30×32; Conv3-64 same → 30×30×64; Pool2 → 15×15×64; Flatten 14400; Dense 128; Softmax/sigmoid head.',
        'Then write aug, CE/BCE, and a curve-diagnosis paragraph.',
      ],
    },
  },
  'm-sliding-multitask': {
    id: 'm-sliding-multitask',
    course: 'cs5489',
    title: 'Sliding-window detectors and multi-task heads',
    minutes: 40,
    concepts: [
      {
        heading: 'Sliding window (2020 / 2022-11 style)',
        body: 'Disadvantages: huge redundant compute; awkward multi-scale; hard NMS/postprocess; slow on large images. Fixes: shared convolutional feature map (FCN-style), region proposals / modern detectors, image pyramids with shared backbone, cascade.',
      },
      {
        heading: 'Many-class ID drawback (2021 style)',
        body: 'Closed-set K-way softmax fails for new individuals and scales poorly. Fixes: metric learning / embedding + nearest neighbour, open-set recognition, pair/triplet losses, retrieval.',
      },
      {
        heading: 'Multi-task extension (2022-11 style)',
        body: 'Shared backbone; heads for detection/class, parking-compliance (classification), orientation (regression). Train with a weighted sum of CE and regression losses (e.g. smooth-L1).',
      },
    ],
    formulas: [
      'L_total = λ1 L_cls + λ2 L_park + λ3 L_angle',
    ],
    worked: {
      title: 'Answer skeleton for a multi-task twist',
      steps: [
        'Keep CNN backbone.',
        'Add classification head (CE) and angle head (regression).',
        'State loss weights and that early layers stay shared.',
      ],
    },
  },
};

/** Original past-paper-style practice (cite year/part as style only). */
export const examAnalogues = [
  {
    id: 'pp-2020-csn',
    year: '2020',
    course: 'cs5222',
    styleOf: '2020 Q1',
    title: 'CSN studio: mux + delay + cache (2020 style)',
    parts: [
      {
        id: 'a',
        skill: 'calculation',
        prompt: 'Six users share a 6 Mbps link. Each sends at 3 Mbps when active, active with p=0.25. Under packet switching, for which k does the queue grow? Write the expression for the fraction of time the queue grows (Binomial).',
        method: 'Queue grows when 3k>6 ⇒ k≥3. Fraction = Σ_{k=3..6} C(6,k) 0.25^k 0.75^{6−k}. In words (Σ = add up): add the binomial chance of each unsafe number of active users, k = 3, 4, 5 and 6.',
      },
      {
        id: 'b',
        skill: 'calculation',
        prompt: 'Institutional access link 20 Mbps, avg object 1 Mb, arrival rate 12 /s, Internet delay 2.5 s. Compute Δ, ρ, access delay, total response. Then miss rate 0.5 cache: new average response.',
        method: 'Δ=1e6/20e6=0.05; ρ=0.6; access=0.05/0.4=0.125; total=2.625 s. With m=0.5: ρ′=0.3; access_miss=0.05/0.7≈0.071; avg≈0.5*(0.071+2.5)≈1.286 s.',
      },
    ],
  },
  {
    id: 'pp-2021-csn',
    year: '2021',
    course: 'cs5222',
    styleOf: '2021 Q1',
    title: 'CSN studio: segmentation + DNS/UDP + ALOHA (2021 style)',
    parts: [
      {
        id: 'a',
        skill: 'calculation',
        prompt: 'Message 6×10^6 bits, three store-and-forward hops, R=1.5 Mbps. Time without segmentation? With 600 packets of 10,000 bits?',
        method: 'No seg: 4 s/hop ×3 = 12 s. Packet tx=10kb/1.5Mbps≈6.67 ms; T≈3·6.67 + 599·6.67 ms ≈ 4.01 s.',
      },
      {
        id: 'b',
        skill: 'calculation',
        prompt: 'Four nodes slotted ALOHA, each transmits with prob p. Efficiency? Optimal p? Compare qualitatively to pure ALOHA.',
        method: 'η=4p(1−p)^3; p*=1/4; η*=27/64. Pure ALOHA lower.',
      },
      {
        id: 'c',
        skill: 'compare',
        prompt: 'List two DNS services besides name→IP, and explain how DNS can load-balance web servers.',
        method: 'Host aliasing, mail exchange, etc. Load balance via multiple A records / rotating answers across replicas.',
      },
    ],
  },
  {
    id: 'pp-2022-csn',
    year: '2022',
    course: 'cs5222',
    styleOf: '2022 Q1 / 2022-11 Q1',
    title: 'CSN studio: HTTP+tx, TimeoutInterval, Reno, NAT, MAC (2022 style)',
    parts: [
      {
        id: 'a',
        skill: 'calculation',
        prompt: 'End-to-end delay: L=1000 B, two switches (3 links), R=4 Mbps each, proc=2 ms/switch, distances 1500+1500+1500 km, s=3×10^8 m/s. No queueing. Compute total ms.',
        method: 'tx each=2 ms → 6 ms; proc=4 ms; prop=3×(1.5e6/3e8)=15 ms; total 25 ms.',
      },
      {
        id: 'b',
        skill: 'calculation',
        prompt: 'SampleRTT 100, 140, 120 ms. Start EstimatedRTT=110, DevRTT=10, α=0.125, β=0.25. Timeout after three updates?',
        method: 'Iterate Dev then Estimated then Timeout=Est+4Dev after each sample (order as in Kurose).',
      },
      {
        id: 'c',
        skill: 'design',
        prompt: 'From a Reno cwnd figure: mark slow-start intervals, CA intervals, whether loss at a marked round is timeout vs triple-dup, and ssthresh after the cut.',
        method: 'Exponential→SS; linear→CA; drop to 1⇒timeout; cut to ~half without going to 1⇒fast recovery.',
      },
      {
        id: 'd',
        skill: 'definition',
        prompt: 'NAT: function, two benefits, two drawbacks. Then one-line each: ALOHA, slotted ALOHA, CSMA, CSMA/CD.',
        method: 'Rewrite private↔public bindings; benefits address saving/security obscurity; drawbacks end-to-end breakage, table state, P2P pain. MAC definitions as in lessons.',
      },
    ],
  },
  {
    id: 'pp-5489-core',
    year: '2020–2022-11',
    course: 'cs5489',
    styleOf: 'All CS5489 part (b)',
    title: 'CS5489 studio: full written block (very similar pattern)',
    parts: [
      {
        id: 'b1',
        skill: 'design',
        prompt: 'Fresh task: classify overhead drone patches 64×64 as bike / not-bike (2 classes), 250 labelled images. Write a full CNN architecture table with feature-map sizes and RF, plus loss.',
        method: 'Same table discipline as QE_5489_answers_and_notes / past b.1. Use BCE or 2-way softmax CE.',
      },
      {
        id: 'b2',
        skill: 'design',
        prompt: 'Specify augmentations that preserve bike labels (note: upside-down may be ok for overhead; flipping usually ok). State effect on generalisation.',
        method: 'Geometric + colour jitter; increases effective N; reduces overfit.',
      },
      {
        id: 'b3',
        skill: 'compare',
        prompt: 'Train acc → 99%, val acc peaks then falls. Name the failure mode and give ≥3 concrete fixes.',
        method: 'Overfitting: more data/aug, dropout/weight decay, early stop, simpler net, regularisation.',
      },
      {
        id: 'b4',
        skill: 'design',
        prompt: 'Either (i) sliding-window full-image detector disadvantages+fixes, or (ii) shrink for embedded GPU, or (iii) add heads for bike orientation regression.',
        method: 'Match 2020 b.5 / 2022 b.4 / 2022-11 b.4 styles.',
      },
    ],
  },
];

/**
 * Coverage after gap update.
 * status: covered | partial | missing
 */
export const coverageMatrix = [
  // 2020 CSN
  { year: '2020', q: 'Q1a', course: 'cs5222', topic: 'Statistical multiplexing / binomial queue-growth time', skill: 'calculation', status: 'covered', notes: 'Lesson n-packet-switch + daily/MC + studio' },
  { year: '2020', q: 'Q1b', course: 'cs5222', topic: 'Open-ended TCP acceleration at edge (Bolt)', skill: 'design', status: 'covered', notes: 'Sample paper A Q1b Bolt design answers added' },
  { year: '2020', q: 'Q1c', course: 'cs5222', topic: 'Cut-through/store-forward delay; batch queuing delay', skill: 'calculation', status: 'covered', notes: 'Sample paper A Q1c cut-through + batch queue answers added' },
  { year: '2020', q: 'Q1d', course: 'cs5222', topic: 'Wireless offloading latency variability', skill: 'design', status: 'covered', notes: 'Sample paper A Q1d offloading answers added' },
  { year: '2020', q: 'Q1e', course: 'cs5222', topic: 'Institutional cache / access delay Δ/(1−Δβ)', skill: 'calculation', status: 'covered', notes: 'New lesson n-cache-access + studio (Kurose Ch2 method)' },
  // 2021 CSN
  { year: '2021', q: 'Q1a', course: 'cs5222', topic: 'Message segmentation store-and-forward timing', skill: 'calculation', status: 'covered', notes: 'New lesson n-segmentation' },
  { year: '2021', q: 'Q1b', course: 'cs5222', topic: 'DNS load balancing and DNS services', skill: 'definition', status: 'covered', notes: 'Sample paper B Q1b DNS load-balancing long answer added' },
  { year: '2021', q: 'Q1c', course: 'cs5222', topic: 'UDP vs TCP control/delay; TCP vs IP address change', skill: 'compare', status: 'covered', notes: 'Transport lesson + quizzes' },
  { year: '2021', q: 'Q1d', course: 'cs5222', topic: 'Forwarding vs routing; longest-prefix ranges', skill: 'calculation', status: 'covered', notes: 'New n-prefix-arp + prior network lesson' },
  { year: '2021', q: 'Q1e', course: 'cs5222', topic: 'Slotted ALOHA efficiency (4 nodes)', skill: 'calculation', status: 'covered', notes: 'New n-aloha-mac' },
  // 2022 CSN
  { year: '2022', q: 'Q1a', course: 'cs5222', topic: 'Aggregate packet traffic vs voice-link capacity', skill: 'calculation', status: 'covered', notes: 'Sample paper C Q1a traffic-count worked answer added' },
  { year: '2022', q: 'Q1b', course: 'cs5222', topic: 'DNS RTTs + HTTP persistent/parallel timing', skill: 'calculation', status: 'covered', notes: 'HTTP lessons + n-http-tx' },
  { year: '2022', q: 'Q1c', course: 'cs5222', topic: 'Four TCP reliable-transfer mechanisms', skill: 'definition', status: 'covered', notes: 'Core transport lesson' },
  { year: '2022', q: 'Q1d', course: 'cs5222', topic: 'Longest-prefix table + SDN match fields', skill: 'calculation', status: 'covered', notes: 'n-prefix-arp + network lesson' },
  { year: '2022', q: 'Q1e', course: 'cs5222', topic: 'ARP / IP+MAC addressing across router', skill: 'compare', status: 'covered', notes: 'n-prefix-arp' },
  // 2022-11 CSN
  { year: '2022-11', q: 'Q1a', course: 'cs5222', topic: 'Numeric e2e delay prop+proc+tx', skill: 'calculation', status: 'covered', notes: 'n-e2e-numeric' },
  { year: '2022-11', q: 'Q1b', course: 'cs5222', topic: 'HTTP non-persist vs persist with tx', skill: 'calculation', status: 'covered', notes: 'n-http-tx' },
  { year: '2022-11', q: 'Q1c', course: 'cs5222', topic: 'GBN vs SR ACKs; TimeoutInterval arithmetic', skill: 'calculation', status: 'covered', notes: 'n-gbn-sr + rtt charts/quizzes' },
  { year: '2022-11', q: 'Q1d', course: 'cs5222', topic: 'TCP Reno cwnd figure reading', skill: 'calculation', status: 'covered', notes: 'Interactive cwnd + quizzes' },
  { year: '2022-11', q: 'Q1e', course: 'cs5222', topic: 'NAT function/benefits/drawbacks', skill: 'definition', status: 'covered', notes: 'Network lesson + studio' },
  { year: 'SemA-notes', q: 'routing', course: 'cs5222', topic: 'Dijkstra + distance vector (exam hint)', skill: 'calculation', status: 'covered', notes: 'New n-routing lesson + dijkstra diagram/chart' },
  { year: 'SemA-notes', q: 'subnet', course: 'cs5222', topic: 'IPv4 subnetting usable hosts / VLSM drills', skill: 'calculation', status: 'covered', notes: 'New n-subnetting lesson + bit-map diagram' },
  { year: '2022-11', q: 'Q1f', course: 'cs5222', topic: 'ALOHA / slotted / CSMA / CSMA/CD definitions', skill: 'definition', status: 'covered', notes: 'n-aloha-mac' },
  // CS5489 part b across years
  { year: '2020', q: 'Q3b.1', course: 'cs5489', topic: 'CNN architecture + sizes for detector patch', skill: 'design', status: 'covered', notes: 'm-cnn + m-5489-exam-pattern + answers notes methods' },
  { year: '2020', q: 'Q3b.2', course: 'cs5489', topic: 'Data augmentation choices/effects', skill: 'design', status: 'covered', notes: 'm-cnn-train' },
  { year: '2020', q: 'Q3b.3', course: 'cs5489', topic: 'Loss function for CNN', skill: 'definition', status: 'covered', notes: 'CE/BCE in lessons/quizzes' },
  { year: '2020', q: 'Q3b.4', course: 'cs5489', topic: 'Train/val curve diagnosis', skill: 'compare', status: 'covered', notes: 'Curves + diagnosis flow' },
  { year: '2020', q: 'Q3b.5', course: 'cs5489', topic: 'Sliding-window detector disadvantages/fixes', skill: 'design', status: 'covered', notes: 'm-sliding-multitask' },
  { year: '2021', q: 'Q3b.1', course: 'cs5489', topic: 'CNN for 50-class fine-grained ID + RF', skill: 'design', status: 'covered', notes: 'Same architecture drill' },
  { year: '2021', q: 'Q3b.2', course: 'cs5489', topic: 'Augmentation (orientation-sensitive)', skill: 'design', status: 'covered', notes: 'Label-preserving aug stress-tested in quizzes' },
  { year: '2021', q: 'Q3b.3', course: 'cs5489', topic: 'Overfitting causes and ≥3 fixes', skill: 'compare', status: 'covered', notes: 'm-cnn-train' },
  { year: '2021', q: 'Q3b.4', course: 'cs5489', topic: 'Closed-set K-class ID limitation + redesign', skill: 'design', status: 'covered', notes: 'm-sliding-multitask metric-learning note' },
  { year: '2022', q: 'Q3b.1', course: 'cs5489', topic: '3-class bottle CNN + RF table', skill: 'design', status: 'covered', notes: 'Aligned with QE_5489_answers_and_notes methods' },
  { year: '2022', q: 'Q3b.2', course: 'cs5489', topic: 'Augmentation for oriented bottles', skill: 'design', status: 'covered', notes: 'Orientation caution' },
  { year: '2022', q: 'Q3b.3', course: 'cs5489', topic: 'Curve problem diagnosis/fix', skill: 'compare', status: 'covered', notes: 'Plots + quizzes' },
  { year: '2022', q: 'Q3b.4', course: 'cs5489', topic: 'Embedded GPU model compression', skill: 'design', status: 'covered', notes: 'm-cnn-train' },
  { year: '2022-11', q: 'Q3b.1', course: 'cs5489', topic: 'Car patch CNN + loss', skill: 'design', status: 'covered', notes: 'Pattern lesson' },
  { year: '2022-11', q: 'Q3b.2', course: 'cs5489', topic: 'Augmentation', skill: 'design', status: 'covered', notes: '' },
  { year: '2022-11', q: 'Q3b.3', course: 'cs5489', topic: 'Curve diagnosis', skill: 'compare', status: 'covered', notes: '' },
  { year: '2022-11', q: 'Q3b.4', course: 'cs5489', topic: 'Multi-task parked + orientation heads', skill: 'design', status: 'covered', notes: 'm-sliding-multitask' },
  // CS5487 part a (optional)
  { year: 'all', q: 'Q3a', course: 'cs5487', topic: 'MLE/MAP derivations (Gaussian/Poisson/regression)', skill: 'derivation', status: 'missing', notes: 'Out of CS5489 plan; only attempt if you switch to part (a)' },
];

export function coverageSummary() {
  const rows = coverageMatrix.filter((r) => r.course === 'cs5222' || r.course === 'cs5489');
  const tally = { covered: 0, partial: 0, missing: 0 };
  rows.forEach((r) => { tally[r.status] += 1; });
  return { total: rows.length, ...tally };
}
