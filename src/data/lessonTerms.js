/**
 * Per-lesson sticky rail terms for CS5489 / CS5222 focus desks.
 * Plain words first. Exam word second. Tiny examples when helpful.
 * No em-dashes in study prose.
 */

import { cs5489Primer } from './cs5489Primer.js';
import { cs5222Primer } from './cs5222Primer.js';

function fromPrimer(primer, id) {
  const c = primer.cards.find((x) => x.id === id);
  if (!c) throw new Error(`Missing primer card: ${id}`);
  return {
    id: c.id,
    title: c.title.replace(/^\d+\.\s*/, ''),
    examWord: c.examWord,
    plain: c.plain,
    example: c.example,
  };
}

const m = (id) => fromPrimer(cs5489Primer, id);
const n = (id) => fromPrimer(cs5222Primer, id);

/** Extra topic cards not already in the primers. */
const EXTRA = {
  prior: {
    id: 'prior',
    title: 'Prior belief about a class',
    examWord: 'prior P(C)',
    plain:
      'Before looking at the data, how common is each class? If metal cans are rare on the belt, their prior is small.',
    example: 'P(metal) = 0.2, P(plastic) = 0.5, P(neither) = 0.3. Priors must add to 1.',
  },
  likelihood: {
    id: 'likelihood',
    title: 'How well the data fit a class',
    examWord: 'likelihood P(x|C)',
    plain:
      'After you assume a class, how likely is the observed feature vector under that class model?',
    example: 'Tall shiny object: P(x|metal) may be larger than P(x|plastic).',
  },
  posterior: {
    id: 'posterior',
    title: 'Belief after seeing the data',
    examWord: 'posterior P(C|x)',
    plain:
      'Combine prior and likelihood with Bayes rule. Pick the class with the largest posterior (or largest log likelihood + log prior).',
    example: 'P(C|x) ∝ P(x|C) P(C). Then pick the class with the largest value of that product.',
  },
  map: {
    id: 'map',
    title: 'MAP decision',
    examWord: 'MAP = maximum a posteriori',
    plain:
      'Choose the class that maximises the posterior. On the exam you often maximise log P(x|C) + log P(C) instead of the raw product.',
    example: 'For each class, add log(likelihood) + log(prior). Pick the class with the largest total.',
  },
  naiveBayes: {
    id: 'naiveBayes',
    title: 'Naive Bayes shortcut',
    examWord: 'naive Bayes / conditional independence',
    plain:
      'Pretend features are independent given the class so the likelihood factors into a product of one-feature terms. Fast, but the independence is often only approximate.',
    example: 'P(x|C) ≈ Π_j P(x_j|C).',
  },
  gaussianCls: {
    id: 'gaussianCls',
    title: 'Gaussian class model',
    examWord: 'Gaussian / quadratic or linear discriminant',
    plain:
      'Each class is modelled as a bell-shaped cloud in feature space (mean and covariance). Comparing those clouds gives a decision rule.',
    example: 'Same covariance for every class → linear boundary. Different covariances → quadratic boundary.',
  },
  logistic: {
    id: 'logistic',
    title: 'Logistic regression',
    examWord: 'logistic regression; sigmoid',
    plain:
      'A straight weighted sum of features is pushed through a sigmoid to get a probability between 0 and 1 for the positive class.',
    example: 'p = σ(w·x + b) = 1 / (1 + e^{-(w·x+b)}). Train by cutting log loss.',
  },
  margin: {
    id: 'margin',
    title: 'Margin of a linear classifier',
    examWord: 'margin; support vectors',
    plain:
      'For an SVM, the margin is the empty strip between the decision line and the nearest training points. A larger margin usually generalises better. Those nearest points are the support vectors.',
    example: 'Soft-margin SVM also allows a few points inside the strip, paid for by slack variables ξ_i and a cost C.',
  },
  regularisation: {
    id: 'regularisation',
    title: 'Regularisation (keep weights small)',
    examWord: 'L2 regularisation; risk = loss + penalty',
    plain:
      'Add a penalty for large weights so the model cannot twist itself to memorise noise. Stronger penalty → simpler boundary.',
    example: 'Minimise average loss + (λ/2)||w||². Larger λ → stronger shrink.',
  },
  kernel: {
    id: 'kernel',
    title: 'Kernel trick',
    examWord: 'kernel; RBF kernel',
    plain:
      'Instead of inventing new features by hand, a kernel measures similarity between points. The classifier can then draw curved boundaries in the original space.',
    example: 'RBF: k(x,x′) = exp(−γ ||x−x′||²). Nearby points get similarity near 1.',
  },
  adaboost: {
    id: 'adaboost',
    title: 'AdaBoost',
    examWord: 'AdaBoost; weak learner',
    plain:
      'Train many simple classifiers in sequence. After each round, up-weight the training points that were wrong so the next weak learner focuses on them. Combine all weak learners into a strong vote.',
    example: 'Round 1 errs on hard cans → those cans get larger weight → round 2 cares more about them.',
  },
  randomForest: {
    id: 'randomForest',
    title: 'Random forest',
    examWord: 'random forest; bagging',
    plain:
      'Grow many decision trees on bootstrap samples, and at each split only look at a random subset of features. Average (or majority-vote) their answers.',
    example: 'RF = bagging + random feature subsets. Reduces variance versus one deep tree.',
  },
  mse: {
    id: 'mse',
    title: 'Mean squared error',
    examWord: 'MSE',
    plain:
      'Average of squared gaps between predicted numbers and true numbers. Lower is better for regression.',
    example: 'MSE = (1/n) Σ (y_i − ŷ_i)². In words: square each gap (true minus predicted), add them up, divide by n.',
  },
  biasVariance: {
    id: 'biasVariance',
    title: 'Bias vs variance',
    examWord: 'bias-variance tradeoff',
    plain:
      'Bias: the model is too simple and systematically misses the true pattern. Variance: the model wiggles too much when the training set changes. Underfit ≈ high bias. Overfit ≈ high variance.',
    example: 'Straight line on a curve → high bias. Degree-20 polynomial on few points → high variance.',
  },
  learningCurve: {
    id: 'learningCurve',
    title: 'Learning curve',
    examWord: 'train vs validation curve',
    plain:
      'Plot error (or accuracy) against training set size or training epochs. A large train/val gap that stays open often means overfitting.',
    example: 'Train accuracy 99%, val accuracy 70% and falling → say overfitting, then list fixes.',
  },
  pca: {
    id: 'pca',
    title: 'PCA',
    examWord: 'principal component analysis',
    plain:
      'Find new axes that capture the most spread in the data. Keep the top few axes to compress the data while keeping most variance.',
    example: 'First principal component = direction of largest variance (eigenvector of the covariance matrix).',
  },
  kmeans: {
    id: 'kmeans',
    title: 'K-means',
    examWord: 'K-means clustering',
    plain:
      'Pick K centres. Assign each point to the nearest centre. Move each centre to the mean of its points. Repeat until stable.',
    example: 'Objective: minimise Σ ||x_i − μ_{cluster(i)}||². In words: add up the squared distance from every point to its own cluster centre.',
  },
  em: {
    id: 'em',
    title: 'EM for mixtures',
    examWord: 'EM; Gaussian mixture model (GMM)',
    plain:
      'Soft clustering: each point has a probability of belonging to each Gaussian blob. E-step estimates those soft memberships. M-step updates each blob’s mean, covariance, and weight.',
    example: 'Unlike hard K-means, a point can be 70% in blob A and 30% in blob B.',
  },
  backprop: {
    id: 'backprop',
    title: 'Backpropagation',
    examWord: 'backprop; gradient descent',
    plain:
      'Compute how much each weight contributed to the loss, then nudge weights a little to reduce the loss. You do not derive gradients by hand on this QE part, but you should name the idea.',
    example: 'Forward pass → loss → backward pass → update w ← w − η ∇L.',
  },
  epoch: {
    id: 'epoch',
    title: 'Epoch and batch',
    examWord: 'epoch; mini-batch',
    plain:
      'One epoch = one full pass over the training set. A mini-batch is a small group of examples used for one update step.',
    example: '1000 images, batch size 50 → about 20 updates per epoch.',
  },
  receptiveField: {
    id: 'receptiveField',
    title: 'Receptive field (RF)',
    examWord: 'receptive field',
    plain:
      'How large a patch of the original photo one cell in a deep layer can see. Early layers see tiny patches. After more conv/pool steps, each cell sees a bigger patch, so RF grows (it does not shrink).',
    example: 'After several 3×3 convs and 2×2 pools, one deep cell may see a 40×40 region of the input.',
  },
  spatialSize: {
    id: 'spatialSize',
    title: 'Spatial size of a feature map',
    examWord: 'spatial size H×W',
    plain:
      'Height and width of one feature grid after a filter or pool step. Use the size formula. Channels are a separate count of feature types.',
    example: 'in=256, k=5, p=0, s=1 → out = (256−5)+1 = 252 on each side.',
  },
  bce: {
    id: 'bce',
    title: 'Binary cross-entropy',
    examWord: 'BCE; sigmoid + BCE',
    plain:
      'For yes/no (one probability), use a sigmoid output and binary cross-entropy loss instead of softmax + categorical CE.',
    example: 'Parked? yes/no head → sigmoid + BCE. Three-class type head → softmax + CE.',
  },
  dropout: {
    id: 'dropout',
    title: 'Dropout',
    examWord: 'dropout',
    plain:
      'During training, randomly turn off some dense units so the network cannot rely on one exact path. At test time, use all units.',
    example: 'Common after large dense layers when you see overfitting.',
  },
  compression: {
    id: 'compression',
    title: 'Model compression',
    examWord: 'pruning; quantisation; distillation; fewer channels',
    plain:
      'Shrink a trained network so a small GPU or phone can run it: remove weak weights, use fewer bits, train a smaller student, or cut channel counts.',
    example: 'Embedded GPU answer: fewer filters, smaller dense width, 8-bit weights, knowledge distillation.',
  },
  slidingWindow: {
    id: 'slidingWindow',
    title: 'Sliding-window detector',
    examWord: 'sliding window',
    plain:
      'Cut a big photo into many overlapping patches and classify each patch. Simple, but slow because neighbouring patches redo almost the same work.',
    example: 'Fix ideas: larger stride, shared CNN features (region proposal / fully convolutional style), or a detector head.',
  },
  multitask: {
    id: 'multitask',
    title: 'Multi-task heads',
    examWord: 'multi-task learning; shared backbone',
    plain:
      'One shared picture recipe, then two or more output heads (example: class head + parked head + angle head). Total loss is a weighted sum of head losses.',
    example: 'L = λ1 L_cls + λ2 L_park + λ3 L_angle.',
  },
  embedding: {
    id: 'embedding',
    title: 'Embedding / metric learning',
    examWord: 'embedding; closed-set vs open-set',
    plain:
      'Map each photo to a fingerprint vector. Compare fingerprints instead of forcing a fixed list of class names. Helps when new IDs appear later.',
    example: 'Closed K-class softmax fails when ID K+1 appears. Embedding + nearest neighbour can enrol new IDs.',
  },
  mux: {
    id: 'mux',
    title: 'Statistical multiplexing',
    examWord: 'statistical multiplexing',
    plain:
      'Many bursty users share one link. Average load can stay under capacity even if peak demand of all users together would exceed capacity.',
    example: 'Queue grows only in slots where active users × rate > link rate.',
  },
  binomial: {
    id: 'binomial',
    title: 'Binomial active-user model',
    examWord: 'binomial probability',
    plain:
      'If each of N users is independently active with probability p, the number of active users follows a binomial distribution.',
    example: 'P(K=k) = C(N,k) p^k (1−p)^{N−k}. Queue grows when k·r > R.',
  },
  persistent: {
    id: 'persistent',
    title: 'Persistent vs non-persistent HTTP',
    examWord: 'HTTP persistence; parallel connections',
    plain:
      'Non-persistent: new TCP handshake per object (extra RTTs). Persistent: reuse one connection. Parallel: open several connections at once to fetch objects side by side.',
    example: 'RTT-only persistent sketch: 1 RTT handshake + 1 RTT per object (plus tx if sizes are given).',
  },
  dns: {
    id: 'dns',
    title: 'DNS lookup cost',
    examWord: 'DNS RTT',
    plain:
      'Before the first HTTP fetch, the client may need a DNS lookup. Exam timing often adds one DNS RTT (or more if the paper says so).',
    example: 'Total ≈ DNS RTT + TCP handshake + object transfers.',
  },
  estimatedRtt: {
    id: 'estimatedRtt',
    title: 'EstimatedRTT and timeout',
    examWord: 'EstimatedRTT; DevRTT; TimeoutInterval',
    plain:
      'TCP tracks a smoothed RTT and a deviation. The retransmission timeout is EstimatedRTT plus a few deviations so ordinary jitter does not trigger a false timeout.',
    example: 'TimeoutInterval = EstimatedRTT + 4·DevRTT.',
  },
  tripleDup: {
    id: 'tripleDup',
    title: 'Triple duplicate ACK',
    examWord: 'triple dup ACK; fast retransmit',
    plain:
      'Three duplicate ACKs usually mean a segment was lost but later segments arrived. TCP often retransmits quickly (fast retransmit) and cuts the window less harshly than a full timeout.',
    example: 'Timeout → ssthresh ← cwnd/2, cwnd ← 1 MSS (typical Reno sketch). Triple dup → fast recovery path.',
  },
  forwarding: {
    id: 'forwarding',
    title: 'Forwarding vs routing',
    examWord: 'forwarding; routing',
    plain:
      'Forwarding: look up one packet in the local table and send it out the chosen port (local action). Routing: build or update those tables using algorithms across the network.',
    example: 'Longest-prefix lookup is forwarding. Dijkstra or distance vector is routing.',
  },
  arp: {
    id: 'arp',
    title: 'ARP and MAC vs IP',
    examWord: 'ARP; dest MAC vs dest IP',
    plain:
      'On the same subnet, the destination MAC is the target host. Across a router, the destination MAC becomes the gateway’s MAC while the destination IP stays the final host.',
    example: 'Remote delivery: dest IP unchanged, dest MAC = gateway. ARP finds that MAC.',
  },
  vlsm: {
    id: 'vlsm',
    title: 'Subnetting / VLSM idea',
    examWord: 'prefix length; usable hosts',
    plain:
      'Host bits = 32 − prefix length. Usable hosts = 2^(host bits) − 2 (drop network and broadcast). Block size = 2^(host bits).',
    example: '/26 → 6 host bits → 64 addresses → 62 usable.',
  },
  crc: {
    id: 'crc',
    title: 'CRC and Hamming distance',
    examWord: 'CRC; Hamming distance d',
    plain:
      'CRC is a checksum-style code that detects many bit errors on a link. Hamming distance d between codewords limits how many errors you can detect or correct.',
    example: 'Detect up to d−1 errors; correct up to floor((d−1)/2).',
  },
  csma: {
    id: 'csma',
    title: 'CSMA family',
    examWord: 'CSMA; CSMA/CD; CSMA/CA',
    plain:
      'CSMA: listen before talking. CSMA/CD (wired Ethernet): also abort if a collision is heard. Wi‑Fi often uses CSMA/CA (avoid collisions with waiting rules) because nodes may not hear each other.',
    example: 'CSMA/CD needs frame time ≥ 2 · d_prop so a collision can be detected before you finish sending.',
  },
  cacheDelay: {
    id: 'cacheDelay',
    title: 'Access-link delay with a cache',
    examWord: 'institutional cache; Δ/(1−Δβ)',
    plain:
      'Without a cache, many requests share a slow access link and wait grows with intensity. A cache serves hits locally so only misses load the access link.',
    example: 'Δ = L_avg / R_access. Access delay ≈ Δ / (1 − Δβ) when Δβ < 1. With miss rate m, use intensity m·Δβ for the access piece on misses.',
  },
  segmentation: {
    id: 'segmentation',
    title: 'Message segmentation',
    examWord: 'segmentation; store-and-forward pipeline',
    plain:
      'Cutting a big message into N packets lets switches pipeline: later packets can enter the path while earlier packets move ahead. That usually beats sending one giant blob hop by hop.',
    example: 'No split (H hops): ≈ H·(L/R). With N equal packets: ≈ H·(Lp/R) + (N−1)·(Lp/R) (ignore prop).',
  },
  cutThrough: {
    id: 'cutThrough',
    title: 'Cut-through vs store-and-forward',
    examWord: 'cut-through switching',
    plain:
      'Store-and-forward waits for the whole packet. Cut-through may start forwarding after the header, which can reduce delay but risks forwarding a bad packet.',
    example: 'Exam default is store-and-forward unless the paper names cut-through.',
  },
  e2e: {
    id: 'e2e',
    title: 'End-to-end delay sum',
    examWord: 'e2e delay',
    plain:
      'Add transmission on each link, propagation on each link, and any processing (and queuing if given). Keep units in seconds, then convert to ms if asked.',
    example: 'd = Σ (L/R_i) + Σ (d_i/s) + Σ d_proc. In words: add the transmission time L/R of every link, the propagation time of every link, and every processing delay.',
  },
  httpTx: {
    id: 'httpTx',
    title: 'HTTP timing with transmission',
    examWord: 'RTT + L/R accounting',
    plain:
      'When object sizes are given, each fetch pays RTTs for control plus L/R to push the bits. Persistent reuse removes repeated handshakes; parallel connections overlap waiting.',
    example: 'Persistent sketch: handshake + (RTT + L_html/R) then for each extra object (RTT + L_j/R), matching the paper’s assumptions.',
  },
  examPattern: {
    id: 'examPattern',
    title: 'CS5489 part (b) shape',
    examWord: 'architecture table → aug → curves → twist',
    plain:
      'Most QE part (b) papers want: (1) a CNN table with sizes, (2) sensible augmentation, (3) train/val curve diagnosis, (4) a twist such as sliding window, compression, or multi-task heads.',
    example: 'Write the size formula once, fill the table, then answer the twist in plain sentences.',
  },
  timedWrite: {
    id: 'timedWrite',
    title: 'Timed write habit',
    examWord: 'answer-book scaffold',
    plain:
      'On review days: pick one drill, start a timer, write formulas first, then numbers, then a one-line boxed answer with units. Do not hop pages for vocabulary; use this rail.',
    example: '25 minutes: one CSN numeric + one short CS5489 table.',
  },
  dualSection: {
    id: 'dualSection',
    title: 'Dual-section mock',
    examWord: 'CSN + MNC blocks',
    plain:
      'Treat the mock like the real written paper: one CS5222 calculation block and one CS5489 design block. Rest between blocks. Mark weak topics for remediation.',
    example: 'Stop at time even if unfinished. Note which formula you forgot.',
  },
  onePager: {
    id: 'onePager',
    title: 'One-page formula sheet (study only)',
    examWord: 'formula card',
    plain:
      'For eve review, rebuild a single page from memory: four delays, HTTP RTT patterns, Reno cwnd rules, prefix/hosts, ALOHA, CNN size formula, CE/softmax, curve fixes.',
    example: 'If you cannot rewrite a formula cold, that topic goes first tomorrow morning.',
  },
  examMorning: {
    id: 'examMorning',
    title: 'Exam-morning checklist',
    examWord: 'units; formula first; box the answer',
    plain:
      'Sleep and light review only. In the hall: write the formula, substitute with units, box the number. For CS5489, draw the table before decorating with jargon.',
    example: 'Bits and seconds before multiplying. Cable speed often 2×10^8 m/s.',
  },
};

