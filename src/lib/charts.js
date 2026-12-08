import {
  Chart,
  LineController,
  BarController,
  ScatterController,
  LinearScale,
  CategoryScale,
  PointElement,
  LineElement,
  BarElement,
  Legend,
  Tooltip,
  Filler,
} from 'chart.js';

Chart.register(
  LineController,
  BarController,
  ScatterController,
  LinearScale,
  CategoryScale,
  PointElement,
  LineElement,
  BarElement,
  Legend,
  Tooltip,
  Filler
);

const charts = new Map();

export function destroyCharts() {
  for (const c of charts.values()) c.destroy();
  charts.clear();
}

export function mountChart(canvas, name, params = {}) {
  if (!canvas) return null;
  if (charts.has(canvas)) {
    charts.get(canvas).destroy();
    charts.delete(canvas);
  }
  const cfg = configs[name];
  if (!cfg) {
    console.warn('Unknown chart', name);
    return null;
  }
  const chart = new Chart(canvas.getContext('2d'), cfg(params));
  charts.set(canvas, chart);
  return chart;
}

export function remountChart(canvas, name, params = {}) {
  return mountChart(canvas, name, params);
}

function binom(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}

function gauss(x, mu, sigma) {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

const configs = {
  muxProb: (p = {}) => {
    const N = p.N ?? 5;
    const prob = p.p ?? 0.3;
    const r = p.r ?? 2;
    const R = p.R ?? 5;
    const thresh = Math.floor(R / r) + (R % r === 0 ? 1 : 0); // k*r > R
    const growFrom = Math.floor(R / r) + 1;
    const labels = [...Array(N + 1).keys()].map(String);
    const data = labels.map((k) => binom(N, Number(k)) * prob ** Number(k) * (1 - prob) ** (N - Number(k)));
    return {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: `P(K=k), N=${N}, p=${prob}`,
            data,
            backgroundColor: labels.map((k) => (Number(k) >= growFrom ? '#d9534f' : '#4a90d9')),
          },
        ],
      },
      options: {
        plugins: { legend: { display: true } },
        scales: {
          y: { beginAtZero: true, title: { display: true, text: 'Probability' } },
          x: { title: { display: true, text: `Active users k (red: queue grows when k·${r} > ${R})` } },
        },
      },
    };
  },

  delayStack: () => ({
    type: 'bar',
    data: {
      labels: ['Proc', 'Queue', 'Trans L/R', 'Prop d/s'],
      datasets: [
        {
          label: 'Example nodal delay (ms)',
          data: [1, 8, 10, 5],
          backgroundColor: ['#9ec5e8', '#f0ad4e', '#5cb85c', '#6f7c91'],
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, stacked: false, title: { display: true, text: 'ms' } } },
    },
  }),

  throughputLoad: (p = {}) => {
    const loads = [];
    const thr = [];
    const delay = [];
    const cap = p.cap ?? 1;
    for (let i = 0; i <= 20; i++) {
      const u = i / 10; // offered load
      loads.push(u.toFixed(1));
      thr.push(u < cap ? u * 0.95 : cap * 0.95 * Math.exp(-(u - cap)));
      delay.push(u < 0.85 * cap ? 1 / (1 - u / (cap + 0.05)) : 12 + 8 * (u - 0.85));
    }
    return {
      type: 'line',
      data: {
        labels: loads,
        datasets: [
          { label: 'Throughput (norm.)', data: thr, borderColor: '#2f6f4e', yAxisID: 'y', tension: 0.2 },
          { label: 'Delay (norm.)', data: delay, borderColor: '#d9534f', yAxisID: 'y1', tension: 0.2 },
        ],
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'Offered load' } },
          y: { beginAtZero: true, position: 'left', title: { display: true, text: 'Throughput' } },
          y1: { beginAtZero: true, position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'Delay' } },
        },
      },
    };
  },

  httpCompare: () => ({
    type: 'bar',
    data: {
      labels: ['Non-persist 1 conn', 'Persistent', '3 parallel non-persist', 'Persistent + pipeline idea'],
      datasets: [
        {
          label: 'Relative page time (illustrative RTT units)',
          data: [22, 12, 10, 8],
          backgroundColor: ['#c0d8f5', '#7fbf7f', '#f0ad4e', '#9b7edc'],
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, title: { display: true, text: 'Relative time' } } },
    },
  }),

  httpTimelineBars: () => ({
    type: 'bar',
    data: {
      labels: ['HTML handshake', 'HTML get', 'Obj1 handshake', 'Obj1 get', 'Obj2 handshake', 'Obj2 get'],
      datasets: [
        {
          label: 'Non-persistent serial (RTT slots)',
          data: [1, 1, 1, 1, 1, 1],
          backgroundColor: '#4a90d9',
        },
      ],
    },
    options: {
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, title: { display: true, text: 'RTT units (tx neglected)' } } },
    },
  }),

  rttEstimate: (p = {}) => {
    const samples = p.samples ?? [120, 100, 140, 90, 110, 160, 95];
    const alpha = p.alpha ?? 0.125;
    const beta = p.beta ?? 0.25;
    let est = samples[0];
    let dev = samples[0] / 2;
    const estArr = [];
    const toArr = [];
    samples.forEach((s, i) => {
      if (i === 0) {
        est = s;
        dev = s / 2;
      } else {
        dev = (1 - beta) * dev + beta * Math.abs(s - est);
        est = (1 - alpha) * est + alpha * s;
      }
      estArr.push(+est.toFixed(1));
      toArr.push(+(est + 4 * dev).toFixed(1));
    });
    return {
      type: 'line',
      data: {
        labels: samples.map((_, i) => `S${i + 1}`),
        datasets: [
          { label: 'SampleRTT', data: samples, borderColor: '#999', tension: 0.2 },
          { label: 'EstimatedRTT', data: estArr, borderColor: '#4a90d9', tension: 0.2 },
          { label: 'TimeoutInterval', data: toArr, borderColor: '#d9534f', tension: 0.2 },
        ],
      },
      options: { scales: { y: { title: { display: true, text: 'ms' } } } },
    };
  },

  cwndPlot: (p = {}) => {
    const labels = [];
    const cwnd = [];
    let w = 1;
    let ss = true;
    let thresh = p.ssthresh ?? 16;
    const dupAt = p.dupAt ?? 10;
    const timeoutAt = p.timeoutAt ?? 18;
    for (let t = 1; t <= 24; t++) {
      labels.push(String(t));
      cwnd.push(w);
      if (t === dupAt) {
        thresh = Math.max(Math.floor(w / 2), 2);
        w = thresh;
        ss = false;
        continue;
      }
      if (t === timeoutAt) {
        thresh = Math.max(Math.floor(w / 2), 2);
        w = 1;
        ss = true;
        continue;
      }
      if (ss) {
        w = Math.min(w * 2, 64);
        if (w >= thresh) ss = false;
      } else {
        w += 1;
      }
    }
    return {
      type: 'line',
      data: {
        labels,
        datasets: [{ label: 'cwnd (MSS)', data: cwnd, borderColor: '#2c4a6e', tension: 0.05, pointRadius: 3 }],
      },
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              afterBody(items) {
                const x = Number(items[0].label);
                if (x === dupAt) return ['Event: triple-dup ACK → fast recovery'];
                if (x === timeoutAt) return ['Event: timeout → slow start'];
                return [];
              },
            },
          },
        },
        scales: {
          x: { title: { display: true, text: 'Transmission round' } },
          y: { title: { display: true, text: 'cwnd' }, beginAtZero: true },
        },
      },
    };
  },

  windowSlide: (p = {}) => {
    const W = p.W ?? 4;
    const labels = [...Array(12).keys()].map((i) => `pkt ${i}`);
    const sendable = labels.map((_, i) => (i < W ? 1 : 0));
    return {
      type: 'bar',
      data: {
        labels,
        datasets: [{ label: `Send window W=${W}`, data: sendable, backgroundColor: sendable.map((v) => (v ? '#4a90d9' : '#ddd')) }],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { min: 0, max: 1, ticks: { stepSize: 1 } } },
      },
    };
  },

  gaussianBoundary: (p = {}) => {
    const mu1 = p.mu1 ?? -1.2;
    const mu2 = p.mu2 ?? 1.3;
    const s1 = p.s1 ?? 0.9;
    const s2 = p.s2 ?? 1.0;
    const xs = [];
    const c1 = [];
    const c2 = [];
    for (let i = 0; i <= 100; i++) {
      const x = -4 + i * 0.08;
      xs.push(x.toFixed(1));
      c1.push(gauss(x, mu1, s1));
      c2.push(gauss(x, mu2, s2));
    }
    return {
      type: 'line',
      data: {
        labels: xs,
        datasets: [
          { label: 'p(x|C1)', data: c1, borderColor: '#4a90d9', pointRadius: 0 },
          { label: 'p(x|C2)', data: c2, borderColor: '#d9534f', pointRadius: 0 },
        ],
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'x' } },
          y: { title: { display: true, text: 'density' } },
        },
      },
    };
  },

  decision2d: () => {
    // scatter of two classes + line sketch via two points in a line dataset
    const c1 = [];
    const c2 = [];
    for (let i = 0; i < 30; i++) {
      c1.push({ x: -1.2 + Math.random() * 1.6, y: -1 + Math.random() * 2 });
      c2.push({ x: 0.2 + Math.random() * 1.8, y: -1 + Math.random() * 2.2 });
    }
    return {
      type: 'scatter',
      data: {
        datasets: [
          { label: 'Class A', data: c1, backgroundColor: '#4a90d9' },
          { label: 'Class B', data: c2, backgroundColor: '#d9534f' },
          {
            label: 'Linear boundary',
            data: [
              { x: -2, y: 1.5 },
              { x: 2, y: -1.5 },
            ],
            showLine: true,
            borderColor: '#222',
            backgroundColor: '#222',
            pointRadius: 0,
            type: 'scatter',
          },
        ],
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'x1' }, min: -2.2, max: 2.2 },
          y: { title: { display: true, text: 'x2' }, min: -2.2, max: 2.2 },
        },
      },
    };
  },

  regPath: () => ({
    type: 'line',
    data: {
      labels: ['weak λ', 'medium λ', 'strong λ'],
      datasets: [
        { label: 'Train error', data: [0.05, 0.08, 0.18], borderColor: '#4a90d9' },
        { label: 'Val error', data: [0.22, 0.12, 0.2], borderColor: '#d9534f' },
      ],
    },
    options: { scales: { y: { beginAtZero: true, title: { display: true, text: 'Error' } } } },
  }),

  sigmoidPlot: (p = {}) => {
    const w = p.w ?? 1;
    const b = p.b ?? 0;
    const xs = [];
    const ys = [];
    for (let i = 0; i <= 60; i++) {
      const x = -6 + i * 0.2;
      xs.push(x.toFixed(1));
      ys.push(1 / (1 + Math.exp(-(w * x + b))));
    }
    return {
      type: 'line',
      data: { labels: xs, datasets: [{ label: `σ(wx+b), w=${w}, b=${b}`, data: ys, borderColor: '#2f6f4e', pointRadius: 0 }] },
      options: { scales: { y: { min: 0, max: 1 }, x: { title: { display: true, text: 'x' } } } },
    };
  },

  lossCurves: () => ({
    type: 'line',
    data: {
      labels: [...Array(20).keys()].map((i) => String(i + 1)),
      datasets: [
        {
          label: 'Train loss',
          data: [2.2, 1.6, 1.2, 0.95, 0.75, 0.6, 0.48, 0.4, 0.33, 0.28, 0.24, 0.2, 0.17, 0.15, 0.13, 0.11, 0.1, 0.09, 0.08, 0.07],
          borderColor: '#4a90d9',
          tension: 0.25,
        },
        {
          label: 'Val loss (overfit)',
          data: [2.3, 1.7, 1.35, 1.15, 1.05, 1.0, 1.02, 1.08, 1.15, 1.22, 1.3, 1.38, 1.45, 1.52, 1.6, 1.68, 1.75, 1.82, 1.9, 1.97],
          borderColor: '#d9534f',
          tension: 0.25,
        },
      ],
    },
    options: {
      scales: {
        x: { title: { display: true, text: 'Epoch' } },
        y: { title: { display: true, text: 'Loss' } },
      },
    },
  }),

  underfitCurves: () => ({
    type: 'line',
    data: {
      labels: [...Array(15).keys()].map((i) => String(i + 1)),
      datasets: [
        { label: 'Train loss', data: [2.4, 2.2, 2.1, 2.05, 2.0, 1.98, 1.97, 1.96, 1.95, 1.95, 1.94, 1.94, 1.93, 1.93, 1.93], borderColor: '#4a90d9', tension: 0.2 },
        { label: 'Val loss', data: [2.45, 2.25, 2.15, 2.1, 2.08, 2.06, 2.05, 2.05, 2.04, 2.04, 2.03, 2.03, 2.03, 2.02, 2.02], borderColor: '#f0ad4e', tension: 0.2 },
      ],
    },
    options: { scales: { y: { title: { display: true, text: 'Loss' } }, x: { title: { display: true, text: 'Epoch' } } } },
  }),

  overfitCurves: () => ({
    type: 'line',
    data: {
      labels: [...Array(15).keys()].map((i) => String(i + 1)),
      datasets: [
        {
          label: 'Train acc',
          data: [0.55, 0.65, 0.74, 0.8, 0.86, 0.9, 0.93, 0.95, 0.97, 0.98, 0.985, 0.99, 0.992, 0.994, 0.995],
          borderColor: '#4a90d9',
          tension: 0.2,
        },
        {
          label: 'Val acc',
          data: [0.54, 0.62, 0.68, 0.7, 0.71, 0.7, 0.68, 0.66, 0.64, 0.63, 0.62, 0.61, 0.6, 0.59, 0.58],
          borderColor: '#d9534f',
          tension: 0.2,
        },
      ],
    },
    options: {
      scales: {
        y: { min: 0.4, max: 1, title: { display: true, text: 'Accuracy' } },
        x: { title: { display: true, text: 'Epoch' } },
      },
    },
  }),

  pcaVar: () => ({
    type: 'bar',
    data: {
      labels: ['PC1', 'PC2', 'PC3', 'PC4', 'PC5'],
      datasets: [{ label: 'Explained variance ratio', data: [0.48, 0.22, 0.12, 0.08, 0.05], backgroundColor: '#4a90d9' }],
    },
    options: { scales: { y: { beginAtZero: true, max: 1 } } },
  }),

  pcaScatter: () => {
    const a = [];
    const b = [];
    for (let i = 0; i < 40; i++) {
      a.push({ x: -2 + Math.random() * 1.5 + i * 0.01, y: -0.3 + Math.random() * 0.8 });
      b.push({ x: 0.3 + Math.random() * 1.8, y: -0.4 + Math.random() * 0.9 });
    }
    return {
      type: 'scatter',
      data: {
        datasets: [
          { label: 'Projected cluster A', data: a, backgroundColor: '#4a90d9' },
          { label: 'Projected cluster B', data: b, backgroundColor: '#d9534f' },
        ],
      },
      options: { scales: { x: { title: { display: true, text: 'PC1' } }, y: { title: { display: true, text: 'PC2' } } } },
    };
  },

  kmeansInertia: (p = {}) => {
    const k = p.k ?? 4;
    const labels = [...Array(8).keys()].map((i) => String(i + 1));
    // illustrative elbow
    const inertia = [12, 7.2, 4.5, 3.2, 2.7, 2.4, 2.2, 2.05];
    return {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Inertia vs k (illustrative)', data: inertia, borderColor: '#2c4a6e', tension: 0.2 },
          {
            label: `Selected k=${k}`,
            data: labels.map((_, i) => (i + 1 === k ? inertia[i] : null)),
            borderColor: '#d9534f',
            backgroundColor: '#d9534f',
            pointRadius: 6,
            showLine: false,
          },
        ],
      },
      options: { scales: { x: { title: { display: true, text: 'k' } }, y: { beginAtZero: true, title: { display: true, text: 'Inertia' } } } },
    };
  },

  clusterScatter: (p = {}) => {
    const k = p.k ?? 3;
    const colors = ['#4a90d9', '#d9534f', '#2f6f4e', '#f0ad4e', '#9b7edc'];
    const centers = [
      { x: -1.5, y: 0 },
      { x: 1.2, y: 1 },
      { x: 0.5, y: -1.4 },
      { x: -0.8, y: 1.5 },
      { x: 1.6, y: -0.8 },
    ].slice(0, k);
    const datasets = centers.map((c, idx) => {
      const pts = [];
      for (let i = 0; i < 18; i++) pts.push({ x: c.x + (Math.random() - 0.5) * 1.1, y: c.y + (Math.random() - 0.5) * 1.1 });
      return { label: `Cluster ${idx + 1}`, data: pts, backgroundColor: colors[idx] };
    });
    datasets.push({
      label: 'Centroids',
      data: centers,
      backgroundColor: '#111',
      pointRadius: 7,
      pointStyle: 'triangle',
    });
    return {
      type: 'scatter',
      data: { datasets },
      options: { scales: { x: { min: -3, max: 3 }, y: { min: -3, max: 3 } } },
    };
  },

  rfGrowth: () => ({
    type: 'line',
    data: {
      labels: ['Input', 'Conv5', 'Pool', 'Conv3', 'Pool', 'Conv3', 'Pool'],
      datasets: [{ label: 'Receptive field (px)', data: [1, 5, 6, 10, 12, 20, 24], borderColor: '#2c4a6e', tension: 0.2 }],
    },
    options: { scales: { y: { title: { display: true, text: 'RF size' }, beginAtZero: true } } },
  }),

  featureMapSize: () => ({
    type: 'line',
    data: {
      labels: ['256', '252', '126', '124', '62', '62', '31'],
      datasets: [
        { label: 'Spatial H(=W)', data: [256, 252, 126, 124, 62, 62, 31], borderColor: '#4a90d9', tension: 0.1 },
        { label: 'Channels', data: [3, 16, 16, 32, 32, 64, 64], borderColor: '#d9534f', tension: 0.1 },
      ],
    },
    options: {
      scales: {
        x: { title: { display: true, text: 'After layer (sample bottle CNN path)' } },
        y: { title: { display: true, text: 'Size' }, beginAtZero: true },
      },
    },
  }),

  learningRateLoss: (p = {}) => {
    const lr = p.lr ?? 0.01;
    const epochs = [...Array(20).keys()].map((i) => String(i + 1));
    const loss = epochs.map((_, i) => {
      if (lr > 0.2) return 2.2 + Math.sin(i) * 0.6 + i * 0.02; // diverge-ish
      if (lr < 0.002) return 2.2 * Math.exp(-0.04 * i); // slow
      return 2.2 * Math.exp(-0.18 * i) + 0.05; // good
    });
    return {
      type: 'line',
      data: {
        labels: epochs,
        datasets: [{ label: `Train loss (lr=${lr})`, data: loss, borderColor: lr > 0.2 ? '#d9534f' : lr < 0.002 ? '#f0ad4e' : '#2f6f4e', tension: 0.2 }],
      },
      options: { scales: { y: { beginAtZero: true }, x: { title: { display: true, text: 'Epoch' } } } },
    };
  },

  boostError: () => ({
    type: 'line',
    data: {
      labels: [...Array(12).keys()].map((i) => String(i + 1)),
      datasets: [
        { label: 'Train error', data: [0.45, 0.36, 0.3, 0.24, 0.2, 0.16, 0.13, 0.11, 0.09, 0.08, 0.07, 0.06], borderColor: '#4a90d9', tension: 0.2 },
        { label: 'Val error', data: [0.46, 0.38, 0.33, 0.29, 0.27, 0.26, 0.26, 0.27, 0.28, 0.29, 0.3, 0.31], borderColor: '#d9534f', tension: 0.2 },
      ],
    },
    options: { scales: { x: { title: { display: true, text: 'Boosting rounds' } }, y: { beginAtZero: true, title: { display: true, text: 'Error' } } } },
  }),

  natTableLoad: () => ({
    type: 'bar',
    data: {
      labels: ['Private IP:port', 'Public IP:port', 'Proto', 'Age'],
      datasets: [
        { label: 'Example NAT entry fields (presence)', data: [1, 1, 1, 1], backgroundColor: '#7fbf7f' },
      ],
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { display: false, max: 1 } } },
  }),

  wirelessCollision: () => ({
    type: 'line',
    data: {
      labels: ['t0 sense', 't1 wait', 't2 tx', 't3 ack', 't4 next'],
      datasets: [
        { label: 'Station A channel busy (0/1)', data: [0, 0, 1, 0, 0], borderColor: '#4a90d9', stepped: true },
        { label: 'Station B defers', data: [0, 1, 1, 0, 0], borderColor: '#d9534f', stepped: true },
      ],
    },
    options: { scales: { y: { min: 0, max: 1.2, ticks: { stepSize: 1 } } } },
  }),

  softmaxBars: () => ({
    type: 'bar',
    data: {
      labels: ['glass', 'plastic', 'neither'],
      datasets: [{ label: 'Softmax probabilities', data: [0.72, 0.21, 0.07], backgroundColor: ['#4a90d9', '#f0ad4e', '#999'] }],
    },
    options: { scales: { y: { min: 0, max: 1 } } },
  }),

  reviewRadar: () => ({
    type: 'bar',
    data: {
      labels: ['Delay/mux', 'HTTP', 'TCP RDT', 'Bayes', 'SVM/LR', 'Kernels'],
      datasets: [{ label: 'Week-1 emphasis (study weight)', data: [8, 9, 8, 7, 7, 5], backgroundColor: '#1f4e79' }],
    },
    options: { scales: { y: { beginAtZero: true, max: 10 } } },
  }),

  dijkstraCost: () => ({
    type: 'bar',
    data: {
      labels: ['A', 'B', 'C', 'D'],
      datasets: [
        {
          label: 'Final shortest-path cost from S (worked example)',
          data: [3, 1, 5, 6],
          backgroundColor: ['#4a90d9', '#5cb85c', '#f0ad4e', '#9b7edc'],
        },
      ],
    },
    options: {
      plugins: { legend: { display: true } },
      scales: { y: { beginAtZero: true, title: { display: true, text: 'Path cost' } } },
    },
  }),

  subnetHosts: () => ({
    type: 'bar',
    data: {
      labels: ['/30', '/29', '/28', '/27', '/26', '/25', '/24'],
      datasets: [
        {
          label: 'Usable hosts = 2^(32−ℓ) − 2',
          data: [2, 6, 14, 30, 62, 126, 254],
          backgroundColor: '#4a90d9',
        },
      ],
    },
    options: {
      plugins: { legend: { display: true } },
      scales: { y: { beginAtZero: true, title: { display: true, text: 'Usable hosts' } } },
    },
  }),

  alohaEfficiency: () => ({
    type: 'line',
    data: {
      labels: ['0.1', '0.3', '0.5', '0.7', '0.9', '1.0', '1.2', '1.5', '2.0'],
      datasets: [
        {
          label: 'Slotted ALOHA: G e^{−G}',
          data: [0.090, 0.222, 0.303, 0.347, 0.366, 0.368, 0.361, 0.335, 0.271],
          borderColor: '#2f6f4e',
          tension: 0.2,
        },
        {
          label: 'Pure ALOHA: G e^{−2G}',
          data: [0.082, 0.165, 0.184, 0.173, 0.149, 0.135, 0.108, 0.074, 0.037],
          borderColor: '#d9534f',
          tension: 0.2,
        },
      ],
    },
    options: {
      scales: {
        x: { title: { display: true, text: 'Offered load G' } },
        y: { beginAtZero: true, title: { display: true, text: 'Throughput (success rate)' } },
      },
    },
  }),

  storeForwardCompare: () => ({
    type: 'bar',
    data: {
      labels: ['1 msg, 3 hops', '4 pkts pipelined, 3 hops'],
      datasets: [
        {
          label: 'Relative end-to-end time (same total bits)',
          data: [12, 3],
          backgroundColor: ['#f0ad4e', '#5cb85c'],
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, title: { display: true, text: 'Relative time' } } },
    },
  }),

  httpModeRTT: () => ({
    type: 'bar',
    data: {
      labels: ['Non-persist serial', 'Persistent', 'Persist + 4 parallel'],
      datasets: [
        {
          label: 'RTT count for 1 HTML + 8 objects (tx neglected)',
          data: [18, 10, 4],
          backgroundColor: ['#c0d8f5', '#7fbf7f', '#9b7edc'],
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, title: { display: true, text: 'RTT units' } } },
    },
  }),

  reviewRadar2: () => ({
    type: 'bar',
    data: {
      labels: ['Reno', 'IP/NAT', 'PCA/k-means', 'MLP', 'Link/WiFi', 'Curves'],
      datasets: [{ label: 'Week-2 emphasis', data: [9, 8, 7, 7, 5, 8], backgroundColor: '#2f6f4e' }],
    },
    options: { scales: { y: { beginAtZero: true, max: 10 } } },
  }),
};

