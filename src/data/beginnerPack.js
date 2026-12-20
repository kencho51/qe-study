import { cs5489ClearAsModelAnswer } from './cs5489ClearBlock.js';

/**
 * Beginner walkthroughs + "Write this in the answer book" model answers.
 * Original analogues. Plain language. Full arithmetic.
 */

function block(title, asking, teachSteps, answerBook, mistakes = []) {
  return { title, asking, teachSteps, answerBook, mistakes };
}

export const lessonExtras = {
  'n-packet-switch': block(
    'Statistical multiplexing (queue grows how often?)',
    'Several people share one link. Each person is active only some of the time. When too many are active at once, demand exceeds the link rate and a queue grows. The exam asks for the fraction of time that happens.',
    [
      'A link rate R is how many bits the wire can carry per second (example: 5 Mbps means 5 million bits per second).',
      'Each user, when active, sends at peak rate r (example: 2 Mbps).',
      'Activity probability p means: in a random moment, that user is sending with chance p (example: 0.3 means 30%).',
      'If k users are active at the same time, total demand is k × r. The queue grows when k × r > R.',
      'If users act independently, the number of active users K follows a Binomial distribution: P(K=k) = C(N,k) × p^k × (1-p)^(N-k). C(N,k) is "N choose k", the number of ways to pick which k of the N users are active.',
      'The fraction of time the queue grows is the sum of P(K=k) over every unsafe k.',
    ],
    `Write this in the answer book

Given: N = 5 users, R = 5 Mbps, r = 2 Mbps when active, p = 0.3.
(Use 1 M = 10^6 if the paper says so.)

Step 1. Find unsafe k.
Total demand = k × 2 Mbps.
Queue grows when k × 2 > 5, so k > 2.5.
Since k is an integer, k = 3, 4, or 5.

Step 2. Write the binomial probabilities.
P(K = k) = C(5,k) × (0.3)^k × (0.7)^(5-k).

C(5,3) = 10, C(5,4) = 5, C(5,5) = 1.

P(3) = 10 × (0.3)^3 × (0.7)^2
     = 10 × 0.027 × 0.49
     = 10 × 0.01323
     = 0.1323

P(4) = 5 × (0.3)^4 × (0.7)^1
     = 5 × 0.0081 × 0.7
     = 5 × 0.00567
     = 0.02835

P(5) = 1 × (0.3)^5 × (0.7)^0
     = 0.00243 × 1
     = 0.00243

Step 3. Add them.
Fraction of time queue grows
= P(3)+P(4)+P(5)
= 0.1323 + 0.02835 + 0.00243
= 0.16308
≈ 0.163 (about 16.3%).

Final answer: approximately 0.163 (or leave as exact sum of the three terms if preferred).`,
    ['Forgetting that k must be an integer after k×r > R.', 'Using p instead of (1-p) for inactive users.', 'Stopping at the threshold without summing probabilities.']
  ),

  'n-cache-access': block(
    'Institutional access delay and web cache',
    'A campus link to the Internet can get busy. Average waiting on that link is modelled with a simple formula. A local cache stores some web objects so not every request crosses that busy link.',
    [
      'Average object size L_avg is how many bits a typical downloaded file has.',
      'Access rate R_access is the campus uplink speed.',
      'Δ (delta) = time to send one average object on the access link = L_avg / R_access.',
      'β (beta) = how many objects arrive per second toward that link.',
      'Traffic intensity ρ = Δ × β. If ρ is close to 1, the link is nearly always busy and delay becomes large.',
      'Simple model (when ρ < 1): average access delay ≈ Δ / (1 − ρ).',
      'Total response time ≈ access delay + Internet delay (given in the question).',
      'With a cache miss rate m: only a fraction m of requests use the access link, so use intensity m×ρ for misses. Hits are treated as about 0 extra delay on the LAN.',
    ],
    `Write this in the answer book

Given (analogue numbers): L_avg = 800,000 bits, R_access = 16 Mbps = 16,000,000 bits/s,
β = 15 objects/s, Internet delay = 3 s. Later: miss rate m = 0.4.

Step 1. Compute Δ.
Δ = L_avg / R_access
  = 800,000 / 16,000,000
  = 0.05 seconds.

Step 2. Compute intensity ρ.
ρ = Δ × β = 0.05 × 15 = 0.75.
Check: 0.75 < 1, so the simple formula applies.

Step 3. Access delay without cache.
access = Δ / (1 − ρ) = 0.05 / (1 − 0.75) = 0.05 / 0.25 = 0.2 s.

Step 4. Total response without cache.
total = access + Internet = 0.2 + 3 = 3.2 s.

Step 5. With cache, miss rate m = 0.4.
Miss intensity ρ_m = m × ρ = 0.4 × 0.75 = 0.3.
Access on a miss = Δ / (1 − ρ_m) = 0.05 / (1 − 0.3) = 0.05 / 0.7 ≈ 0.0714 s.
Response on a miss ≈ 0.0714 + 3 = 3.0714 s.
Response on a hit ≈ 0 s (as the question usually assumes).

Average response = (1−m)×0 + m×3.0714
                 = 0.6×0 + 0.4×3.0714
                 = 1.2286 s
                 ≈ 1.23 s.

Final answers: Δ = 0.05 s, ρ = 0.75, total without cache = 3.2 s, with cache ≈ 1.23 s.`,
    ['Mixing bits and bytes (keep one unit).', 'Using m×Δ instead of m×ρ for intensity.', 'Forgetting to average hit and miss response times.']
  ),

  'n-segmentation': block(
    'Store-and-forward vs message segmentation',
    'A long file can be sent as one big message or cut into packets. Store-and-forward means a router must receive a whole unit before sending it on. Cutting into packets lets the second hop start earlier (pipelining).',
    [
      'Transmission time of a chunk = (number of bits in the chunk) / (link rate R).',
      'If we ignore propagation and queuing, only transmission (and the store-and-forward rule) matters.',
      'Without segmentation: each of H hops pays L/R for the whole message. Total ≈ H × (L/R).',
      'With N equal packets of size L_p: first packet takes H × (L_p/R) to reach the destination. Then roughly every L_p/R one more packet finishes. Total ≈ H×(L_p/R) + (N−1)×(L_p/R).',
    ],
    `Write this in the answer book

Given (2021 style analogue): message L = 8 × 10^6 bits, R = 2 × 10^6 bits/s, H = 3 hops.
With segmentation: N = 800 packets, each L_p = 10,000 bits.
Ignore propagation, queuing, processing.

(i) No segmentation
Time per hop = L/R = 8,000,000 / 2,000,000 = 4 seconds.
End-to-end time = H × 4 = 3 × 4 = 12 seconds.

(ii) With segmentation
Time to send one packet on one hop = L_p/R = 10,000 / 2,000,000 = 0.005 s = 5 ms.
Time for first packet to arrive = H × 5 ms = 15 ms.
Remaining packets after the first: 799.
Extra time = 799 × 5 ms = 3995 ms.
Total = 15 + 3995 = 4010 ms = 4.010 seconds.

(iii) One benefit: pipelining reduces delay; or smaller retransmission unit on bit errors.
(iv) One drawback: reassembly/reordering; or more header overhead.

Final answers: 12 s without segmentation; 4.010 s with segmentation.`,
    ['Using N × H × (L_p/R) without pipelining credit.', 'Forgetting the first packet still needs all H hops.']
  ),

  'n-http-tx': block(
    'HTTP timing including transmission',
    'Loading a web page needs DNS (sometimes), TCP handshakes, HTTP requests, and sending the file bits. Non-persistent HTTP opens a new TCP connection for each object. Persistent HTTP reuses one connection.',
    [
      'RTT = round-trip time = time for a small signal to go to the server and back.',
      'TCP handshake before data is often counted as about 1 RTT (SYN, SYN-ACK, then ACK with the request in many exam simplifications). Follow the paper counting carefully.',
      'Transmission time of an object = L/R.',
      'Non-persistent, one connection at a time: roughly pay handshake+request/response structure for every object, plus each object’s L/R.',
      'Persistent: pay the handshake once, then for later objects mainly RTT + L/R (no new handshake).',
    ],
    `Write this in the answer book

Given (2022-11 style analogue): HTML size = 1 kbit-group as in paper note with k=10^3,
so HTML = 1 × 10^3 bytes = 8000 bits if 1 byte = 8 bits.
Five images, each 50 × 10^3 bytes = 400,000 bits each.
R = 1 Mbps = 1 × 10^6 bits/s. RTT = 100 ms = 0.1 s.
No DNS. Neglect HTTP header overhead as stated.

Transmission times:
t_html = 8000 / 1,000,000 = 0.008 s = 8 ms.
t_img  = 400,000 / 1,000,000 = 0.4 s = 400 ms each.

(i) Non-persistent, no parallel connections
Common exam accounting: each object costs 2 RTT + transmission
(1 RTT for TCP setup + 1 RTT for request/response), then bits are sent.
(If your paper uses a slightly different handshake count, state the assumption.)

For 1 HTML + 5 images = 6 objects:
Time = Σ (2×RTT + t_i)
     = 6 × (2 × 0.1) + (0.008 + 5×0.4)
     = 6 × 0.2 + (0.008 + 2.0)
     = 1.2 + 2.008
     = 3.208 seconds.
In words (Σ = add up): add (2 × RTT + that object’s transmission time t_i) once for every object, here 6 objects.

(ii) Persistent HTTP
One TCP setup for the page, then objects on the same connection.
One clear accounting:
Time = (2×RTT + t_html) + 5 × (RTT + t_img)
     = (0.2 + 0.008) + 5 × (0.1 + 0.4)
     = 0.208 + 5 × 0.5
     = 0.208 + 2.5
     = 2.708 seconds.

Final answers: non-persistent ≈ 3.208 s; persistent ≈ 2.708 s.
(State your handshake assumption in one line.)`,
    ['Ignoring L/R when sizes are given.', 'Using parallel timing formulas when the question says no parallel connections.']
  ),

  'n-e2e-numeric': block(
    'End-to-end delay with transmission, propagation, processing',
    'A packet meets three kinds of delay on a path: transmission (pushing bits onto a wire), propagation (signal travelling), and processing (router thinking). Queuing is extra waiting; many questions say to ignore it.',
    [
      'Transmission delay on a link = L / R. L in bits, R in bits per second. Result in seconds; convert to ms by ×1000.',
      'Propagation delay = distance / speed. Keep metres and metres/second.',
      'Processing delay is usually a given number of milliseconds per router/switch.',
      'Store-and-forward: add transmission on every link on the path, plus every propagation, plus every processing delay.',
    ],
    `Write this in the answer book

Given (2022-11 style): L = 1500 bytes = 1500 × 8 = 12,000 bits.
Three links, each R = 2 Mbps = 2 × 10^6 bits/s.
Two packet switches, each processing delay = 3 ms.
Distances: 5000 km, 4000 km, 1000 km. Propagation speed s = 2.5 × 10^8 m/s.
No queuing.

Step 1. Transmission per link
t_tx = 12,000 / 2,000,000 = 0.006 s = 6 ms.
Three links: 3 × 6 = 18 ms.

Step 2. Processing
Two switches: 2 × 3 = 6 ms.

Step 3. Propagation
Total distance = 5000+4000+1000 = 10,000 km = 10,000,000 m.
t_prop = 10,000,000 / 2.5×10^8 = 0.04 s = 40 ms.

Step 4. Total
d = 18 + 6 + 40 = 64 ms.

Final answer: 64 ms.`,
    ['Leaving L in bytes while R is in bits/s.', 'Forgetting there are three transmissions on a three-link path.']
  ),

  'n-transport': block(
    'TCP TimeoutInterval from SampleRTT',
    'TCP measures how long ACKs take (SampleRTT). It keeps a smoothed estimate EstimatedRTT and a variation DevRTT. The timeout is set from those so TCP waits long enough, but not forever.',
    [
      'SampleRTT = one measured round-trip sample, in ms.',
      'Update DevRTT first using the old EstimatedRTT: DevRTT ← (1−β)·DevRTT + β·|SampleRTT − EstimatedRTT|.',
      'Then update EstimatedRTT: EstimatedRTT ← (1−α)·EstimatedRTT + α·SampleRTT.',
      'TimeoutInterval ← EstimatedRTT + 4·DevRTT.',
      'Typical exam values: α = 0.125, β = 0.25.',
    ],
    `Write this in the answer book

Given: α = 0.125, β = 0.25.
Before first sample: EstimatedRTT = 100 ms, DevRTT = 5 ms.
Samples: 106 ms, then 120 ms, then 140 ms.

After SampleRTT = 106 ms:
DevRTT = 0.75×5 + 0.25×|106−100|
       = 3.75 + 0.25×6
       = 3.75 + 1.5
       = 5.25 ms
EstimatedRTT = 0.875×100 + 0.125×106
             = 87.5 + 13.25
             = 100.75 ms
Timeout = 100.75 + 4×5.25 = 100.75 + 21 = 121.75 ms

After SampleRTT = 120 ms:
DevRTT = 0.75×5.25 + 0.25×|120−100.75|
       = 3.9375 + 0.25×19.25
       = 3.9375 + 4.8125
       = 8.75 ms
EstimatedRTT = 0.875×100.75 + 0.125×120
             = 88.15625 + 15
             = 103.15625 ms ≈ 103.16 ms
Timeout = 103.16 + 4×8.75 = 103.16 + 35 = 138.16 ms

After SampleRTT = 140 ms:
DevRTT = 0.75×8.75 + 0.25×|140−103.16|
       = 6.5625 + 0.25×36.84
       = 6.5625 + 9.21
       = 15.7725 ms ≈ 15.77 ms
EstimatedRTT = 0.875×103.16 + 0.125×140
             = 90.265 + 17.5
             = 107.765 ms ≈ 107.76 ms
Timeout = 107.76 + 4×15.77 = 107.76 + 63.08 = 170.84 ms

Final answer after three samples: TimeoutInterval ≈ 170.84 ms.`,
    ['Updating EstimatedRTT before DevRTT.', 'Using 2·DevRTT instead of 4·DevRTT.']
  ),

  'n-gbn-sr': block(
    'Go-Back-N vs Selective Repeat after a loss',
    'Pipelined reliability protocols send several packets before waiting. Go-Back-N (GBN) uses cumulative ACKs. Selective Repeat (SR) ACKs packets individually and can buffer out-of-order data.',
    [
      'ACK convention on this page: a cumulative ACK names the next packet expected. Some sample answers instead name the last packet received in order. In the first sentence of an exam answer, state which convention you are using.',
      'A cumulative ACK says: “I have received everything up to this point; next I need packet number X.”',
      'If packet 5 is lost in GBN, later packets may arrive but a classic GBN receiver discards them and keeps asking for 5. The cumulative ACK does not advance past 5.',
      'In SR, packet 6 and 7 can be accepted and ACKed even if 5 is missing. Only 5 needs retransmission to fill the hole.',
    ],
    `Write this in the answer book

ACK convention: this answer uses next-expected numbering. State that convention in the first sentence.

Setup: sender window size 8. Sender has sent pkt0, pkt1, …, pkt7. Packet pkt5 is lost. No reordering.

Go-Back-N:
- Receiver delivers/accepts in order only.
- ACKs advance while pkt0..pkt4 arrive successfully (cumulative ACK indicates next expected = 5).
- When pkt5 is missing, any later pkt6/pkt7 are discarded by classic GBN.
- Sender therefore keeps seeing cumulative ACKs that still request pkt5 (repeated ACK for next-expected 5).
- Packets that must be retransmitted on timeout: pkt5 and the following already-sent packets still in the window (pkt5..pkt7), depending on the exact GBN variant taught; state “retransmit from the lost packet onward.”

Selective Repeat:
- Receiver buffers out-of-order packets.
- Individual ACKs: ACK0..ACK4, ACK6, ACK7 are possible; ACK5 is missing until retransmission.
- Only pkt5 needs retransmission to fill the gap.

Conclusion: GBN freezes cumulative progress at the first loss; SR ACKs other packets individually and needs only the missing one filled.`,
    ['Saying SR and GBN behave the same after loss.', 'Forgetting to state the cumulative vs individual ACK difference.']
  ),

  'n-congestion': block(
    'Reading a TCP Reno cwnd figure',
    'cwnd (congestion window) limits how much data TCP sends. Reno grows cwnd carefully, then cuts it when it thinks the network is congested.',
    [
      'Slow start: cwnd grows quickly (roughly doubles each RTT) until a threshold ssthresh or a loss.',
      'Congestion avoidance: cwnd grows slowly (about +1 MSS per RTT), looking like a straight climb on a plot.',
      'Triple duplicate ACKs: often treated as a light loss signal → fast retransmit/recovery; cwnd is cut (often to about half) but not all the way to 1.',
      'Timeout: severe signal → ssthresh ← about cwnd/2, then cwnd ← 1 MSS and slow start again.',
    ],
    `Write this in the answer book

Assume the figure shows cwnd vs transmission round for TCP Reno.

(i) Slow start intervals:
Identify rounds where cwnd rises steeply (approximately doubling). Write the round ranges, e.g. rounds 1–5 and rounds 18–20.
These round ranges are examples only. Read the figure; do not copy these example numbers.

(ii) Congestion avoidance intervals:
Identify rounds where cwnd rises roughly linearly (+1 per round). Write those ranges, e.g. rounds 6–10 and 11–17.
These round ranges are examples only. Read the figure; do not copy these example numbers.

(iii) Loss at a marked round:
If cwnd drops to 1 → loss detected by timeout.
If cwnd drops to about half and continues without returning to 1 → triple duplicate ACK (fast recovery).

(iv) ssthresh:
Initially ssthresh is where the first slow-start growth bends to linear.
After a cut, ssthresh becomes about half of the cwnd just before the loss event. State both requested rounds.

(v) “When is the 64th segment sent?”
Accumulate cwnd over rounds (segments sent in a round ≈ current cwnd in MSS units) until the running total reaches 64. Report that round.

Conclusion sentence: “Exponential growth = slow start; linear growth = congestion avoidance; drop to 1 = timeout; half-cut without reset to 1 = triple-dup ACK.”`,
    ['Calling every rise slow start.', 'Mixing up timeout with triple-dup ACK.']
  ),

  'n-aloha-mac': block(
    'Slotted ALOHA efficiency',
    'Several nodes share a channel and transmit in time slots. A slot succeeds only if exactly one node transmits.',
    [
      'N nodes. Each transmits in a slot with probability p, independently.',
      'Probability a specific node succeeds = p × (1−p)^(N−1) (it transmits and all others stay quiet).',
      'System success probability (efficiency) η = N × p × (1−p)^(N−1).',
      'To maximise, choose p* = 1/N. Then η* = (1 − 1/N)^(N−1).',
      'Pure ALOHA has a longer vulnerable time, so lower efficiency than slotted ALOHA.',
    ],
    `Write this in the answer book

Given: N = 4 nodes, each transmits with probability p in slotted ALOHA.

(i) Efficiency
η(p) = 4 p (1−p)^3.

(ii) Optimal p
Take derivative and set to zero (or use known result p* = 1/N):
p* = 1/4 = 0.25.

(iii) Maximum efficiency
η* = 4 × (1/4) × (3/4)^3
   = 1 × (27/64)
   = 27/64
   ≈ 0.4219.

(iv) Pure ALOHA comparison
Pure ALOHA efficiency is lower because a transmission can collide with others over a longer vulnerable period (about two frame times), not just one slot.

Final answers: η(p)=4p(1−p)^3; p*=1/4; η*=27/64; pure ALOHA lower.`,
    ['Using p*=1/2 for any N.', 'Reporting 1/e ≈ 0.37 as if it were exact for N=4.']
  ),

  'n-prefix-arp': block(
    'Longest prefix matching and ARP/MAC',
    'A router chooses an output link by finding the most specific matching prefix of the destination address. ARP finds the MAC address of a next hop on the local network.',
    [
      'A prefix like “100” means: addresses whose first bits are 100…',
      'Number of n-bit addresses under a prefix of length ℓ is 2^(n−ℓ).',
      '“Otherwise” gets every address not claimed by longer/listed prefixes.',
      'If the destination IP is not on my subnet, I do not ARP for that remote host’s MAC. I ARP for my gateway router and put the gateway MAC in the Ethernet header. The IP destination stays the remote host.',
    ],
    `Write this in the answer book

Part A — longest prefix on 8-bit addresses
Prefixes: 00 → IF0, 01 → IF1, 100 → IF2, otherwise → IF3.

IF0 (prefix 00, length 2): addresses 00000000–00111111.
Count = 2^(8−2) = 2^6 = 64.

IF1 (prefix 01): 01000000–01111111. Count = 64.

IF2 (prefix 100, length 3): 10000000–10011111. Count = 2^(8−3) = 32.

IF3 (otherwise): total addresses 256 − 64 − 64 − 32 = 96.

Part B — sending to a remote host B via router R1
1) Host E compares B’s IP with its own subnet mask and sees B is remote.
2) E does not ARP for B’s MAC across the Internet.
3) E ARPs (if needed) for R1’s MAC.
4) Ethernet frame to R1: source MAC = E, dest MAC = R1; IP source = E, IP dest = B.

Final: fill the range/count table; state “dest MAC = gateway, dest IP = remote host.”`,
    ['ARPing for a remote host MAC.', 'Miscounting 2^(n−ℓ).']
  ),

  'n-network': block(
    'NAT: function, benefits, drawbacks',
    'NAT (Network Address Translation) lets many private hosts share a small number of public IP addresses by rewriting address/port fields and remembering the mapping.',
    [
      'Private addresses (like 10.x.x.x) are not routable on the public Internet.',
      'NAT box replaces private source IP:port with a public IP:port and stores a table entry.',
      'Return packets hit the table and are translated back.',
    ],
    `Write this in the answer book

(i) Function of NAT
NAT rewrites the IP address (and usually port) of packets between a private network and the public Internet, keeping a translation table so reply traffic returns to the correct internal host.

(ii) Two benefits
1) Conserves public IPv4 addresses by sharing one (or few) public addresses among many hosts.
2) Hides internal addresses from the outside (a limited extra barrier; not a full firewall by itself).

(iii) Two disadvantages
1) Breaks pure end-to-end IP addressing; some applications/protocols need extra handling (NAT traversal).
2) The NAT table is stateful: connection setup through NAT can fail for unsolicited inbound traffic; tables consume memory and can become a bottleneck.

Final: write the three parts as short labelled paragraphs as above.`,
    ['Saying NAT encrypts payloads (it does not).']
  ),

  'm-5489-exam-pattern': block(
    'CS5489 CNN architecture table (exam skeleton)',
    'Part (b) almost always asks you to design a CNN. Markers want a clear table: layers, sizes, activations, receptive field, and a short why.',
    [
      'CNN = Convolutional Neural Network: a model that looks at local patches of an image using small filters.',
      'Feature map size: height × width × channels after a layer.',
      'out = floor((in + 2p − k)/s) + 1 for one spatial side. in=input size, k=kernel size, p=padding, s=stride.',
      'Receptive field (RF): how many original pixels one unit “sees.” It grows as you stack conv/pool.',
      'Softmax turns scores into class probabilities that sum to 1. Cross-entropy loss punishes wrong confident predictions.',
    ],
    `Write this in the answer book

Task analogue: 256×256 RGB image, 3 classes (A / B / neither).

I will use a CNN with ReLU activations and a softmax output.

Architecture table:

Layer | Type | Settings | Output size | RF (approx.)
Input | — | RGB image | 256×256×3 | 1
Conv1 | Conv+ReLU | 5×5, 16 ch, stride 1, valid (p=0) | 252×252×16 | 5
Pool1 | MaxPool | 2×2, stride 2 | 126×126×16 | 6
Conv2 | Conv+ReLU | 3×3, 32 ch, stride 1, valid | 124×124×32 | 10
Pool2 | MaxPool | 2×2, stride 2 | 62×62×32 | 12
Conv3 | Conv+ReLU | 3×3, 64 ch, stride 1, same (p=1) | 62×62×64 | 20
Pool3 | MaxPool | 2×2, stride 2 | 31×31×64 | 24
Flatten | — | — | 31×31×64 = 61504 | 24
Dense1 | FC+ReLU | 256 units | 256 | full image
Dense2 | FC+ReLU | 64 units | 64 | full image
Output | Softmax | 3 logits | 3 class probs | full image

Size check example for Conv1:
out = floor((256 + 0 − 5)/1) + 1 = 252.

Design reasons (write 4–6 sentences):
1) RGB: colour/reflections help separate materials or objects.
2) Early conv layers learn edges/colour; deeper layers learn object parts as RF grows.
3) ReLU is simple and helps training compared with saturating sigmoids in deep stacks.
4) Max-pooling reduces spatial size and computation and adds local shift tolerance.
5) Softmax + categorical cross-entropy for multi-class classification:
   Cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better.
   Worked: if the true class got 0.70, loss = −log(0.70) ≈ 0.36 (good).
           if the true class got 0.20, loss = −log(0.20) ≈ 1.61 (bad).
   Why no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives.
   (Exam symbol you may see: L = − Σ_c y_c log p_c.)

Final: the predicted class is the class with the largest softmax probability (argmax is only a short name).`,
    ['Giving layer names without output sizes.', 'Forgetting RF or the loss.']
  ),

  'm-cnn-train': block(
    'Augmentation, curve diagnosis, compression',
    'After you design the net, the exam asks how you enlarge data safely, how you read train/val curves, and how you shrink a model for a weak device.',
    [
      'Data augmentation: make extra training views (flip, crop, brightness) without changing the label.',
      'If orientation is part of the label meaning, do not flip in a way that creates a wrong class.',
      'Overfitting: training looks great, validation gets worse. Model memorised training quirks.',
      'Underfitting: train and validation both poor. Model too weak or not trained enough.',
      'Compression: fewer channels, smaller input, global average pooling instead of huge dense layers, pruning, quantisation, distillation.',
    ],
    `Write this in the answer book

(b.2) Augmentation
I will use small random translations, modest rotations (e.g. ±10°), brightness/contrast jitter, and mild blur/noise, because the real camera view varies.
I will avoid augmentations that change the class meaning. Example: if all training bottles face one way and that orientation matters, I will not apply unconditional horizontal flips without a justified reason.
Effect: increases effective dataset diversity, reduces overfitting, improves generalisation to new images.

(b.3) Curves
If training loss keeps falling while validation loss falls then rises (or train accuracy ≫ val accuracy and val worsens), the problem is overfitting.
Fixes (write at least three, specific):
1) More augmentation / more real training images.
2) Stronger regularisation: weight decay, dropout on dense layers.
3) Early stopping at best validation epoch.
4) Simpler network (fewer channels/layers) if data is tiny.

(b.4) Embedded GPU compression
To cut compute/memory I will:
1) Reduce channels and/or depth.
2) Replace large Flatten+Dense with global average pooling + a small classifier head.
3) Lower input resolution if accuracy allows.
4) Optionally prune weights, use depthwise-separable convolutions, or quantise to lower precision.
I will re-validate accuracy after compression and state the accuracy–speed tradeoff.

Final: label each subpart clearly and use short paragraphs plus bullet fixes.`,
    ['Listing flips blindly when orientation is a cue.', 'Saying “add dropout” with no other concrete fix.']
  ),

  'm-sliding-multitask': block(
    'Sliding-window fixes, many-class ID, multi-task heads',
    'Some papers add a twist: detection by scanning patches, recognising many individuals, or predicting extra outputs like angle.',
    [
      'Sliding window: run a classifier on many overlapping patches. Simple but slow and redundant.',
      'Better: compute shared convolutional features once (FCN-style) or use a modern detector with proposals.',
      'Closed-set K-class softmax cannot name a brand-new individual not in the K classes.',
      'Multi-task: one backbone, several heads, total loss = weighted sum of head losses.',
    ],
    `Write this in the answer book

Sliding-window disadvantages and fixes
1) Disadvantage: huge redundant computation on overlapping patches.
   Fix: shared feature map / fully convolutional application of the classifier.
2) Disadvantage: awkward multi-scale handling if object sizes vary.
   Fix: image pyramid or multi-scale feature heads; or a detector designed for boxes.
3) Disadvantage: need extra post-processing (thresholding, non-maximum suppression).
   Fix: adopt a detection framework with built-in box regression/NMS.

Many-class identification limitation (e.g. 50 individuals)
Disadvantage: closed-set softmax assumes every test image is one of the 50; a new individual cannot be represented; scaling K needs retraining.
Fix: learn an embedding (metric learning / triplet or contrastive loss) and identify by nearest neighbour retrieval; support open-set “unknown” rejection.

Multi-task extension (class + parking compliance + orientation)
Keep the shared CNN backbone.
Add:
- classification head (CE loss) for object class / compliance label,
- regression head (e.g. smooth-L1) for angle in degrees.
Train with L = λ1 L_cls + λ2 L_park + λ3 L_angle, and state that λ weights balance tasks.

Final: write disadvantages and fixes in paired bullets; for multi-task, draw a tiny head diagram in words.`,
    ['Only naming disadvantages with no fixes.', 'Changing the whole backbone when only heads are needed.']
  ),
};