function card(id) {
  if (EXTRA[id]) return EXTRA[id];
  // Prefer ML primer, then networks primer.
  try {
    return m(id);
  } catch {
    return n(id);
  }
}

function cards(...ids) {
  return ids.map((id) => card(id));
}

const LESSON_TERM_IDS = {
  'm-primer': [
    'class-task',
    'image-numbers',
    'model',
    'cnn',
    'conv',
    'pad-stride',
    'relu',
    'maxpool',
    'flatten',
    'mlp',
    'logits',
    'softmax',
    'argmax',
    'ce',
    'overfit-aug',
    'twists',
  ],
  'n-primer': [
    'packet',
    'bandwidth',
    'four-delays',
    'store-forward',
    'circuit-packet',
    'rtt',
    'tcp-udp',
    'cwnd-plain',
    'ip-subnet',
    'longest-prefix',
    'nat-plain',
    'routing-plain',
    'mac-plain',
    'gbn-sr',
    'units',
  ],

  'm-bayes': ['prior', 'likelihood', 'posterior', 'map', 'naiveBayes', 'gaussianCls', 'argmax'],
  'm-discriminative': ['logistic', 'margin', 'regularisation', 'logits', 'softmax'],
  'm-nonlinear': ['kernel', 'adaboost', 'randomForest', 'margin', 'regularisation'],
  'm-regression': ['mse', 'biasVariance', 'learningCurve', 'regularisation'],
  'm-unsupervised': ['pca', 'kmeans', 'em', 'biasVariance'],
  'm-nn': ['model', 'mlp', 'relu', 'logits', 'softmax', 'argmax', 'ce', 'backprop', 'epoch'],
  'm-cnn': [
    'cnn',
    'conv',
    'pad-stride',
    'spatialSize',
    'receptiveField',
    'relu',
    'maxpool',
    'flatten',
    'softmax',
    'argmax',
  ],
  'm-cnn-train': ['overfit-aug', 'learningCurve', 'dropout', 'compression', 'bce', 'ce'],
  'm-5489-exam-pattern': [
    'examPattern',
    'cnn',
    'spatialSize',
    'receptiveField',
    'softmax',
    'ce',
    'overfit-aug',
  ],
  'm-sliding-multitask': [
    'slidingWindow',
    'multitask',
    'embedding',
    'bce',
    'compression',
    'overfit-aug',
  ],

  'n-overview': ['packet', 'bandwidth', 'four-delays', 'store-forward', 'circuit-packet', 'units'],
  'n-packet-switch': ['circuit-packet', 'mux', 'binomial', 'bandwidth', 'units'],
  'n-http': ['rtt', 'persistent', 'dns', 'tcp-udp', 'units'],
  'n-transport': ['tcp-udp', 'rtt', 'estimatedRtt', 'gbn-sr', 'units'],
  'n-congestion': ['cwnd-plain', 'tripleDup', 'rtt', 'tcp-udp'],
  'n-network': ['forwarding', 'longest-prefix', 'nat-plain', 'arp', 'ip-subnet'],
  'n-routing': ['routing-plain', 'forwarding', 'longest-prefix'],
  'n-subnetting': ['ip-subnet', 'vlsm', 'longest-prefix', 'units'],
  'n-link-wireless': ['mac-plain', 'crc', 'csma', 'units'],
  'n-calc-bootcamp': [
    'four-delays',
    'store-forward',
    'rtt',
    'cwnd-plain',
    'gbn-sr',
    'vlsm',
    'units',
  ],
  'n-segmentation': ['segmentation', 'store-forward', 'packet', 'bandwidth', 'units'],
  'n-cache-access': ['cacheDelay', 'bandwidth', 'rtt', 'units'],
  'n-http-tx': ['httpTx', 'persistent', 'rtt', 'dns', 'units'],
  'n-gbn-sr': ['gbn-sr', 'tcp-udp', 'rtt', 'estimatedRtt'],
  'n-aloha-mac': ['mac-plain', 'csma', 'crc'],
  'n-prefix-arp': ['longest-prefix', 'arp', 'forwarding', 'nat-plain', 'vlsm'],
  'n-e2e-numeric': ['e2e', 'four-delays', 'store-forward', 'cutThrough', 'units'],

  'review-w1': [
    'four-delays',
    'mux',
    'rtt',
    'softmax',
    'cnn',
    'timedWrite',
    'units',
  ],
  'review-w2': [
    'cwnd-plain',
    'gbn-sr',
    'longest-prefix',
    'receptiveField',
    'overfit-aug',
    'timedWrite',
  ],
  'practice-csn': [
    'four-delays',
    'httpTx',
    'cwnd-plain',
    'longest-prefix',
    'gbn-sr',
    'mac-plain',
    'units',
    'timedWrite',
  ],
  'practice-mnc': [
    'examPattern',
    'spatialSize',
    'receptiveField',
    'softmax',
    'ce',
    'overfit-aug',
    'slidingWindow',
    'timedWrite',
  ],
  'remediation': [
    'units',
    'four-delays',
    'cwnd-plain',
    'softmax',
    'spatialSize',
    'timedWrite',
  ],
  'mock-exam': ['dualSection', 'units', 'examPattern', 'four-delays', 'timedWrite'],
  'eve-review': ['onePager', 'units', 'cwnd-plain', 'softmax', 'spatialSize', 'examPattern'],
  'exam-day': ['examMorning', 'units', 'four-delays', 'softmax', 'examPattern'],
};