/** Interactive widgets that replot a chart when sliders move. */
export const interactives = {
  muxSlider: {
    title: 'Interactive multiplexing',
    chart: 'muxProb',
    controls: [
      { key: 'N', label: 'Users N', min: 3, max: 10, step: 1, value: 5 },
      { key: 'p', label: 'Activity p', min: 0.1, max: 0.9, step: 0.05, value: 0.3 },
      { key: 'r', label: 'Peak rate r', min: 1, max: 4, step: 0.5, value: 2 },
      { key: 'R', label: 'Link R', min: 2, max: 10, step: 0.5, value: 5 },
    ],
  },
  sigmoidSlider: {
    title: 'Interactive sigmoid / logistic score',
    chart: 'sigmoidPlot',
    controls: [
      { key: 'w', label: 'Weight w', min: 0.2, max: 3, step: 0.1, value: 1 },
      { key: 'b', label: 'Bias b', min: -3, max: 3, step: 0.1, value: 0 },
    ],
  },
  cwndSlider: {
    title: 'Interactive Reno-like cwnd (event rounds)',
    chart: 'cwndPlot',
    controls: [
      { key: 'ssthresh', label: 'Initial ssthresh', min: 4, max: 32, step: 1, value: 16 },
      { key: 'dupAt', label: 'DupACK round', min: 6, max: 14, step: 1, value: 10 },
      { key: 'timeoutAt', label: 'Timeout round', min: 15, max: 22, step: 1, value: 18 },
    ],
  },
  windowSlider: {
    title: 'Sliding send window',
    chart: 'windowSlide',
    controls: [{ key: 'W', label: 'Window W', min: 1, max: 8, step: 1, value: 4 }],
  },
  kmeansSlider: {
    title: 'Interactive k-means view',
    chart: 'clusterScatter',
    controls: [{ key: 'k', label: 'Clusters k', min: 2, max: 5, step: 1, value: 3 }],
    extraChart: 'kmeansInertia',
  },
  lrSlider: {
    title: 'Learning rate vs loss shape',
    chart: 'learningRateLoss',
    controls: [{ key: 'lr', label: 'Learning rate', min: 0.001, max: 0.5, step: 0.001, value: 0.01 }],
  },
  gaussSlider: {
    title: 'Move the two class-conditionals',
    chart: 'gaussianBoundary',
    controls: [
      { key: 'mu1', label: 'μ1', min: -3, max: 0, step: 0.1, value: -1.2 },
      { key: 'mu2', label: 'μ2', min: 0, max: 3, step: 0.1, value: 1.3 },
      { key: 's1', label: 'σ1', min: 0.4, max: 1.8, step: 0.1, value: 0.9 },
      { key: 's2', label: 'σ2', min: 0.4, max: 1.8, step: 0.1, value: 1.0 },
    ],
  },
};