/** Extra full exam-book answers for previously partial CSN edges and open-ended design. */
export const extraModelAnswers = {
  'batch-queue': block(
    'Batch of N packets arriving together (queuing delay)',
    'N packets arrive at an empty link at the same time. Transmission rate is R. Each packet has length L bits. They must queue and go one by one.',
    [
      'The first packet waits 0 transmission times behind others (it goes first).',
      'The second waits while the first transmits: L/R.',
      'The third waits 2L/R, and so on.',
      'Average queuing delay = (0 + 1 + … + (N−1)) / N × (L/R).',
      'Sum 0+…+(N−1) = (N−1)N/2, so average = ((N−1)/2) × (L/R).',
    ],
    `Write this in the answer book

Given: N packets of length L bits arrive together to an empty link of rate R bits/s.

Queuing delay of packet i (i = 0..N−1), if first has i=0:
d_i = i × (L/R).

Average queuing delay
= (1/N) × Σ_{i=0}^{N−1} i × (L/R)
= (L/R) × (1/N) × (N−1)N/2
= (N−1)/2 × (L/R).

In words (Σ = add up): add the waiting time i × L/R of every packet (0, 1, 2, ... up to N−1 transmission times), then divide by N.

If a new batch of N packets arrives every N×(L/R) seconds (just as the previous batch finishes), the pattern repeats, so the long-run average queuing delay stays (N−1)/2 × (L/R).

Final answer: average queuing delay = ((N−1)/2) × (L/R) seconds.`,
    ['Averaging N terms as if the last waited N×(L/R).']
  ),

  'cut-through': block(
    'Cut-through style early-forward delay',
    'Some questions let a router start forwarding after the first h bytes, not the whole packet. That reduces delay compared with full store-and-forward.',
    [
      'Store-and-forward on one hop needs the full L/R before forwarding starts.',
      'If forwarding can start after h bytes, the “store” part on that hop is closer to (8h)/R if h is in bytes (convert to bits).',
      'Still add remaining transmission and other hops as the question defines. Write assumptions.',
    ],
    `Write this in the answer book

Assumptions I will use (state them):
- Packet length L bytes, first h bytes needed before a router may start transmitting onward.
- Link rates all R bytes/s as in the question units.
- N routers between client and server means N+1 links (confirm from the figure; adjust if the paper counts differently).
- Ignore prop/proc/queue as stated.

On each store-and-forward hop, delay contribution includes transmission of the full packet L/R.
For a hop that may cut through after h bytes, replace the full-store wait with h/R before onward bits can begin, then account for the remaining transmission as the question’s model requires.

A clear full store-and-forward baseline (N routers, N+1 links):
d_sf = (N+1) × (L/R).

If every router can start after h bytes (simplified teaching model often used in answers):
d_ct ≈ (N+1)×(L/R) − N×((L−h)/R)
which credits that N routers did not wait for the full packet before starting.
(If the paper’s exact cut-through model differs, substitute their rule but keep this “baseline then adjust” layout.)

Final: write the formula with symbols, substitute numbers from the paper, box the result with units.`,
    ['Changing units mid-way between bytes/s and bits/s.']
  ),

  'voice-aggregate': block(
    'Aggregate packet traffic vs voice-link capacity',
    'Convert many small transactions into total bits per second, then see how many fixed-rate voice links would be needed to carry that bit rate.',
    [
      'Compute transactions per second for the population.',
      'Multiply by packets per transaction and bits per packet to get bits/s.',
      'If each packet traverses on average M links, some exam statements multiply by M to count link-crossing workload (follow the paper wording carefully).',
      'Divide by one voice link’s bit rate to get the number of links (round up if asked for whole links).',
    ],
    `Write this in the answer book

Given (2022 Q1a style analogue):
1,000,000 inhabitants.
Each: 4 transactions/hour in the busy hour.
Each transaction: 4 packets × 1000 bits.
Average path uses 3 links.
Voice link rate = 64 kbit/s = 64,000 bits/s.

Step 1. Transactions per second in the city
= 1,000,000 × 4 / 3600
= 4,000,000 / 3600
≈ 1111.11 transactions/s.

Step 2. Packets per second
= 1111.11 × 4 ≈ 4444.44 packets/s.

Step 3. Bits per second generated
= 4444.44 × 1000 ≈ 4,444,444 bits/s.

Step 4. If the question counts traffic on links with average 3 link crossings:
link-bit crossings per second ≈ 4,444,444 × 3 ≈ 13,333,333 bit-link/s.

Step 5. Number of 64 kb/s links
= 13,333,333 / 64,000 ≈ 208.33.
So 209 links if we must round up to a whole number (state rounding).

Final answer: about 208.33 (or 209 if rounded up). Show every division.`,
    ['Forgetting /3600 when converting per hour to per second.', 'Skipping the ×3 if the paper includes average link crossings.']
  ),

  'dns-loadbalance': block(
    'DNS services and load balancing (structured long answer)',
    'DNS maps names to data. It can point one name at several servers so clients are spread out.',
    [
      'DNS = Domain Name System, the Internet’s phone book for names.',
      'An A/AAAA record maps a host name to an IPv4/IPv6 address.',
      'Load balancing: return different addresses over time, or return multiple addresses, so clients use different replicas.',
    ],
    `Write this in the answer book

(i) How DNS enables load balancing (detailed)
1) A popular service name (example: www.example.com) can have several A/AAAA records, each pointing to a different server replica IP.
2) When clients query DNS, the local DNS or authoritative server can rotate the order of addresses (DNS round-robin) or select a subset.
3) Different clients therefore open TCP connections to different replicas, spreading load.
4) DNS TTLs control how long answers are cached. Shorter TTL allows faster changes, but causes more DNS queries.
5) Some CDNs also use DNS to steer clients to a nearby replica based on resolver location (write this only as an optional extra sentence).

(ii) Two other DNS services
1) Host aliasing (CNAME): a canonical name can have aliases, so one machine answers several names.
2) Mail exchange (MX): tells email systems which host receives mail for a domain.
(Alternatives if needed: authoritative vs recursive lookup roles; reverse DNS PTR records.)

Final: use numbered points as above; 6–10 sentences total is enough for 10 marks if each point is clear.`,
    ['Only writing “DNS returns IP” with no load-balancing mechanism.']
  ),

  'bolt-design': block(
    'Open-ended faster video delivery (Bolt-style) — full sample answer',
    'The paper asks for one edge-only idea for a server product that may change TCP in the kernel, and one idea for a user app that cannot change the kernel.',
    [
      'Edge only means: change end hosts, not core routers.',
      'Server with kernel access can tune TCP (window, pacing, congestion control) for video.',
      'User app without kernel access must work above TCP: maybe multiple connections, prefetch, codec bitrate adapt, or a relay/proxy the user chooses.',
    ],
    `Write this in the answer book

Assumptions
- Most Internet paths use standard TCP.
- I may change only the edge (content server and/or user machine), not routers.
- Goal: faster large video streaming.

Bolt Server (kernel access on the content server) — one complete design
Design: install a video-oriented TCP congestion control / pacing module on the server OS (or tune cwnd growth and packet pacing) so the server sends smoothly at a high average rate without causing burst losses.
Why it works: video needs steady throughput. Kernel-level control of sending rate and loss response can keep the pipe fuller and reduce stall-causing throughput collapses, without needing routers to change.
(Alternative acceptable one-design answer: TCP acceleration with a split TCP / WAN optimiser at the server’s data centre edge proxy that terminates client TCP and uses an optimised transport inside the data centre.)

Bolt user app (no kernel change) — one complete design
Design: the app opens a small number of parallel HTTP byte-range connections over ordinary TCP to prefetch upcoming video segments, and it adapts segment quality using measured throughput (ABR: adaptive bitrate).
Why it works: parallel connections can use more of the available bottleneck share on many paths, prefetch hides RTT, and ABR avoids rebuffering when bandwidth drops. No OS kernel modification is required because everything sits in the application/HTTP layer.

Conclusion
Server idea changes how TCP sends; client idea works above TCP with parallel prefetch + ABR. Either alone can improve streaming.`,
    ['Proposing to change Internet routers (forbidden by the question).', 'Giving a slogan with no mechanism.']
  ),

  'offload-design': block(
    'Wireless offloading latency — full sample answer',
    'Running a neural net on a phone can be slow. Offloading sends the input to a nearby computer. Wi-Fi contention can make that slower than local compute sometimes.',
    [
      'Offloading helps when compute savings beat communication cost.',
      'In a busy office WLAN, many devices share the channel, so upload/download delay varies a lot.',
      'App design: estimate network RTT/throughput, then decide local vs offload; compress input; fall back to local model.',
    ],
    `Write this in the answer book

(A) Why latency is unstable in the office, and how I would cope
Possible reason: the office Wi-Fi is shared and congested (many devices, interference, access-point load). Queueing and retransmissions on the wireless hop make upload of the image and download of the result highly variable. Sometimes communication delay exceeds on-device neural-net time, so offloading becomes slower than local inference.
App design to cope:
1) Measure recent RTT and throughput with a tiny probe.
2) Predict offload latency ≈ upload_time + remote_compute + download_time.
3) If prediction > local_compute_time, run locally; else offload.
4) Optionally cache the decision for a few seconds to avoid oscillation.

(B) Further reduce latency without changing image resolution
One complete idea: compress the image with a fast lossless or lightly lossy codec before upload (or send features from a tiny on-device front-end network), then run the heavy model remotely on the decompressed image/features.
Why it works: fewer bits cross the wireless link, so transmission time L/R_wireless falls, which is often the bottleneck in offloading.

Final: label (A) reason + design, then (B) one concrete mechanism + why.`,
    ['Blaming only CPU without mentioning shared wireless medium.']
  ),

  'cs5489-full-block': block(
    'Full CS5489 part (b) model answer (fresh analogue, detailed)',
    'Past papers keep the same shape: (b.1) design a CNN with sizes and receptive fields, (b.2) data augmentation, (b.3) train/validation curves or overfitting, (b.4) a systems twist (sliding window, small GPU, many classes, or extra prediction heads). This page is one complete answer for a new scenario. Memorise the layout. On the real exam, change the object name, image size, and class count, but keep the same order and table style.',
    [
      'What to write first: one sentence restating the task (input size, colour or gray, how many classes). Then draw the architecture table before any long paragraph.',
      'CNN means Convolutional Neural Network: a model that looks at small local pieces of an image using filters, then builds richer features layer by layer.',
      'A feature map is the grid of numbers one layer outputs. We write its size as height × width × channels. Channels are different feature detectors (edges, colours, textures, and later object parts).',
      'Kernel (filter) size k×k is the small window that slides over the image. Example: 3×3 looks at 3 by 3 pixels at a time.',
      'Padding p adds a border of zeros so the spatial size does not shrink too fast. “Same” padding aims to keep height/width unchanged for stride 1. “Valid” means p = 0.',
      'Stride s is how many pixels the window jumps. Stride 2 jumps by 2 and usually halves the spatial size when combined with pooling.',
      'The spatial size formula for one side is out = floor((in + 2p − k) / s) + 1. in is input size, p padding, k kernel, s stride. floor means round down to an integer.',
      'Receptive field (RF) is how many original image pixels one unit can “see.” It starts at 1 and grows when you stack convolutions and pooling. Markers like a RF column because it shows deeper layers see larger object parts.',
      'ReLU is an activation: output = max(0, x). It is a simple non-linear switch used after many convolutions.',
      'Softmax turns raw class scores into probabilities that sum to 1. The predicted class is the largest probability.',
      'Cross-entropy loss compares the predicted probabilities with the true one-hot label. In plain words: cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better. Worked: true class got 0.70 → loss = −log(0.70) ≈ 0.36 (good); true class got 0.20 → loss = −log(0.20) ≈ 1.61 (bad). Why no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives. (Exam symbol you may see: L = − Σ_c y_c log p_c.)',
      'Data augmentation makes extra training images by small legal changes (shift, rotate a little, brightness) without changing the label. It is not free new real photos, but it helps when the dataset is small.',
      'Overfitting means the model memorises training images and fails on new validation images. Underfitting means it is weak on both.',
      'What to write first on (b.4): name the twist asked (window / embed / multi-task / many-class), give 2–3 disadvantages or constraints, then a concrete fix for each.',
    ],
    `Write this in the answer book

============================================================
SCENARIO (fresh analogue: change names on the real paper)
============================================================
I am designing a classifier for a recycling camera.
Input images are 128 × 128 RGB photographs of a single item on a belt.
Classes (3): metal can, plastic bottle, neither.
Training set size: about 300 labelled images.
I choose RGB because colour and reflections help separate metal from plastic.

============================================================
(b.1) CNN ARCHITECTURE [write the table first]
============================================================

I use a standard CNN with ReLU activations and a 3-way softmax output.

Architecture table:

Layer | Type | Settings | Output size (H×W×C) | Receptive field | Why this layer
Input | Image | RGB | 128×128×3 | 1 pixel | Raw colour image.
Conv1 | Conv + ReLU | k=3, C=32, stride=1, pad=1 (same) | 128×128×32 | 3 | Learns edges/colour blobs. Same pad keeps size 128.
Pool1 | Max-pool | 2×2, stride=2 | 64×64×32 | 4 | Halves H and W, reduces compute, local shift tolerance.
Conv2 | Conv + ReLU | k=3, C=64, stride=1, pad=1 | 64×64×64 | 8 | Deeper filters; more channels for richer patterns.
Pool2 | Max-pool | 2×2, stride=2 | 32×32×64 | 10 | Further downsample.
Conv3 | Conv + ReLU | k=3, C=128, stride=1, pad=1 | 32×32×128 | 18 | Larger RF so units see object parts (neck, body, label).
Pool3 | Max-pool | 2×2, stride=2 | 16×16×128 | 22 | Final spatial reduction before classify.
Flatten | reshape | — | 32768 | 22 | 16×16×128 = 32768 numbers in one vector.
Dense1 | FC + ReLU | 256 units | 256 | full image | Mixes spatial features into a compact code.
Output | Dense + Softmax | 3 units | 3 probabilities | full image | p(metal), p(plastic), p(neither).

Working for one spatial size (Conv1):
out = floor((in + 2p − k)/s) + 1
    = floor((128 + 2×1 − 3)/1) + 1
    = floor((128 + 2 − 3)/1) + 1
    = floor(127/1) + 1
    = 127 + 1
    = 128.
So Conv1 output height = width = 128. Channels = 32, hence 128×128×32.

Working for Pool1:
out = floor((128 + 0 − 2)/2) + 1 = floor(126/2) + 1 = 63 + 1 = 64.
So 64×64×32.

Flatten length:
16 × 16 × 128 = (16 × 16) × 128 = 256 × 128.
256 × 100 = 25600
256 × 28 = 7168
25600 + 7168 = 32768.

Receptive field story (what to write in words):
After Conv1 (3×3), each unit sees a 3×3 patch (RF = 3).
Pooling and later 3×3 convolutions enlarge RF step by step to about 22 pixels in this design, so deeper layers can see a useful part of the 128×128 object, not only a tiny edge.

Loss function:
I train with categorical cross-entropy.
Cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better.
   Worked: if the true class got 0.70, loss = −log(0.70) ≈ 0.36 (good).
           if the true class got 0.20, loss = −log(0.20) ≈ 1.61 (bad).
   Why no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives.
   (Exam symbol you may see: L = − Σ_c y_c log p_c.)
Predicted class = the class with the largest softmax probability (argmax is only a short name).

Design justifications (full sentences to earn marks):
1) RGB input: metal reflections and plastic colour tint are useful cues, so 3 colour channels are better than gray for this task.
2) 3×3 convolutions: small filters are standard, cheap, and stack to grow RF.
3) Increasing channels 32→64→128: deeper layers need more feature types as patterns get more complex.
4) Max-pooling: reduces height/width, cuts compute/memory, and makes the net less sensitive to small shifts of the object.
5) ReLU: simple non-linearity that trains well in deep stacks compared with saturating sigmoids.
6) Softmax + cross-entropy: matches multi-class probability outputs and a one-hot label.

============================================================
(b.2) DATA AUGMENTATION
============================================================

What I will use (be specific):
1) Small random translations (for example up to 10% of width/height), because items are not perfectly centred on the belt.
2) Small rotations (for example ±15 degrees), because items may be slightly tilted.
3) Brightness and contrast jitter, because factory lighting changes.
4) Mild Gaussian noise or slight blur, because the camera can be noisy or soft.

What I will avoid, and why:
I will avoid aggressive random crops that can cut away the whole object.
I will avoid colour swaps that invent impossible materials if colour is a real class cue.
If the dataset has a meaningful orientation rule (example: all bottles must face one way for a label detector), I will not apply unconditional flips that break that rule. In this recycling analogue, mild flips are acceptable if both orientations appear in real life.

Effect of augmentation:
It increases the effective diversity of the 300-image set, makes the model less likely to memorise exact training photos, and usually improves validation/test accuracy (better generalisation).

============================================================
(b.3) TRAIN / VALIDATION CURVES (overfitting)
============================================================

What the curves mean:
If training accuracy climbs toward about 100% while validation accuracy peaks and then falls (or training loss keeps falling while validation loss rises), the model is overfitting.
Plain words: it memorised the training images, including noise, and did not learn rules that work on new images.

Why this happens with only ~300 images:
A CNN has many parameters (especially Flatten + Dense). With few images, the net can fit training examples too closely.

Fixes (write at least three, each with how and why):
1) More augmentation / collect more labelled images: more variety reduces memorisation.
2) Dropout on Dense1 (example probability 0.5) and/or weight decay: penalises relying on brittle features.
3) Early stopping: watch validation loss each epoch and keep the checkpoint with best validation performance.
4) Simplify the classifier head (fewer dense units) or reduce channels if data stays tiny: fewer parameters, less overfit capacity.
5) If train and val are both poor instead, that is underfitting: then train longer, reduce regularisation, or enlarge the model slightly. (Mention only if the drawn curve matches underfitting.)

============================================================
(b.4) SYSTEMS TWIST — write ONLY the version the paper asks
============================================================

OPTION A — Sliding-window detector on a large image
Disadvantage 1: Running the CNN on thousands of overlapping patches repeats almost the same computation.
Fix 1: Convert the classifier to a fully convolutional form on a shared feature map so features are computed once.
Disadvantage 2: Objects appear at many scales; one window size misses big/small items.
Fix 2: Use an image pyramid (several resized inputs) or multi-scale features.
Disadvantage 3: Overlapping positive windows need cleanup.
Fix 3: Apply non-maximum suppression (NMS) on nearby detections.

OPTION B — Deploy on a weaker embedded GPU
Goal: cut compute and memory with limited accuracy loss.
Method 1: Reduce channel counts (example 32/64/128 → 16/32/64) and/or remove one conv block.
Method 2: Replace Flatten + large Dense with global average pooling (GAP) then a small dense/softmax head. This removes tens of thousands of dense weights.
  Example: instead of 32768 → 256 weights on the order of 32768×256 ≈ 8.4 million parameters in that layer alone,
  GAP collapses 16×16×128 to a 128-D vector, then 128→3 is only a few hundred parameters.
  Arithmetic for the old dense layer parameter count (weights only):
  32768 × 256 = 32768 × 200 + 32768 × 56
  = 6,553,600 + 1,835,008
  = 8,388,608 weights.
Method 3: Optional pruning, depthwise-separable convolutions, or 8-bit quantisation.
Always: re-measure validation accuracy after compression and state the tradeoff.

OPTION C — Many individuals (example 50-class ID)
Disadvantage: a closed-set 50-way softmax cannot recognise a brand-new individual outside the 50, and adding people needs re-labelling and re-training.
Fix: learn an embedding with metric learning (contrastive/triplet style) and identify by nearest neighbour retrieval; reject far matches as unknown (open-set).

OPTION D — Multi-task heads (class + orientation angle)
Keep the shared CNN backbone from (b.1).
Add head 1: 3-class softmax + cross-entropy for material class.
Add head 2: a regression head (1 number) for angle in degrees, trained with smooth-L1 or squared error.
Total loss: L = λ1 L_cls + λ2 L_angle.
I will choose λ1, λ2 so both tasks train (start with λ1=1, λ2=1 and tune on validation).
Early layers stay shared so visual features are reused.

============================================================
END OF ANSWER — checklist before submitting
============================================================
[ ] Input size and class count stated
[ ] Table with output sizes and RF
[ ] At least one size calculation shown
[ ] Loss named
[ ] Augmentation specific + what to avoid
[ ] Curve diagnosis named + ≥3 fixes
[ ] Twist answered with disadvantage/fix pairs or a clear multi-head loss
`,
    [
      'Writing only layer names with no H×W×C sizes.',
      'Skipping the size formula working for at least one layer.',
      'Choosing flips that break a label rule.',
      'Naming overfitting but giving zero concrete fixes.',
      'Answering every (b.4) option when the paper asked only one twist.',
    ]
  ),

};

