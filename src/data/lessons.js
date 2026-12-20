/** Original teaching content derived from syllabus + past-paper topic patterns. */
export const lessons = {
  'n-overview': {
    id: 'n-overview',
    course: 'cs5222',
    title: 'Network overview: packets, delays, circuit vs packet',
    minutes: 50,
    concepts: [
      {
        heading: 'Prerequisite',
        body: 'Finish the CS5222 words lesson (n-primer) on the schedule first if packet, delay, or store-and-forward still feel fuzzy. That focus desk has the glossary rail and visuals.',
      },
      {
        heading: 'What a network is doing (plain words)',
        body: 'Hosts at the edge run your apps (browser, Zoom). The core is a mesh of packet switches (routers). Data is cut into packets: each packet has a header (address labels) and a payload (the useful bits). Access networks connect your device to the first router.',
      },
      {
        heading: 'Four delay pieces on one hop',
        body: 'Processing delay: tiny time to look at the header. Queuing delay: waiting behind other packets. Transmission delay: time to push L bits onto a link of rate R, which is L/R. Propagation delay: time for the signal to travel distance d at speed s, which is d/s. End-to-end delay is roughly the sum of these along the path.',
      },
      {
        heading: 'Circuit switching vs packet switching',
        body: 'Circuit switching reserves capacity for a call even during silence. Packet switching shares the link: you use capacity only when you send. If users are bursty (quiet most of the time), packet switching can support more users for the same peak link rate, but delay becomes variable and queues can overflow.',
      },
    ],
    formulas: [
      'Transmission delay = L / R',
      'Propagation delay = d / s   (exam cable speed often 2×10^8 m/s)',
      'Nodal delay ≈ d_proc + d_queue + d_trans + d_prop',
    ],
    diagram: 'layers',
    chart: 'delayStack',
    worked: {
      title: 'Original analogue: one-hop delay',
      steps: [
        'Packet L = 12,000 bits. Link R = 4 Mbps = 4×10^6 bps. Distance d = 600 km = 6×10^5 m. Speed s = 2×10^8 m/s. Processing = 0.5 ms. Queue = 3 ms.',
        'd_trans = 12000 / 4e6 = 0.003 s = 3 ms.',
        'd_prop = 6e5 / 2e8 = 0.003 s = 3 ms.',
        'Nodal delay ≈ 0.5 + 3 + 3 + 3 = 9.5 ms.',
      ],
    },
  },
  'n-packet-switch': {
    id: 'n-packet-switch',
    course: 'cs5222',
    title: 'Statistical multiplexing calculations',
    minutes: 55,
    concepts: [
      {
        heading: 'When the queue grows (plain words)',
        body: 'N users share a link of rate R. Each active user sends at peak rate r. In packet switching, if too many users are active at the same moment, their total demand exceeds R and a queue builds. The queue grows when k·r > R, i.e. when k > R/r.',
      },
      {
        heading: 'Binomial model',
        body: 'If each user is independently active with probability p, the number of active users K follows Binomial(N, p). The fraction of time the queue grows is P(K ≥ k_min) where k_min is the smallest integer with k·r > R. Sum the binomial terms. Use 1M = 10^6 when the paper says so.',
      },
      {
        heading: 'Circuit comparison sentence',
        body: 'Under circuit switching with peak reservation, max users is floor(R/r). Packet switching can admit more than that when p is small, because not everyone is active together.',
      },
    ],
    formulas: [
      'P(K = k) = C(N,k) p^k (1−p)^{N−k}',
      'Queue grows when k·r > R',
      'Circuit max users = floor(R / r)',
    ],
    diagram: 'mux',
    chart: 'muxProb',
    worked: {
      title: 'Original analogue (not a past-paper copy)',
      steps: [
        'N = 6 users, R = 8 Mbps, each active user sends r = 3 Mbps, p = 0.25.',
        'Queue grows when k·3 > 8, so k ≥ 3.',
        'P(K≥3) = P(3)+P(4)+P(5)+P(6) with Binomial(6, 0.25).',
        'C(6,3)=20, C(6,4)=15, C(6,5)=6, C(6,6)=1.',
        'P(3)=20·(0.25)^3·(0.75)^3 = 20·0.015625·0.421875 ≈ 0.1318.',
        'P(4)=15·(0.25)^4·(0.75)^2 = 15·0.00390625·0.5625 ≈ 0.0330.',
        'P(5)=6·(0.25)^5·(0.75) = 6·0.0009765625·0.75 ≈ 0.0044.',
        'P(6)=(0.25)^6 ≈ 0.0002.',
        'P(K≥3) ≈ 0.169. Circuit max users = floor(8/3) = 2.',
      ],
    },
  },
  'n-http': {
    id: 'n-http',
    course: 'cs5222',
    title: 'HTTP: persistence, parallelism, and timing',
    minutes: 60,
    concepts: [
      {
        heading: 'Non-persistent HTTP (plain words)',
        body: 'Each object needs a brand-new TCP connection. A common accounting is about 2 RTT per object (one RTT to set up TCP, one RTT for request/response), plus transmission time of the object if sizes are given.',
      },
      {
        heading: 'Persistent HTTP',
        body: 'The TCP connection stays open. After the first handshake, later objects skip new handshakes. That removes one RTT per extra object in many exam models.',
      },
      {
        heading: 'Parallel connections',
        body: 'Browsers open several TCP connections to the same server. That overlaps waiting time. Always draw a timeline: handshake bars, GET bars, and mark what runs at the same time.',
      },
    ],
    formulas: [
      'Non-persistent serial (RTT-only model): about 2 RTT × (number of objects)',
      'Persistent (RTT-only): 1 RTT handshake + 1 RTT per object',
      'When sizes are given: add each L_i / R',
    ],
    diagram: 'httpTimeline',
    chart: 'httpCompare',
    worked: {
      title: 'Original analogue: 1 HTML + 8 small objects',
      steps: [
        'RTT = 80 ms. Neglect transmission (tiny objects).',
        'Non-persistent, 1 connection: 9 objects × 2 RTT = 18 RTT = 1440 ms.',
        'Persistent, no parallel: 1 RTT setup + 9 RTT for GETs = 10 RTT = 800 ms.',
        'Persistent with 4 parallel connections after HTML: setup 1 + HTML 1 + ceil(8/4)=2 → 4 RTT = 320 ms.',
      ],
    },
  },
  'n-transport': {
    id: 'n-transport',
    course: 'cs5222',
    title: 'UDP and TCP reliable transfer',
    minutes: 65,
    concepts: [
      {
        heading: 'UDP (plain words)',
        body: 'UDP is connectionless and minimal: ports, length, checksum. No built-in reliability, ordering, or congestion control. Apps that want low overhead or that build their own reliability often choose UDP.',
      },
      {
        heading: 'TCP reliability toolkit (exam list)',
        body: 'Memorise four mechanisms: (1) sequence numbers, (2) cumulative ACKs, (3) checksums, (4) retransmission timers (and often fast retransmit on duplicate ACKs). Together they create a reliable byte stream over unreliable IP.',
      },
      {
        heading: 'Handshake timing',
        body: 'Client sends SYN. After one RTT it receives SYN-ACK and may send ACK+data. Server typically receives first data after about 1.5 RTT. SYN and FIN each consume one sequence number.',
      },
    ],
    formulas: [
      'DevRTT ← (1−β)·DevRTT + β·|SampleRTT − EstimatedRTT|   (apply first: use EstimatedRTT from before this update)',
      'EstimatedRTT ← (1−α)·EstimatedRTT + α·SampleRTT',
      'TimeoutInterval ← EstimatedRTT + 4·DevRTT',
      'Throughput ≈ Window / RTT   (if window-limited)',
    ],
    diagram: 'tcpHandshake',
    chart: 'rttEstimate',
    worked: {
      title: 'Original analogue: TCP first-data timing',
      steps: [
        'RTT = 80 ms. Bandwidth = 2 Mbps. Data = 2 KB = 16,000 bits.',
        'd_trans = 16000 / 2e6 = 0.008 s = 8 ms.',
        'Client may send first data after 1 RTT = 80 ms (with the third handshake segment).',
        'Server receives all of that data after about 1.5 RTT + d_trans = 120 + 8 = 128 ms.',
      ],
    },
  },
  'n-congestion': {
    id: 'n-congestion',
    course: 'cs5222',
    title: 'TCP Reno congestion control',
    minutes: 70,
    concepts: [
      {
        heading: 'Slow start (plain words)',
        body: 'cwnd starts small and roughly doubles every RTT until it hits ssthresh or loss is detected. Goal: probe available capacity quickly.',
      },
      {
        heading: 'Congestion avoidance',
        body: 'After ssthresh, cwnd grows about +1 MSS per RTT (linear). This is AIMD: additive increase, multiplicative decrease on loss.',
      },
      {
        heading: 'Loss signals',
        body: 'Triple duplicate ACKs: fast retransmit / fast recovery. Common Reno bookkeeping: ssthresh ← cwnd/2, then continue from about that value without returning all the way to 1. Timeout is harsher: ssthresh ← cwnd/2, cwnd ← 1 MSS, return to slow start.',
      },
    ],
    formulas: [
      'Slow start: cwnd roughly doubles each RTT while cwnd < ssthresh',
      'Congestion avoidance: cwnd ← cwnd + 1 MSS per RTT',
      'Triple dup ACK: ssthresh ← cwnd/2, then fast recovery',
      'Timeout: ssthresh ← cwnd/2, cwnd ← 1 MSS, slow start',
    ],
    diagram: 'renoFlow',
    chart: 'cwndPlot',
    worked: {
      title: 'Original analogue: cwnd table',
      steps: [
        'MSS = 1 KB. Initial cwnd = 1. ssthresh = 10. No loss until after RTT 8.',
        'RTT: cwnd = 1,2,4,8,10 (hit ssthresh, enter CA), then 11,12,13,14.',
        'At cwnd = 14, triple dup ACK: ssthresh = 7, cwnd = 7, then +1 per RTT.',
        'If instead a timeout at cwnd = 14: ssthresh = 7, cwnd = 1, then slow start 1,2,4,7 then CA.',
      ],
    },
  },
  'n-network': {
    id: 'n-network',
    course: 'cs5222',
    title: 'Network layer: forwarding, NAT, longest prefix',
    minutes: 60,
    concepts: [
      {
        heading: 'Forwarding vs routing (plain words)',
        body: 'Forwarding is the local action: look up the arriving packet’s destination in a table and send it out one link. Routing is the network-wide process that builds those tables (OSPF, BGP, and so on).',
      },
      {
        heading: 'Longest prefix match',
        body: 'When several prefixes match, choose the longest (most specific) one. The default route 0.0.0.0/0 matches everything but loses to any longer match.',
      },
      {
        heading: 'NAT',
        body: 'A NAT router rewrites private source IP:port to a public IP:port and stores a translation table so return traffic maps back. Benefit: many hosts share few public IPv4 addresses. Cost: breaks pure end-to-end addressing; some apps need helpers.',
      },
    ],
    formulas: [
      'Addresses in an IPv4 prefix of length ℓ: 2^{32−ℓ}',
      'On-link: dest MAC = target. Remote: dest MAC = gateway, dest IP unchanged',
    ],
    diagram: 'natFlow',
    chart: null,
    worked: {
      title: 'Original analogue: longest prefix',
      steps: [
        'Table: 10.10.0.0/16 → L0; 10.10.8.0/22 → L1; 10.10.8.128/25 → L2; 0.0.0.0/0 → L3.',
        'Packet dest 10.10.8.200.',
        '/16 matches, /22 matches (8.0–11.255), /25 matches 8.128–8.255.',
        'Longest is /25 → forward on L2.',
      ],
    },
  },
  'n-routing': {
    id: 'n-routing',
    course: 'cs5222',
    title: 'Routing algorithms: Dijkstra and distance vector',
    minutes: 70,
    concepts: [
      {
        heading: 'Exam hint',
        body: 'CityU Sem A notes flag that one exam question often involves a routing algorithm. Practise filling a Dijkstra table carefully, and practise one distance-vector update step.',
      },
      {
        heading: 'Dijkstra (link-state) in plain words',
        body: 'Every router knows the whole map. From a source, grow a finished set N′. Repeatedly add the unfinished node with the smallest known cost D(w), then update neighbours: D(v) = min(D(v), D(w) + cost(w,v)).',
      },
      {
        heading: 'Distance vector (Bellman-Ford)',
        body: 'Each node only exchanges its distance vector with neighbours. Update rule: Dx(y) = min over neighbours v of [ c(x,v) + Dv(y) ]. Can suffer count-to-infinity after failures unless split horizon / poison reverse helps.',
      },
    ],
    formulas: [
      'Dijkstra relax: D(v) ← min(D(v), D(w)+c(w,v))',
      'Bellman-Ford: Dx(y) = min_v [ c(x,v) + Dv(y) ]',
    ],
    diagram: 'dijkstraStep',
    chart: 'dijkstraCost',
    worked: {
      title: 'Original analogue: Dijkstra from S',
      steps: [
        'Links: S−A=4, S−B=1, B−A=2, A−C=2, B−C=5, C−D=1, A−D=6.',
        'Init N′={S}: D(A)=4, D(B)=1, D(C)=∞, D(D)=∞.',
        'Add B (smallest). Update A: min(4, 1+2)=3. Update C: min(∞,1+5)=6.',
        'Add A (cost 3). Update C: min(6, 3+2)=5. Update D: min(∞,3+6)=9.',
        'Add C (cost 5). Update D: min(9, 5+1)=6.',
        'Add D (cost 6). Paths: S→B→A, S→B→A→C, S→B→A→C→D.',
      ],
    },
  },
  'n-subnetting': {
    id: 'n-subnetting',
    course: 'cs5222',
    title: 'IPv4 subnetting drills',
    minutes: 60,
    concepts: [
      {
        heading: 'Prefix length (plain words)',
        body: 'An address has 32 bits. A /ℓ prefix means the first ℓ bits identify the network. Host bits = 32 − ℓ. Block size = 2^(host bits). Usable hosts = block size − 2 (network and broadcast reserved).',
      },
      {
        heading: 'Finding which subnet an IP is in',
        body: 'Compute the block size, then list starts 0, block, 2·block, … Find the largest start ≤ the host part. That start is the network address.',
      },
      {
        heading: 'How many subnet bits',
        body: 'To create at least M subnets from a base prefix, find smallest n with 2^n ≥ M. New prefix = old prefix + n.',
      },
    ],
    formulas: [
      'Usable hosts = 2^(host bits) − 2',
      'Block size = 2^(host bits)',
      '# subnets = 2^(subnet bits)',
    ],
    diagram: 'subnetBits',
    chart: 'subnetHosts',
    worked: {
      title: 'Original analogue: carve 10.30.0.0/22',
      steps: [
        'Base 10.30.0.0/22 has host bits = 10, so 2^10 = 1024 addresses.',
        'Need 4 equal subnets: 2^2 = 4 → borrow 2 bits → new prefix /24.',
        'Each subnet has 2^8 − 2 = 254 usable hosts; block size 256.',
        'Subnets: 10.30.0.0/24, 10.30.1.0/24, 10.30.2.0/24, 10.30.3.0/24.',
        'Where is 10.30.2.130/24? Network 10.30.2.0, first host .1, last .254, broadcast .255.',
      ],
    },
  },
  'n-link-wireless': {
    id: 'n-link-wireless',
    course: 'cs5222',
    title: 'Link layer: errors, MAC, Wi‑Fi essentials',
    minutes: 55,
    concepts: [
      {
        heading: 'Link layer jobs (plain words)',
        body: 'Framing (mark where a frame starts/ends), MAC (who may transmit on a shared medium), error detection/correction, and sometimes reliable delivery on that hop.',
      },
      {
        heading: 'CRC and Hamming distance',
        body: 'CRC: append remainder bits so a generator polynomial divides the transmitted string; nonzero remainder at the receiver means error detected. Hamming distance d between codewords: can detect up to d−1 bit errors and correct up to floor((d−1)/2).',
      },
      {
        heading: 'CSMA/CD and Wi‑Fi',
        body: 'Wired Ethernet CSMA/CD listens and aborts on collision; minimum frame time must cover a round-trip so the sender is still transmitting when a collision signal returns. Wi‑Fi uses CSMA/CA (avoidance) because detecting collisions at the radio receiver is hard.',
      },
    ],
    formulas: [
      'Detect up to d−1 errors; correct up to floor((d−1)/2)',
      'CSMA/CD: frame transmission time ≥ 2 · d_prop',
      'Slotted ALOHA success (one node): p(1−p)^{N−1}',
    ],
    diagram: 'slottedAloha',
    chart: 'alohaEfficiency',
    worked: {
      title: 'Original analogue: minimum frame for CSMA/CD',
      steps: [
        'R = 100 Mbps, max one-way distance 1 km, s = 2×10^8 m/s.',
        'd_prop = 1000 / 2e8 = 5 µs. Need ≥ 2·d_prop = 10 µs of transmission.',
        'L_min = R · 10e-6 = 1e8 · 1e-5 = 1000 bits = 125 bytes.',
      ],
    },
  },
  'n-calc-bootcamp': {
    id: 'n-calc-bootcamp',
    course: 'cs5222',
    title: 'Calculation bootcamp (mixed CS5222 drills)',
    minutes: 75,
    concepts: [
      {
        heading: 'Method for every timing question',
        body: '(1) List given RTTs, sizes, rates. (2) Convert to bits and seconds. (3) Draw connection setup vs request/response. (4) Mark parallel overlaps. (5) Only then multiply. For RTT estimators, update EstimatedRTT and DevRTT in order.',
      },
      {
        heading: 'Store-and-forward multi-packet formula',
        body: 'With P equal packets, N equal-rate links, ignore prop/queue: total time for the last bit of the last packet ≈ (N + P − 1)·(L/R).',
      },
      {
        heading: 'GBN vs SR reminder',
        body: 'GBN resends from the lost packet onward; receiver window 1. SR resends only missing packets; receiver can buffer. Utilization scales with window size up to the bandwidth-delay product.',
      },
    ],
    formulas: [
      'Multi-packet multi-link: T ≈ (N + P − 1)·(L/R)',
      'TimeoutInterval = EstimatedRTT + 4·DevRTT',
      'Fraction of time queue grows = Σ_{k: k r > R} Binom(N,k,p)<br><span class="formula-note">In words (Σ = add up): add the chance of every “unsafe” number of active users k, meaning every k where k × user rate r is bigger than the link rate R.</span>',
      'Throughput ≈ W / RTT',
    ],
    diagram: 'storeForward',
    chart: 'httpCompare',
    worked: {
      title: 'Original analogue: 4 packets, 3 links',
      steps: [
        'P = 4 packets, each L = 5,000 bits. N = 3 links at R = 1 Mbps. Ignore prop.',
        'L/R = 5000/1e6 = 5 ms.',
        'T = (3 + 4 − 1)·5 ms = 6·5 = 30 ms.',
        'Check: first packet takes 15 ms end-to-end; then three more packet times of 5 ms → 30 ms.',
      ],
    },
  },

  'm-bayes': {
    id: 'm-bayes',
    course: 'cs5489',
    title: 'Bayes classifiers',
    minutes: 60,
    concepts: [
      {
        heading: 'Bayes decision rule',
        body: 'Choose the class that maximizes posterior P(C|x) ∝ P(x|C) P(C). With equal losses, MAP classification minimizes error probability under the model.',
      },
      {
        heading: 'Gaussian classifier',
        body: 'If class-conditionals are Gaussian, the decision boundary depends on means and covariances. Equal isotropic covariances give linear boundaries. Different covariances give quadratic boundaries.',
      },
      {
        heading: 'Naive Bayes',
        body: 'Assume features are conditionally independent given the class. That turns a high-dimensional density into a product of 1D densities. It is often surprisingly strong as a baseline.',
      },
    ],
    formulas: [
      'P(C|x) = P(x|C)P(C) / P(x)',
      'Decide argmax_C [log P(x|C) + log P(C)]<br><span class="formula-note">In words: for each class C, add log(likelihood) + log(prior). Pick the class with the largest total.</span>',
    ],
    diagram: 'bayesFlow',
    chart: 'gaussianBoundary',
  },
  'm-discriminative': {
    id: 'm-discriminative',
    course: 'cs5489',
    title: 'Logistic regression and linear SVM',
    minutes: 60,
    concepts: [
      {
        heading: 'Logistic regression',
        body: 'Models P(y=1|x) with a sigmoid of a linear score w·x + b. Training usually minimizes cross-entropy (log loss) plus optional regularization.',
      },
      {
        heading: 'Linear SVM',
        body: 'Seeks a max-margin separator. Soft-margin SVM allows slack variables and trades margin size against training errors via a regularization parameter C (or λ).',
      },
      {
        heading: 'Regularized risk',
        body: 'Empirical risk + λ·penalty(w). Stronger regularization shrinks weights, raises bias, lowers variance. Too strong underfits; too weak overfits.',
      },
    ],
    formulas: [
      'σ(z) = 1 / (1 + e^{-z})',
      'Log loss ≈ −[y log p + (1−y) log(1−p)]<br><span class="formula-note">In words: binary cross-entropy for yes/no tasks = minus the logarithm of the probability the model gave to the TRUE answer. Lower is better.</span>',
      'Soft-margin idea: minimize ½||w||² + C Σ ξ_i<br><span class="formula-note">In words (Σ = add up): keep the margin wide, and add up a penalty for every point that is inside the margin or on the wrong side. C sets how heavy that penalty is.</span>',
    ],
    diagram: 'margin',
    chart: 'regPath',
  },
  'm-nonlinear': {
    id: 'm-nonlinear',
    course: 'cs5489',
    title: 'Kernels and ensembles',
    minutes: 50,
    concepts: [
      {
        heading: 'Kernel trick',
        body: 'Replace inner products with a kernel k(x,x′) that corresponds to an inner product in a feature space. Kernel SVM can separate data that are not linearly separable in the input space.',
      },
      {
        heading: 'AdaBoost',
        body: 'Builds a strong classifier from weighted weak learners. Misclassified points get higher weight in later rounds.',
      },
      {
        heading: 'Random forests',
        body: 'Bag many trees on bootstrap samples with feature randomness, then average or vote. Reduces variance relative to a single deep tree.',
      },
    ],
    formulas: [
      'RBF kernel: k(x,x′) = exp(−γ ||x−x′||²)',
    ],
    diagram: 'kernelMap',
    chart: null,
  },
  'm-regression': {
    id: 'm-regression',
    course: 'cs5489',
    title: 'Regression and learning curves',
    minutes: 55,
    concepts: [
      {
        heading: 'Linear regression',
        body: 'Predict a real value with w·x + b. Least squares minimizes squared error. Closed form exists with the normal equations; gradient methods scale better.',
      },
      {
        heading: 'Bias–variance lens',
        body: 'Underfitting: train and validation errors both high. Overfitting: train error low, validation error high and diverging. Data mismatch: train looks good, validation looks like a different world.',
      },
    ],
    formulas: [
      'MSE = (1/n) Σ (y_i − ŷ_i)²<br><span class="formula-note">In words (Σ = add up): for every example, square the gap between the true number y and the predicted number ŷ, add those squares, then divide by the number of examples n.</span>',
    ],
    diagram: null,
    chart: 'lossCurves',
  },
  'm-unsupervised': {
    id: 'm-unsupervised',
    course: 'cs5489',
    title: 'PCA and clustering',
    minutes: 60,
    concepts: [
      {
        heading: 'PCA',
        body: 'Finds orthogonal directions of maximum variance. Projecting onto the top eigenvectors compresses data while keeping the dominant signal. Useful before classical models; deep nets often learn their own features.',
      },
      {
        heading: 'K-means',
        body: 'Alternate: assign points to nearest centroid, then recompute centroids. Minimizes within-cluster sum of squares. Sensitive to initialization and assumes spherical clusters.',
      },
      {
        heading: 'GMM / EM (sketch)',
        body: 'Soft clustering with Gaussian components. E-step estimates responsibilities; M-step updates means, covariances, and weights. EM climbs a likelihood surface, not always global.',
      },
    ],
    formulas: [
      'PCA: eigenvectors of the covariance matrix',
      'K-means objective: Σ_i ||x_i − μ_{z_i}||²<br><span class="formula-note">In words (Σ = add up): for every point, square its distance to the centre of its own cluster, then add those up. Smaller is better.</span>',
    ],
    diagram: 'emLoop',
    chart: 'pcaVar',
  },
  'm-nn': {
    id: 'm-nn',
    course: 'cs5489',
    title: 'Neural networks essentials (after the primer)',
    minutes: 55,
    concepts: [
      {
        heading: 'Prerequisite',
        body: 'Finish the CS5489 words lesson (m-primer) on the schedule first. That focus desk explains class, image numbers, dense layers, logits, softmax, and cross-entropy with visuals. This lesson only reviews them in exam order.',
      },
      {
        heading: 'Dense / fully connected stage (sometimes called MLP)',
        body: 'After you have a list of numbers, a dense stage mixes the whole list into a few scores (one per class). “MLP” is only a nickname for stacked dense stages. Prefer writing “dense layers” or “fully connected layers,” and define MLP if you use that word.',
      },
      {
        heading: 'Training in plain words',
        body: 'Show the recipe many labelled photos. Measure how wrong it is with a penalty (cross-entropy for classification). Adjust the recipe’s knobs a little so the penalty gets smaller. Repeat. You do not hand-compute gradients in this written part.',
      },
      {
        heading: 'Output for multi-class',
        body: 'Last dense stage → raw class scores (logits) → softmax shares that add to 1 → pick the class with the largest share.',
      },
    ],
    formulas: [
      'Predicted class = the class with the largest softmax probability (argmax is only a short name)',
      'Cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better.<br><span class="formula-note">Worked: if the true class got 0.70, loss = −log(0.70) ≈ 0.36 (good). If it got 0.20, loss = −log(0.20) ≈ 1.61 (bad). Why no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives. Exam symbol you may see: L = −Σ_c y_c log p_c.</span>',
    ],
    worked: {
      title: 'Three raw scores → prediction',
      steps: [
        'Raw scores 2.0, 1.0, 0.1 become about 0.66, 0.24, 0.10 after softmax.',
        'They add to 1.',
        'Predicted class is the first one (largest share).',
      ],
    },
  },
  'm-cnn': {
    id: 'm-cnn',
    course: 'cs5489',
    title: 'CNN design for QE-style questions (plain first)',
    minutes: 75,
    concepts: [
      {
        heading: 'Prerequisite',
        body: 'If filter, ReLU, MaxPool, flatten, or softmax still feel fuzzy, reopen the CS5489 words lesson (m-primer) before this lesson. Do not memorise a table of words you cannot explain.',
      },
      {
        heading: 'What markers usually want',
        body: 'A short task sentence (image size, colour/gray, number of classes). A table of stages with output sizes. At least one size calculation. Softmax + cross-entropy named in words. Then augmentation, curves, and one systems twist in later parts.',
      },
      {
        heading: 'Picture recipe stages in order',
        body: 'Convolution (scan patches) → ReLU (negatives to 0) → MaxPool (keep largest in a window) → repeat → Flatten (grid to list) → dense stages → softmax shares → pick largest share.',
      },
      {
        heading: 'Size formula (one side of the grid)',
        body: 'out = floor((in + 2p − k)/s) + 1. in = input width/height, p = padding, k = filter size, s = stride, floor = round down. Always write what each number is.',
      },
    ],
    formulas: [
      'out = floor((in + 2p − k)/s) + 1',
      'Flatten length = H × W × C',
      'Predicted class = the class with the largest softmax probability (argmax is only a short name)',
    ],
    worked: {
      title: 'One size step',
      steps: [
        'Input width 128, pad 1, filter 3, stride 1.',
        'out = floor((128 + 2 − 3)/1) + 1 = 128.',
        'So width and height stay 128; only the number of feature types changes.',
      ],
    },
  },
  'm-cnn-train': {
    id: 'm-cnn-train',
    course: 'cs5489',
    title: 'Augmentation, curves, and compression',
    minutes: 70,
    concepts: [
      {
        heading: 'Augmentation must respect the label',
        body: 'Use flips, small rotations, crops, brightness/contrast, blur, or noise only when they keep the class meaning. If all training bottles face one way and orientation is meaningful, do not randomly flip in a way that invents impossible views without also fixing labels. Sample notes stress diversity without wrecking class cues.',
      },
      {
        heading: 'Read the curves',
        body: 'Overfitting: train loss ↓ while val loss ↑. Underfitting: both losses stay high. Data mismatch: train looks fine, val looks systematically worse because the domains differ (camera, lighting, background). Fixes differ: regularization/more data vs bigger model/longer training vs collect representative data / targeted aug / consistent preprocessing.',
      },
      {
        heading: 'Deploy on a small GPU',
        body: 'Reduce channels, depth, or input resolution; use depthwise-separable convs; prune; distill; quantize; replace huge dense layers with global average pooling. State the accuracy–compute tradeoff.',
      },
    ],
    formulas: [],
    diagram: 'diagFlow',
    chart: 'overfitCurves',
  },

  'review-w1': {
    id: 'review-w1',
    course: 'both',
    title: 'Week 1 review desk',
    minutes: 60,
    concepts: [
      {
        heading: 'How to use this day',
        body: 'Open Progress, filter failed checkpoints, rework those lessons only. Rework one multiplexing calculation and one Bayes decision by hand.',
      },
    ],
    formulas: [],
    diagram: null,
    chart: null,
  },
  'review-w2': {
    id: 'review-w2',
    course: 'both',
    title: 'Week 2 review desk',
    minutes: 60,
    concepts: [
      {
        heading: 'Timed micro-set',
        body: 'Spend 45 minutes writing: one HTTP timing, one Reno cwnd reading, one NAT/forwarding short answer, one PCA/k-means short answer, one softmax/cross-entropy definition.',
      },
    ],
    formulas: [],
    diagram: null,
    chart: null,
  },
  'practice-csn': {
    id: 'practice-csn',
    course: 'cs5222',
    title: 'CSN practice block',
    minutes: 80,
    concepts: [
      {
        heading: 'Coverage checklist',
        body: 'Multiplexing probability, HTTP timing variants, TCP reliability list, TimeoutInterval arithmetic, Reno interval identification, forwarding vs routing, NAT, one wireless MAC point.',
      },
    ],
    formulas: [],
    diagram: 'renoFlow',
    chart: 'cwndPlot',
  },
  'practice-mnc': {
    id: 'practice-mnc',
    course: 'cs5489',
    title: 'CS5489 practice block',
    minutes: 90,
    concepts: [
      {
        heading: '50-mark shape',
        body: 'Invent a small image task (3–K classes). Write: (b1) architecture table with RF, (b2) augmentation plan, (b3) diagnose a sketched train/val curve, (b4) shrink the model for embedded deployment or fix a sliding-window weakness.',
      },
    ],
    formulas: [],
    diagram: 'cnnStack',
    chart: 'overfitCurves',
  },
  'remediation': {
    id: 'remediation',
    course: 'both',
    title: 'Remediation day',
    minutes: 70,
    concepts: [
      {
        heading: 'Rule',
        body: 'No new topics. Only redo lessons linked to checkpoints scored below 70% or marked failed.',
      },
    ],
    formulas: [],
    diagram: null,
    chart: null,
  },
  'mock-exam': {
    id: 'mock-exam',
    course: 'both',
    title: 'Dual-section mock',
    minutes: 120,
    concepts: [
      {
        heading: 'Protocol',
        body: 'Closed notes. ~50 minutes CSN-style multi-part, ~50 minutes CS5489 CNN block, ~20 minutes self-mark using your notes afterward. Target comfort above the 54.5 pass line with margin.',
      },
    ],
    formulas: [],
    diagram: null,
    chart: null,
  },
  'eve-review': {
    id: 'eve-review',
    course: 'both',
    title: 'Eve review',
    minutes: 60,
    concepts: [
      {
        heading: 'Pack a one-page sheet (for study only)',
        body: 'Networks: delay terms, binomial multiplexing, HTTP RTT counts, TCP timeout formulas, Reno phases, NAT fields. ML: Bayes rule, log loss, softmax, CNN size/RF formulas, overfit vs mismatch fixes. The real exam is closed-book, so this sheet is a memory aid tonight only.',
      },
    ],
    formulas: [],
    diagram: 'layers',
    chart: null,
  },
  'exam-day': {
    id: 'exam-day',
    course: 'exam',
    title: 'Exam day',
    minutes: 30,
    concepts: [
      {
        heading: 'Morning',
        body: 'Light skim only. Confirm venue LT-5 and 14:00 start. Bring approved calculator if you use one. Attempt Question area CSN (CS5222) and MNC part (b) CS5489 unless you deliberately switch to part (a).',
      },
      {
        heading: 'During the paper',
        body: 'Read all four question stems briefly, pick two, allocate ~55 minutes each with a 10-minute buffer. For CNN design, write the table first. For networking calculations, draw before arithmetic.',
      },
    ],
    formulas: [],
    diagram: null,
    chart: null,
  },
};
