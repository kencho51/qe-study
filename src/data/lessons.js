/** Original teaching content derived from syllabus + past-paper topic patterns. */
export const lessons = {
  'n-overview': {
    id: 'n-overview',
    course: 'cs5222',
    title: 'Network overview: edges, core, and performance',
    minutes: 45,
    concepts: [
      {
        heading: 'What a network is doing',
        body: 'Hosts at the edge run applications. The network core is a mesh of packet switches (routers and link-layer switches) that forward datagrams. Access networks connect hosts to the edge router. Packets are self-contained chunks of data with headers that guide forwarding.',
      },
      {
        heading: 'Four delay components',
        body: 'Nodal processing delay, queuing delay, transmission delay (L/R), and propagation delay (d/s). End-to-end delay is roughly the sum along the path. Throughput is the rate of successful bit delivery. Loss happens when queues overflow or packets are dropped by policy.',
      },
      {
        heading: 'Circuit vs packet switching',
        body: 'Circuit switching reserves capacity for a call. Packet switching shares links statistically. If users are bursty, packet switching can support more users for the same peak capacity, at the cost of variable delay and possible congestion.',
      },
    ],
    formulas: [
      'Transmission delay = L / R  (packet length over link rate)',
      'Propagation delay = d / s  (distance over propagation speed)',
      'Utilization U = average arrival rate × service time (for simple queues)',
    ],
    diagram: 'layers',
    chart: null,
  },
  'n-packet-switch': {
    id: 'n-packet-switch',
    course: 'cs5222',
    title: 'Statistical multiplexing calculations',
    minutes: 50,
    concepts: [
      {
        heading: 'When the queue grows',
        body: 'Suppose N users share a link of rate R. Each user sends at peak rate r when active, and is active with probability p. If packet switching is used, the aggregate instantaneous demand exceeds R whenever too many users are active at once. For the classic QE style question, the queue grows when the number of simultaneously active users k satisfies k·r > R, i.e. k > R/r.',
      },
      {
        heading: 'Binomial model',
        body: 'If users are independent, the number of active users is Binomial(N, p). The fraction of time the queue grows is the probability that K > R/r. Compute it by summing binomial probabilities. Use 1M = 10^6 when the paper says so.',
      },
    ],
    formulas: [
      'P(K = k) = C(N,k) p^k (1-p)^{N-k}',
      'Queue grows when k > floor(R/r)  (strictly when k·r > R)',
    ],
    diagram: 'mux',
    chart: 'muxProb',
    worked: {
      title: 'Worked pattern (2020 Q1a style)',
      steps: [
        'N=5 users, R=5 Mbps, each sends at r=2 Mbps when active, p=0.3.',
        'Queue grows when k·2 > 5, so k ≥ 3.',
        'P(K≥3) = P(3)+P(4)+P(5) with Binomial(5,0.3).',
        'Compute C(5,3)(0.3)^3(0.7)^2 + C(5,4)(0.3)^4(0.7) + C(5,5)(0.3)^5.',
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
        heading: 'Non-persistent HTTP',
        body: 'Each object needs a new TCP connection. A typical cost is 2 RTT per object (one RTT to set up TCP, one RTT for request/response), plus transmission time. The base HTML is fetched first; then referenced objects are fetched.',
      },
      {
        heading: 'Persistent HTTP',
        body: 'The TCP connection stays open. After the first handshake, additional objects can be requested without new handshakes. Pipelining or careful parallel use of a few connections reduces idle RTT waits.',
      },
      {
        heading: 'Parallel connections',
        body: 'Browsers open several TCP connections to the same server. That overlaps RTTs and transmission. Exam questions often give RTTHTTP and ask for total time under non-persistent, persistent, and parallel cases. Draw the timeline.',
      },
    ],
    formulas: [
      'Non-persistent, 1 connection: ~ 2 RTT_0 + Σ (2 RTT_i + L_i/R) depending on what is neglected',
      'Often papers neglect transmission of small objects and focus on RTT counts',
    ],
    diagram: 'httpTimeline',
    chart: 'httpCompare',
  },
  'n-transport': {
    id: 'n-transport',
    course: 'cs5222',
    title: 'UDP and TCP reliable transfer',
    minutes: 60,
    concepts: [
      {
        heading: 'UDP',
        body: 'Connectionless, minimal header (ports, length, checksum). No built-in reliability, ordering, or congestion control. Applications that want fine control over timing (or that implement reliability themselves) often choose UDP.',
      },
      {
        heading: 'TCP reliability toolkit',
        body: 'Typical exam answer lists: (1) sequence numbers, (2) cumulative ACKs, (3) checksums, (4) retransmission timers / timeout-based retransmission, often with fast retransmit on duplicate ACKs. Together these create a reliable byte stream over IP.',
      },
      {
        heading: 'Checksum scope',
        body: 'TCP checksum covers TCP header, payload, and a pseudo-header with IP addresses. If a source or destination IP changes in transit without updating the checksum, the checksum fails. That is why naive middlebox address rewriting breaks TCP unless checksums are fixed.',
      },
    ],
    formulas: [
      'EstimatedRTT ← (1-α)·EstimatedRTT + α·SampleRTT',
      'DevRTT ← (1-β)·DevRTT + β·|SampleRTT − EstimatedRTT|',
      'TimeoutInterval ← EstimatedRTT + 4·DevRTT',
    ],
    diagram: 'tcpReliable',
    chart: 'rttEstimate',
  },
  'n-congestion': {
    id: 'n-congestion',
    course: 'cs5222',
    title: 'TCP Reno congestion control',
    minutes: 65,
    concepts: [
      {
        heading: 'Slow start',
        body: 'cwnd grows exponentially (roughly doubles each RTT) until it hits ssthresh or loss is detected. Goal: probe available capacity quickly.',
      },
      {
        heading: 'Congestion avoidance',
        body: 'After ssthresh, cwnd grows roughly linearly (about +1 MSS per RTT). This is AIMD: additive increase, multiplicative decrease on loss.',
      },
      {
        heading: 'Loss signals',
        body: 'Triple duplicate ACKs trigger fast retransmit and fast recovery (cwnd cut, often to about half, then linear growth). A timeout is harsher: ssthresh ← cwnd/2, cwnd ← 1 MSS, return to slow start.',
      },
    ],
    formulas: [
      'Slow start: cwnd ← cwnd + MSS per ACK (exponential in RTT time)',
      'Congestion avoidance: cwnd ← cwnd + MSS·(MSS/cwnd) per ACK ≈ +1 MSS/RTT',
      'On triple dup ACK (Reno): ssthresh ← cwnd/2, then fast recovery',
    ],
    diagram: 'renoFlow',
    chart: 'cwndPlot',
  },
  'n-network': {
    id: 'n-network',
    course: 'cs5222',
    title: 'Network layer: forwarding, routing, NAT, SDN',
    minutes: 65,
    concepts: [
      {
        heading: 'Forwarding vs routing',
        body: 'Forwarding is the local action: look up the arriving datagram’s destination in the forwarding table and send it out the chosen link. Routing is the network-wide process that computes those tables (OSPF, BGP, and so on).',
      },
      {
        heading: 'Longest prefix match',
        body: 'When multiple prefixes match a destination, the router chooses the longest (most specific) matching prefix.',
      },
      {
        heading: 'NAT',
        body: 'A NAT router rewrites private source addresses/ports to a public address/port, keeping a translation table so return traffic maps back. It lets many hosts share few public IPv4 addresses, at the cost of end-to-end transparency.',
      },
      {
        heading: 'SDN sketch',
        body: 'Control plane is logically centralized. Switches match on richer header fields and apply actions installed by a controller. Data plane still forwards at line rate.',
      },
    ],
    formulas: [],
    diagram: 'forwardRoute',
    chart: null,
  },
  'n-link-wireless': {
    id: 'n-link-wireless',
    course: 'cs5222',
    title: 'Link layer and wireless essentials',
    minutes: 50,
    concepts: [
      {
        heading: 'Link layer jobs',
        body: 'Framing, link access (MAC), reliable delivery on some links, error detection/correction. Ethernet and Wi‑Fi are the common cases.',
      },
      {
        heading: 'ARP',
        body: 'Maps IP addresses to link-layer MAC addresses on a LAN. Hosts cache ARP replies.',
      },
      {
        heading: 'Wireless CSMA/CA',
        body: 'Wi‑Fi senses the channel and uses collision avoidance (often with ACK and optional RTS/CTS) because collision detection like wired Ethernet is hard at radio receivers.',
      },
    ],
    formulas: [],
    diagram: 'wifiAccess',
    chart: null,
  },
  'n-calc-bootcamp': {
    id: 'n-calc-bootcamp',
    course: 'cs5222',
    title: 'Calculation bootcamp',
    minutes: 70,
    concepts: [
      {
        heading: 'Method',
        body: 'For every timing question: (1) list given RTTs and sizes, (2) draw connection setup vs request/response, (3) mark parallel overlaps, (4) only then multiply. For RTT estimators, iterate SampleRTT updates in order.',
      },
    ],
    formulas: [
      'TimeoutInterval = EstimatedRTT + 4·DevRTT',
      'Fraction of time queue grows = Σ_{k:k r > R} Binom(N,k,p)',
    ],
    diagram: 'httpTimeline',
    chart: 'rttEstimate',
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
      'Decide argmax_C [log P(x|C) + log P(C)]',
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
      'Log loss ≈ −[y log p + (1−y) log(1−p)]',
      'Soft-margin idea: minimize ½||w||² + C Σ ξ_i',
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
      'MSE = (1/n) Σ (y_i − ŷ_i)²',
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
      'K-means objective: Σ_i ||x_i − μ_{z_i}||²',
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
        body: 'Finish Past-paper studio → CS5489 words you will need first. That primer explains class, image numbers, dense layers, logits, softmax, and cross-entropy with tiny examples. This lesson only reviews them in exam order.',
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
      'Predicted class = class with largest softmax probability (argmax is only a short name)',
      'L = − Σ_c y_c log p_c   (cross-entropy; lower is better)',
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
        body: 'If filter, ReLU, MaxPool, flatten, or softmax still feel fuzzy, reopen the primer cards before this lesson. Do not memorise a table of words you cannot explain.',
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
      'Predicted class = class with largest p_c',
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