/** Map quiz question ids → model answer keys in lessonExtras/extraModelAnswers */
export const quizWorkingKeys = {
  // daily mux / cache
  d08q1: 'n-packet-switch',
  d08q2: 'n-packet-switch',
  d08q3: 'n-packet-switch',
  d08q7: 'n-cache-access',
  d08q8: 'n-cache-access',
  n1: 'n-packet-switch',
  n2: 'n-packet-switch',
  // http
  d10q1: 'n-http-tx',
  d10q7: 'n-http-tx',
  d10q8: 'n-http-tx',
  h1: 'n-http-tx',
  h2: 'n-http-tx',
  // transport / timeout / gbn
  d12q2: 'n-transport',
  d12q7: 'n-gbn-sr',
  d12q8: 'n-gbn-sr',
  t2: 'n-transport',
  calc1: 'n-transport',
  // reno
  d15q1: 'n-congestion',
  d15q2: 'n-congestion',
  d15q8: 'n-congestion',
  c1: 'n-congestion',
  c2: 'n-congestion',
  // aloha
  d19q7: 'n-aloha-mac',
  d19q8: 'n-aloha-mac',
  // segmentation
  d21q7: 'n-segmentation',
  d21q8: 'n-segmentation',
  // e2e / timeout
  d24q7: 'n-e2e-numeric',
  d24q8: 'n-transport',
  // prefix / arp
  d25q7: 'n-prefix-arp',
  d25q8: 'n-prefix-arp',
  // 5489
  d22q8: 'm-sliding-multitask',
  d26q7: 'm-sliding-multitask',
  d26q8: 'm-sliding-multitask',
  cn1: 'm-5489-exam-pattern',
  cn3: 'm-5489-exam-pattern',
  ct1: 'm-cnn-train',
  ct2: 'm-cnn-train',
  pm1: 'm-sliding-multitask',
};

export function getModelAnswer(key) {
  if (key === 'cs5489-full-block') return cs5489ClearAsModelAnswer();
  return lessonExtras[key] || extraModelAnswers[key] || null;
}

export function getQuizWorking(questionId) {
  const key = quizWorkingKeys[questionId];
  if (!key) return null;
  return getModelAnswer(key);
}
