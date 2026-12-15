/** Four past-paper sample sections: real CS5222 Q1 + CS5489 Q3(b) with drill answers. */
export const samplePapers = [
  {
    "id": "2020-08",
    "title": "Sample paper A · 20 August 2020",
    "dateLabel": "20 August 2020",
    "short": "2020",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>CS5222 Question 1 and CS5489 Question 3(b) only.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2020-q1a",
          "label": "Question 1(a)",
          "marks": 10,
          "promptHtml": "<p>5 users share a 5 Mbps link. Each sends at 2 Mbps when active, active 30% of the time. Packet switching. Queue grows only when aggregate rate &gt; link rate. Fraction of time the queue grows? (1M=1000,000)</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Queue grows when 2k&gt;5 ⇒ k≥3.</p><p>K~Bin(5,0.3)</p><p>P(3)=10·(0.3)^3·(0.7)^2=0.1323</p><p>P(4)=5·(0.3)^4·0.7=0.02835</p><p>P(5)=(0.3)^5=0.00243</p><p><strong>Fraction P(K≥3)=0.16308 ≈ 0.163</strong></p></div>",
          "explainHtml": "<p><strong>Binomial:</strong> each user is independently “on” with probability 0.3. Three or more on at once overloads the 5 Mbps link.</p>",
          "keyResult": "≈0.163"
        },
        {
          "id": "2020-q1b",
          "label": "Question 1(b)",
          "marks": 10,
          "promptHtml": "<p>Design Bolt Server (may change kernel/TCP at content servers) and Bolt (user space over OS TCP) to speed large video streaming. Open-ended. 5 marks each.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p><strong>Bolt Server:</strong> enlarge initial cwnd and use faster-but-still-stable congestion control / pacing so large video uploads into the path sooner.</p><p><strong>Why:</strong> sender-controlled cwnd dominates ramp-up for big transfers.</p><p><strong>Bolt (client):</strong> parallel TCP connections or HTTP range requests reassembled by the player (or a user-space prefetch buffer).</p><p><strong>Why:</strong> multiple fair-share flows beat one flow against standard single-flow peers; no kernel change.</p></div>",
          "explainHtml": "<p>Open-ended design: one clear mechanism + why for each version.</p>",
          "keyResult": "server cwnd; client parallel ranges"
        },
        {
          "id": "2020-q1c",
          "label": "Question 1(c)",
          "marks": 10,
          "promptHtml": "<p>(A) Through N routers; cut-through after h bytes; rate R; packet L. E2E delay? [4]</p><p>(B) N packets length L arrive together on idle link rate R. (i) average queue delay [3]; (ii) batch every LN/R seconds, average queue delay [3].</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>(A) N routers ⇒ N+1 links. Cut-through: T=(L+N·h)/R.</p><p>(B)(i) waits 0,L/R,…,(N-1)L/R → average (N-1)L/(2R).</p><p>(B)(ii) batches do not overlap → same average (N-1)L/(2R).</p></div>",
          "explainHtml": "<p>Cut-through starts forwarding after h bytes. Batch every LN/R clears before the next batch.</p>",
          "keyResult": "(L+Nh)/R; (N-1)L/(2R)"
        },
        {
          "id": "2020-q1d",
          "label": "Question 1(d)",
          "marks": 10,
          "promptHtml": "<p>NN offloading over wireless. (A) Home stable, office unstable / sometimes worse than on-phone: why + how to cope. (B) Cannot shrink image: one more latency cut.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>(A) Office Wi-Fi contention/interference → variable RTT/loss; retries can beat on-device time. Cope: probe latency; offload only if estimate &lt; on-device; else local fallback.</p><p>(B) Pipeline upload of next image while computer runs current; or on-phone feature compressor + remote classifier.</p></div>",
          "explainHtml": "<p>Offload wins only when the network trip is cheaper than local compute.</p>",
          "keyResult": "adaptive offload; pipeline/features"
        },
        {
          "id": "2020-q1e",
          "label": "Question 1(e)",
          "marks": 10,
          "promptHtml": "<p>Institutional cache problem: object 800 kb, β=15/s, access 16 Mbps, Internet delay 3 s. (A) Δ,β,total response. (B) miss 0.4. (C) max rate each of 5 origins from 3 equal hosts. (D) one host 50/50 local/remote max combined rate.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 620 200\" role=\"img\"><rect x=\"20\" y=\"20\" width=\"210\" height=\"150\" fill=\"#e6f4ef\" stroke=\"#1f4e79\" rx=\"8\"/><text x=\"36\" y=\"48\" font-size=\"13\" font-weight=\"700\">Institution · 10 Gbps LAN</text><text x=\"36\" y=\"78\" font-size=\"12\">3 hosts + local server + router</text><text x=\"240\" y=\"95\" font-size=\"12\">16 Mbps</text><line x1=\"230\" y1=\"95\" x2=\"340\" y2=\"95\" stroke=\"#333\" stroke-width=\"2\"/><rect x=\"340\" y=\"30\" width=\"250\" height=\"130\" fill=\"#eef3fb\" stroke=\"#1f4e79\" rx=\"8\"/><text x=\"360\" y=\"60\" font-size=\"13\" font-weight=\"700\">Internet</text><text x=\"360\" y=\"90\" font-size=\"12\">5 origin servers @ 10 Mbps</text><text x=\"360\" y=\"120\" font-size=\"12\">Internet delay 3 s</text></svg>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>(A) Δ=800e3/16e6=0.05 s; β=15; access=0.05/(1-0.75)=0.2 s; total=<strong>3.2 s</strong>.</p><p>(B) m=0.4 → intensity 0.3; access_miss=0.05/0.7≈0.0714; avg=0.4·(0.0714+3)≈<strong>1.229 s</strong>.</p><p>(C) Access 16 Mbps split 5 ways → <strong>3.2 Mbps</strong> per origin (tighter than 10 Mbps server links).</p><p>(D) Remote capped by 10 Mbps server link; 50/50 ⇒ combined <strong>20 Mbps</strong>.</p></div>",
          "explainHtml": "<p>Δ is seconds to send one object on the access link. Cache hits skip the slow link.</p>",
          "keyResult": "3.2s; 1.229s; 3.2Mbps; 20Mbps"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 Apple detector",
      "marks": 50,
      "parts": [
        {
          "id": "2020-q3b1",
          "label": "(b.1)",
          "marks": 15,
          "promptHtml": "<p>768×768 images, avg box 72×72. Design CNN for apple vs not-apple patches.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Input patch 72×72×3 matches average box.</p><table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody>\n<tr><td>Input</td><td>72×72×3</td><td>1</td></tr>\n<tr><td>Conv1 5×5,16,valid,ReLU</td><td>68×68×16</td><td>5</td></tr>\n<tr><td>Pool 2×2</td><td>34×34×16</td><td>6</td></tr>\n<tr><td>Conv2 3×3,32,valid,ReLU</td><td>32×32×32</td><td>10</td></tr>\n<tr><td>Pool 2×2</td><td>16×16×32</td><td>12</td></tr>\n<tr><td>Conv3 3×3,64,same,ReLU</td><td>16×16×64</td><td>20</td></tr>\n<tr><td>Pool 2×2</td><td>8×8×64</td><td>24</td></tr>\n<tr><td>Flatten</td><td>4096</td><td>24</td></tr>\n<tr><td>Dense 128→32 ReLU</td><td> - </td><td>full</td></tr>\n<tr><td>Output softmax</td><td>2</td><td>full</td></tr></tbody></table><p>Loss: cross-entropy. Predicted class = argmax of softmax.</p><p>Early layers: edges/colour. Deeper layers: object parts. ReLU for non-linearity. Pooling shrinks maps and adds local robustness.</p></div>",
          "explainHtml": "<p>Define CNN/ReLU/pool/softmax in your own words, then fill the size table.</p>",
          "keyResult": "72×72 2-class CNN"
        },
        {
          "id": "2020-q3b2",
          "label": "(b.2)",
          "marks": 10,
          "promptHtml": "<p>~200 images. Augmentation types, reasons, effect.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Use: small rotations, scale/zoom, shifts, colour jitter, horizontal flip if orientation free; random 72×72 crops that keep the apple.</p><p>Avoid: vertical flip, huge spins, crops that delete the fruit.</p><p>Effect: more variety → less overfitting, better validation accuracy.</p></div>",
          "explainHtml": "<p>Augmentation = legal photo edits that teach invariance.</p>",
          "keyResult": "aug → less overfit"
        },
        {
          "id": "2020-q3b3",
          "label": "(b.3)",
          "marks": 5,
          "promptHtml": "<p>Loss function and principle.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>L=−[y log p+(1−y)log(1−p)] (binary) or softmax cross-entropy.</p><p>Principle: negative log-likelihood of the true label; wrong confident answers cost more.</p></div>",
          "explainHtml": "<p>Cross-entropy is a penalty for bad probability guesses.</p>",
          "keyResult": "binary/softmax CE"
        },
        {
          "id": "2020-q3b4",
          "label": "(b.4)",
          "marks": 10,
          "promptHtml": "<p>Interpret training/validation curves; problem?; fixes.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 420 180\" role=\"img\" aria-label=\"Overfitting curves\"><line x1=\"40\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"#333\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke=\"#333\"/><path d=\"M50 40 C150 25,250 45,390 50\" fill=\"none\" stroke=\"#2a6f3b\" stroke-width=\"2\"/><path d=\"M50 48 C140 40,200 70,300 95 C340 110,370 130,395 145\" fill=\"none\" stroke=\"#8b2e2e\" stroke-width=\"2\"/><text x=\"250\" y=\"40\" font-size=\"11\" fill=\"#2a6f3b\">train</text><text x=\"250\" y=\"120\" font-size=\"11\" fill=\"#8b2e2e\">val</text></svg><p class=\"muted\">Sketch of the exam idea: training loss falls while validation loss stalls or rises (overfitting).</p>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Training loss ↓ while validation stalls/↑ = overfitting.</p><p>Fixes: more augmentation, dropout, weight decay, early stopping, smaller dense layers, more data.</p></div>",
          "explainHtml": "<p>Memorising homework but failing the exam.</p>",
          "keyResult": "overfitting"
        },
        {
          "id": "2020-q3b5",
          "label": "(b.5)",
          "marks": 10,
          "promptHtml": "<p>Sliding-window disadvantages + fixes.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Slow → proposals/cascade/single-shot. Fixed scale → pyramid/multi-scale. Duplicates → NMS. Class imbalance → hard negatives / focal loss.</p></div>",
          "explainHtml": "<p>Many patches make detection slow and noisy.</p>",
          "keyResult": "NMS/multiscale/proposals"
        }
      ]
    }
  },
  {
    "id": "2021-06",
    "title": "Sample paper B · 30 June 2021",
    "dateLabel": "30 June 2021",
    "short": "2021",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>CS5222 Question 1 and CS5489 Question 3(b) (Chinese White Dolphin) only.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2021-q1a",
          "label": "Question 1(a)",
          "marks": 10,
          "promptHtml": "<p>Message 8·10^6 bits, links 2 Mbps, Figure 1 with two switches (3 links). Ignore prop/queue/proc.</p><p>i. Time without segmentation [3]</p><p>ii. 800 packets of 10,000 bits each [3]</p><p>iii. One other reason for segmentation [2]</p><p>iv. One drawback [2]</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 600 120\" role=\"img\"><text x=\"10\" y=\"20\" font-size=\"12\">Source  -  switch  -  switch  -  Destination (3 links, store-and-forward)</text><rect x=\"20\" y=\"40\" width=\"80\" height=\"40\" fill=\"#e8f0fe\" stroke=\"#1f4e79\"/><rect x=\"160\" y=\"40\" width=\"80\" height=\"40\" fill=\"#dce8f5\" stroke=\"#1f4e79\"/><rect x=\"300\" y=\"40\" width=\"80\" height=\"40\" fill=\"#dce8f5\" stroke=\"#1f4e79\"/><rect x=\"440\" y=\"40\" width=\"100\" height=\"40\" fill=\"#e8f0fe\" stroke=\"#1f4e79\"/><text x=\"35\" y=\"65\" font-size=\"12\">Source</text><text x=\"175\" y=\"65\" font-size=\"12\">Switch</text><text x=\"315\" y=\"65\" font-size=\"12\">Switch</text><text x=\"455\" y=\"65\" font-size=\"12\">Dest</text><path d=\"M100 60 H160 M240 60 H300 M380 60 H440\" stroke=\"#333\"/></svg>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>i. Store-and-forward, H=3: T=3·(8·10^6 / 2·10^6)=3·4=<strong>12 s</strong>.</p><p>ii. L_p/R=10000/2e6=0.005 s. Pipelined T=(H+P−1)·(L_p/R)=(3+800−1)·0.005=<strong>4.01 s</strong>.</p><p>iii. e.g. smaller retransmission units on bit errors; or fairer sharing.</p><p>iv. e.g. header overhead; reassembly complexity; possible reordering.</p></div>",
          "explainHtml": "<p>Without split, each switch waits for the whole file. With packets, later packets travel while earlier ones are still moving (pipeline).</p>",
          "keyResult": "12 s; 4.01 s"
        },
        {
          "id": "2021-q1b",
          "label": "Question 1(b)",
          "marks": 10,
          "promptHtml": "<p>i. How DNS enables load balancing for web services [6]. ii. Two other DNS services [4].</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>i. Authoritative DNS can return different A/AAAA answers for one name (round-robin or geo/load-aware), sending clients to different replica IPs. Short TTLs let operators shift traffic quickly. CDN CNAME chains also steer users to nearby caches.</p><p>ii. Any two: hostname↔IP translation; host aliasing (CNAME); mail server discovery (MX); canonical name for reverse lookup.</p></div>",
          "explainHtml": "<p>DNS is the Internet phone book. It can hand out different numbers for the same name so many servers share the load.</p>",
          "keyResult": "DNS RR / geo; MX+CNAME"
        },
        {
          "id": "2021-q1c",
          "label": "Question 1(c)",
          "marks": 10,
          "promptHtml": "<p>i. How UDP gives finer app control of when data is sent vs TCP [4]. ii. Two UDP features for lower delay [2]. iii. If source/dest IP changes, does TCP break? Why [4].</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>i. TCP may buffer and send when its congestion/flow windows allow; UDP sends a datagram when the app writes, with no built-in congestion control.</p><p>ii. No connection setup handshake; no retransmission delay (app may handle loss).</p><p>iii. Yes it breaks: a TCP connection is identified by the 4-tuple (src IP, src port, dst IP, dst port). Changing an IP changes the 4-tuple, so segments no longer match the TCB.</p></div>",
          "explainHtml": "<p>UDP is a thin stamp; TCP is a managed conversation tied to both addresses and ports.</p>",
          "keyResult": "UDP immediate; TCP 4-tuple"
        },
        {
          "id": "2021-q1d",
          "label": "Question 1(d)",
          "marks": 10,
          "promptHtml": "<p>i. Forwarding vs routing [4]. ii. 8-bit addresses, longest prefix table: 1→0, 10→1, 111→2, else→3. Ranges + counts [6].</p>",
          "figureHtml": "<table class=\"sample-figure-table\"><thead><tr><th>Prefix</th><th>Iface</th></tr></thead><tbody><tr><td>1</td><td>0</td></tr><tr><td>10</td><td>1</td></tr><tr><td>111</td><td>2</td></tr><tr><td>otherwise</td><td>3</td></tr></tbody></table>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>i. Forwarding: per-packet table lookup to choose an output link (data plane). Routing: computing/building those tables (control plane).</p><p>ii. Longest prefix wins among matches:</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Iface</th><th>Prefix</th><th>Range</th><th>Count</th></tr></thead><tbody>\n<tr><td>0</td><td>1 (not 10, not 111) → 110xxxxx</td><td>192–223</td><td>32</td></tr>\n<tr><td>1</td><td>10xxxxxx</td><td>128–191</td><td>64</td></tr>\n<tr><td>2</td><td>111xxxxx</td><td>224–255</td><td>32</td></tr>\n<tr><td>3</td><td>0xxxxxxx</td><td>0–127</td><td>128</td></tr>\n</tbody></table></div>",
          "explainHtml": "<p>Longest prefix = most specific house number rule wins.</p>",
          "keyResult": "32/64/32/128"
        },
        {
          "id": "2021-q1e",
          "label": "Question 1(e)",
          "marks": 10,
          "promptHtml": "<p>4 nodes slotted ALOHA, attempt prob p. i. Efficiency [3]. ii. Optimal p [3]. iii. Pure vs slotted efficiency [4].</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>i. Success in a slot: exactly one transmits. E(p)=C(4,1)p(1−p)^3=4p(1−p)^3.</p><p>ii. dE/dp=0 ⇒ (1−p)^3 − 3p(1−p)^2=0 ⇒ 1−p=3p ⇒ p^*=1/4. Max efficiency E=4·(1/4)·(3/4)^3=<strong>27/64≈0.422</strong>.</p><p>iii. Pure ALOHA lower: vulnerable period is 2 frame times, so peak efficiency about half of slotted (≈0.18 vs ≈0.37 in the many-node limit).</p></div>",
          "explainHtml": "<p>Slotted ALOHA: speak only at slot starts. Success needs exactly one speaker.</p>",
          "keyResult": "E=4p(1-p)^3; p*=1/4; pure lower"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 CWD ID",
      "marks": 50,
      "parts": [
        {
          "id": "2021-q3b1",
          "label": "(b.1)",
          "marks": 15,
          "promptHtml": "<p>50 CWD individuals, 256×256 dorsal-fin images (left or right). Design 50-class CNN.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>RGB 256×256; 50 softmax outputs (one per dolphin). Colour/texture of scars and fin edge matter.</p><table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody>\n<tr><td>Input</td><td>256×256×3</td><td>1</td></tr>\n<tr><td>Conv1 5×5,16,valid,ReLU</td><td>252×252×16</td><td>5</td></tr>\n<tr><td>MaxPool 2×2</td><td>126×126×16</td><td>6</td></tr>\n<tr><td>Conv2 3×3,32,valid,ReLU</td><td>124×124×32</td><td>10</td></tr>\n<tr><td>MaxPool 2×2</td><td>62×62×32</td><td>12</td></tr>\n<tr><td>Conv3 3×3,64,same,ReLU</td><td>62×62×64</td><td>20</td></tr>\n<tr><td>MaxPool 2×2</td><td>31×31×64</td><td>24</td></tr>\n<tr><td>Flatten</td><td>61504</td><td>24</td></tr>\n<tr><td>Dense 256 then 64, ReLU</td><td> - </td><td>full</td></tr>\n<tr><td>Output softmax</td><td>50 classes</td><td>full</td></tr></tbody></table><p>Loss: cross-entropy. Predicted class = argmax of softmax.</p><p>Early layers: edges/colour. Deeper layers: object parts. ReLU for non-linearity. Pooling shrinks maps and adds local robustness.</p></div>",
          "explainHtml": "<p>Same architecture recipe as bottles/apples, but 50 output classes.</p>",
          "keyResult": "256×256 50-class"
        },
        {
          "id": "2021-q3b2",
          "label": "(b.2)",
          "marks": 10,
          "promptHtml": "<p>Augmentation for CWD fins.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Use: small rotations, scale, translation, brightness/contrast, mild blur/noise. Prefer <strong>not</strong> horizontal flip if left vs right side must stay distinct (textures differ). Do not use vertical flip.</p><p>Effect: larger effective dataset, better generalisation, less overfitting.</p></div>",
          "explainHtml": "<p>Left and right fin sides differ, so flipping can invent a false identity cue.</p>",
          "keyResult": "no H-flip if L/R matter"
        },
        {
          "id": "2021-q3b3",
          "label": "(b.3)",
          "marks": 10,
          "promptHtml": "<p>Overfitting: cause + ≥3 fixes.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Cause: model capacity high vs only ~20 images/class; memorises training fins.</p><p>Fixes: heavier augmentation; dropout; weight decay; early stopping; freeze early layers / transfer learning from a pretrained backbone; fewer dense units.</p></div>",
          "explainHtml": "<p>Too little data per dolphin relative to network size.</p>",
          "keyResult": "aug/dropout/early stop"
        },
        {
          "id": "2021-q3b4",
          "label": "(b.4)",
          "marks": 15,
          "promptHtml": "<p>Disadvantage of fixed 50-class CNN? Fix?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Disadvantage: open-set / new dolphin requires retraining a new head; also left/right may confuse a flat 50-way classifier; scaling to hundreds of IDs is awkward.</p><p>Fix: metric learning / embedding (triplet or contrastive) + nearest neighbour; or siamese network comparing fins; maintain a gallery that can add IDs without full retrain. Optionally train separate left/right models or include side as input.</p></div>",
          "explainHtml": "<p>A closed 50-way quiz fails when dolphin #51 appears. Embeddings compare “how similar” instead.</p>",
          "keyResult": "metric learning / open-set"
        }
      ]
    }
  },
  {
    "id": "2022-06",
    "title": "Sample paper C · 28 June 2022",
    "dateLabel": "28 June 2022",
    "short": "2022-06",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>CS5222 Question 1 and CS5489 Question 3(b) (bottles). Ken notes cover this paper.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2022-q1a",
          "label": "Question 1(a)",
          "marks": 6,
          "promptHtml": "<p>10^6 people, 4 tx/person, 4 packets×1000 bits, 3 links avg. How many 64 kbit/s links?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>4.8·10^10 bits/hour → 1.333·10^7 bit/s → <strong>208.333</strong> links (ceil 209).</p></div>",
          "explainHtml": "<p>Multiply then divide by 3600 and 64e3.</p>",
          "keyResult": "208.33 (ceil 209)"
        },
        {
          "id": "2022-q1b",
          "label": "Question 1(b)",
          "marks": 12,
          "promptHtml": "<p>DNS RTTs 5+32+11+31; RTTHTTP=37. i one object. ii +8 objs DNS cached non-persist ≤5 parallel. iii DNS transport.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>i <strong>153 ms</strong>. ii <strong>222 ms</strong>. iii <strong>UDP</strong>.</p></div>",
          "explainHtml": "<p>Handshake per non-persist batch.</p>",
          "keyResult": "153 ms; 222 ms; UDP"
        },
        {
          "id": "2022-q1c",
          "label": "Question 1(c)",
          "marks": 10,
          "promptHtml": "<p>Four TCP reliable mechanisms.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Checksum; sequence numbers; ACKs; retransmission timer.</p></div>",
          "explainHtml": "<p>Check, number, ack, resend.</p>",
          "keyResult": "checksum/seq/ACK/timer"
        },
        {
          "id": "2022-q1d",
          "label": "Question 1(d)",
          "marks": 12,
          "promptHtml": "<p>Prefix 00/01/100/else; SDN fields?</p>",
          "figureHtml": "<table class=\"sample-figure-table\"><thead><tr><th>Prefix</th><th>Iface</th></tr></thead><tbody><tr><td>00</td><td>0</td></tr><tr><td>01</td><td>1</td></tr><tr><td>100</td><td>2</td></tr><tr><td>Otherwise</td><td>3</td></tr></tbody></table>",
          "examAnswerHtml": "<div class=\"exam-answer\"><table class=\"sample-figure-table\"><thead><tr><th>Prefix</th><th>Iface</th></tr></thead><tbody><tr><td>00</td><td>0</td></tr><tr><td>01</td><td>1</td></tr><tr><td>100</td><td>2</td></tr><tr><td>Otherwise</td><td>3</td></tr></tbody></table><p>Counts 64,64,32,96. SDN can match more than dst IP.</p></div>",
          "explainHtml": "<p>Longest prefix wins.</p>",
          "keyResult": "64+64+32+96"
        },
        {
          "id": "2022-q1e",
          "label": "Question 1(e)",
          "marks": 10,
          "promptHtml": "<p>E→F and E→B.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 640 200\" role=\"img\"><rect x=\"250\" y=\"80\" width=\"100\" height=\"40\" fill=\"#dce8f5\" stroke=\"#1f4e79\"/><text x=\"270\" y=\"105\" font-size=\"12\">R1</text><text x=\"30\" y=\"40\" font-size=\"12\">Subnet1 A,B</text><text x=\"280\" y=\"30\" font-size=\"12\">C</text><text x=\"30\" y=\"170\" font-size=\"12\">Subnet2 D</text><text x=\"450\" y=\"105\" font-size=\"12\">Subnet3 E,F</text></svg><p class=\"muted\">E,F same subnet; E to B needs R1.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>E→F no R1; IP/MAC E→F. E→B ARP R1; IP E→B MAC E→R1.</p></div>",
          "explainHtml": "<p>Same subnet direct.</p>",
          "keyResult": "E-F local; E-B via R1"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 Bottles",
      "marks": 50,
      "parts": [
        {
          "id": "2022-q3b1",
          "label": "(b.1)",
          "marks": 15,
          "promptHtml": "<p>256×256 3-class bottle CNN.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>RGB; Ken bottle notes.</p><table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody><tr><td>Input</td><td>256×256×3</td><td>1</td></tr><tr><td>Conv1 5×5,16,valid,ReLU</td><td>252×252×16</td><td>5</td></tr><tr><td>MaxPool 2×2</td><td>126×126×16</td><td>6</td></tr><tr><td>Conv2 3×3,32,valid,ReLU</td><td>124×124×32</td><td>10</td></tr><tr><td>MaxPool 2×2</td><td>62×62×32</td><td>12</td></tr><tr><td>Conv3 3×3,64,same,ReLU</td><td>62×62×64</td><td>20</td></tr><tr><td>MaxPool 2×2</td><td>31×31×64</td><td>24</td></tr><tr><td>Flatten</td><td>61504</td><td>24</td></tr><tr><td>Dense 256→32 ReLU</td><td> - </td><td>full</td></tr><tr><td>Softmax</td><td>3</td><td>full</td></tr></tbody></table><p>Loss: cross-entropy. Predicted class = largest softmax probability.</p></div>",
          "explainHtml": "<p>Copy the table.</p>",
          "keyResult": "256×256 3-class"
        },
        {
          "id": "2022-q3b2",
          "label": "(b.2)",
          "marks": 10,
          "promptHtml": "<p>Augmentation.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>H-flip, small rot, scale, shift, colour. Avoid V-flip.</p></div>",
          "explainHtml": "<p>Conveyor mistakes.</p>",
          "keyResult": "H-flip OK"
        },
        {
          "id": "2022-q3b3",
          "label": "(b.3)",
          "marks": 10,
          "promptHtml": "<p>Curves.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 420 180\" role=\"img\"><line x1=\"40\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"#333\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke=\"#333\"/><path d=\"M50 40 C150 25,250 45,390 50\" fill=\"none\" stroke=\"#2a6f3b\" stroke-width=\"2\"/><path d=\"M50 48 C140 40,200 70,300 95 C340 110,370 130,395 145\" fill=\"none\" stroke=\"#8b2e2e\" stroke-width=\"2\"/></svg><p class=\"muted\">Train down, val up or flat: overfitting.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Overfitting. Aug, dropout, L2, early stop, more data.</p></div>",
          "explainHtml": "<p>Train down, val up.</p>",
          "keyResult": "overfitting"
        },
        {
          "id": "2022-q3b4",
          "label": "(b.4)",
          "marks": 15,
          "promptHtml": "<p>Embedded GPU.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Distil, prune, quantise, GAP head, depthwise convs.</p></div>",
          "explainHtml": "<p>Smaller/faster.</p>",
          "keyResult": "distill/prune/quantise"
        }
      ]
    }
  },
  {
    "id": "2022-11",
    "title": "Sample paper D · 26 November 2022",
    "dateLabel": "26 November 2022",
    "short": "2022-11",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>CS5222 Question 1 (TCP Reno) and CS5489 Question 3(b) (parked cars).</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2022nov-q1a",
          "label": "Question 1(a)",
          "marks": 6,
          "promptHtml": "<p>1500 B, 3 links, 2 Mbps, proc 3 ms, distances 5000/4000/1000 km.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>18+40+6=<strong>64 ms</strong>.</p></div>",
          "explainHtml": "<p>tx+prop+proc.</p>",
          "keyResult": "64 ms"
        },
        {
          "id": "2022nov-q1b",
          "label": "Question 1(b)",
          "marks": 10,
          "promptHtml": "<p>1 kB + 5×50 kB, 1 Mbps, RTT 100 ms.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Non-persist <strong>3208 ms</strong>. Persist <strong>2708 ms</strong>.</p></div>",
          "explainHtml": "<p>Draw timeline.</p>",
          "keyResult": "3208; 2708 ms"
        },
        {
          "id": "2022nov-q1c",
          "label": "Question 1(c)",
          "marks": 9,
          "promptHtml": "<p>GBN/SR ACKs; TimeoutInterval 106,120,140.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>GBN dup ACK4; SR 0-4,6,7. Final TO≈<strong>170.85 ms</strong>.</p></div>",
          "explainHtml": "<p>TO=Est+4Dev.</p>",
          "keyResult": "TO≈170.9ms"
        },
        {
          "id": "2022nov-q1d",
          "label": "Question 1(d)",
          "marks": 10,
          "promptHtml": "<p>TCP Reno figure.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 520 180\" role=\"img\"><polyline fill=\"none\" stroke=\"#1f4e79\" stroke-width=\"2\" points=\"40,160 60,145 80,120 100,80 120,50 140,40 160,35 180,30 200,28 220,60 240,55 260,50 280,70 300,160 320,150 340,140 360,130 380,120 400,110 420,100\"/></svg>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>After 14th: triple-dup. After 16th: timeout. Read ssthresh and 64th-segment round from printed heights.</p></div>",
          "explainHtml": "<p>Half vs reset to 1.</p>",
          "keyResult": "14:3dup; 16:timeout"
        },
        {
          "id": "2022nov-q1e",
          "label": "Question 1(e)",
          "marks": 7,
          "promptHtml": "<p>NAT.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Translate private↔public. Benefits: conserve IPv4, hide internals. Drawbacks: breaks e2e, hurts inbound.</p></div>",
          "explainHtml": "<p>Lobby desk.</p>",
          "keyResult": "NAT"
        },
        {
          "id": "2022nov-q1f",
          "label": "Question 1(f)",
          "marks": 8,
          "promptHtml": "<p>ALOHA, slotted, CSMA, CSMA/CD.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Anytime; slot starts; sense then send; abort+backoff.</p></div>",
          "explainHtml": "<p>MAC rules.</p>",
          "keyResult": "ALOHA family"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 Parked cars",
      "marks": 50,
      "parts": [
        {
          "id": "2022nov-q3b1",
          "label": "(b.1)",
          "marks": 15,
          "promptHtml": "<p>50×50 car CNN.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Patch matches avg box.</p><table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody><tr><td>Input</td><td>50×50×3</td><td>1</td></tr><tr><td>Conv1 5×5,16,valid,ReLU</td><td>46×46×16</td><td>5</td></tr><tr><td>Pool 2×2</td><td>23×23×16</td><td>6</td></tr><tr><td>Conv2 3×3,32,valid,ReLU</td><td>21×21×32</td><td>10</td></tr><tr><td>Pool 2×2</td><td>10×10×32</td><td>12</td></tr><tr><td>Conv3 3×3,64,same,ReLU</td><td>10×10×64</td><td>20</td></tr><tr><td>Flatten</td><td>6400</td><td>20</td></tr><tr><td>Dense 128→32</td><td> - </td><td>full</td></tr><tr><td>Softmax</td><td>2</td><td>full</td></tr></tbody></table><p>Loss: binary or 2-class CE.</p></div>",
          "explainHtml": "<p>CNN table.</p>",
          "keyResult": "50×50 binary"
        },
        {
          "id": "2022nov-q3b2",
          "label": "(b.2)",
          "marks": 10,
          "promptHtml": "<p>Augmentation.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Rotations, flips, scale, shifts, brightness.</p></div>",
          "explainHtml": "<p>Any heading.</p>",
          "keyResult": "rot+flip"
        },
        {
          "id": "2022nov-q3b3",
          "label": "(b.3)",
          "marks": 10,
          "promptHtml": "<p>Curves.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 420 180\" role=\"img\"><line x1=\"40\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"#333\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke=\"#333\"/><path d=\"M50 40 C150 25,250 45,390 50\" fill=\"none\" stroke=\"#2a6f3b\" stroke-width=\"2\"/><path d=\"M50 48 C140 40,200 70,300 95 C340 110,370 130,395 145\" fill=\"none\" stroke=\"#8b2e2e\" stroke-width=\"2\"/></svg><p class=\"muted\">Train down, val up or flat: overfitting.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Overfitting. Regularise; split by image; more data.</p></div>",
          "explainHtml": "<p>Train vs val.</p>",
          "keyResult": "overfit"
        },
        {
          "id": "2022nov-q3b4",
          "label": "(b.4)",
          "marks": 15,
          "promptHtml": "<p>Parked + orientation.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\"><p>Multitask heads; L=λ1 L_det+λ2 L_park+λ3 L_angle.</p></div>",
          "explainHtml": "<p>One body, several heads.</p>",
          "keyResult": "multitask"
        }
      ]
    }
  }
];

