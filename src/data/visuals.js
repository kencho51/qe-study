/** Extra visuals layered onto lessons (charts, diagrams, interactives). */
export const lessonVisuals = {
  'n-overview': {
    diagrams: ['layers', 'delayPipe', 'delayTimeline', 'circuitPacket'],
    charts: [
      { name: 'delayStack', caption: 'Four delay components on one hop (example ms)' },
      { name: 'throughputLoad', caption: 'Throughput rises then saturates; delay blows up near overload' },
    ],
    interactives: [],
  },
  'n-packet-switch': {
    diagrams: ['mux', 'circuitPacket'],
    charts: [{ name: 'muxProb', caption: 'Binomial activity: red bars are states where the queue grows' }],
    interactives: ['muxSlider'],
  },
  'n-http': {
    diagrams: ['httpTimeline', 'httpPersistent', 'dnsIterative'],
    charts: [
      { name: 'httpTimelineBars', caption: 'Non-persistent serial RTT slots (tx neglected)' },
      { name: 'httpCompare', caption: 'Relative page time across HTTP modes' },
      { name: 'httpModeRTT', caption: 'RTT counts for 1 HTML + 8 objects (original analogue)' },
    ],
    interactives: [],
  },
  'n-transport': {
    diagrams: ['tcpHandshake', 'tcpReliable', 'gbnVsSr'],
    charts: [
      { name: 'rttEstimate', caption: 'SampleRTT → EstimatedRTT → TimeoutInterval' },
      { name: 'windowSlide', caption: 'Which packets sit inside the send window' },
    ],
    interactives: ['windowSlider'],
  },
  'n-congestion': {
    diagrams: ['renoFlow', 'tcpReliable'],
    charts: [
      { name: 'cwndPlot', caption: 'Illustrative Reno cwnd path with dupACK and timeout' },
      { name: 'throughputLoad', caption: 'Why congestion control exists: delay explodes as load nears capacity' },
    ],
    interactives: ['cwndSlider'],
  },
  'n-network': {
    diagrams: ['forwardRoute', 'natFlow', 'subnetBits'],
    charts: [
      { name: 'natTableLoad', caption: 'NAT entry needs address/port/protocol state' },
      { name: 'subnetHosts', caption: 'Usable hosts vs prefix length' },
    ],
    interactives: [],
  },
  'n-link-wireless': {
    diagrams: ['wifiAccess', 'slottedAloha', 'layers'],
    charts: [
      { name: 'alohaEfficiency', caption: 'Pure vs slotted ALOHA throughput vs load G' },
      { name: 'wirelessCollision', caption: 'Sense, defer, transmit, ACK (CSMA/CA sketch)' },
      { name: 'delayStack', caption: 'Link delay still includes queue/tx/prop pieces below IP' },
    ],
    interactives: [],
  },
  'n-calc-bootcamp': {
    diagrams: ['storeForward', 'delayTimeline', 'httpTimeline', 'tcpHandshake', 'gbnVsSr'],
    charts: [
      { name: 'storeForwardCompare', caption: 'Whole message vs packet pipelining (relative time)' },
      { name: 'httpCompare', caption: 'HTTP mode comparison' },
      { name: 'rttEstimate', caption: 'RTT estimator drill' },
      { name: 'muxProb', caption: 'Multiplexing probability drill' },
    ],
    interactives: ['muxSlider'],
  },

  'n-routing': {
    diagrams: ['dijkstraStep', 'forwardRoute'],
    charts: [
      { name: 'dijkstraCost', caption: 'Final Dijkstra costs from S in the lesson worked example' },
    ],
    interactives: [],
  },
  'n-subnetting': {
    diagrams: ['subnetBits', 'natFlow'],
    charts: [
      { name: 'subnetHosts', caption: 'Usable hosts = 2^(host bits) − 2' },
    ],
    interactives: [],
  },
  'n-primer': {
    diagrams: [
      'layers',
      'circuitPacket',
      'delayFourParts',
      'delayTimeline',
      'storeForward',
      'mux',
      'tcpHandshake',
      'renoFlow',
      'dijkstraStep',
      'subnetBits',
      'natFlow',
      'slottedAloha',
      'gbnVsSr',
    ],
    charts: [
      { name: 'delayStack', caption: 'Meet the four delay names with example ms' },
      { name: 'cwndPlot', caption: 'Illustrative Reno cwnd path' },
    ],
    interactives: [],
  },
  'm-bayes': {
    diagrams: ['bayesFlow'],
    charts: [
      { name: 'gaussianBoundary', caption: 'Two class-conditionals; decision sits near the crossover' },
      { name: 'decision2d', caption: 'Linear separator in 2D feature space' },
    ],
    interactives: ['gaussSlider'],
  },
  'm-discriminative': {
    diagrams: ['margin'],
    charts: [
      { name: 'sigmoidPlot', caption: 'Logistic sigmoid turns a score into a probability' },
      { name: 'regPath', caption: 'Regularisation trades train fit vs validation error' },
      { name: 'decision2d', caption: 'Linear decision boundary geometry' },
    ],
    interactives: ['sigmoidSlider'],
  },
  'm-nonlinear': {
    diagrams: ['kernelMap', 'adaboost'],
    charts: [{ name: 'boostError', caption: 'Boosting can drive train error down while val eventually rises' }],
    interactives: [],
  },
  'm-regression': {
    diagrams: ['diagFlow'],
    charts: [
      { name: 'lossCurves', caption: 'Overfitting: train keeps falling, validation rises' },
      { name: 'underfitCurves', caption: 'Underfitting: both curves stay high' },
    ],
    interactives: ['lrSlider'],
  },
  'm-unsupervised': {
    diagrams: ['emLoop'],
    charts: [
      { name: 'pcaVar', caption: 'Explained variance by principal component' },
      { name: 'pcaScatter', caption: 'Data after a 2D PCA-style projection' },
      { name: 'clusterScatter', caption: 'k-means style clusters and centroids' },
      { name: 'kmeansInertia', caption: 'Elbow plot helps choose k' },
    ],
    interactives: ['kmeansSlider'],
  },
  'm-nn': {
    diagrams: ['mlp', 'backprop'],
    charts: [
      { name: 'softmaxBars', caption: 'Softmax turns logits into class probabilities' },
      { name: 'learningRateLoss', caption: 'Learning rate changes the loss trajectory' },
    ],
    interactives: ['lrSlider'],
  },
  'm-cnn': {
    diagrams: ['cnnStack'],
    charts: [
      { name: 'rfGrowth', caption: 'Receptive field grows through conv/pool stages' },
      { name: 'featureMapSize', caption: 'Spatial size shrinks while channels grow (sample path)' },
      { name: 'softmaxBars', caption: 'Final 3-class softmax (bottle-style task)' },
    ],
    interactives: [],
  },
  'm-cnn-train': {
    diagrams: ['diagFlow'],
    charts: [
      { name: 'overfitCurves', caption: 'Accuracy view of overfitting' },
      { name: 'lossCurves', caption: 'Loss view of the same failure mode' },
      { name: 'underfitCurves', caption: 'Contrast: underfitting' },
    ],
    interactives: ['lrSlider'],
  },
  'review-w1': {
    diagrams: ['layers', 'bayesFlow', 'httpTimeline'],
    charts: [
      { name: 'reviewRadar', caption: 'Where week 1 effort concentrates' },
      { name: 'muxProb', caption: 'Quick mux revisit' },
      { name: 'gaussianBoundary', caption: 'Quick Bayes revisit' },
    ],
    interactives: ['muxSlider'],
  },
  'review-w2': {
    diagrams: ['renoFlow', 'emLoop', 'mlp'],
    charts: [
      { name: 'reviewRadar2', caption: 'Where week 2 effort concentrates' },
      { name: 'cwndPlot', caption: 'Reno revisit' },
      { name: 'lossCurves', caption: 'Curve diagnosis revisit' },
    ],
    interactives: ['cwndSlider'],
  },
  'practice-csn': {
    diagrams: ['renoFlow', 'httpTimeline', 'natFlow'],
    charts: [
      { name: 'cwndPlot', caption: 'Read events off the cwnd plot' },
      { name: 'httpCompare', caption: 'HTTP timing comparison' },
      { name: 'rttEstimate', caption: 'Timeout arithmetic graph' },
    ],
    interactives: ['cwndSlider'],
  },
  'practice-mnc': {
    diagrams: ['cnnStack', 'diagFlow'],
    charts: [
      { name: 'rfGrowth', caption: 'RF checklist' },
      { name: 'featureMapSize', caption: 'Shape checklist' },
      { name: 'overfitCurves', caption: 'Diagnose before you write the fix' },
    ],
    interactives: [],
  },
  'remediation': {
    diagrams: ['diagFlow', 'renoFlow'],
    charts: [
      { name: 'reviewRadar', caption: 'Revisit weak week-1 areas' },
      { name: 'reviewRadar2', caption: 'Revisit weak week-2 areas' },
      { name: 'cwndPlot', caption: 'Common weak spot: Reno intervals' },
      { name: 'overfitCurves', caption: 'Common weak spot: curve reading' },
    ],
    interactives: ['cwndSlider', 'gaussSlider'],
  },
  'mock-exam': {
    diagrams: ['examPick', 'cnnStack', 'renoFlow'],
    charts: [
      { name: 'cwndPlot', caption: 'Mock networks figure' },
      { name: 'overfitCurves', caption: 'Mock ML figure' },
      { name: 'httpCompare', caption: 'Mock HTTP comparison' },
    ],
    interactives: [],
  },
  'eve-review': {
    diagrams: ['layers', 'renoFlow', 'cnnStack', 'examPick'],
    charts: [
      { name: 'rttEstimate', caption: 'Timeout formula graph' },
      { name: 'rfGrowth', caption: 'RF formula graph' },
      { name: 'softmaxBars', caption: 'Softmax reminder' },
    ],
    interactives: [],
  },
  'exam-day': {
    diagrams: ['examPick'],
    charts: [
      { name: 'cwndPlot', caption: 'One calm networks figure' },
      { name: 'overfitCurves', caption: 'One calm ML figure' },
    ],
    interactives: [],
  },
  'n-segmentation': {
    diagrams: ['storeForward', 'delayTimeline'],
    charts: [
      { name: 'storeForwardCompare', caption: 'Segmentation pipelines packets across hops' },
      { name: 'delayStack', caption: 'Per-hop delay pieces (when not ignored)' },
    ],
    interactives: [],
  },
  'n-cache-access': {
    diagrams: ['httpPersistent', 'delayPipe'],
    charts: [
      { name: 'throughputLoad', caption: 'Access link overload raises delay sharply' },
      { name: 'httpCompare', caption: 'Cache hits avoid the expensive access+Internet path' },
    ],
    interactives: [],
  },
  'n-http-tx': {
    diagrams: ['httpTimeline', 'httpPersistent', 'dnsIterative'],
    charts: [
      { name: 'httpModeRTT', caption: 'RTT-only comparison' },
      { name: 'httpCompare', caption: 'Add L/R whenever sizes are given' },
    ],
    interactives: [],
  },
  'n-gbn-sr': {
    diagrams: ['gbnVsSr', 'tcpReliable'],
    charts: [{ name: 'windowSlide', caption: 'Send window occupancy idea' }],
    interactives: ['windowSlider'],
  },
  'n-aloha-mac': {
    diagrams: ['slottedAloha', 'wifiAccess'],
    charts: [
      { name: 'alohaEfficiency', caption: 'Efficiency curves for pure and slotted ALOHA' },
      { name: 'wirelessCollision', caption: 'Random access timing sketch' },
    ],
    interactives: [],
  },
  'n-prefix-arp': {
    diagrams: ['forwardRoute', 'subnetBits', 'natFlow'],
    charts: [
      { name: 'subnetHosts', caption: 'Prefix length vs address count intuition' },
      { name: 'natTableLoad', caption: 'Statefulness appears in NAT; ARP caches are local' },
    ],
    interactives: [],
  },
  'n-e2e-numeric': {
    diagrams: ['delayPipe', 'delayTimeline', 'storeForward'],
    charts: [{ name: 'delayStack', caption: 'Add tx + prop + proc across the path' }],
    interactives: [],
  },
  'm-5489-exam-pattern': {
    diagrams: ['cnnStack'],
    charts: [
      { name: 'rfGrowth', caption: 'RF column in your architecture table' },
      { name: 'featureMapSize', caption: 'H×W×C column in your architecture table' },
      { name: 'softmaxBars', caption: 'Final head probabilities' },
    ],
    interactives: [],
  },
  'm-sliding-multitask': {
    diagrams: ['cnnStack', 'diagFlow'],
    charts: [
      { name: 'overfitCurves', caption: 'Still diagnose curves before redesign' },
      { name: 'featureMapSize', caption: 'Shared backbone then multiple heads' },
    ],
    interactives: [],
  },
  'm-primer': {
    diagrams: ['imageToClassFlow', 'cnnStack', 'reluBeforeAfter', 'maxpoolWindow', 'mlp'],
    charts: [
      { name: 'softmaxBars', caption: 'After softmax, three shares that add to about 1. Pick the tallest bar.' },
      { name: 'featureMapSize', caption: 'As the recipe goes deeper, the grid usually gets smaller while feature types grow.' },
    ],
    interactives: [],
  },
};

export function visualsForLesson(lesson) {
  const pack = lessonVisuals[lesson.id] || {};
  const diagrams = [...(pack.diagrams || [])];
  const charts = [...(pack.charts || [])];
  const interactives = [...(pack.interactives || [])];
  // backward compatible single fields from lesson object
  if (lesson.diagram && !diagrams.includes(lesson.diagram)) diagrams.unshift(lesson.diagram);
  if (lesson.chart && !charts.some((c) => c.name === lesson.chart)) {
    charts.unshift({ name: lesson.chart, caption: '' });
  }
  return { diagrams, charts, interactives };
}