const LESSON_FORMULA_CHIPS = {
  'm-primer': [
    'out = floor((in+2p−k)/s)+1',
    'flatten = H×W×C',
    'predict = largest softmax share',
  ],
  'n-primer': ['d_trans = L/R', 'd_prop = d/s', 'usable hosts = 2^(host bits)−2'],
  'm-bayes': ['P(C|x) ∝ P(x|C)P(C)', 'Pick the class with the largest log(likelihood) + log(prior)'],
  'm-discriminative': ['σ(z)=1/(1+e^{−z})', 'soft-margin: ½||w||² + C Σξ'],
  'm-nonlinear': ['RBF: exp(−γ||x−x′||²)'],
  'm-regression': ['MSE = (1/n)Σ(y−ŷ)² · in words: average of the squared gaps between true and predicted numbers'],
  'm-unsupervised': ['PCA eigenvectors', 'K-means: add up squared distances from each point to its cluster centre'],
  'm-nn': ['Predicted class = the class with the largest softmax probability', 'Cross-entropy loss = minus log of the probability given to the TRUE class (lower is better)'],
  'm-cnn': ['out = floor((in+2p−k)/s)+1', 'flatten = H×W×C'],
  'm-cnn-train': ['label-preserving aug', 'train/val gap → overfit'],
  'm-5489-exam-pattern': ['out = floor((in+2p−k)/s)+1 · in words: output side = floor((input side + 2 × padding − filter side) ÷ stride) + 1', 'Cross-entropy loss = minus log of the probability given to the TRUE class (lower is better)'],
  'm-sliding-multitask': ['L = λ1 L_cls + λ2 L_park + λ3 L_angle'],
  'n-overview': ['L/R', 'd/s', 'nodal = proc+queue+trans+prop'],
  'n-packet-switch': ['P(K=k)=C(N,k)p^k(1−p)^{N−k}', 'queue if k·r > R'],
  'n-http': ['non-persist ≈ 2RTT per object', 'persist: handshake + RTT/object'],
  'n-transport': ['Timeout = EstRTT + 4·DevRTT'],
  'n-congestion': ['slow start doubles', 'CA: +1 MSS/RTT'],
  'n-network': ['2^{32−ℓ} addresses', 'longest prefix wins'],
  'n-routing': ['Dijkstra relax', 'Dx(y)=min_v[c(x,v)+Dv(y)]'],
  'n-subnetting': ['usable = 2^(host bits)−2', 'block = 2^(host bits)'],
  'n-link-wireless': ['η ≈ (1−1/N)^{N−1}', 'frame ≥ 2 d_prop'],
  'n-calc-bootcamp': ['T≈(N+P−1)·(L/R)', 'Timeout=EstRTT+4·DevRTT'],
  'n-segmentation': ['no split ≈ H·(L/R)', 'N packets pipeline'],
  'n-cache-access': ['Δ=L/R', 'delay≈Δ/(1−Δβ)'],
  'n-http-tx': ['tx=L/R', 'add RTTs + tx'],
  'n-gbn-sr': ['GBN cumulative ACK', 'SR per-packet ACK'],
  'n-aloha-mac': ['P_succ = Np(1−p)^{N−1}', 'p*=1/N'],
  'n-prefix-arp': ['longest prefix', 'remote: MAC=gateway'],
  'n-e2e-numeric': ['Σ L/R + Σ d/s + Σ proc · in words: add transmission L/R, propagation d/s and processing of every link on the path'],
  'practice-csn': ['L/R', 'd/s', 'Timeout=EstRTT+4·DevRTT'],
  'practice-mnc': ['out=floor((in+2p−k)/s)+1 · in words: output side = floor((input side + 2 × padding − filter side) ÷ stride) + 1', 'Cross-entropy loss = minus log of the probability given to the TRUE class (lower is better)'],
  'review-w1': ['L/R', 'd/s', 'softmax shares add to 1'],
  'review-w2': ['cwnd rules', 'out size formula'],
  'mock-exam': ['formula → numbers → box units'],
  'eve-review': ['rewrite formulas cold'],
  'exam-day': ['bits & seconds first'],
  remediation: ['fix the formula you missed'],
};

/**
 * @param {string} lessonId
 * @returns {{ id: string, title?: string, examWord: string, plain: string, example?: string }[]}
 */
export function termsForLesson(lessonId) {
  const ids = LESSON_TERM_IDS[lessonId];
  if (ids?.length) return cards(...ids);

  // Unknown lesson: still return a useful general rail.
  return cards('units', 'four-delays', 'softmax', 'timedWrite');
}

/**
 * Optional formula chips for the rail. Falls back to the lesson object's formulas.
 * @param {string} lessonId
 * @param {string[]|undefined} lessonFormulas
 */
export function formulaChipsForLesson(lessonId, lessonFormulas) {
  if (LESSON_FORMULA_CHIPS[lessonId]?.length) return LESSON_FORMULA_CHIPS[lessonId];
  if (lessonFormulas?.length) return lessonFormulas.slice(0, 4);
  return [];
}

export function hasLessonTerms(lessonId) {
  return Boolean(LESSON_TERM_IDS[lessonId]);
}