export const remainingStudyPath = [
  {
    "dateISO": "2026-12-15",
    "dayId": "d15",
    "title": "Today: CS5489 timed write",
    "do": "Closed-book part (b) timed. Then Sample paper C bottles.",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-16",
    "dayId": "d16",
    "title": "TCP timeout + GBN/SR",
    "do": "Sample paper D Question 1(c).",
    "paperId": "2022-11"
  },
  {
    "dateISO": "2026-12-17",
    "dayId": "d17",
    "title": "CS5489 second full block",
    "do": "Spot-check Sample paper A apples.",
    "paperId": "2020-08"
  },
  {
    "dateISO": "2026-12-18",
    "dayId": "d18",
    "title": "Reno cwnd reading",
    "do": "Sample paper D Question 1(d).",
    "paperId": "2022-11"
  },
  {
    "dateISO": "2026-12-19",
    "dayId": "d19",
    "title": "Prefix, NAT, ARP",
    "do": "Sample paper C 1(d)-1(e); B 1(d).",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-20",
    "dayId": "d20",
    "title": "CS5489 maintenance",
    "do": "Sample paper B CWD.",
    "paperId": "2021-06"
  },
  {
    "dateISO": "2026-12-21",
    "dayId": "d21",
    "title": "ALOHA + e2e + cache",
    "do": "Sample papers B 1(e) and A 1(e).",
    "paperId": "2020-08"
  },
  {
    "dateISO": "2026-12-22",
    "dayId": "d22",
    "title": "Segmentation + HTTP",
    "do": "Sample papers B 1(a) and C 1(b).",
    "paperId": "2021-06"
  },
  {
    "dateISO": "2026-12-23",
    "dayId": "d23",
    "title": "CS5489 mini-mock",
    "do": "Timed Sample paper C 3(b).",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-24",
    "dayId": "d24",
    "title": "CS5222 sample set",
    "do": "Timed Sample paper D Q1.",
    "paperId": "2022-11"
  },
  {
    "dateISO": "2026-12-25",
    "dayId": "d25",
    "title": "Weak-topic repair",
    "do": "Re-drill failed subquestions.",
    "paperId": null
  },
  {
    "dateISO": "2026-12-26",
    "dayId": "d26",
    "title": "Dual practice",
    "do": "One 5489 + one 5222 sample section.",
    "paperId": "2020-08"
  },
  {
    "dateISO": "2026-12-27",
    "dayId": "d27",
    "title": "Formula cards",
    "do": "Build cards from sample answers.",
    "paperId": null
  },
  {
    "dateISO": "2026-12-28",
    "dayId": "d28",
    "title": "Timed dual mock",
    "do": "5222+5489, 50 min each.",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-29",
    "dayId": "d29",
    "title": "Calm review",
    "do": "Light rewrite. Sleep early.",
    "paperId": null
  },
  {
    "dateISO": "2026-12-30",
    "dayId": "d30",
    "title": "Exam day",
    "do": "Scaffolds glance. Exam 14:00-16:00 HKT LT-5. Q1 + Q3(b).",
    "paperId": null
  }
];

export function getSamplePaper(id) {
  return samplePapers.find((p) => p.id === id) || null;
}

export function listSamplePaperLinks() {
  return samplePapers.map((p) => ({ id: p.id, title: p.title, dateLabel: p.dateLabel, short: p.short }));
}

export function sampleAnswerKey() {
  const rows = [];
  for (const paper of samplePapers) {
    for (const block of [paper.cs5222, paper.cs5489]) {
      for (const part of block.parts) {
        rows.push({ paperId: paper.id, partId: part.id, label: part.label, marks: part.marks, keyResult: part.keyResult || '' });
      }
    }
  }
  return rows;
}
