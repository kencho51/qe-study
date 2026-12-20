/** Short end-of-day MC quizzes (one per schedule day).
 * Each question includes a freshman-tutor teach-back: plain explain,
 * optional steps / diagram / table / whyWrong.
 */
export const dailyQuizzes = {
  'daily-d08': {
    id: 'daily-d08',
    dayId: 'd08',
    course: 'cs5222',
    title: 'End-of-day quiz: delays & multiplexing',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd08q1',
        type: 'mc',
        prompt: 'With packet length L and rate R, transmission delay is:',
        choices: ['L·R', 'L/R', 'R/L', 'd/s'],
        answer: 1,
        explain: 'Transmission delay is the time to push all the packet bits onto the wire. Packet length is L bits. Link rate is R bits per second. Push time is length divided by rate.',
        explainSteps: [
          'Write the definition: transmission delay = how long the sender is busy putting bits on the link.',
          'Formula: d_trans = L / R.',
          'Units check: bits ÷ (bits/second) = seconds.'
        ],
        explainDiagram: 'delayFourParts',
        explainTable: {
          headers: ['Symbol', 'Meaning', 'Role'],
          rows: [
            ['L', 'Packet length in bits', 'Numerator'],
            ['R', 'Transmission rate in bits/s', 'Denominator'],
            ['L/R', 'Transmission delay', 'Push time onto the wire']
          ],
        },
        whyWrong: [
          'L·R multiplies length by rate. That is not a time.',
          null,
          'R/L is the reciprocal. That would be like packets per second if L were bits, not the delay for one packet.',
          'd/s is propagation delay (distance over speed), a different piece.'
        ],
      },
      {
        id: 'd08q2',
        type: 'mc',
        prompt: 'Propagation delay is mainly:',
        choices: ['L/R', 'queue length', 'd/s', 'TCP cwnd'],
        answer: 2,
        explain: 'Propagation delay is travel time across the physical distance. If the link length is d and signals travel at speed s, the delay is d/s. It does not depend on packet length L.',
        explainSteps: [
          'Picture a car trip: transmission is loading the car; propagation is driving the road.',
          'Formula: d_prop = d / s.',
          'L/R is push time, not travel time.'
        ],
        explainDiagram: 'delayFourParts',
        whyWrong: [
          'L/R is transmission delay, not propagation.',
          'Queue length affects queuing delay, not propagation.',
          null,
          'TCP cwnd is a congestion window size, unrelated to physical travel time.'
        ],
      },
      {
        id: 'd08q3',
        type: 'mc',
        prompt: 'In the mux plot with r=2 Mbps and R=5 Mbps, the queue grows when active users k satisfy:',
        choices: ['k≥1', 'k≥2', 'k≥3', 'k=5 only'],
        answer: 2,
        explain: 'Statistical multiplexing: many users share one link of rate R. Each active user sends at rate r. The queue grows when the total active rate exceeds R, that is when k·r > R.',
        explainSteps: [
          'Here r = 2 Mbps and R = 5 Mbps.',
          'Need k·2 > 5, so k > 2.5.',
          'Active users are whole numbers, so the queue grows when k ≥ 3.'
        ],
        explainDiagram: 'mux',
        explainTable: {
          headers: ['k active', 'Total rate k·r', 'Vs R=5', 'Queue?'],
          rows: [
            ['1', '2', 'under', 'no'],
            ['2', '4', 'under', 'no'],
            ['3', '6', 'over', 'yes']
          ],
        },
        whyWrong: [
          'One user at 2 Mbps is under 5 Mbps.',
          'Two users at 4 Mbps still fit under 5 Mbps.',
          null,
          'k=5 is unsafe, but the first unsafe integer is already k=3.'
        ],
      },
      {
        id: 'd08q4',
        type: 'mc',
        prompt: 'If users are i.i.d. with activity probability p, K is modelled as:',
        choices: ['Geometric', 'Binomial(N,p)', 'Deterministic', 'Uniform continuous'],
        answer: 1,
        explain: 'If each of N users is independently active with probability p, the number of active users K follows a Binomial(N, p) model. That is a common exam setup for multiplexing.',
        explainSteps: [
          'Each user is a Bernoulli trial: active with chance p.',
          'Independent identical trials → Binomial count.',
          'Geometric would count trials until first success, which is a different question.'
        ],
        whyWrong: [
          'Geometric counts waits until one success, not how many of N are on.',
          null,
          'Traffic is random here, not a fixed constant.',
          'K is discrete 0…N, not a continuous uniform.'
        ],
      },
      {
        id: 'd08q5',
        type: 'mc',
        prompt: 'Statistical multiplexing helps most when traffic is:',
        choices: ['Constant full-rate always', 'Bursty / intermittent', 'Only UDP', 'Only wireless'],
        answer: 1,
        explain: 'Statistical multiplexing shines when users are bursty: they are often idle, so idle gaps can be shared. If everyone is always full-rate, the shared link behaves like a permanent overload unless R is huge.',
        explainSteps: [
          'Bursty = on/off traffic with idle gaps.',
          'During gaps, others can use the link.',
          'Always-on full-rate traffic does not leave shareable gaps.'
        ],
        explainDiagram: 'mux',
        whyWrong: [
          'Constant full-rate leaves no idle capacity to share.',
          null,
          'UDP vs TCP is not the main reason multiplexing helps.',
          'Wireless vs wired is not the core idea here.'
        ],
      },
      {
        id: 'd08q6',
        type: 'mc',
        prompt: 'Nodal delay does NOT include:',
        choices: ['Processing', 'Queuing', 'Application think time at the user', 'Transmission'],
        answer: 2,
        explain: 'Nodal delay is the delay at one router hop: processing + queuing + transmission + propagation. Application think time at the user (reading the page, typing) is outside that hop model.',
        explainSteps: [
          'List the four nodal pieces.',
          'Ask: is user think time inside the router? No.',
          'So the answer is application think time.'
        ],
        explainDiagram: 'delayFourParts',
        whyWrong: [
          'Processing is part of nodal delay.',
          'Queuing is part of nodal delay.',
          null,
          'Transmission is part of nodal delay.'
        ],
      },
      {
        id: 'd08q7',
        type: 'mc',
        prompt: 'Access delay model Δ/(1−Δβ) needs traffic intensity Δβ to be:',
        choices: ['Greater than 2 always', 'Less than 1 for the simple formula', 'Exactly 0', 'Equal to RTT'],
        answer: 1,
        explain: 'A simple access-delay / M/M/1 style formula like Δ/(1−Δβ) needs utilisation ρ = Δβ less than 1. If ρ ≥ 1, the queue grows without bound and the simple formula blows up.',
        explainSteps: [
          'Traffic intensity ρ = Δβ is the fraction of busy time in the simple model.',
          'Stable queue needs ρ < 1.',
          'If ρ ≥ 1, average delay is not a finite simple number.'
        ],
        whyWrong: [
          'ρ > 2 is even more unstable; the requirement is ρ < 1.',
          null,
          'ρ = 0 means no traffic; that is not the needed condition for the formula.',
          'RTT is round-trip time, not this utilisation check.'
        ],
      },
      {
        id: 'd08q8',
        type: 'mc',
        prompt: 'Institutional web cache with miss rate m mainly reduces average response by:',
        choices: ['Deleting DNS', 'Serving hits locally and lowering access-link intensity on misses', 'Forcing UDP', 'Increasing MSS only'],
        answer: 1,
        explain: 'An institutional web cache serves hits locally (fast) and, on misses, still helps because fewer full downloads pound the access link, which lowers traffic intensity on that bottleneck.',
        explainSteps: [
          'Hit: answer from the local cache, skip the WAN path.',
          'Miss: go to the origin, but miss rate m means only a fraction of requests do that.',
          'Lower intensity on the access link reduces queuing there.'
        ],
        whyWrong: [
          'Caching does not delete DNS.',
          null,
          'It does not force UDP.',
          'MSS (maximum segment size) is not the main cache benefit.'
        ],
      }
    ],
  },
  'daily-d09': {
    id: 'daily-d09',
    dayId: 'd09',
    course: 'cs5489',
    title: 'End-of-day quiz: Bayes classifiers',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd09q1',
        type: 'mc',
        prompt: 'MAP chooses the class maximising:',
        choices: ['P(x)', 'P(C|x)', '||x|| only', 'Learning rate'],
        answer: 1,
        explain: 'MAP means Maximum A Posteriori. After seeing features x, you pick the class C that maximises the posterior P(C|x). In plain words: pick the class that is most probable given the data.',
        explainSteps: [
          'Posterior = belief about the class after seeing x.',
          'MAP = choose argmax over C of P(C|x).',
          'P(x) alone does not name a class.'
        ],
        explainDiagram: 'bayesFlow',
        whyWrong: [
          'P(x) is the evidence; it does not choose a class.',
          null,
          'Norm of x ignores class probabilities.',
          'Learning rate is an optimiser setting, not a decision rule.'
        ],
      },
      {
        id: 'd09q2',
        type: 'mc',
        prompt: 'Naive Bayes assumes features are:',
        choices: ['Independent of labels', 'Conditionally independent given the class', 'Always Gaussian with equal Σ', 'One-hot'],
        answer: 1,
        explain: 'Naive Bayes assumes features are conditionally independent given the class. That means: once you know the class, knowing one feature does not change the probability of another feature. Features are still allowed to depend on the label.',
        explainSteps: [
          'Write the factorisation: P(x|C) ≈ product of P(x_i|C).',
          'That product is legal under conditional independence given C.',
          'It does not say features are independent of labels.'
        ],
        explainDiagram: 'bayesFlow',
        whyWrong: [
          'Features usually depend on the label; that is the whole point of classification.',
          null,
          'Gaussian equal-Σ is an LDA-style extra assumption, not the Naive Bayes core.',
          'One-hot is an encoding, not the independence assumption.'
        ],
      },
      {
        id: 'd09q3',
        type: 'mc',
        prompt: 'On the two-density plot, the decision threshold for equal priors sits near:',
        choices: ['Far left tail only', 'Far right tail only', 'Where the two curves cross (adjusted by priors)', 'Infinity'],
        answer: 2,
        explain: 'With two class-conditional densities, the decision threshold for equal priors sits near where the two curves cross, because posteriors then track likelihoods. If priors differ, the threshold shifts toward the less common class.',
        explainSteps: [
          'Equal prior → compare likelihoods P(x|C).',
          'Likelihoods cross → posteriors cross nearby.',
          'Far tails alone are not the usual threshold.'
        ],
        whyWrong: [
          'Far left tail alone is not the equal-prior threshold.',
          'Far right tail alone is not the equal-prior threshold.',
          null,
          'Infinity is not a useful threshold here.'
        ],
      },
      {
        id: 'd09q4',
        type: 'mc',
        prompt: 'Equal class covariances for Gaussians yield:',
        choices: ['No boundary', 'Linear boundaries', 'Random forests', 'HTTP persistent connections'],
        answer: 1,
        explain: 'For Gaussian class models with the same covariance matrix Σ, the Bayes decision boundaries are linear. That is the LDA-style (linear discriminant) case. Different Σ usually gives quadratic boundaries.',
        explainSteps: [
          'Log of a Gaussian has a quadratic term xᵀΣ⁻¹x.',
          'If every class shares the same Σ, those quadratic terms cancel in the comparison.',
          'What remains is linear in x.'
        ],
        whyWrong: [
          'There is still a boundary; it is just linear.',
          null,
          'Random forests are a different method.',
          'HTTP is unrelated.'
        ],
      },
      {
        id: 'd09q5',
        type: 'mc',
        prompt: 'Bayes rule is P(C|x) =',
        choices: ['P(x)/P(C)', 'P(x|C)P(C)/P(x)', 'P(C)-P(x)', 'P(x|C)+P(C)'],
        answer: 1,
        explain: 'Bayes rule: posterior = (likelihood × prior) / evidence. Written P(C|x) = P(x|C)P(C) / P(x).',
        explainSteps: [
          'Likelihood P(x|C): how the class generates the data.',
          'Prior P(C): how common the class is before seeing x.',
          'Divide by P(x) so probabilities over classes sum to 1.'
        ],
        explainDiagram: 'bayesFlow',
        explainTable: {
          headers: ['Term', 'Symbol', 'Plain meaning'],
          rows: [
            ['Posterior', 'P(C|x)', 'Belief after seeing x'],
            ['Likelihood', 'P(x|C)', 'Data fit under class C'],
            ['Prior', 'P(C)', 'Belief before seeing x'],
            ['Evidence', 'P(x)', 'Normaliser']
          ],
        },
        whyWrong: [
          'P(x)/P(C) is not Bayes rule.',
          null,
          'Subtraction is not how probabilities combine here.',
          'Adding likelihood and prior is wrong; multiply then normalise.'
        ],
      },
      {
        id: 'd09q6',
        type: 'mc',
        prompt: 'A 2D linear boundary plot is most natural for:',
        choices: ['Kernel PCA only', 'Linear discriminative / Gaussian equal-Σ classifiers', 'DNS only', 'NAT tables'],
        answer: 1,
        explain: 'A straight line in a 2D feature plot is natural for linear discriminative classifiers, including Gaussian models with equal covariances. Kernel PCA or networking topics are not what that picture is about.',
        whyWrong: [
          'Kernel PCA is a different visualisation/task.',
          null,
          'DNS is networking, not this boundary.',
          'NAT tables are networking.'
        ],
      }
    ],
  },
  'daily-d10': {
    id: 'daily-d10',
    dayId: 'd10',
    course: 'cs5222',
    title: 'End-of-day quiz: HTTP timing',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd10q1',
        type: 'mc',
        prompt: 'Non-persistent HTTP typically costs about how many RTTs per object (ignore tx)?',
        choices: ['1', '2', '4', '0'],
        answer: 1,
        explain: 'RTT means Round-Trip Time: send a small message and get the reply. Non-persistent HTTP opens a new TCP connection per object. Ignoring transmission of the object bytes, you typically pay about 1 RTT for the TCP handshake plus 1 RTT for request/response, so about 2 RTTs per object.',
        explainSteps: [
          'Handshake ≈ 1 RTT (classic three-way, counting the waiting structure used in exam timelines).',
          'GET and response header/object start ≈ another RTT in the usual textbook count.',
          'Total ≈ 2 RTTs per object when you ignore L/R transmission.'
        ],
        explainDiagram: 'httpTimeline',
        whyWrong: [
          'One RTT alone usually undercounts handshake plus request.',
          null,
          'Four RTTs is more than the usual per-object non-persistent count.',
          'Zero RTTs would mean no waiting at all.'
        ],
      },
      {
        id: 'd10q2',
        type: 'mc',
        prompt: 'Persistent HTTP mainly removes:',
        choices: ['Propagation delay physics', 'Repeated TCP handshakes for later objects', 'Need for DNS forever', 'IP forwarding'],
        answer: 1,
        explain: 'Persistent HTTP keeps the TCP connection open so later objects skip repeated handshakes. Propagation physics and DNS still exist; the big saving is handshake reuse.',
        explainSteps: [
          'Non-persistent: new connection (and handshake cost) per object.',
          'Persistent: reuse one connection for many objects.',
          'Main removal: repeated TCP handshakes.'
        ],
        explainDiagram: 'httpPersistent',
        whyWrong: [
          'Physics of propagation does not disappear.',
          null,
          'DNS may still be needed for the hostname; persistence does not erase DNS forever.',
          'IP forwarding still happens on every packet.'
        ],
      },
      {
        id: 'd10q3',
        type: 'mc',
        prompt: 'Looking at the relative-time bar chart, which mode is usually fastest among the first three?',
        choices: ['Non-persist 1 conn', 'Persistent', 'Neither exists', 'UDP flood'],
        answer: 1,
        explain: 'Among serial non-persistent, persistent, and similar textbook modes, persistent is usually faster than serial non-persistent because it avoids handshake repetition. Parallel connections can be even faster by overlapping waits.',
        explainDiagram: 'httpPersistent',
        whyWrong: [
          'Non-persist with one connection serial is usually the slowest of the common modes.',
          null,
          'Persistent HTTP exists and is standard in the course.',
          'UDP flood is not an HTTP page-fetch mode here.'
        ],
      },
      {
        id: 'd10q4',
        type: 'mc',
        prompt: 'Parallel TCP connections help because they:',
        choices: ['Delete RTT', 'Overlap object transfers / RTTs', 'Force circuit switching', 'Disable ACK'],
        answer: 1,
        explain: 'Parallel TCP connections overlap waiting (handshakes and transfers) so the browser is not stuck finishing object 1 before starting object 2.',
        whyWrong: [
          'RTT physics is not deleted; waits are overlapped.',
          null,
          'This is still packet switching, not circuit switching.',
          'ACKs are not disabled.'
        ],
      },
      {
        id: 'd10q5',
        type: 'mc',
        prompt: 'Before computing total page time you should first:',
        choices: ['Guess 3 seconds', 'Draw the timeline', 'Change the IP header length', 'Train a CNN'],
        answer: 1,
        explain: 'Before multiplying numbers, draw the timeline: handshake bars, request/response bars, which connections run in parallel. Drawing prevents double-counting or missing a handshake.',
        explainDiagram: 'httpTimeline',
        whyWrong: [
          'Guessing 3 seconds is not a method.',
          null,
          'IP header length is not the first step for page time.',
          'CNNs are unrelated to HTTP timing.'
        ],
      },
      {
        id: 'd10q6',
        type: 'mc',
        prompt: 'Pipelining / careful request scheduling aims to:',
        choices: ['Increase handshakes', 'Reduce idle wait on an open connection', 'Remove checksums', 'Replace TLS'],
        answer: 1,
        explain: 'Pipelining (or careful request scheduling on an open connection) aims to reduce idle waiting: send the next request without sitting idle after each response finishes.',
        whyWrong: [
          'Pipelining reduces idle wait; it does not increase handshakes.',
          null,
          'Checksums stay.',
          'TLS is separate from this scheduling idea.'
        ],
      },
      {
        id: 'd10q7',
        type: 'mc',
        prompt: 'When a paper gives object sizes and R, your HTTP time must include:',
        choices: ['Only RTT counts', 'Transmission L/R as well as handshake/RTT structure', 'Only propagation on fibre', 'Only ARP'],
        answer: 1,
        explain: 'If the exam gives object sizes and rate R, you must include transmission delay L/R as well as the RTT/handshake structure. Counting only RTTs underestimates when objects are large.',
        explainSteps: [
          'Draw RTT structure first.',
          'Add transmission for each object: size/rate (watch units: bytes → bits).',
          'Sum according to whether transfers overlap.'
        ],
        whyWrong: [
          'RTT-only is incomplete when sizes and R are given.',
          null,
          'Fibre propagation alone is not the whole page time.',
          'ARP is link-local address resolution, not the HTTP total.'
        ],
      },
      {
        id: 'd10q8',
        type: 'mc',
        prompt: 'Non-persistent HTTP with N small objects serial roughly needs about how many RTTs for handshakes+GETs (ignore tx)?',
        choices: ['N', '2N', 'N/2', '1'],
        answer: 1,
        explain: 'For N small objects with serial non-persistent HTTP, ignoring transmission, each object costs about 2 RTTs, so about 2N RTTs total.',
        whyWrong: [
          'N undercounts the handshake+GET structure.',
          null,
          'N/2 is too small for serial non-persistent.',
          'One RTT cannot cover N separate connections.'
        ],
      }
    ],
  },
  'daily-d11': {
    id: 'daily-d11',
    dayId: 'd11',
    course: 'cs5489',
    title: 'End-of-day quiz: LR & SVM',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd11q1',
        type: 'mc',
        prompt: 'Logistic regression maps a linear score through a:',
        choices: ['ReLU only', 'Softmax only for binary', 'Sigmoid', 'Max-pool'],
        answer: 2,
        explain: 'Logistic regression takes a linear score (w·x + b) and pushes it through a sigmoid curve to get a number between 0 and 1, read as a class probability for binary problems.',
        explainSteps: [
          'Compute linear score z = w·x + b.',
          'Pass through sigmoid σ(z) = 1/(1+e^(−z)).',
          'Read σ(z) as P(class = 1 | x) in the usual binary setup.'
        ],
        whyWrong: [
          'ReLU is a neural-net activation, not the classic logistic map.',
          'Softmax is the multi-class cousin; binary logistic uses sigmoid.',
          null,
          'Max-pool is a CNN downsampling layer.'
        ],
      },
      {
        id: 'd11q2',
        type: 'mc',
        prompt: 'On the sigmoid interactive plot, increasing |w| makes the curve:',
        choices: ['Flatter', 'Steeper around the decision region', 'A straight horizontal line at 0', 'A bar chart'],
        answer: 1,
        explain: 'On a sigmoid plot, a larger absolute weight |w| makes the transition from near-0 to near-1 steeper around the decision region. Smaller |w| makes it flatter.',
        whyWrong: [
          'Larger |w| steepens, not flattens.',
          null,
          'It does not collapse to a flat 0 line.',
          'The sigmoid plot is a curve, not a bar chart.'
        ],
      },
      {
        id: 'd11q3',
        type: 'mc',
        prompt: 'Soft-margin SVM trades off:',
        choices: ['RTT vs cwnd', 'Margin size vs training violations via C', 'DNS vs ARP', 'PCA vs k'],
        answer: 1,
        explain: 'Soft-margin SVM (Support Vector Machine) balances a wide margin against allowing some training points to violate the margin. The trade-off knob is usually called C: larger C punishes violations more.',
        explainDiagram: 'margin',
        whyWrong: [
          'RTT and cwnd are TCP ideas.',
          null,
          'DNS vs ARP is networking.',
          'PCA and k are different topics.'
        ],
      },
      {
        id: 'd11q4',
        type: 'mc',
        prompt: 'Stronger regularisation typically:',
        choices: ['Raises variance always', 'Lowers variance and can raise bias', 'Removes validation needs', 'Guarantees zero train error'],
        answer: 1,
        explain: 'Stronger regularisation pushes the model toward simpler weights. That usually lowers variance (less sensitivity to training noise) and can raise bias (underfit risk).',
        whyWrong: [
          'Stronger regularisation does not typically raise variance.',
          null,
          'You still need validation.',
          'It does not guarantee zero training error; often the opposite.'
        ],
      },
      {
        id: 'd11q5',
        type: 'mc',
        prompt: 'The regularisation path chart often shows validation error best at:',
        choices: ['Weakest λ always', 'Strongest λ always', 'An intermediate λ', 'Negative λ'],
        answer: 2,
        explain: 'A regularisation-path chart often shows validation error best at a middle strength: too weak overfits, too strong underfits.',
        whyWrong: [
          'Extreme λ = 0 often overfits.',
          null,
          null,
          'RTT is unrelated.'
        ],
      },
      {
        id: 'd11q6',
        type: 'mc',
        prompt: 'Hinge loss is associated most with:',
        choices: ['k-means', 'SVM', 'HTTP', 'NAT'],
        answer: 1,
        explain: 'Hinge loss is the classic loss behind soft-margin SVM. It penalises points that are on the wrong side of the margin.',
        explainDiagram: 'margin',
        whyWrong: [
          'k-means uses distance-to-centroid ideas, not hinge.',
          null,
          'HTTP is networking.',
          'NAT is networking.'
        ],
      }
    ],
  },
  'daily-d12': {
    id: 'daily-d12',
    dayId: 'd12',
    course: 'cs5222',
    title: 'End-of-day quiz: transport reliability',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd12q1',
        type: 'mc',
        prompt: 'Which is NOT a TCP RDT mechanism?',
        choices: ['Sequence numbers', 'Cumulative ACKs', 'CSMA/CA', 'Retransmit timers'],
        answer: 2,
        explain: 'TCP reliable data transfer (RDT) uses sequence numbers, ACKs, checksums, and retransmit timers. CSMA/CA is a link/MAC wireless access method, not a TCP reliability mechanism.',
        explainDiagram: 'tcpReliable',
        whyWrong: [
          'Sequence numbers are a TCP RDT tool.',
          'Cumulative ACKs are a TCP RDT tool.',
          null,
          'Retransmit timers are a TCP RDT tool.'
        ],
      },
      {
        id: 'd12q2',
        type: 'mc',
        prompt: 'TimeoutInterval ≈',
        choices: ['SampleRTT', 'EstimatedRTT + 4·DevRTT', 'DevRTT only', '2·MSS'],
        answer: 1,
        explain: 'The usual textbook TimeoutInterval is EstimatedRTT + 4·DevRTT. EstimatedRTT is a smoothed average of SampleRTT. DevRTT tracks how much samples swing.',
        explainSteps: [
          'Update DevRTT from |SampleRTT − old EstimatedRTT| (use EstimatedRTT from before this update).',
          'Then update EstimatedRTT from SampleRTT (EWMA).',
          'TimeoutInterval ≈ EstimatedRTT + 4·DevRTT.'
        ],
        explainDiagram: 'timeoutInterval',
        explainTable: {
          headers: ['Name', 'Meaning'],
          rows: [
            ['SampleRTT', 'One measured round trip'],
            ['EstimatedRTT', 'Smoothed average RTT'],
            ['DevRTT', 'Smoothed deviation'],
            ['TimeoutInterval', 'Est + 4·Dev']
          ],
        },
        whyWrong: [
          'SampleRTT alone is too jumpy for the timeout.',
          null,
          'DevRTT alone has no base RTT.',
          '2·MSS is a size, not a timer.'
        ],
      },
      {
        id: 'd12q3',
        type: 'mc',
        prompt: 'On the RTT chart, TimeoutInterval should sit:',
        choices: ['Below SampleRTT always', 'Above EstimatedRTT by a DevRTT margin', 'Exactly on zero', 'Equal to cwnd'],
        answer: 1,
        explain: 'On an RTT chart, TimeoutInterval should sit above EstimatedRTT by a DevRTT-based margin (classically 4·DevRTT), so brief delay spikes do not cause needless retransmits.',
        explainDiagram: 'timeoutInterval',
        whyWrong: [
          'Timeout below SampleRTT would fire too early often.',
          null,
          'Zero is not a usable timeout.',
          'cwnd is a window in bytes/MSS, not the timer.'
        ],
      },
      {
        id: 'd12q4',
        type: 'mc',
        prompt: 'UDP is connectionless and provides:',
        choices: ['Byte-stream reliability', 'Minimal demux + optional checksum, no built-in reliability', 'Automatic congestion control identical to Reno', 'ARP'],
        answer: 1,
        explain: 'UDP is connectionless: no handshake, no built-in reliability or congestion control like TCP. It mainly demultiplexes ports and may carry an optional checksum.',
        whyWrong: [
          'Byte-stream reliability is TCP, not UDP.',
          null,
          'UDP does not run Reno congestion control.',
          'ARP is address resolution at the link layer.'
        ],
      },
      {
        id: 'd12q5',
        type: 'mc',
        prompt: 'If a middlebox changes IP addresses without fixing TCP checksums, TCP segments often:',
        choices: ['Always pass', 'Fail checksum validation', 'Become UDP', 'Increase ssthresh'],
        answer: 1,
        explain: 'TCP checksum covers the TCP header/data and a pseudo-header that includes IP addresses. If a middlebox rewrites IPs but does not fix the checksum, receivers often reject the segment.',
        whyWrong: [
          'They do not always pass.',
          null,
          'They do not become UDP.',
          'ssthresh is a congestion threshold, unrelated to this failure mode.'
        ],
      },
      {
        id: 'd12q6',
        type: 'mc',
        prompt: 'The sliding-window figure’s shaded packets are:',
        choices: ['Already deleted', 'Eligible to send / outstanding within W', 'DNS queries', 'Only SYN packets'],
        answer: 1,
        explain: 'In a sliding-window picture, the shaded packets are the ones inside the send window: eligible to send or outstanding, up to window size W.',
        explainDiagram: 'gbnVsSr',
        whyWrong: [
          'They are not deleted.',
          null,
          'They are not DNS queries.',
          'The window can cover data packets, not only SYN.'
        ],
      },
      {
        id: 'd12q7',
        type: 'mc',
        prompt: 'Under classic GBN, if pkt5 is lost while pkt6 arrives, the cumulative ACK typically:',
        choices: ['Jumps to 7', 'Stays stuck requesting 5 / ACK up to before the gap', 'ACKs only MAC addresses', 'Becomes a NAT binding'],
        answer: 1,
        explain: 'Go-Back-N (GBN) uses cumulative ACKs. This quiz uses the next-expected convention: if packet 5 is lost, progress looks stuck requesting 5 even if 6 arrived. Some sample answers instead name the last packet received in order (here ACK4). In the first sentence of an exam answer, state which convention you are using.',
        explainDiagram: 'gbnVsSr',
        whyWrong: [
          'Cumulative ACK does not jump past a hole in classic GBN delivery.',
          null,
          'ACKs are for transport sequence numbers, not MAC addresses.',
          'NAT bindings are unrelated.'
        ],
      },
      {
        id: 'd12q8',
        type: 'mc',
        prompt: 'Selective Repeat differs from GBN mainly by:',
        choices: ['Using no ACKs', 'Buffering/ACKing out-of-order packets individually', 'Removing sequence numbers', 'Being identical to HTTP'],
        answer: 1,
        explain: 'Selective Repeat (SR) ACKs packets individually and buffers out-of-order arrivals, so only lost packets need retransmission. GBN typically rewinds from the loss point.',
        explainDiagram: 'gbnVsSr',
        whyWrong: [
          'SR still uses ACKs.',
          null,
          'Sequence numbers remain essential.',
          'SR is not identical to HTTP.'
        ],
      }
    ],
  },
  'daily-d13': {
    id: 'daily-d13',
    dayId: 'd13',
    course: 'cs5489',
    title: 'End-of-day quiz: kernels & ensembles',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd13q1',
        type: 'mc',
        prompt: 'Kernel trick replaces explicit φ(x) with:',
        choices: ['HTTP GET', 'k(x,x′) inner products', 'NAT remap', 'cwnd doubling'],
        answer: 1,
        explain: 'The kernel trick lets an algorithm behave as if it mapped x into a richer feature map φ(x), but it only ever computes kernel values k(x,x′) = ⟨φ(x),φ(x′)⟩, never the explicit high-dimensional vectors.',
        explainDiagram: 'kernelMap',
        whyWrong: [
          'HTTP GET is unrelated.',
          null,
          'NAT remap is networking.',
          'cwnd doubling is TCP.'
        ],
      },
      {
        id: 'd13q2',
        type: 'mc',
        prompt: 'RBF kernel is:',
        choices: ['exp(−γ||x−x′||²)', 'L/R', 'EstimatedRTT', 'argmax P(C|x)'],
        answer: 0,
        explain: 'RBF means Radial Basis Function. The common Gaussian RBF kernel is exp(−γ‖x−x′‖²). Nearby points get larger kernel values.',
        whyWrong: [
          null,
          'L/R is transmission delay.',
          'EstimatedRTT is a TCP estimate.',
          'argmax P(C|x) is a MAP decision, not the RBF formula.'
        ],
      },
      {
        id: 'd13q3',
        type: 'mc',
        prompt: 'AdaBoost upweights:',
        choices: ['Correct points only', 'Misclassified points for later weak learners', 'IP TTLs', 'MSS only'],
        answer: 1,
        explain: 'AdaBoost trains a sequence of weak learners. After each round it upweights misclassified training points so the next weak learner focuses on the hard examples.',
        explainDiagram: 'adaboost',
        whyWrong: [
          'Correct points are downweighted, not upweighted.',
          null,
          'IP TTL is networking.',
          'MSS is a TCP size.'
        ],
      },
      {
        id: 'd13q4',
        type: 'mc',
        prompt: 'Random forests reduce error mainly by cutting:',
        choices: ['Bias of a stump to zero always', 'Variance via averaging trees', 'The need for features', 'Dataset labels'],
        answer: 1,
        explain: 'Random forests average many trees trained on bootstrap samples (and random feature subsets). Averaging mainly cuts variance.',
        whyWrong: [
          'A stump’s bias is not magically zeroed.',
          null,
          'Features are still needed.',
          'Labels are not deleted.'
        ],
      },
      {
        id: 'd13q5',
        type: 'mc',
        prompt: 'On the boosting error chart, a rising val curve while train falls suggests:',
        choices: ['Perfect generalisation', 'Possible overfit as rounds grow', 'UDP failure', 'Slow start'],
        answer: 1,
        explain: 'If training error keeps falling while validation error rises, the ensemble is likely overfitting. Stop early, regularise, or simplify.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'That pattern is not healthy generalisation.',
          null,
          'DNS is unrelated.',
          'NAT is unrelated.'
        ],
      },
      {
        id: 'd13q6',
        type: 'mc',
        prompt: 'Kernels help when data are:',
        choices: ['Already linearly separable always', 'Not linearly separable in input space but separable after a feature map', 'Only images of size 256', 'Only binary Ethernet frames'],
        answer: 1,
        explain: 'Kernels help when classes are not linearly separable in the original coordinates but become separable (or easier) after an implicit nonlinear feature map.',
        explainDiagram: 'kernelMap',
        whyWrong: [
          'If data are already perfectly linearly separable, a linear method may suffice.',
          null,
          'Always-constant labels need no kernel.',
          'RTT has nothing to do with kernels.'
        ],
      }
    ],
  },
  'daily-d14': {
    id: 'daily-d14',
    dayId: 'd14',
    course: 'both',
    title: 'End-of-day quiz: week-1 mixed',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd14q1',
        type: 'mc',
        prompt: 'Propagation delay formula:',
        choices: ['L/R', 'd/s', 'α·SampleRTT', 'C Σ ξ'],
        answer: 1,
        explain: 'Propagation delay = distance / propagation speed = d/s. Transmission delay is the different quantity L/R.',
        explainDiagram: 'delayFourParts',
        whyWrong: [
          'L/R is transmission delay.',
          null,
          'EstimatedRTT is measured, not the prop formula.',
          'Softmax is an ML normalisation.'
        ],
      },
      {
        id: 'd14q2',
        type: 'mc',
        prompt: 'Softmax outputs are used as:',
        choices: ['Cluster IDs', 'Class probabilities', 'Link rates', 'ARP caches'],
        answer: 1,
        explain: 'Softmax turns a vector of raw class scores into positive shares that add to 1. Those shares are used as class probabilities. Argmax then picks the largest share as the predicted class.',
        explainDiagram: 'softmaxArgmax',
        whyWrong: [
          'Softmax outputs are not RTTs.',
          null,
          'They are not IP addresses.',
          'They are not Ethernet MACs.'
        ],
      },
      {
        id: 'd14q3',
        type: 'mc',
        prompt: 'From the mux chart, P(queue grows) is the sum of probabilities on:',
        choices: ['All blue bars', 'All red bars (k large enough)', 'Only k=0', 'Only the mean'],
        answer: 1,
        explain: 'From a mux chart, P(queue grows) is the total probability mass on the unsafe states (where aggregate rate > R), that is the red bars if the chart marks them.',
        explainDiagram: 'mux',
        whyWrong: [
          'Safe states do not grow the queue.',
          null,
          'Only k=0 is too narrow.',
          'DNS probabilities are unrelated.'
        ],
      },
      {
        id: 'd14q4',
        type: 'mc',
        prompt: 'Persistent HTTP vs non-persistent mainly differs by:',
        choices: ['Optical wavelength', 'Handshake reuse', 'PCA rank', 'EM M-step'],
        answer: 1,
        explain: 'Persistent HTTP reuses a TCP connection; non-persistent opens a new one per object and pays more handshakes.',
        explainDiagram: 'httpPersistent',
        whyWrong: [
          'Both still use IP.',
          null,
          'Neither deletes propagation physics.',
          'Softmax is unrelated.'
        ],
      },
      {
        id: 'd14q5',
        type: 'mc',
        prompt: 'Bayes posterior ∝',
        choices: ['likelihood × prior', 'cwnd × RTT', 'L × R', 'only σ'],
        answer: 0,
        explain: 'Bayes posterior is proportional to likelihood times prior: P(C|x) ∝ P(x|C)P(C). The missing factor is 1/P(x).',
        explainDiagram: 'bayesFlow',
        whyWrong: [
          null,
          null,
          'cwnd is TCP.',
          'MSS is TCP.'
        ],
      },
      {
        id: 'd14q6',
        type: 'mc',
        prompt: 'Margin in SVM wants the separator to be:',
        choices: ['As close as possible to all points', 'As far as possible from support regions (max margin)', 'Random', 'Equal to learning rate'],
        answer: 1,
        explain: 'The SVM margin idea wants the separator far from the nearest training points (large margin), which often improves robustness.',
        explainDiagram: 'margin',
        whyWrong: [
          'Sitting on top of points is the opposite of a large margin.',
          null,
          'Ignoring support vectors is not the SVM story.',
          'NAT is unrelated.'
        ],
      }
    ],
  },
  'daily-d15': {
    id: 'daily-d15',
    dayId: 'd15',
    course: 'cs5222',
    title: 'End-of-day quiz: TCP Reno',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd15q1',
        type: 'mc',
        prompt: 'Slow start grows cwnd roughly:',
        choices: ['Linear per RTT', 'Exponential per RTT', 'Constant 1 forever', 'Only on timeout'],
        answer: 1,
        explain: 'Slow start grows the congestion window cwnd roughly exponentially (often described as doubling every RTT) until a threshold or loss signal.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          null,
          null,
          'cwnd does not stay frozen at 1 in slow start.',
          'Zero growth is not slow start.'
        ],
      },
      {
        id: 'd15q2',
        type: 'mc',
        prompt: 'Congestion avoidance grows cwnd roughly:',
        choices: ['+1 MSS per RTT', '×2 per ACK always', 'To infinity instantly', 'To zero'],
        answer: 0,
        explain: 'Congestion avoidance grows cwnd roughly linearly (about +1 MSS per RTT in the classic picture), probing gently for more capacity.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          null,
          null,
          'Halving every RTT would shrink, not grow.',
          'Jumping to infinity is not the protocol.'
        ],
      },
      {
        id: 'd15q3',
        type: 'mc',
        prompt: 'On the cwnd plot, a timeout event is visible when cwnd:',
        choices: ['Smoothly +1', 'Jumps to 1 and returns to slow-start shape', 'Becomes UDP', 'Matches DNS TTL'],
        answer: 1,
        explain: 'On a Reno cwnd plot, a timeout loss is usually the dramatic cut back toward 1 MSS, then slow start again. Fast retransmit/fast recovery cuts less extremely (often to about half).',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'Timeout is a sharp drop, not continued rise.',
          null,
          'It does not become UDP.',
          'A flat forever line is not the timeout signature.'
        ],
      },
      {
        id: 'd15q4',
        type: 'mc',
        prompt: 'Triple duplicate ACKs trigger:',
        choices: ['DNS lookup', 'Fast retransmit / fast recovery', 'Wireless RTS only', 'PCA'],
        answer: 1,
        explain: 'Triple duplicate ACKs (three extra ACKs for the same sequence) are the classic signal for fast retransmit / fast recovery, which is milder than a full timeout.',
        whyWrong: [
          'They do not mean “delete TCP”.',
          null,
          'They are not a DNS referral.',
          'They are not an ARP reply.'
        ],
      },
      {
        id: 'd15q5',
        type: 'mc',
        prompt: 'AIMD means:',
        choices: ['Additive increase, multiplicative decrease', 'Always increase dramatically', 'Ignore loss', 'App-layer mux'],
        answer: 0,
        explain: 'AIMD means Additive Increase Multiplicative Decrease: grow cwnd slowly by addition, cut cwnd by a multiply (often ≈ half) on congestion signals.',
        whyWrong: [
          null,
          null,
          'Additive decrease is not the usual congestion response.',
          'Ignore loss is not AIMD.'
        ],
      },
      {
        id: 'd15q6',
        type: 'mc',
        prompt: 'After fast recovery, growth is typically back to:',
        choices: ['Slow start forever', 'Linear congestion avoidance', 'Closing the socket', 'Flooding'],
        answer: 1,
        explain: 'After fast recovery finishes, Reno typically returns to congestion avoidance (linear growth), not a brand-new slow start from 1 (that is more the timeout path).',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'Fresh slow start from 1 is the timeout story.',
          null,
          'It does not switch the connection to UDP.',
          'It does not freeze cwnd forever.'
        ],
      },
      {
        id: 'd15q7',
        type: 'mc',
        prompt: 'If dupACK is moved earlier on the interactive plot, the first cut happens:',
        choices: ['Later', 'Earlier', 'Never', 'Only at packet 24'],
        answer: 1,
        explain: 'If you move the dupACK event earlier on an interactive Reno plot, the first window cut happens earlier in time, because the loss signal arrives sooner.',
        whyWrong: [
          'Earlier signal → earlier cut, not later.',
          null,
          'It does not delete the plot.',
          'It does not force circuit switching.'
        ],
      },
      {
        id: 'd15q8',
        type: 'mc',
        prompt: 'On a Reno plot, returning cwnd to 1 MSS after a loss usually means the loss signal was a:',
        choices: ['Triple duplicate ACK only', 'Timeout', 'DNS NXDOMAIN', 'ARP reply'],
        answer: 1,
        explain: 'Returning cwnd all the way to 1 MSS after a loss usually means the loss was detected by timeout, not by triple-duplicate ACK fast recovery.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'Triple-dupACK fast recovery usually cuts to about half, not all the way to 1.',
          null,
          'DNS NXDOMAIN is not a TCP loss signal.',
          'PCA is unrelated.'
        ],
      }
    ],
  },
  'daily-d16': {
    id: 'daily-d16',
    dayId: 'd16',
    course: 'cs5489',
    title: 'End-of-day quiz: regression & curves',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd16q1',
        type: 'mc',
        prompt: 'Train ↓ and val ↑ usually means:',
        choices: ['Underfit', 'Overfit', 'Perfect fit', 'Only data mismatch'],
        answer: 1,
        explain: 'If training loss keeps falling while validation loss rises, the model is memorising the training set (overfitting). It looks good on train and worse on unseen val data.',
        explainSteps: [
          'Read both curves, not just train.',
          'Train ↓ and val ↑ → overfit pattern.',
          'Respond with regularisation, early stopping, more data, or a simpler model.'
        ],
        explainDiagram: 'trainValCurves',
        whyWrong: [
          null,
          null,
          'It is not proof the learning rate is perfect.',
          'NAT is unrelated.'
        ],
      },
      {
        id: 'd16q2',
        type: 'mc',
        prompt: 'Both losses stay high means:',
        choices: ['Overfit', 'Underfit', 'NAT failure', 'Triple dup ACK'],
        answer: 1,
        explain: 'If both train and validation losses stay high, the model is underfitting: it is too weak or not trained enough to fit even the training data.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'Overfit usually shows a train/val gap with train looking good.',
          null,
          'Perfect fit would have low losses.',
          'UDP is unrelated.'
        ],
      },
      {
        id: 'd16q3',
        type: 'mc',
        prompt: 'On the overfit loss chart, the fix is more like:',
        choices: ['Add capacity only', 'Regularise / more data / early stop / simpler model', 'Delete validation', 'Increase cwnd'],
        answer: 1,
        explain: 'On an overfit loss chart the fix is more like regularise / augment / early stop / simplify, not “train forever with a huge model and no checks”.',
        explainDiagram: 'diagFlow',
        whyWrong: [
          'Training forever usually worsens overfit.',
          null,
          'Deleting the val set hides the problem.',
          'Switching to circuits is networking nonsense here.'
        ],
      },
      {
        id: 'd16q4',
        type: 'mc',
        prompt: 'If lr is too large on the interactive loss plot, curves often:',
        choices: ['Monotone perfect', 'Oscillate or diverge', 'Become HTTP bars', 'Equal Binomial'],
        answer: 1,
        explain: 'If the learning rate (lr) is too large, loss curves often explode, oscillate, or refuse to settle, because each update jumps too far.',
        whyWrong: [
          'Too-large lr is rarely a perfectly smooth gentle drop.',
          null,
          'It does not magically guarantee the global minimum.',
          'It does not install SDN rules.'
        ],
      },
      {
        id: 'd16q5',
        type: 'mc',
        prompt: 'MSE measures:',
        choices: ['Squared residual average', 'RTT', 'Checksum', 'Prefix length'],
        answer: 0,
        explain: 'MSE means Mean Squared Error: average of (prediction − target)². It measures how far numeric predictions miss the targets.',
        whyWrong: [
          null,
          null,
          'It is not a MAC address.',
          'It is not a DNS record type.'
        ],
      },
      {
        id: 'd16q6',
        type: 'mc',
        prompt: 'Data mismatch looks like:',
        choices: ['Train strong, val weak due to domain shift', 'Both excellent always', 'Only underfit', 'Only slow start'],
        answer: 0,
        explain: 'Data mismatch means train and test/deploy data come from different distributions (different cameras, lighting, users). Curves can look fine on train/val from one domain and fail in another.',
        explainDiagram: 'diagFlow',
        whyWrong: [
          null,
          null,
          'It is not the same as a TCP timeout.',
          'It is not fixed by deleting features blindly without thought.'
        ],
      }
    ],
  },
  'daily-d17': {
    id: 'daily-d17',
    dayId: 'd17',
    course: 'cs5222',
    title: 'End-of-day quiz: network layer',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd17q1',
        type: 'mc',
        prompt: 'Forwarding is:',
        choices: ['Network-wide route computation', 'Local lookup and send on an interface', 'DNS only', 'TCP handshake'],
        answer: 1,
        explain: 'Forwarding is the per-packet data-plane action: look at the header, match a table, send the packet out the right port. It is the “move this packet now” job.',
        explainDiagram: 'forwardRoute',
        whyWrong: [
          null,
          null,
          'AdaBoost is ML.',
          'Softmax is ML.'
        ],
      },
      {
        id: 'd17q2',
        type: 'mc',
        prompt: 'Routing is:',
        choices: ['Only L/R delay', 'Control-plane computation of forwarding tables', 'Max-pool', 'Softmax'],
        answer: 1,
        explain: 'Routing is the control-plane job of computing paths and filling forwarding tables. Forwarding then uses those tables packet by packet.',
        explainDiagram: 'forwardRoute',
        whyWrong: [
          'Per-packet table lookup alone is forwarding.',
          null,
          'ReLU is an activation.',
          'Max-pool is CNN.'
        ],
      },
      {
        id: 'd17q3',
        type: 'mc',
        prompt: 'Longest prefix match picks:',
        choices: ['Shortest string always', 'Most specific matching prefix', 'Random prefix', 'UDP port'],
        answer: 1,
        explain: 'Longest prefix match: when several prefixes match a destination IP, pick the most specific one (longest matching prefix length).',
        whyWrong: [
          'Shortest prefix is the opposite rule.',
          null,
          'Random is not the rule.',
          'Softmax is unrelated.'
        ],
      },
      {
        id: 'd17q4',
        type: 'mc',
        prompt: 'NAT helps primarily with:',
        choices: ['IPv4 address sharing via translation tables', 'Encrypting payloads', 'Replacing BGP metrics', 'CNN channels'],
        answer: 0,
        explain: 'NAT (Network Address Translation) mainly helps many private hosts share scarce public IPv4 addresses by rewriting addresses/ports and tracking a translation table.',
        explainDiagram: 'natFlow',
        whyWrong: [
          null,
          null,
          'It does not replace TCP checksums as its main job.',
          'It does not train neural nets.'
        ],
      },
      {
        id: 'd17q5',
        type: 'mc',
        prompt: 'On the NAT diagram, return traffic finds the host using:',
        choices: ['Only ARP across the Internet', 'The NAT table', 'PCA', 'cwnd'],
        answer: 1,
        explain: 'Return traffic finds the correct internal host using the NAT table entry that maps the public IP/port pair back to the private IP/port.',
        explainDiagram: 'natFlow',
        whyWrong: [
          'Softmax is unrelated.',
          null,
          'PCA is unrelated.',
          'Ignoring the table would break return paths.'
        ],
      },
      {
        id: 'd17q6',
        type: 'mc',
        prompt: 'SDN emphasises:',
        choices: ['Removing data plane', 'Logically centralised control + match/action', 'Only Wi‑Fi PHY', 'Disabling IP'],
        answer: 1,
        explain: 'SDN (Software-Defined Networking) emphasises a separated control plane that programs match-action rules into switches, rather than every device running its own full routing brain.',
        whyWrong: [
          'SDN is not “delete the data plane”.',
          null,
          'It is not AdaBoost.',
          'It is not k-means.'
        ],
      }
    ],
  },
  'daily-d18': {
    id: 'daily-d18',
    dayId: 'd18',
    course: 'cs5489',
    title: 'End-of-day quiz: PCA & clustering',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd18q1',
        type: 'mc',
        prompt: 'PCA directions maximise:',
        choices: ['Margin hinge', 'Variance (orthonormal)', 'HTTP RTT', 'NAT age'],
        answer: 1,
        explain: 'PCA (Principal Component Analysis) finds directions that maximise variance (spread) in the data. PC1 is the direction of greatest variance.',
        whyWrong: [
          'PCA is not maximising RTT.',
          null,
          'It is not maximising cwnd.',
          'It is not maximising NAT entries.'
        ],
      },
      {
        id: 'd18q2',
        type: 'mc',
        prompt: 'On the variance bar chart, PC1 is:',
        choices: ['Smallest bar', 'Largest explained-variance bar', 'Always 0', 'Softmax'],
        answer: 1,
        explain: 'On a variance bar chart, PC1 is the tallest bar: the component that explains the most variance.',
        whyWrong: [
          'The smallest bar is the last components, not PC1.',
          null,
          'PC1 is not an RTT.',
          'PC1 is not a MAC address.'
        ],
      },
      {
        id: 'd18q3',
        type: 'mc',
        prompt: 'K-means alternates:',
        choices: ['Assign and update centroids', 'Only E-step once', 'Backprop and dropout', 'Slow start / CA'],
        answer: 0,
        explain: 'K-means alternates two steps: assign each point to the nearest centroid, then recompute each centroid as the mean of its assigned points. Repeat until stable.',
        whyWrong: [
          null,
          null,
          'It is not DNS recursion.',
          'It is not NAT rewriting.'
        ],
      },
      {
        id: 'd18q4',
        type: 'mc',
        prompt: 'Raising k on the interactive cluster plot usually:',
        choices: ['Always hurts train inertia', 'Creates more centroids / partitions', 'Deletes features', 'Forces linear SVM'],
        answer: 1,
        explain: 'Raising k (more clusters) usually lets the algorithm fit training points more tightly (lower within-cluster scatter), but too large k over-fragments and can overfit structure.',
        whyWrong: [
          'Raising k does not always increase scatter.',
          null,
          'It does not install SDN flows.',
          'It does not set TimeoutInterval.'
        ],
      },
      {
        id: 'd18q5',
        type: 'mc',
        prompt: 'EM’s E-step estimates:',
        choices: ['Responsibilities / soft assignments', 'TCP TimeoutInterval', 'MAC addresses', 'MSS'],
        answer: 0,
        explain: 'In EM (Expectation-Maximisation) for mixtures, the E-step estimates soft responsibilities (how much each point belongs to each component). The M-step updates parameters.',
        explainDiagram: 'emLoop',
        whyWrong: [
          null,
          null,
          'It is not a TCP timeout.',
          'It is not ARP.'
        ],
      },
      {
        id: 'd18q6',
        type: 'mc',
        prompt: 'Elbow plot helps choose k by looking for:',
        choices: ['Where inertia improvements flatten', 'Where cwnd doubles', 'Where DNS answers', 'Where ReLU dies'],
        answer: 0,
        explain: 'An elbow plot of cost versus k looks for a bend where adding more clusters stops helping much. That bend is a heuristic for choosing k.',
        whyWrong: [
          null,
          null,
          'You do not pick k equal to MSS bits.',
          'You do not pick k from a MAC address.'
        ],
      }
    ],
  },
  'daily-d19': {
    id: 'daily-d19',
    dayId: 'd19',
    course: 'cs5222',
    title: 'End-of-day quiz: link & wireless',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd19q1',
        type: 'mc',
        prompt: 'ARP maps:',
        choices: ['Domain→IP', 'IP→MAC on a LAN', 'ASN→prefix', 'Class→posterior'],
        answer: 1,
        explain: 'ARP (Address Resolution Protocol) maps an IP address to a link-layer MAC address on a local network so frames can be delivered.',
        whyWrong: [
          'ARP is not softmax.',
          null,
          'ARP is not PCA.',
          'ARP is not a congestion window.'
        ],
      },
      {
        id: 'd19q2',
        type: 'mc',
        prompt: 'Wi‑Fi commonly uses:',
        choices: ['CSMA/CD identical to wired', 'CSMA/CA', 'Pure TCP Reno at MAC', 'BGP'],
        answer: 1,
        explain: 'Wi-Fi commonly uses CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance): sense the medium, avoid collisions with backoff, sometimes RTS/CTS.',
        explainDiagram: 'wifiAccess',
        whyWrong: [
          'Go-Back-N is a transport reliability protocol.',
          null,
          'k-means is clustering.',
          'PCA is dimensionality reduction.'
        ],
      },
      {
        id: 'd19q3',
        type: 'mc',
        prompt: 'On the wireless timing sketch, a station that senses busy should:',
        choices: ['Transmit anyway', 'Defer', 'Delete ACK', 'Increase λ'],
        answer: 1,
        explain: 'If a station senses the wireless medium busy, it should defer and back off rather than transmit immediately into a busy channel.',
        explainDiagram: 'wifiAccess',
        whyWrong: [
          'Transmitting into busy medium invites collision.',
          null,
          'Deleting TCP is unrelated.',
          'Running PCA is unrelated.'
        ],
      },
      {
        id: 'd19q4',
        type: 'mc',
        prompt: 'Link-layer duties include:',
        choices: ['Framing and MAC', 'Fitting GMMs only', 'Choosing journal venues', 'Compiling LaTeX'],
        answer: 0,
        explain: 'Link-layer duties include framing, medium access, and often error detection on a single hop. End-to-end reliability across the Internet is mainly transport’s job.',
        whyWrong: [
          null,
          null,
          'Training CNNs is ML.',
          'Choosing softmax temperature is ML.'
        ],
      },
      {
        id: 'd19q5',
        type: 'mc',
        prompt: 'RTS/CTS mainly helps with:',
        choices: ['Hidden terminals', 'PCA rank', 'Softmax temperature', 'EstimatedRTT α'],
        answer: 0,
        explain: 'RTS/CTS (Request To Send / Clear To Send) helps with the hidden-terminal problem by reserving the medium before sending a longer frame.',
        explainDiagram: 'wifiAccess',
        whyWrong: [
          null,
          null,
          'It is not PCA.',
          'It does not set EstimatedRTT by itself.'
        ],
      },
      {
        id: 'd19q6',
        type: 'mc',
        prompt: 'Ethernet and Wi‑Fi sit primarily at:',
        choices: ['Application layer only', 'Link layer (and PHY below)', 'Only transport', 'Only EM M-step'],
        answer: 1,
        explain: 'Ethernet and Wi-Fi are primarily link-layer (and physical) technologies for local networks.',
        whyWrong: [
          'They are not application-layer HTTP itself.',
          null,
          'They are not the IP routing algorithm.',
          'They are not softmax.'
        ],
      },
      {
        id: 'd19q7',
        type: 'mc',
        prompt: 'Four nodes slotted ALOHA, optimal p is:',
        choices: ['1', '1/2', '1/4', '0'],
        answer: 2,
        explain: 'For slotted ALOHA with N nodes, the throughput-optimal attempt probability is p = 1/N. With four nodes, p = 1/4.',
        explainSteps: [
          'Success needs exactly one transmitter in a slot.',
          'Optimal p for N nodes is 1/N.',
          'N = 4 → p = 0.25.'
        ],
        explainDiagram: 'slottedAloha',
        whyWrong: [
          'p=1 means everyone always transmits; collisions dominate.',
          null,
          null,
          'p=2 is not a valid probability.'
        ],
      },
      {
        id: 'd19q8',
        type: 'mc',
        prompt: 'Max efficiency for that 4-node slotted ALOHA system is:',
        choices: ['1', '27/64', '1/e exactly for N=4', '0'],
        answer: 1,
        explain: 'With optimal p=1/N in slotted ALOHA, each slot’s success probability is (1−1/N)^(N−1), which approaches 1/e ≈ 0.37 for large N. For N=4 it is (3/4)^3 = 27/64 ≈ 0.42.',
        explainSteps: [
          'p = 1/4.',
          'P(success) = C(4,1)·p·(1−p)^3 = 4·(1/4)·(3/4)^3 = (3/4)^3 = 27/64.',
          'That is the max efficiency for this 4-node system under the classic model.'
        ],
        explainDiagram: 'slottedAloha',
        whyWrong: [
          '1 is impossible with contention.',
          null,
          '0 means no successes.',
          'N=4 is the node count, not the efficiency.'
        ],
      }
    ],
  },
  'daily-d20': {
    id: 'daily-d20',
    dayId: 'd20',
    course: 'cs5489',
    title: 'End-of-day quiz: neural nets',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd20q1',
        type: 'mc',
        prompt: 'Multi-class outputs often use:',
        choices: ['Sigmoid single bit only', 'Softmax', 'ARP', 'Longest prefix'],
        answer: 1,
        explain: 'Multi-class neural nets often end with a softmax layer so each class gets a positive share and the shares sum to 1.',
        explainDiagram: 'softmaxArgmax',
        whyWrong: [
          'A single sigmoid is the usual binary case.',
          null,
          'Max-pool is downsampling, not a class distribution.',
          'ARP is networking.'
        ],
      },
      {
        id: 'd20q2',
        type: 'mc',
        prompt: 'Cross-entropy compares:',
        choices: ['Predicted probabilities and labels', 'Two RTTs', 'Two MAC addresses', 'Two ssthresh values'],
        answer: 0,
        explain: 'Cross-entropy compares the predicted probability distribution (often after softmax) with the true label distribution (often one-hot). It heavily penalises confident wrong answers.',
        whyWrong: [
          null,
          null,
          'It is not comparing MAC addresses.',
          'It is not comparing DNS TTLs.'
        ],
      },
      {
        id: 'd20q3',
        type: 'mc',
        prompt: 'On the softmax bar chart, the predicted class is:',
        choices: ['The smallest bar', 'The largest probability bar', 'Always “neither”', 'Random'],
        answer: 1,
        explain: 'On a softmax bar chart, the predicted class is the tallest bar: the class with the largest softmax probability (argmax is only a short name for “pick the largest”).',
        explainDiagram: 'softmaxArgmax',
        whyWrong: [
          'The shortest bar is the least likely class.',
          null,
          'Sum of bars is about 1, not the class id.',
          'RTT is unrelated.'
        ],
      },
      {
        id: 'd20q4',
        type: 'mc',
        prompt: 'Backprop applies:',
        choices: ['Binomial theorem only', 'Chain rule for gradients', 'NAT rewrite', 'CSMA'],
        answer: 1,
        explain: 'Backprop (backpropagation) applies the chain rule to push loss gradients backward through each layer so weights can be updated.',
        explainDiagram: 'backprop',
        whyWrong: [
          'It is not ARP.',
          null,
          'It is not NAT.',
          'It is not longest-prefix match.'
        ],
      },
      {
        id: 'd20q5',
        type: 'mc',
        prompt: 'ReLU helps because it is:',
        choices: ['Always saturating like sigmoid', 'Simple and eases vanishing gradients vs sigmoid/tanh', 'A pooling layer', 'A kernel'],
        answer: 1,
        explain: 'ReLU (Rectified Linear Unit) outputs max(0, x). It is simple, sparse-ish, and helps deep nets train by avoiding saturated negative regions of sigmoids for positive signals.',
        explainDiagram: 'reluBeforeAfter',
        whyWrong: [
          'ReLU is not a TCP timer.',
          null,
          'ReLU is not a routing metric.',
          'ReLU is not an Ethernet preamble.'
        ],
      },
      {
        id: 'd20q6',
        type: 'mc',
        prompt: 'If lr is tiny on the interactive plot, loss usually:',
        choices: ['Drops very slowly', 'Always diverges', 'Becomes a bar chart of NAT fields', 'Equals 0 instantly'],
        answer: 0,
        explain: 'If the learning rate is tiny, loss usually decreases very slowly; training crawls. It rarely explodes from a too-small step.',
        whyWrong: [
          null,
          null,
          'It does not instantly reach zero loss.',
          'It does not reconfigure BGP by itself.'
        ],
      }
    ],
  },
  'daily-d21': {
    id: 'daily-d21',
    dayId: 'd21',
    course: 'both',
    title: 'End-of-day quiz: week-2 mixed',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd21q1',
        type: 'mc',
        prompt: 'AIMD is:',
        choices: ['Additive increase, multiplicative decrease', 'Always multiply increase', 'UDP only', 'PCA only'],
        answer: 0,
        explain: 'AIMD means Additive Increase Multiplicative Decrease: grow the congestion window slowly by adding, cut it by multiplying (often about half) when congestion is detected.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          null,
          'Always doubling forever is more like unchecked slow start, not AIMD.',
          'Ignore loss is not AIMD.',
          'Softmax is ML.'
        ],
      },
      {
        id: 'd21q2',
        type: 'mc',
        prompt: 'Global average pooling before FC mainly:',
        choices: ['Increases dense size', 'Cuts giant flatten+dense cost', 'Removes all convolutions', 'Sets TimeoutInterval'],
        answer: 1,
        explain: 'Global average pooling (GAP) averages each feature map into one number. That shrinks a huge H×W×C volume into C numbers before the dense layer, cutting parameters versus a giant flatten.',
        explainDiagram: 'cnnStack',
        whyWrong: [
          'GAP reduces dense size; it does not increase it.',
          null,
          'Convolutions remain; GAP replaces a big flatten+dense pattern.',
          'TimeoutInterval is TCP.'
        ],
      },
      {
        id: 'd21q3',
        type: 'mc',
        prompt: 'CNN spatial out-size formula (how tall/wide the map becomes) uses:',
        choices: ['floor((in+2p−k)/s)+1', 'L/R', 'd/s', '4·DevRTT'],
        answer: 0,
        explain: 'Spatial size after convolution/pooling uses out = floor((in + 2·pad − kernel) / stride) + 1. For valid conv, pad = 0.',
        explainSteps: [
          'Write the floor formula.',
          'Valid means pad = 0.',
          'Plug in in, kernel k, stride s.'
        ],
        explainDiagram: 'spatialSizeCalc',
        explainTable: {
          headers: ['Symbol', 'Meaning'],
          rows: [
            ['in', 'input height or width'],
            ['pad', 'padding pixels on each side'],
            ['kernel / k', 'filter size'],
            ['stride / s', 'step size'],
            ['out', 'output spatial size']
          ],
        },
        whyWrong: [
          null,
          'L/R is transmission delay.',
          'd/s is propagation delay.',
          '4·DevRTT is part of TCP timeout.'
        ],
      },
      {
        id: 'd21q4',
        type: 'mc',
        prompt: 'On the Reno chart, linear growth segments are:',
        choices: ['Slow start', 'Congestion avoidance', 'DNS', 'EM'],
        answer: 1,
        explain: 'On a Reno cwnd chart, the straight-looking linear climb segments are congestion avoidance. The steep exponential parts are slow start.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'Slow start is the steep exponential part.',
          null,
          'DNS is unrelated.',
          'EM is Expectation-Maximisation in ML.'
        ],
      },
      {
        id: 'd21q5',
        type: 'mc',
        prompt: 'Overfit accuracy chart: train high, val falling means:',
        choices: ['Keep training forever without checks', 'Regularise / early stop / more data', 'Switch to circuits', 'Disable softmax'],
        answer: 1,
        explain: 'Train accuracy high while validation accuracy falls means overfitting: memorising train, failing to generalise. Regularise, early-stop, add data/aug, or simplify.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'Keeping training forever without checks usually worsens the gap.',
          null,
          'Circuits are networking history, not the fix.',
          'Disabling softmax does not fix overfit.'
        ],
      },
      {
        id: 'd21q6',
        type: 'mc',
        prompt: 'Forwarding table is used in the:',
        choices: ['Control plane computation only', 'Data plane per-packet action', 'AdaBoost round', 'Kernel PCA pre-image'],
        answer: 1,
        explain: 'The forwarding table is used in the data plane for each packet: match and send. Route computation that fills the table is the control plane.',
        explainDiagram: 'forwardRoute',
        whyWrong: [
          'Control plane computes routes; the table is consulted in the data plane.',
          null,
          'AdaBoost is ML.',
          'Kernel PCA is ML.'
        ],
      },
      {
        id: 'd21q7',
        type: 'mc',
        prompt: 'Store-and-forward of one big message over H identical hops (ignore prop) scales as:',
        choices: ['L/R', 'H·(L/R)', 'Only d/s', '4·DevRTT'],
        answer: 1,
        explain: 'Store-and-forward of one unsegmented message of length L over H identical hops (ignore propagation) takes about H·(L/R), because each hop must fully receive before sending onward.',
        explainDiagram: 'storeForward',
        whyWrong: [
          'L/R is only one hop’s transmission.',
          null,
          'd/s ignores store-and-forward transmission accumulation.',
          '4·DevRTT is TCP timeout math.'
        ],
      },
      {
        id: 'd21q8',
        type: 'mc',
        prompt: 'Segmentation reduces delay mainly by:',
        choices: ['Deleting headers', 'Pipelining packet transmissions across hops', 'Forcing circuit switching', 'Removing ACKs'],
        answer: 1,
        explain: 'Segmentation cuts a big message into packets so hops can pipeline: while hop 2 sends packet 1, hop 1 can already send packet 2. That overlap cuts total delay versus one giant store-and-forward blob.',
        explainDiagram: 'storeForward',
        whyWrong: [
          'Headers are not deleted; small headers are added.',
          null,
          'Segmentation does not force circuit switching.',
          'ACKs are a separate reliability topic.'
        ],
      }
    ],
  },
  'daily-d22': {
    id: 'daily-d22',
    dayId: 'd22',
    course: 'cs5489',
    title: 'End-of-day quiz: CNN architecture',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd22q1',
        type: 'mc',
        prompt: 'After a 5×5 valid convolution (no padding) on a 256-wide input with stride 1, the spatial size (output height/width) is:',
        choices: ['256', '252', '128', '5'],
        answer: 1,
        explain: 'Spatial size means how tall and how wide the output grid is after a layer (height and width). Valid convolution means no padding: we do not add extra border pixels. With stride 1 (the default when the question does not say otherwise), the output side shrinks by (kernel − 1) in total, which is (kernel − 1)/2 on each side.',
        explainSteps: [
          'Write the floor formula: out = floor((in − kernel) / stride) + 1 when padding = 0 (valid).',
          'Plug in the numbers: in = 256, kernel = 5, stride = 1.',
          'Compute: (256 − 5) / 1 + 1 = 251 + 1 = 252.',
          'So the new spatial size is 252 (still one number for square maps: height = width = 252).'
        ],
        explainDiagram: 'spatialSizeCalc',
        explainTable: {
          headers: ['Symbol', 'Plain meaning', 'This question'],
          rows: [
            ['in', 'input height or width', '256'],
            ['kernel', 'filter size', '5'],
            ['stride', 'how many cells the filter jumps', '1'],
            ['pad', 'extra border pixels', '0 (valid)'],
            ['out', 'output spatial size', '252']
          ],
        },
        whyWrong: [
          '256 would stay the same only with “same” padding that preserves size. Valid means no padding, so the map shrinks.',
          null,
          '128 is about half, which sounds like a stride-2 pool result, not a 5×5 valid conv with stride 1.',
          '5 is the kernel size itself, not the output grid size.'
        ],
      },
      {
        id: 'd22q2',
        type: 'mc',
        prompt: 'Max-pool 2×2 stride 2 mainly:',
        choices: ['Upsamples', 'Downsamples + local translation tolerance', 'Computes RTT', 'Writes NAT entries'],
        answer: 1,
        explain: 'Max-pool with a 2×2 window and stride 2 walks in non-overlapping 2×2 blocks and keeps the largest value in each block. The grid becomes about half as tall and half as wide (downsample). It also gives a little tolerance to small shifts of a pattern (local translation tolerance).',
        explainSteps: [
          'Partition the map into 2×2 windows that do not overlap (because stride = 2).',
          'In each window, output the maximum number.',
          'Result: spatial size roughly halves; channels stay the same unless something else changes them.'
        ],
        explainDiagram: 'maxpoolDownsample',
        whyWrong: [
          'Upsample would make the map larger. Max-pool 2×2 stride 2 makes it smaller.',
          null,
          'RTT is round-trip time in networking, not a pooling effect.',
          'NAT tables are for address translation, unrelated to pooling.'
        ],
      },
      {
        id: 'd22q3',
        type: 'mc',
        prompt: 'On the RF growth chart (RF = receptive field: how much of the original photo one output cell can see), RF should:',
        choices: ['Shrink every layer', 'Non-decrease as conv/pool stack deepens', 'Equal MSS', 'Equal p in Binomial'],
        answer: 1,
        explain: 'RF means receptive field: how much of the original photo one output cell can “see”. As you stack convolutions and pooling, each cell gathers information from a wider region of the input. So on an RF growth chart, RF stays the same or grows. It does not shrink when the network goes deeper.',
        explainSteps: [
          'Define RF = receptive field = input region that affects one output cell.',
          'A conv with kernel > 1 expands RF.',
          'Pooling also expands RF in the usual exam accounting.',
          'Therefore the chart should be non-decreasing (grow or stay), never systematically shrink.'
        ],
        explainDiagram: 'receptiveFieldGrow',
        explainTable: {
          headers: ['Layer idea', 'What happens to RF'],
          rows: [
            ['1×1 conv', 'RF stays the same'],
            ['3×3 or 5×5 conv', 'RF grows'],
            ['2×2 pool stride 2', 'RF grows (sees a wider input region)'],
            ['Going deeper overall', 'RF non-decreases']
          ],
        },
        whyWrong: [
          'RF does not shrink every layer. Deeper cells see more of the image, not less.',
          null,
          'MSS is Maximum Segment Size in TCP, unrelated to RF.',
          'p in a Binomial model is an activity probability in mux problems, not RF.'
        ],
      },
      {
        id: 'd22q4',
        type: 'mc',
        prompt: 'A feature-map chart (one filter → one feature map = one grid of scores; channels = how many maps) typically shows channels:',
        choices: ['Always =3', 'Often increasing while H,W shrink', 'Equal to RTT', 'Equal to k in k-means'],
        answer: 1,
        explain: 'A feature map is the grid of scores produced by one filter (one learned pattern detector). Channels means how many such feature maps you have stacked in the depth direction. A typical CNN chart shows channels often increasing while height H and width W shrink after pools.',
        explainSteps: [
          'One filter slides over the input and writes one feature map.',
          'If you use 64 filters, you get 64 channels (64 maps).',
          'Pooling shrinks H and W; designers often raise channel count in deeper layers.',
          'So the usual picture: resolution down, depth up.'
        ],
        explainDiagram: 'featureMapChannels',
        explainTable: {
          headers: ['Word', 'Plain meaning'],
          rows: [
            ['Filter / kernel', 'Small pattern detector with weights'],
            ['Feature map', 'One grid of scores from one filter'],
            ['Channels / depth', 'How many feature maps are stacked'],
            ['H, W', 'Spatial height and width of each map']
          ],
        },
        whyWrong: [
          'Channels are not always 3. Only the raw RGB image starts with 3 channels; later layers often have 32, 64, 128, …',
          null,
          'RTT is networking delay, not channel count.',
          'k in k-means is a cluster count, not CNN channels.'
        ],
      },
      {
        id: 'd22q5',
        type: 'mc',
        prompt: 'A QE architecture table should include:',
        choices: ['Only the title', 'Input, kernels/channels/stride/pad, sizes, RF, dense, softmax', 'Only learning rate', 'Only Git commit hash'],
        answer: 1,
        explain: 'A QE-style CNN architecture table should let a marker rebuild your network: input size, for each layer the kernel / channels / stride / padding, the resulting spatial sizes, receptive field (RF), then dense layers and the final softmax. A title alone does not score.',
        explainSteps: [
          'Start with input H×W×C.',
          'For every conv/pool: write kernel, stride, pad, out size, RF.',
          'After flatten or GAP: write dense widths.',
          'End with softmax and the number of classes.'
        ],
        explainDiagram: 'cnnStack',
        explainTable: {
          headers: ['Column to include', 'Why'],
          rows: [
            ['Input size', 'Starting point'],
            ['Kernel / channels / stride / pad', 'Defines the layer'],
            ['Output H×W×C', 'Shows you did the arithmetic'],
            ['RF', 'Shows how much context each cell sees'],
            ['Dense + softmax', 'Shows the classifier head']
          ],
        },
        whyWrong: [
          'A title alone earns almost nothing.',
          null,
          'Learning rate matters for training, but it is not the architecture table.',
          'A Git hash is not what the exam asks for.'
        ],
      },
      {
        id: 'd22q6',
        type: 'mc',
        prompt: 'RGB helps glass vs plastic when:',
        choices: ['Colour/reflections carry material cues', 'Softmax requires RGB always', 'Pooling forbids grayscale', 'Bayes forbids colour'],
        answer: 0,
        explain: 'RGB means the three colour channels red, green, blue. Use colour input when colour or reflections actually help tell the classes apart (for example glass vs plastic sheen). If colour is useless, grayscale can be enough and cheaper.',
        whyWrong: [
          null,
          'Softmax does not require RGB. Softmax only needs class scores; input can be grayscale.',
          'Pooling works on grayscale maps too.',
          'Bayes classifiers can use colour features; they do not forbid colour.'
        ],
      },
      {
        id: 'd22q7',
        type: 'mc',
        prompt: 'Flatten length (turning the H×W×C volume into one long vector) equals:',
        choices: ['H+W+C', 'H·W·C', 'H/W/C', 'RTT·cwnd'],
        answer: 1,
        explain: 'Flatten means reshape the 3D feature volume into one long 1D vector for a dense (fully connected) layer. The length is the product H·W·C, not a sum and not a ratio.',
        explainSteps: [
          'Read the last feature volume size: height H, width W, channels C.',
          'Flatten length = H × W × C.',
          'Example: 7×7×128 → 6272 inputs to the next dense layer.'
        ],
        explainDiagram: 'flattenProduct',
        whyWrong: [
          'H+W+C adds dimensions; flatten needs the product of all three.',
          null,
          'H/W/C is a ratio, not a vector length.',
          'RTT·cwnd mixes unrelated TCP quantities.'
        ],
      },
      {
        id: 'd22q8',
        type: 'mc',
        prompt: 'For a sliding-window detector, a strong written answer should mention:',
        choices: ['Only Adam hyperparams', 'Redundant compute and a shared-feature/modern-detector fix', 'Only DNS', 'Only NAT'],
        answer: 1,
        explain: 'A sliding-window detector runs the classifier on many crops of the image. A strong written answer mentions the drawback (lots of redundant compute on overlapping windows) and a fix direction (share features with a fully convolutional map, or use a modern detector that predicts boxes from shared maps).',
        explainSteps: [
          'Describe sliding window: many crops × one CNN each.',
          'Name the cost: overlapping crops recompute similar features.',
          'Name a fix idea: shared feature map / modern detector head.'
        ],
        explainDiagram: 'cnnStack',
        whyWrong: [
          'Adam hyperparams alone do not address the detector design point.',
          null,
          'DNS is unrelated.',
          'NAT is unrelated.'
        ],
      }
    ],
  },
  'daily-d23': {
    id: 'daily-d23',
    dayId: 'd23',
    course: 'cs5489',
    title: 'End-of-day quiz: training diagnostics',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd23q1',
        type: 'mc',
        prompt: 'Risky augmentation when orientation is a class cue:',
        choices: ['Mild brightness jitter', 'Unconditional flip that breaks label meaning', 'Small noise', 'Slight translate'],
        answer: 1,
        explain: 'Augmentation means fake extra training examples by transforming images. If orientation is part of the label meaning, an unconditional flip can change the correct class and poison training. Mild brightness jitter is usually safer.',
        explainDiagram: 'diagFlow',
        whyWrong: [
          'Mild brightness jitter rarely flips class meaning.',
          null,
          'Small noise is usually label-safe.',
          'Slight translate is usually label-safe.'
        ],
      },
      {
        id: 'd23q2',
        type: 'mc',
        prompt: 'Overfit accuracy chart suggests first:',
        choices: ['Delete val set', 'Regularise / aug / early stop / simplify', 'Always deepen aggressively', 'Switch to UDP'],
        answer: 1,
        explain: 'An overfit accuracy chart (train high, val worse) suggests regularise, augment, early stop, or simplify first. Do not delete the validation set or only deepen the net.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'Deleting val hides the problem.',
          null,
          'Deepening can worsen overfit.',
          'UDP is unrelated.'
        ],
      },
      {
        id: 'd23q3',
        type: 'mc',
        prompt: 'Data mismatch fix example:',
        choices: ['Collect representative data / targeted aug / consistent preprocess', 'Ignore camera differences', 'Only increase λ to 1e9', 'Disable pooling'],
        answer: 0,
        explain: 'Data mismatch fix: collect more representative data, use targeted augmentation that matches deploy conditions, and keep preprocessing consistent between train and test.',
        explainDiagram: 'diagFlow',
        whyWrong: [
          null,
          'Ignoring camera differences leaves the mismatch in place.',
          'Huge λ alone does not fix a domain gap.',
          'Disabling pooling is not a mismatch fix.'
        ],
      },
      {
        id: 'd23q4',
        type: 'mc',
        prompt: 'Embedded GPU shrink tactics include:',
        choices: ['More huge dense layers', 'Fewer channels, GAP, prune, quantise, separable conv', 'Larger 1024×1024 inputs always', 'Disable ReLU'],
        answer: 1,
        explain: 'To shrink a CNN for an embedded GPU: fewer channels, global average pooling, pruning, quantisation, depthwise separable convs. Adding more huge dense layers does the opposite.',
        explainDiagram: 'cnnStack',
        whyWrong: [
          'More huge dense layers inflate the model.',
          null,
          'Always using huge inputs increases cost.',
          'Disabling ReLU is not a shrink tactic.'
        ],
      },
      {
        id: 'd23q5',
        type: 'mc',
        prompt: 'Underfit chart (both losses high) suggests:',
        choices: ['Only dropout↑', 'More capacity / train longer / weaker regularisation', 'Only early stop harder', 'NAT'],
        answer: 1,
        explain: 'Underfit (both losses high) suggests more capacity, longer training, or weaker regularisation. Only raising dropout or only stopping earlier usually makes underfit worse.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'More dropout often reduces capacity further.',
          null,
          'Harder early stop cuts training short.',
          'NAT is unrelated.'
        ],
      },
      {
        id: 'd23q6',
        type: 'mc',
        prompt: 'Diagnosis flowchart first step is:',
        choices: ['Buy a new GPU immediately', 'Read train vs val curves', 'Rewrite IP stack', 'Fit k=100 always'],
        answer: 1,
        explain: 'Diagnosis flowchart first step: read train vs validation curves. Only then choose overfit / underfit / mismatch actions.',
        explainDiagram: 'diagFlow',
        whyWrong: [
          'Buying a GPU first skips diagnosis.',
          null,
          'Rewriting IP is unrelated.',
          'Blindly setting k=100 skips curve reading.'
        ],
      }
    ],
  },
  'daily-d24': {
    id: 'daily-d24',
    dayId: 'd24',
    course: 'cs5222',
    title: 'End-of-day quiz: calculation bootcamp',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd24q1',
        type: 'mc',
        prompt: 'EstimatedRTT=100ms, DevRTT=20ms → TimeoutInterval:',
        choices: ['120', '140', '180', '200'],
        answer: 2,
        explain: 'TimeoutInterval ≈ EstimatedRTT + 4·DevRTT. With EstimatedRTT = 100 ms and DevRTT = 20 ms, TimeoutInterval = 100 + 4·20 = 180 ms.',
        explainSteps: [
          'Write TimeoutInterval = EstimatedRTT + 4·DevRTT.',
          'Plug in 100 + 4×20.',
          'Get 180 ms.'
        ],
        explainDiagram: 'timeoutInterval',
        whyWrong: [
          '100 ms ignores the DevRTT safety margin.',
          null,
          null,
          '4 ms is not the formula result.'
        ],
      },
      {
        id: 'd24q2',
        type: 'mc',
        prompt: '1500-byte packet on 1.2 Mbps → tx delay ≈',
        choices: ['1ms', '10ms', '100ms', '1s'],
        answer: 1,
        explain: 'Transmission delay = L/R. Convert 1500 bytes to bits: 1500×8 = 12000 bits. On 1.2 Mbps = 1.2×10^6 bits/s, delay = 12000 / 1.2e6 = 0.01 s = 10 ms.',
        explainSteps: [
          'L = 1500×8 = 12000 bits.',
          'R = 1.2×10^6 bit/s.',
          'L/R = 0.01 s = 10 ms.'
        ],
        explainDiagram: 'delayFourParts',
        whyWrong: [
          '1 ms is 10× too small.',
          null,
          '1 s is far too large for this L and R.',
          'RTT is not asked; transmission delay is.'
        ],
      },
      {
        id: 'd24q3',
        type: 'mc',
        prompt: 'On the RTT estimator chart, after a spike SampleRTT, TimeoutInterval usually:',
        choices: ['Falls immediately below Sample', 'Rises because DevRTT reacts', 'Becomes negative', 'Equals N'],
        answer: 1,
        explain: 'After a spike in SampleRTT, EstimatedRTT and DevRTT both move up (smoothed), so TimeoutInterval usually rises for a while, then eases as samples calm down.',
        explainDiagram: 'timeoutInterval',
        whyWrong: [
          'It does not instantly drop to zero.',
          null,
          'It does not become a MAC address.',
          'It does not switch the flow to UDP.'
        ],
      },
      {
        id: 'd24q4',
        type: 'mc',
        prompt: 'Mux: N=5,p=0.3,r=2,R=5, unsafe k starts at:',
        choices: ['1', '2', '3', '6'],
        answer: 2,
        explain: 'Mux safety: queue grows when k·r > R. Here r=2, R=5, so k·2 > 5 ⇒ k ≥ 3. Unsafe k starts at 3. (N and p matter for probabilities, but the threshold on k is from rates.)',
        explainSteps: [
          'Compare k·2 with 5.',
          'First integer k with 2k > 5 is k=3.',
          'Mark k≥3 unsafe.'
        ],
        explainDiagram: 'mux',
        whyWrong: [
          'k=1 is safe (2 < 5).',
          'k=2 is still safe (4 < 5).',
          null,
          'k=5 is unsafe but not the first unsafe value.'
        ],
      },
      {
        id: 'd24q5',
        type: 'mc',
        prompt: 'HTTP timing: first draw:',
        choices: ['Nothing', 'Timeline of handshakes and object GETs', 'A random forest', 'A NAT age histogram only'],
        answer: 1,
        explain: 'HTTP timing problems: first draw the timeline (handshakes, GETs, which connections are parallel). Numbers come after the picture.',
        explainDiagram: 'httpTimeline',
        whyWrong: [
          'Guessing without a timeline causes missing handshakes.',
          null,
          'NAT is not the first step.',
          'Softmax is unrelated.'
        ],
      },
      {
        id: 'd24q6',
        type: 'mc',
        prompt: 'Parallel connections reduce time by:',
        choices: ['Overlapping waits', 'Removing propagation physics', 'Setting α=1 always', 'Using only UDP port 53'],
        answer: 0,
        explain: 'Parallel connections reduce page time by overlapping RTTs and transfers, not by deleting physics.',
        whyWrong: [
          null,
          null,
          'Checksums stay.',
          'PCA is unrelated.'
        ],
      },
      {
        id: 'd24q7',
        type: 'mc',
        prompt: 'L=1500 B=12000 bits on 2 Mbps gives transmission delay:',
        choices: ['1.5 ms', '6 ms', '12 ms', '60 ms'],
        answer: 1,
        explain: 'L = 1500 bytes = 12000 bits. R = 2 Mbps = 2×10^6 bit/s. Transmission delay L/R = 12000/2e6 = 0.006 s = 6 ms.',
        explainSteps: [
          'Convert bytes to bits.',
          'Divide by rate.',
          '12000/2e6 = 6 ms.'
        ],
        whyWrong: [
          '3 ms would be for a different R or L.',
          null,
          '60 ms is 10× too large.',
          '2 s is not this calculation.'
        ],
      },
      {
        id: 'd24q8',
        type: 'mc',
        prompt: 'After SampleRTT updates, TimeoutInterval equals:',
        choices: ['SampleRTT', 'EstimatedRTT + 4·DevRTT', 'DevRTT only', '2·MSS/R'],
        answer: 1,
        explain: 'After SampleRTT updates the estimators, TimeoutInterval equals EstimatedRTT + 4·DevRTT (textbook form).',
        explainDiagram: 'timeoutInterval',
        whyWrong: [
          'SampleRTT alone is not the timeout.',
          null,
          'DevRTT alone is incomplete.',
          'MSS is a size.'
        ],
      }
    ],
  },
  'daily-d25': {
    id: 'daily-d25',
    dayId: 'd25',
    course: 'cs5222',
    title: 'End-of-day quiz: CSN practice',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd25q1',
        type: 'mc',
        prompt: 'Four TCP RDT mechanisms include seq, ACK, checksum, and:',
        choices: ['RTS/CTS only', 'Timers/retransmission', 'PCA', 'Softmax'],
        answer: 1,
        explain: 'TCP reliable data transfer tools include sequence numbers, ACKs, checksums, and retransmit timers (timeouts). Together they detect loss/corruption and repair it.',
        explainDiagram: 'tcpReliable',
        whyWrong: [
          'Softmax is ML.',
          null,
          'PCA is ML.',
          'k-means is ML.'
        ],
      },
      {
        id: 'd25q2',
        type: 'mc',
        prompt: 'On the cwnd figure, exponential segments are:',
        choices: ['Congestion avoidance', 'Slow start', 'DNS iterative queries', 'EM'],
        answer: 1,
        explain: 'On a cwnd figure, the exponential (steep doubling-like) segments are slow start. Linear segments are congestion avoidance.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'Congestion avoidance is the linear part.',
          null,
          'DNS is unrelated.',
          'EM is unrelated.'
        ],
      },
      {
        id: 'd25q3',
        type: 'mc',
        prompt: 'SDN match-action is installed mainly by:',
        choices: ['Data-plane guess only', 'Controller / control plane', 'AdaBoost', 'Max-pool'],
        answer: 1,
        explain: 'In SDN, match-action rules in switches are installed mainly by the SDN controller (control plane), not by each packet inventing its own route.',
        whyWrong: [
          'Random forests do not install SDN rules.',
          null,
          'Softmax does not install SDN rules.',
          'ARP alone is not the SDN controller story.'
        ],
      },
      {
        id: 'd25q4',
        type: 'mc',
        prompt: 'NAT return path depends on:',
        choices: ['Translation table state', 'Only PC1', 'Only hinge loss', 'Only optical SNR'],
        answer: 0,
        explain: 'NAT return path depends on the translation table entry created on the outbound flow (public IP/port ↔ private IP/port).',
        explainDiagram: 'natFlow',
        whyWrong: [
          null,
          null,
          'PCA is unrelated.',
          'Ignoring the table breaks return traffic.'
        ],
      },
      {
        id: 'd25q5',
        type: 'mc',
        prompt: 'HTTP compare chart: non-persistent serial is usually:',
        choices: ['Fastest bar', 'Slowest among common modes shown', 'Equal to RBF', 'Equal to MAP'],
        answer: 1,
        explain: 'On an HTTP compare chart, non-persistent serial is usually the slowest of the common modes because every object pays a fresh handshake structure.',
        explainDiagram: 'httpPersistent',
        whyWrong: [
          'It is usually slowest, not fastest.',
          null,
          'It is not identical to persistent.',
          'It is not a softmax.'
        ],
      },
      {
        id: 'd25q6',
        type: 'mc',
        prompt: 'Forwarding vs routing one-liner:',
        choices: ['Same thing', 'Local action vs network-wide computation', 'Both are softmax', 'Both are k-means'],
        answer: 1,
        explain: 'One-liner: forwarding = per-packet table lookup and send; routing = computing the paths/tables.',
        explainDiagram: 'forwardRoute',
        whyWrong: [
          'Swapping the meanings is wrong.',
          null,
          'Both are not softmax.',
          'Both are not k-means.'
        ],
      },
      {
        id: 'd25q7',
        type: 'mc',
        prompt: 'Longest prefix 100 on 8-bit addresses covers how many addresses?',
        choices: ['8', '16', '32', '64'],
        answer: 2,
        explain: 'A prefix “100” on 8-bit addresses has length 3, so the remaining 5 bits are free: 2^5 = 32 addresses in that prefix.',
        explainSteps: [
          'Prefix length = 3 bits fixed.',
          'Host/rest bits = 8 − 3 = 5.',
          'Number of addresses = 2^5 = 32.'
        ],
        whyWrong: [
          '8 would be if only 3 free bits (2^3).',
          null,
          null,
          '256 is the whole 8-bit space, not this /3-style prefix.'
        ],
      },
      {
        id: 'd25q8',
        type: 'mc',
        prompt: 'Sending to a remote IP, the Ethernet dest MAC is usually:',
        choices: ['The remote host MAC learned across the Internet', 'The local gateway/router MAC', 'FF:FF:FF:FF:FF:FF always', 'All-zero'],
        answer: 1,
        explain: 'When sending to a remote IP, the Ethernet destination MAC on the local frame is usually the next-hop router’s MAC (or gateway), not the remote host’s MAC, because Ethernet only delivers on the local link.',
        whyWrong: [
          'Remote host MAC is not used on your local Ethernet hop.',
          null,
          'Softmax is unrelated.',
          'A random MAC would not reach the gateway.'
        ],
      }
    ],
  },
  'daily-d26': {
    id: 'daily-d26',
    dayId: 'd26',
    course: 'cs5489',
    title: 'End-of-day quiz: CS5489 practice',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd26q1',
        type: 'mc',
        prompt: 'Sliding-window CNN detector drawback:',
        choices: ['Zero compute', 'Redundant compute / awkward multi-scale vs modern detectors', 'Cannot use RGB', 'Forbids CE loss'],
        answer: 1,
        explain: 'Sliding-window CNN detectors recompute similar features on overlapping crops, which wastes work. That redundant compute is the classic drawback.',
        explainDiagram: 'cnnStack',
        whyWrong: [
          'The drawback is not “too little compute”.',
          null,
          'DNS is unrelated.',
          'NAT is unrelated.'
        ],
      },
      {
        id: 'd26q2',
        type: 'mc',
        prompt: 'CE for one-hot y and softmax p is:',
        choices: ['Σ y log p', '−Σ y log p', 'L/R', '4 DevRTT'],
        answer: 1,
        explain: 'Choice B, −Σ y log p, is categorical cross-entropy. In plain words: cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better. The sum Σ adds one term per class, but the one-hot label y is 1 only for the true class and 0 for all others, so only the true-class term is left. If the true class got 0.70, loss = −log(0.70) ≈ 0.36 (good). If it got 0.20, loss = −log(0.20) ≈ 1.61 (bad).',
        explainDiagram: 'softmaxArgmax',
        whyWrong: [
          '−p_y without log is not CE.',
          null,
          'RTT is unrelated.',
          'L/R is unrelated.'
        ],
      },
      {
        id: 'd26q3',
        type: 'mc',
        prompt: 'On overfit accuracy chart, gap train≫val means:',
        choices: ['Ship immediately', 'Address overfit before celebrating train score', 'Disable colour', 'Remove pooling'],
        answer: 1,
        explain: 'A large train≫val accuracy gap means overfitting. Act on regularisation, data, early stopping, or model size.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'That gap is not “perfect generalisation”.',
          null,
          'It is not a TCP timeout signal.',
          'It is not proof you should delete val.'
        ],
      },
      {
        id: 'd26q4',
        type: 'mc',
        prompt: 'On the RF chart (RF = receptive field) after pool stages, RF should show as:',
        choices: ['Smaller than 1', 'Larger than early layers', 'Equal to learning rate', 'Equal to R'],
        answer: 1,
        explain: 'RF means receptive field. After pooling stages, RF on the chart should be larger (each cell covers more of the original image), not smaller.',
        explainDiagram: 'receptiveFieldGrow',
        whyWrong: [
          'RF should not shrink after pools in the usual accounting.',
          null,
          'RF is not undefined after pools.',
          'RTT is unrelated.'
        ],
      },
      {
        id: 'd26q5',
        type: 'mc',
        prompt: 'Deploy shrink: replace huge flatten+dense with:',
        choices: ['Even bigger dense', 'Global average pooling + small head', 'More 7×7 strides of 1 only always', 'Raw pixels to 10k-way softmax without structure'],
        answer: 1,
        explain: 'Deploy shrink tip: replace a huge flatten + giant dense layer with global average pooling (and a small classifier head).',
        explainDiagram: 'cnnStack',
        whyWrong: [
          'Adding more huge dense layers increases cost.',
          null,
          'Deleting all convolutions destroys the CNN.',
          'Setting RTT=0 is networking nonsense here.'
        ],
      },
      {
        id: 'd26q6',
        type: 'mc',
        prompt: 'Augmentation must:',
        choices: ['Always flip', 'Respect class semantics', 'Ignore labels', 'Set α=0.125'],
        answer: 1,
        explain: 'Augmentation must preserve label meaning. Do not apply transforms that change the correct class.',
        whyWrong: [
          'Breaking labels poisons training.',
          null,
          'Augmentation is not required to maximise RTT.',
          'Augmentation is not about installing NAT.'
        ],
      },
      {
        id: 'd26q7',
        type: 'mc',
        prompt: 'Adding orientation regression to a detector is best described as:',
        choices: ['Deleting the classifier', 'A multi-task head with a regression loss added to CE', 'A NAT table', 'Slotted ALOHA'],
        answer: 1,
        explain: 'Adding orientation regression to a detector means the network also predicts an angle (or similar), often as an extra head trained with a regression loss alongside detection.',
        whyWrong: [
          'It is not “delete softmax forever” by itself.',
          null,
          'It is not ARP.',
          'It is not longest-prefix match.'
        ],
      },
      {
        id: 'd26q8',
        type: 'mc',
        prompt: 'A 50-way softmax ID system fails for a new individual mainly because it is:',
        choices: ['Open-set by default', 'Closed-set and does not embed a new class', 'Unable to use RGB', 'Forced to use GBN'],
        answer: 1,
        explain: 'A fixed 50-way softmax ID system fails on a brand-new individual because that person is outside the 50 trained classes. Open-set / enrollment / metric-learning style ideas are needed instead of a closed 50-way list.',
        explainDiagram: 'softmaxArgmax',
        whyWrong: [
          'Softmax does not magically invent a 51st class.',
          null,
          'Raising learning rate does not add a new identity class.',
          'NAT does not fix open-set recognition.'
        ],
      }
    ],
  },
  'daily-d27': {
    id: 'daily-d27',
    dayId: 'd27',
    course: 'both',
    title: 'End-of-day quiz: remediation check',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd27q1',
        type: 'mc',
        prompt: 'Today’s rule is:',
        choices: ['Only brand-new topics', 'Redo weak checkpoints/lessons', 'Skip figures', 'Memorise a full past paper verbatim'],
        answer: 1,
        explain: 'Today’s remediation rule is: reopen the weakest topic first and drill it with worked examples, not reread everything equally.',
        whyWrong: [
          'Rereading everything with no priority wastes the day.',
          null,
          'Skipping weak topics is the wrong rule.',
          'Only memorising venue without content is not enough.'
        ],
      },
      {
        id: 'd27q2',
        type: 'mc',
        prompt: 'Pass mark for QE is:',
        choices: ['40', '50', '54.5', '90'],
        answer: 2,
        explain: 'The QE pass mark in this plan is 54.5 out of 100.',
        whyWrong: [
          '30 is below the pass line.',
          null,
          null,
          '100 is full marks, not the pass line.'
        ],
      },
      {
        id: 'd27q3',
        type: 'mc',
        prompt: 'If Reno intervals are weak, you should reopen:',
        choices: ['Only AdaBoost', 'cwnd plot + Reno flowchart', 'Only PCA bars', 'Only ARP'],
        answer: 1,
        explain: 'If Reno intervals are weak, reopen the TCP Reno / congestion lesson and the cwnd interactive plot, then retry the end-of-day quiz.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'DNS-only review does not fix Reno gaps.',
          null,
          'PCA-only review does not fix Reno gaps.',
          'Ignoring the gap is unsafe.'
        ],
      },
      {
        id: 'd27q4',
        type: 'mc',
        prompt: 'If curve reading is weak, reopen:',
        choices: ['overfit/underfit charts + diagnosis flow', 'Only handshake SVG', 'Only NAT fields', 'Only Binomial N=2'],
        answer: 0,
        explain: 'If curve reading is weak, reopen the training-diagnostics / loss-curve materials and practice saying overfit vs underfit vs mismatch out loud.',
        explainDiagram: 'diagFlow',
        whyWrong: [
          null,
          null,
          'ARP review does not fix curve reading.',
          'Skipping curves leaves the weakness.'
        ],
      },
      {
        id: 'd27q5',
        type: 'mc',
        prompt: 'Readiness index uses:',
        choices: ['Only the wall clock', 'Lesson completion + checkpoint/day quiz success signals', 'GitHub stars', 'OneDrive quota'],
        answer: 1,
        explain: 'Readiness index in the app blends lesson completion, quiz passes, and schedule progress. Treat it as a dashboard, not a substitute for timed writing practice.',
        whyWrong: [
          'It is not only the weather.',
          null,
          'It is not a MAC address.',
          'It is not a single HTTP status code.'
        ],
      },
      {
        id: 'd27q6',
        type: 'mc',
        prompt: 'Closed-book means overnight formula sheets are for:',
        choices: ['Smuggling into LT-5', 'Memory practice only', 'Replacing studying', 'Uploading past papers'],
        answer: 1,
        explain: 'Closed-book means overnight formula sheets are for practice and memory, not for bringing into the exam hall.',
        whyWrong: [
          'You cannot bring the sheets into a closed-book exam.',
          null,
          'They are not NAT configs.',
          'They are not irrelevant; they are study tools.'
        ],
      }
    ],
  },
  'daily-d28': {
    id: 'daily-d28',
    dayId: 'd28',
    course: 'both',
    title: 'End-of-day quiz: mock reflection',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd28q1',
        type: 'mc',
        prompt: 'Mock protocol should be:',
        choices: ['Open notes chat', 'Closed notes timed writing then self-mark', 'Skip one section always', 'Only multiple choice forever'],
        answer: 1,
        explain: 'Mock protocol should be timed, closed-book, handwritten, then marked harshly against the model answers. Casual open-book browsing is not a mock.',
        whyWrong: [
          'Open-book untimed browsing is practice, not a true mock.',
          null,
          'Phone scrolling is not a mock exam.',
          'Only reading solutions skips retrieval practice.'
        ],
      },
      {
        id: 'd28q2',
        type: 'mc',
        prompt: 'Exam venue/time:',
        choices: ['LT-5, 2-4pm 30 Dec 2026', 'Online midnight', 'LT-1 9am', 'Take-home'],
        answer: 0,
        explain: 'Exam venue/time in this plan: LT-5 at 14:00 (2pm) Hong Kong time.',
        whyWrong: [
          null,
          null,
          'Zoom-only is not the venue plan here.',
          'Airport is wrong.'
        ],
      },
      {
        id: 'd28q3',
        type: 'mc',
        prompt: 'On mock networks figure, identify slow start by:',
        choices: ['Linear slope', 'Exponential rise until thresh/loss', 'Flat zero', 'Softmax bars'],
        answer: 1,
        explain: 'On a networks mock figure, identify slow start by the steep exponential cwnd climb, not the shallow linear climb.',
        explainDiagram: 'renoFlow',
        whyWrong: [
          'Linear climb is congestion avoidance.',
          null,
          'A flat zero line is not slow start.',
          'A softmax bar is ML.'
        ],
      },
      {
        id: 'd28q4',
        type: 'mc',
        prompt: 'On mock ML figure with train↑ val↓ accuracy:',
        choices: ['Underfit', 'Overfit', 'Perfect', 'NAT'],
        answer: 1,
        explain: 'On an ML mock figure with train accuracy rising and val accuracy falling, say overfitting and propose regularisation / early stop / more data.',
        explainDiagram: 'trainValCurves',
        whyWrong: [
          'That pattern is not healthy generalisation.',
          null,
          'It is not a TCP handshake.',
          'It is not proof to delete validation.'
        ],
      },
      {
        id: 'd28q5',
        type: 'mc',
        prompt: 'Time allocation suggestion:',
        choices: ['All 120 min on one question', '~55 min each + buffer', 'Skip reading stems', 'Write code compilers'],
        answer: 1,
        explain: 'Time allocation suggestion: roughly split the exam so each chosen question gets a serious block (about half the time each if you pick two), with a few minutes to choose stems first.',
        explainDiagram: 'examPick',
        whyWrong: [
          'Spending all time on one stem risks leaving the second blank.',
          null,
          'Zero planning is risky.',
          'Only writing jokes wastes marks.'
        ],
      },
      {
        id: 'd28q6',
        type: 'mc',
        prompt: 'Pick sections planned:',
        choices: ['CSN + MNC 5489 part b', 'All four', 'None', 'Only ASE'],
        answer: 0,
        explain: 'Pick sections planned: choose any two of the four questions (per the exam rules in this plan), ideally one CSN-strength and one MNC-strength if that matches your prep.',
        explainDiagram: 'examPick',
        whyWrong: [
          null,
          null,
          'Attempting all four fully is usually impossible in time.',
          'Attempting zero is not a plan.'
        ],
      }
    ],
  },
  'daily-d29': {
    id: 'daily-d29',
    dayId: 'd29',
    course: 'both',
    title: 'End-of-day quiz: eve light check',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd29q1',
        type: 'mc',
        prompt: 'TimeoutInterval formula:',
        choices: ['EstimatedRTT + 4·DevRTT', 'L/R', 'd/s', 'H·W·C'],
        answer: 0,
        explain: 'TimeoutInterval ≈ EstimatedRTT + 4·DevRTT. Remember the 4× on the deviation term.',
        explainDiagram: 'timeoutInterval',
        whyWrong: [
          null,
          null,
          'L/R is transmission delay.',
          'd/s is propagation delay.'
        ],
      },
      {
        id: 'd29q2',
        type: 'mc',
        prompt: 'CNN spatial out formula (output height/width after conv/pool) is:',
        choices: ['floor((in+2p−k)/s)+1', '4·DevRTT', 'Binomial only', 'ARP'],
        answer: 0,
        explain: 'CNN spatial out formula: out = floor((in + 2p − k)/s) + 1. For valid conv, p = 0.',
        explainDiagram: 'spatialSizeCalc',
        whyWrong: [
          null,
          null,
          'EstimatedRTT + 4 DevRTT is TCP timeout.',
          'Softmax is a normalisation, not a size formula.'
        ],
      },
      {
        id: 'd29q3',
        type: 'mc',
        prompt: 'You attempt:',
        choices: ['CSN and MNC 5489 application part', 'All four questions', 'Only wireless PHY trivia', 'None'],
        answer: 0,
        explain: 'You attempt any two of the four questions on the paper (per this exam plan).',
        explainDiagram: 'examPick',
        whyWrong: [
          null,
          null,
          'All four fully is usually not feasible.',
          'Zero is not attempting.'
        ],
      },
      {
        id: 'd29q4',
        type: 'mc',
        prompt: 'On the RF chart (RF = receptive field), final RF vs input RF is:',
        choices: ['Smaller', 'Larger (covers more of the image)', 'Undefined', 'Equal to RTT'],
        answer: 1,
        explain: 'RF means receptive field. On the RF chart, final RF is larger than the input cell’s RF: deep layers cover more of the image.',
        explainDiagram: 'receptiveFieldGrow',
        whyWrong: [
          'Final RF is not smaller.',
          null,
          'RF is defined in the usual exam charts.',
          'RTT is unrelated.'
        ],
      },
      {
        id: 'd29q5',
        type: 'mc',
        prompt: 'Softmax bars sum to about:',
        choices: ['0', '1', '100', 'N'],
        answer: 1,
        explain: 'Softmax bars are probabilities (shares) and sum to about 1.',
        explainDiagram: 'softmaxArgmax',
        whyWrong: [
          'Sum 0 would mean no probability mass.',
          null,
          '100 would be percent-style only if you multiplied by 100; raw softmax sums to 1.',
          'N is a count of items, not the softmax sum.'
        ],
      },
      {
        id: 'd29q6',
        type: 'mc',
        prompt: 'Sleep tonight is:',
        choices: ['Optional if you reread Kurose cover-to-cover', 'Part of performance', 'Replaced by pasting papers into chat', 'A NAT parameter'],
        answer: 1,
        explain: 'Sleep tonight is part of performance for a timed closed-book exam. Pulling an all-nighter reread is usually a worse plan.',
        whyWrong: [
          'Cover-to-cover all-nighter is not the best eve plan.',
          null,
          'Pasting papers into chat is not sleep.',
          'NAT is unrelated.'
        ],
      }
    ],
  },
  'daily-d30': {
    id: 'daily-d30',
    dayId: 'd30',
    course: 'exam',
    title: 'Exam-morning light quiz',
    passScore: 0.7,
    endOfDay: true,
    questions: [
      {
        id: 'd30q1',
        type: 'mc',
        prompt: 'Start time today:',
        choices: ['09:00', '14:00', '16:00', '20:00'],
        answer: 1,
        explain: 'Start time today is 14:00 (2pm) Hong Kong time.',
        whyWrong: [
          '09:00 is wrong for this plan.',
          null,
          '16:00 is wrong.',
          '20:00 is wrong.'
        ],
      },
      {
        id: 'd30q2',
        type: 'mc',
        prompt: 'Venue:',
        choices: ['LT-5', 'Library basement only', 'Zoom link in slides', 'Airport'],
        answer: 0,
        explain: 'Venue is LT-5.',
        whyWrong: [
          null,
          'Library basement only is wrong.',
          'Zoom link in slides is wrong for this plan.',
          'Airport is wrong.'
        ],
      },
      {
        id: 'd30q3',
        type: 'mc',
        prompt: 'Attempt how many questions:',
        choices: ['1', '2', '4', 'All subparts of all four'],
        answer: 1,
        explain: 'Attempt any two questions (of the four on the paper).',
        explainDiagram: 'examPick',
        whyWrong: [
          'Only one is under-attempting.',
          null,
          'Four full questions is not the rule.',
          'All subparts of all four is not the selection rule.'
        ],
      },
      {
        id: 'd30q4',
        type: 'mc',
        prompt: 'Pass line:',
        choices: ['54.5', '30', '80', '100'],
        answer: 0,
        explain: 'Pass line is 54.5 / 100.',
        whyWrong: [
          null,
          '30 is below pass.',
          '80 is above pass but not the line.',
          '100 is full marks.'
        ],
      },
      {
        id: 'd30q5',
        type: 'mc',
        prompt: 'First move in a CNN design subquestion:',
        choices: ['Write jokes', 'Build the architecture table (sizes/RF)', 'Derive BGP only', 'Estimate Wi‑Fi SNR only'],
        answer: 1,
        explain: 'First move in a CNN design subquestion: build the architecture table (sizes, channels, stride, pad, RF, dense, softmax). Jokes and unrelated networking derivations do not score.',
        explainDiagram: 'cnnStack',
        whyWrong: [
          'Jokes do not earn architecture marks.',
          null,
          'BGP alone is the wrong first move for a CNN design stem.',
          'Wi-Fi SNR alone is the wrong first move for a CNN design stem.'
        ],
      }
    ],
  },
};

export function dailyQuizForDay(dayId) {
  return dailyQuizzes[`daily-${dayId}`] || null;
}
