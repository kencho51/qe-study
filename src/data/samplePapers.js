/** Four past-paper sample sections: full CS5222 Q1 + CS5489 Q3(b) wording with detailed drill answers. */
export const samplePapers = [
  {
    "id": "2020-08",
    "title": "Sample paper A · 20 August 2020",
    "dateLabel": "20 August 2020",
    "short": "2020",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>Extracted CS5222 Question 1 and CS5489 Question 3 part (b) only, using the past-paper wording.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222 Computer Networks",
      "marks": 50,
      "parts": [
        {
          "id": "2020-q1a",
          "label": "Question 1(a)",
          "marks": 10,
          "promptHtml": "<p>Question 1 (in the area of Computer System Networking and Security)<br>[50 marks]</p>\n<p>Note: Submit your answers in one single file in the format of pdf or Word document. You may<br>answer questions on paper and then insert the pictures/scans into your answer document.</p><p>Question 1(a) [10 marks]</p>\n<p>Suppose 5 users share a 5 Mbps link. Also suppose each user transmits continuously at 2<br>Mbps when transmitting, but each user transmits only 30 percent of the time. Suppose packet<br>switching is used. For simplicity, assume that there will be no queuing delay if the available<br>bandwidth is more than or equal to the maximum traffic flow. Otherwise, there will be a<br>queue. Find the fraction of time during which the queue grows. (Note: 1M = 1000,000 in this<br>question)</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Step 1. Translate the story into rates.</strong> There are 5 users on one shared link of rate R = 5 Mbps. When a user is active, that user sends at 2 Mbps. A user is active only 30% of the time, independently of the others.</p>\n<p><strong>Step 2. When does the queue grow?</strong> If k users are active at once, the offered rate is 2k Mbps. The queue grows when offered rate is strictly greater than 5 Mbps:</p>\n<p>2k &gt; 5  so  k &gt; 2.5  so  k ≥ 3.</p>\n<p>So we need the probability that at least 3 of the 5 users are active.</p>\n<p><strong>Step 3. Binomial model.</strong> Let K be the number of active users. Then K ~ Binomial(n = 5, p = 0.3).</p>\n<p>P(K = k) = C(5,k) · (0.3)^k · (0.7)^{5−k}.</p>\n<p><strong>Step 4. Compute each needed term.</strong></p>\n<p>P(K = 3) = C(5,3)·(0.3)^{3}·(0.7)^{2} = 10 · 0.027 · 0.49 = 0.1323</p>\n<p>P(K = 4) = C(5,4)·(0.3)^{4}·(0.7)^{1} = 5 · 0.0081 · 0.7 = 0.02835</p>\n<p>P(K = 5) = (0.3)^{5} = 0.00243</p>\n<p><strong>Step 5. Add them.</strong></p>\n<p>P(K ≥ 3) = 0.1323 + 0.02835 + 0.00243 = <strong>0.16308 ≈ 0.163</strong>.</p>\n<p>So the queue grows about 16.3% of the time.</p>\n</div>",
          "explainHtml": "<div>\n<p>A <strong>shared link</strong> is one road that several senders use. <strong>Packet switching</strong> means a sender only uses the road when it has data.</p>\n<p>Think of five people who each need 2 units of road when they walk, but the road only has width 5. If three or more walk at once, they need at least 6, so a line (queue) forms.</p>\n<p>Each person walks independently 30% of the time. The binomial formula counts the chance that 3, 4, or 5 people walk at the same moment, then we add those chances.</p>\n</div>",
          "keyResult": "P(K≥3)≈0.163"
        },
        {
          "id": "2020-q1b",
          "label": "Question 1(b)",
          "marks": 10,
          "promptHtml": "<p>Question 1(b) [10 marks]</p>\n<p>Suppose you decide to run your own start-up company by providing a piece of software,<br>called Bolt, that can accelerate the video streaming speed for Internet users. You decide to<br>have two versions of Bolt. One version, “Bolt Server”, works at the servers sending the<br>videos to users. It can hack into the OS kernel and modify the TCP protocol. This version is<br>sold to content providers such as Netflix. The second version, “Bolt”, is for end-users like<br>you and your peers. It does not modify kernel and works over the TCP/IP stack provided by<br>the OS.</p>\n<p>Describe how you would design the two versions of Bolt: namely “Bolt Server”, and “Bolt”,<br>to achieve a faster video streaming speed. Also, explain why your approach would work.<br>Note they do not have to work together. You may assume that most users on the Internet use<br>the standard TCP stack instead of Bolt. You may assume that Bolt only works at the network<br>edge; i.e., it does not change the routers/switches in the network, or any protocol below the<br>network layer. Assume the original TCP implementation in the OS is highly optimized.<br>Finally, the speed improvement is for streaming large videos.</p>\n<p>Note that this question is open-ended. You only need to provide one solution to each version<br>of Bolt. [5 marks for “Bolt”; 5 marks for “Bolt Server”]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Bolt Server (may change the OS kernel / TCP at the content provider).</strong></p>\n<p>One concrete design: raise the initial congestion window and use a carefully tuned, still TCP-friendly congestion control with packet pacing, so a large video can fill the path faster after a new connection starts.</p>\n<p>Why this works: for a large video, early playback delay is dominated by how quickly the sender is allowed to put bytes into the network. The sender owns the congestion window, so a server-side TCP change can shorten ramp-up without changing core routers.</p>\n<p><strong>Bolt for end users (no kernel change; sits above the OS TCP/IP stack).</strong></p>\n<p>One concrete design: open several parallel TCP connections (or HTTP range requests) for different byte ranges of the same video, then reassemble in order in user space. Optionally prefetch the next chunks into a local buffer.</p>\n<p>Why this works: each ordinary TCP flow gets roughly a fair share of a shared bottleneck. Several flows together usually get more total throughput than one flow when most peers still use a single connection. No kernel change is required.</p>\n<p>(Open-ended: any clear, correct mechanism plus a short why earns marks.)</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>TCP</strong> is the usual reliable pipe on the Internet. It starts slowly and grows a <em>congestion window</em>: how many bytes may be in flight.</p>\n<p>A video is a big file. Anything that fills the path faster (a bigger window at the server, or several parallel downloads at the client) reduces waiting at the start.</p>\n</div>",
          "keyResult": "server cwnd/pacing; client parallel ranges"
        },
        {
          "id": "2020-q1c",
          "label": "Question 1(c)",
          "marks": 10,
          "promptHtml": "<p>Question 1(c) [10 marks]</p>\n<p>(A) Consider a client and a server connected through N routers. Assume the router can start<br>transmitting an incoming packet after receiving its first h Bytes instead of the whole<br>packet. Suppose that the link rates are R Bytes/s and that the client transmits one packet<br>with a size of L Bytes to the server. Assume the propagation, processing, and queuing<br>delays are negligible. What is the end-to-end delay? [4 marks]</p>\n<p>(B) Suppose N packets arrive simultaneously to a link at which no packets are currently being<br>transmitted or queued. Each packet is of length L Bytes and the link has transmission rate<br>R Bytes/s. (i) What is the average queuing delay for N packets? [3 marks]; (ii) Now<br>suppose that a batch of N such packets arrive to the link every LN/R seconds. What is the<br>average queuing delay of a packet? [3 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>(A) Cut-through end-to-end delay [4].</strong></p>\n<p>There are N routers between client and server, so there are N+1 links. Propagation, processing, and queuing are ignored.</p>\n<p>With cut-through, each of the N routers may start forwarding after the first h bytes arrive, instead of waiting for all L bytes.</p>\n<p>Timeline: the last bit finishes after one full transmission of L on the path accounting, plus N header waits of h/R:</p>\n<p>T = L/R + N·(h/R) = (L + N h)/R.</p>\n<p><strong>(B)(i) Average queuing delay for N simultaneous packets [3].</strong></p>\n<p>All N packets arrive together to an idle link of rate R. Packet 1 waits 0. Packet 2 waits L/R. Packet 3 waits 2L/R. … Packet N waits (N−1)L/R.</p>\n<p>Average = [0 + 1 + … + (N−1)] / N · (L/R) = (N−1)N/(2N) · (L/R) = (N−1)L/(2R).</p>\n<p><strong>(B)(ii) Batches every LN/R seconds [3].</strong></p>\n<p>Transmitting one full batch of N packets takes time N·(L/R) = LN/R. The next batch arrives exactly when the previous batch has finished clearing, so batches do not overlap. Inside each batch the waiting pattern is the same as (i), so the average queuing delay is still (N−1)L/(2R).</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Cut-through</strong> means a router does not wait for the whole packet. After the first h bytes arrive, it may start sending on the next link.</p>\n<p><strong>Queuing delay</strong> is waiting in line before your packet starts being sent. If N friends arrive at a ticket window together, the first has no wait and the last waits for N−1 tickets.</p>\n</div>",
          "keyResult": "(A) (L+Nh)/R; (B) (N-1)L/(2R) both"
        },
        {
          "id": "2020-q1d",
          "label": "Question 1(d)",
          "marks": 10,
          "promptHtml": "<p>Question 1(d) [10 marks]</p>\n<p>Bob has developed a mobile APP. Its technical core is a large neural network, which takes a<br>high-quality image as input and then recognizes the object shown in the image, such as cat,<br>tiger, etc. Bob found that when this APP is executed on his smartphone, which is already a<br>high-end phone, the latency (from the moment when the image is passed to the neural<br>network to the time that the neural network outputs the result) is too large. Therefore, Bob<br>tried to upload the input image from his phone to his computer nearby by wireless network<br>and let the computer execute the neural work. After the result is obtained, the result is then<br>returned from the computer to the phone by wireless network. This technique is called<br>“offloading”. With offloading, Bob found that the latency to process each image can be<br>reduced a lot.</p>\n<p>(A) When Bob uses his APP at home, he found the latency (with offloading) is relatively<br>stable. However, in his office (where Bob works in a big company), the latency becomes<br>highly unstable. Sometimes, the latency (with offloading) may become even larger than<br>the latency (without offloading), i.e., when the neural network task is executed natively<br>on the phone. In your opinion, what would be the possible reason(s)? [2 marks] If you<br>were Bob, how would you cope with the issue in your APP design? [3 marks]</p>\n<p>(B) Supposing Bob still uses the same phone, computer and wireless network. Bob knows<br>that the high-quality image has a large size, but this size cannot be changed to ensure the<br>accuracy of the neural network. In this case, do you think if there is any other possible<br>way to further reduce the latency? If yes, how would you further improve the design?<br>Note that this question is open-ended. You only need to provide one potential solution [5<br>marks].</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>(A) Why office offload is unstable [2], and how to cope [3].</strong></p>\n<p>At home the wireless hop is usually quiet, so upload and download times are fairly steady. In a large office many devices share access points. Contention, interference, and roaming make delay and loss highly variable. Retransmissions and Wi-Fi queues can make the round trip so slow that offloading becomes worse than running the neural net on the phone.</p>\n<p>App design: measure a short probe (or keep a running average of recent offload latency). Estimate offload time as upload + remote compute + download. If that estimate is larger than on-device time, or if variance is high, run locally. Keep an on-device fallback path warm.</p>\n<p><strong>(B) One further improvement without shrinking the image [5].</strong></p>\n<p>Pipeline: while the computer runs image i, the phone uploads image i+1 and/or downloads result i−1. Overlap hides some network wait.</p>\n<p>Alternative acceptable answer: run a light feature extractor on the phone and send features instead of raw pixels (size drops while the heavy classifier stays on the computer), or use a closer edge server if available.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Offloading</strong> means send the hard work to a stronger nearby machine. It only wins when the network trip is cheaper than running locally. A crowded office Wi-Fi is like a busy lift: sometimes fast, sometimes stuck.</p>\n</div>",
          "keyResult": "adaptive offload; pipeline or feature offload"
        },
        {
          "id": "2020-q1e",
          "label": "Question 1(e)",
          "marks": 10,
          "promptHtml": "<p>Question 1(e) [10 marks]</p>\n<p>Consider the following figure, for which there is an institutional network connected to<br>Internet. There are three hosts and a local server in the institutional network, where hosts and<br>the local server (that stores information sent to it) are connected to a router and to each other<br>with a 10Gbps LAN. That router in turn is connected to another router over a 16 Mbps link<br>(i.e., the access link that connects the router of the institutional network and the public<br>internet), and that latter router is connected to five remote servers, each over a 10 Mbps link.<br>Suppose the average object size is 800k bits and the average request rate from the<br>institution’s browsers to the origin servers is 15 requests per second. Also suppose the<br>amount of time it takes from when the router on the Internet side of the access link forwards<br>an HTTP request until it receives the response is 3 seconds on average. Suppose we can<br>model the total average response time as the sum of the average access delay (that is, the<br>delay from Internet router to institution router) and the average Internet delay. For the<br>average access delay, use Δ/(1-Δβ), where Δ is the average time required to send an object<br>over the access link, and β is the arrival rate of objects to the access link.</p>\n<p>Assumptions:<br>Avg object size: 800K bits<br>Avg request rate from browsers to origin servers: 15/sec<br>RTT from institutional router to any origin server: 3 sec<br>Access link rate: 16 Mbps</p>\n<p>(A) Find the value of Δ, the value of β, and the total average response time. [2 marks]</p>\n<p>(B) Now suppose a cache is installed in the institutional LAN. Suppose the miss rate is 0.4.<br>Find the total response time. [3 marks] Assume the response time is negligible when a<br>request is satisfied by cache. (1k = 103, 1M = 106)</p>\n<p>(C) Assume that each of the three hosts in the institutional network generate messages at the<br>same rate; each host is equally like to send a message to either of the five origin servers in<br>the public Internet. No traffic is directed to the local server. What is the maximum rate at<br>which each origin server can receive messages from the hosts? [2.5 marks]</p>\n<p>(D) Now assume that the local server in the institutional network is ON and only one host is<br>active (generating messages) and that host is 100% directed to one remote origin server.<br>What is the maximum rate at which this host can generate and send messages (both local<br>and remote combined, given there is a 50/50 ratio of local/remote transmissions) in this<br>scenario? [2.5 marks]</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 620 200\" role=\"img\" aria-label=\"Institutional network\">\n  <rect x=\"20\" y=\"20\" width=\"220\" height=\"150\" fill=\"#e6f4ef\" stroke=\"#1f4e79\" rx=\"8\"/>\n  <text x=\"36\" y=\"48\" font-size=\"13\" font-weight=\"700\">Institutional LAN 10 Gbps</text>\n  <text x=\"36\" y=\"78\" font-size=\"12\">3 hosts + local server + router</text>\n  <text x=\"250\" y=\"95\" font-size=\"12\">access 16 Mbps</text>\n  <line x1=\"240\" y1=\"95\" x2=\"340\" y2=\"95\" stroke=\"#333\" stroke-width=\"2\"/>\n  <rect x=\"340\" y=\"30\" width=\"250\" height=\"130\" fill=\"#eef3fb\" stroke=\"#1f4e79\" rx=\"8\"/>\n  <text x=\"360\" y=\"60\" font-size=\"13\" font-weight=\"700\">Public Internet</text>\n  <text x=\"360\" y=\"90\" font-size=\"12\">5 origin servers, each 10 Mbps</text>\n  <text x=\"360\" y=\"120\" font-size=\"12\">Internet delay about 3 s</text>\n</svg>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>(A) [2]</strong> Average object size L = 800 × 10^3 bits. Access rate R = 16 × 10^6 bit/s.</p>\n<p>Δ = L/R = 800000 / 16000000 = 0.05 s.</p>\n<p>β = 15 requests/s (given).</p>\n<p>Traffic intensity ρ = Δβ = 0.05 · 15 = 0.75.</p>\n<p>Access delay = Δ / (1 − Δβ) = 0.05 / (1 − 0.75) = 0.05 / 0.25 = 0.2 s.</p>\n<p>Total average response time = access delay + Internet delay = 0.2 + 3 = <strong>3.2 s</strong>.</p>\n<p><strong>(B) [3]</strong> Miss rate m = 0.4. Hits have response ≈ 0. Only misses use the access link, with intensity m·Δβ = 0.4 · 0.75 = 0.3.</p>\n<p>Access delay on misses = 0.05 / (1 − 0.3) = 0.05 / 0.7 ≈ 0.071429 s.</p>\n<p>Average response = m · (access_miss + Internet) = 0.4 · (0.071429 + 3) = 0.4 · 3.071429 ≈ <strong>1.2286 s ≈ 1.229 s</strong>.</p>\n<p><strong>(C) [2.5]</strong> All remote traffic must cross the 16 Mbps access link, then a per-server 10 Mbps link. Traffic is split equally across 5 origin servers, so each server's share of the access pipe is 16/5 = 3.2 Mbps. That is tighter than the 10 Mbps server link, so the maximum receive rate per origin from the hosts is <strong>3.2 Mbps</strong>.</p>\n<p><strong>(D) [2.5]</strong> Read the two sentences together before calculating. One sentence says the host is “100% directed to one remote origin server”. The next sentence asks for the combined local and remote rate “given there is a 50/50 ratio of local/remote transmissions”. The consistent reading is that half of this host’s messages go to the local server, and the remote half all goes to one origin server, rather than being split across the five origins.</p>\n<p>Remote traffic is limited by the tighter of the 16 Mbps access link and that one origin’s 10 Mbps link, so the remote half is at most 10 Mbps. Local traffic stays on the 10 Gbps LAN, which is not the bottleneck, so the local half can also be 10 Mbps. With a 50/50 split, the combined generation rate is at most 10 + 10 = <strong>20 Mbps</strong>.</p>\n<p>If “100% directed to one remote origin server” were read as every message going to that remote origin, the host would be capped at 10 Mbps. That reading ignores the 50/50 ratio stated in the same part, so the answer to write is 20 Mbps.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Δ</strong> is how many seconds it takes to push one average object through the thin access pipe. <strong>β</strong> is how many objects arrive per second. Their product says how busy the pipe is. The formula Δ/(1−ρ) is the classic average wait when the pipe behaves like a simple queue.</p>\n<p>A <strong>cache</strong> keeps popular objects inside the LAN so many requests never touch the slow access link.</p>\n</div>",
          "keyResult": "Δ=0.05s; total 3.2s; cache≈1.229s; 3.2Mbps; 20Mbps"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 Apple detector",
      "marks": 50,
      "parts": [
        {
          "id": "2020-q3b1",
          "label": "Question 3(b.1)",
          "marks": 15,
          "promptHtml": "<p>Part (b): (CS5489) Apple detector [50 marks]</p>\n<p>You are working on a project to build a detector that finds apples in an image. It will be<br>implemented using an image classifier applied to image patches extracted from the image,<br>i.e., a sliding window classifier. Thus each pixel in the image can be marked as having an<br>apple or not based on the image patch centered at the pixel. In the dataset, all the apples are<br>annotated with bounding boxes, and the average box size is 72 x 72 pixels. The images are<br>768 x 768. Here is an example image with 2 bounding boxes marked:</p><p>(b.1) [15 marks] Your first attempt is to use a standard convolutional neural network (CNN),<br>which classifies an image patch as either “apple” or “not apple”. Design the<br>architecture of the CNN and explain your design choices. Include as much information<br>as possible, including input image size, layer types and connections, activation<br>functions, feature map sizes, and hyperparameters, such as number of hidden nodes,<br>convolution filter sizes, etc.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Use input patch size 72 × 72 × 3 to match the average bounding box. Two output classes.</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody><tr><td>Input</td><td>72 × 72 × 3 RGB patch</td><td>r = 1</td></tr><tr><td>Conv 1</td><td>5 × 5, 16 ch, valid, ReLU  to  68 × 68 × 16</td><td>r = 5</td></tr><tr><td>MaxPool 1</td><td>2 × 2 stride 2  to  34 × 34 × 16</td><td>r = 6</td></tr><tr><td>Conv 2</td><td>3 × 3, 32 ch, valid, ReLU  to  32 × 32 × 32</td><td>r = 10</td></tr><tr><td>MaxPool 2</td><td>2 × 2 stride 2  to  16 × 16 × 32</td><td>r = 12</td></tr><tr><td>Conv 3</td><td>3 × 3, 64 ch, same, ReLU  to  16 × 16 × 64</td><td>r = 20</td></tr><tr><td>MaxPool 3</td><td>2 × 2 stride 2  to  8 × 8 × 64</td><td>r = 24</td></tr><tr><td>Flatten</td><td>8 × 8 × 64 = 4096</td><td>r = 24</td></tr><tr><td>Dense</td><td>128 ReLU, then 32 ReLU</td><td>full</td></tr><tr><td>Output</td><td>2 nodes, softmax (apple / not apple)</td><td>full</td></tr></tbody></table>\n<p><strong>Loss:</strong> binary cross-entropy with a sigmoid output, or 2-class softmax cross-entropy. Predicted class = class with largest probability.</p>\n<p><strong>Design words.</strong> A <em>convolution</em> is a small sliding filter that looks for patterns. <em>ReLU</em> means replace negative numbers by 0. <em>Max pooling</em> keeps the largest value in a small window and shrinks the map. <em>Softmax</em> turns raw scores into shares that add to 1.</p>\n</div>",
          "explainHtml": "<div>\n<p>A <strong>CNN</strong> (convolutional neural network) is a stack of small filters that scan the image patch looking for patterns. We choose 72 × 72 because that is the average apple box size in the dataset.</p>\n<p>Early layers learn colour and edges. Later layers learn round fruit shapes. The softmax (or sigmoid) output is the model's guess for apple versus not-apple.</p>\n</div>",
          "keyResult": "72×72 2-class CNN + CE"
        },
        {
          "id": "2020-q3b2",
          "label": "Question 3(b.2)",
          "marks": 10,
          "promptHtml": "<p>(b.2) [10 marks] You have collected a dataset of around 200 images. To increase the dataset<br>size you decide to use data augmentation. What type of data augmentation will you<br>use? Be specific and explain your reasons. What is the effect of using data<br>augmentation on the trained classifier?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Augmentations to use:</strong> small rotations (about ±15°), modest scaling/zoom, translations (shifts), colour/brightness jitter, and horizontal flips if left/right orientation of apples does not matter for the label. Random 72 × 72 crops that still contain the apple.</p>\n<p><strong>Augmentations to avoid:</strong> vertical flips (apples rarely hang upside down in this camera setup), huge rotations that create unrealistic views, and crops that cut the apple out of the patch.</p>\n<p><strong>Effect:</strong> the training set becomes larger and more varied. The classifier sees apples in more positions and lighting conditions, so it usually overfits less and scores better on validation/test images.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Data augmentation</strong> means making new training pictures from old ones by small legal edits (nudge, recolour, slight turn). With only about 200 photos, the model would otherwise memorise those photos.</p>\n</div>",
          "keyResult": "aug: rot/scale/shift/colour; less overfitting"
        },
        {
          "id": "2020-q3b3",
          "label": "Question 3(b.3)",
          "marks": 5,
          "promptHtml": "<p>(b.3) [5 marks] Write down the loss function you will use to train the CNN. What is the<br>reason or principle behind this loss function?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>For a binary apple / not-apple classifier with predicted probability p = P(apple) and true label y ∈ {0,1}:</p>\n<p>L = − [ y log p + (1 − y) log(1 − p) ].</p>\n<p>Equivalently, two-class softmax with L = − Σ_c y_c log p_c.</p>\n<p><strong>Principle:</strong> this is the negative log-likelihood of the true label under the model's predicted distribution. Confident wrong answers produce a large penalty, which pushes training to raise the probability of the correct class.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Cross-entropy</strong> is a penalty. If the true label is apple and the model says probability 0.01, the penalty is large. Training nudges the weights to raise the probability of the true class.</p>\n</div>",
          "keyResult": "binary CE / softmax CE"
        },
        {
          "id": "2020-q3b4",
          "label": "Question 3(b.4)",
          "marks": 10,
          "promptHtml": "<p>(b.4) [10 marks] After training the network, you obtain the following training/validation<br>curves.</p>\n<p>Explain what has happened during training. Is it a problem? If yes, describe in detail<br>any potential solutions.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 440 180\" role=\"img\" aria-label=\"Training and validation loss curves\">\n  <line x1=\"40\" y1=\"150\" x2=\"410\" y2=\"150\" stroke=\"#333\"/>\n  <line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke=\"#333\"/>\n  <text x=\"200\" y=\"170\" font-size=\"11\">epoch</text>\n  <text x=\"10\" y=\"95\" font-size=\"11\" transform=\"rotate(-90 10 95)\">loss</text>\n  <path d=\"M52 32 C120 48, 190 78, 250 100 C310 118, 350 128, 392 134\" fill=\"none\" stroke=\"#8b2e2e\" stroke-width=\"2\"/>\n  <path d=\"M52 24 C110 40, 160 62, 210 74 C250 78, 290 70, 330 62 C360 58, 378 56, 396 55\" fill=\"none\" stroke=\"#1f4e79\" stroke-width=\"2\"/>\n  <text x=\"300\" y=\"148\" font-size=\"11\" fill=\"#8b2e2e\">training</text>\n  <text x=\"318\" y=\"48\" font-size=\"11\" fill=\"#1f4e79\">validation</text>\n</svg>\n<p class=\"muted\">Training loss keeps falling while validation loss falls then rises. That is overfitting.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Reading the printed curves: training loss keeps decreasing, while validation loss falls and then rises. That pattern is <strong>overfitting</strong>: the network is memorising training patches and failing to generalise.</p>\n<p>Yes, it is a problem for real detection.</p>\n<p><strong>Detailed fixes:</strong> (1) stronger data augmentation; (2) dropout on dense layers; (3) weight decay (L2); (4) early stopping when validation loss starts rising; (5) fewer dense parameters; (6) collect more labelled images.</p>\n</div>",
          "explainHtml": "<div>\n<p>If homework scores keep rising but exam scores get worse, the student memorised homework. The same idea applies to the network when validation loss rises while training loss falls.</p>\n</div>",
          "keyResult": "overfitting (val rises)"
        },
        {
          "id": "2020-q3b5",
          "label": "Question 3(b.5)",
          "marks": 10,
          "promptHtml": "<p>(b.5) [10 marks] You have implemented the detector as a sliding window classifier, where the<br>CNN classifier is applied separately to each image patch. Describe the disadvantages of<br>this sliding-window approach. For each disadvantage, describe a potential solution to<br>fix the problem.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>1. Speed.</strong> Classifying every patch is expensive. Fix: coarser stride, a cascade or region-proposal method, or a single-shot detector that looks at the whole image once.</p>\n<p><strong>2. Fixed scale.</strong> A 72 × 72 window misses very small or very large apples. Fix: an image pyramid / multi-scale inputs, or multi-scale feature maps.</p>\n<p><strong>3. Duplicate detections.</strong> Neighbouring patches all fire on one apple. Fix: non-maximum suppression (NMS).</p>\n<p><strong>4. Class imbalance.</strong> Most patches are background. Fix: hard-negative mining, class-balanced sampling, or focal loss.</p>\n</div>",
          "explainHtml": "<div>\n<p>Sliding window means cut many tiny squares and ask apple? It is simple but slow, awkward with size changes, and noisy with overlapping hits.</p>\n</div>",
          "keyResult": "slow/scale/NMS/imbalance"
        }
      ]
    }
  },
  {
    "id": "2021-06",
    "title": "Sample paper B · 30 June 2021",
    "dateLabel": "30 June 2021",
    "short": "2021",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>Extracted CS5222 Question 1 and CS5489 Question 3 part (b) only, using the past-paper wording.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2021-q1a",
          "label": "Question 1(a)",
          "marks": 10,
          "promptHtml": "<p>Question 1 (in the area of Computer System Networking and Security)<br>[50 marks]</p><p>Question 1(a) [10 marks]<br>In modern packet-switched networks, including the Internet, the source host segments long,<br>application-layer messages (for example, an image or a music file) into smaller packets and<br>sends the packets into the network. The receiver then reassembles the packets back into the<br>original message. We refer to this process as message segmentation. Figure 1 illustrates the<br>end-to-end transport of a message with and without message segmentation. Consider a<br>message that is 8 ꞏ 106 bits long that is to be sent from source to destination in Figure 1.<br>Suppose each link in the figure is 2 Mbps. Ignore propagation, queuing, and processing<br>delays.</p>\n<p>i. Consider sending the message from source to destination without message<br>segmentation. Keeping in mind that each switch uses store-and-forward packet<br>switching, what is the total time to move the message from source host to destination<br>host? [3 marks]</p>\n<p>ii. Now suppose that the message is segmented into 800 packets, with each packet being<br>10,000 bits long. How long does it take to move the file from source host to<br>destination host when message segmentation is used? [3 marks]</p>\n<p>iii. In addition to reducing delay, discuss one reason for using message segmentation. [2<br>marks]</p>\n<p>iv. Discuss one drawback of message segmentation. [2 marks]</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 600 110\" role=\"img\" aria-label=\"Store-and-forward path with two switches\">\n  <text x=\"10\" y=\"18\" font-size=\"12\">Source, switch, switch, destination: 3 links (H = 3)</text>\n  <rect x=\"20\" y=\"40\" width=\"80\" height=\"40\" fill=\"#e8f0fe\" stroke=\"#1f4e79\"/><text x=\"35\" y=\"65\" font-size=\"12\">Source</text>\n  <rect x=\"160\" y=\"40\" width=\"80\" height=\"40\" fill=\"#dce8f5\" stroke=\"#1f4e79\"/><text x=\"175\" y=\"65\" font-size=\"12\">Switch</text>\n  <rect x=\"300\" y=\"40\" width=\"80\" height=\"40\" fill=\"#dce8f5\" stroke=\"#1f4e79\"/><text x=\"315\" y=\"65\" font-size=\"12\">Switch</text>\n  <rect x=\"440\" y=\"40\" width=\"100\" height=\"40\" fill=\"#e8f0fe\" stroke=\"#1f4e79\"/><text x=\"455\" y=\"65\" font-size=\"12\">Dest</text>\n  <path d=\"M100 60 H160 M240 60 H300 M380 60 H440\" stroke=\"#333\"/>\n</svg>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Setup.</strong> Message length M = 8 · 10^6 bits. Each link rate R = 2 · 10^6 bit/s. Figure 1 has a source, two store-and-forward switches, and a destination, so the hop count is H = 3 links. Ignore propagation, queuing, and processing.</p>\n<p><strong>i. No segmentation [3].</strong> Each hop must fully receive the whole message before forwarding.</p>\n<p>Time per hop = M/R = 8·10^6 / 2·10^6 = 4 s.</p>\n<p>Total time T = H · (M/R) = 3 · 4 = <strong>12 s</strong>.</p>\n<p><strong>ii. With 800 packets of 10,000 bits [3].</strong> Packet transmission time t = L_p/R = 10000 / 2·10^6 = 0.005 s.</p>\n<p>With store-and-forward pipelining, the first packet takes H·t to reach the destination, then one more packet completes every t:</p>\n<p>T = (H + P − 1) · t = (3 + 800 − 1) · 0.005 = 802 · 0.005 = <strong>4.01 s</strong>.</p>\n<p><strong>iii. One other reason for segmentation [2].</strong> Example: if a bit error occurs, only a small packet must be retransmitted, not the whole message. (Fairer sharing behind a large transfer is also acceptable.)</p>\n<p><strong>iv. One drawback [2].</strong> Example: each packet needs a header, so header overhead rises; or reassembly / possible reordering adds complexity.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Store-and-forward</strong> means a switch waits for the whole packet (or whole message) before sending it onward.</p>\n<p>Without splitting, each switch waits for the entire file. With packets, later packets can travel on earlier links while earlier packets are still moving. That overlap is called pipelining.</p>\n</div>",
          "keyResult": "12 s; 4.01 s"
        },
        {
          "id": "2021-q1b",
          "label": "Question 1(b)",
          "marks": 10,
          "promptHtml": "<p>Question 1(b) [10 marks]</p>\n<p>i. One of the key services provided by the domain name system (DNS) is load<br>balancing. Explain in detail how DNS can enable load balancing in web services. [6<br>marks]</p>\n<p>ii. Briefly discuss two other services provided by DNS. [4 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. DNS load balancing [6].</strong> The Domain Name System maps a human name such as www.example.com to one or more IP addresses. For load balancing, an authoritative DNS server can return different A or AAAA answers for the same name over time (round-robin), or choose an answer based on client location or measured load (geo / load-aware DNS). Clients therefore open connections to different replica servers. Short TTL values let operators change the answers quickly when a replica becomes busy or fails. CDN setups often add a CNAME chain that steers users toward a nearby cache.</p>\n<p><strong>ii. Two other DNS services [4].</strong> Any two of: hostname to IP translation; host aliasing with CNAME; mail-server discovery with MX records; reverse lookup from IP toward a name.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>DNS</strong> is the Internet phone book. It can hand out different numbers for the same name so many servers share the work.</p>\n</div>",
          "keyResult": "DNS RR/geo; MX+CNAME"
        },
        {
          "id": "2021-q1c",
          "label": "Question 1(c)",
          "marks": 10,
          "promptHtml": "<p>Question 1(c) [10 marks]</p>\n<p>i. By comparing with TCP, how does UDP allow finer application-level control over<br>when the data is sent? [4 marks]</p>\n<p>ii. State two UDP features that allow it to achieve a lower delay. [2 marks]</p>\n<p>iii. Suppose either the IP address of the source or destination has changed, will the TCP<br>connection between the source and destination break down? Explain why.<br>[4 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. [4]</strong> TCP may buffer application data and send only when its congestion window and flow-control window allow. UDP has no built-in congestion or flow control: when the application writes a datagram, UDP can send it (subject only to the local OS). That gives the application finer control of timing.</p>\n<p><strong>ii. [2]</strong> Two delay-reducing UDP features: (1) no connection handshake before data; (2) no automatic retransmission delay inside UDP (the application may handle loss itself).</p>\n<p><strong>iii. [4]</strong> Yes, the TCP connection breaks. A TCP connection is identified by the 4-tuple (source IP, source port, destination IP, destination port). Changing either IP changes the 4-tuple, so arriving segments no longer match the connection control block.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>UDP</strong> is a thin stamp on a packet. <strong>TCP</strong> is a managed conversation tied to both addresses and both port numbers.</p>\n</div>",
          "keyResult": "UDP immediate send; TCP 4-tuple"
        },
        {
          "id": "2021-q1d",
          "label": "Question 1(d)",
          "marks": 10,
          "promptHtml": "<p>Question 1(d) [10 marks]</p>\n<p>i.    What is the difference between forwarding and routing? [4 marks]</p>\n<p>ii.   Consider a datagram network using 8-bit host addresses. Suppose a router uses<br>longest prefix matching and has the following forwarding table:</p>\n<p>For each of the four interfaces, give the associated range of destination host addresses<br>and the number of addresses in the range. [6 marks]</p>",
          "figureHtml": "<table class=\"sample-figure-table\"><thead><tr><th>Prefix Match</th><th>Interface</th></tr></thead><tbody><tr><td>1</td><td>0</td></tr><tr><td>10</td><td>1</td></tr><tr><td>111</td><td>2</td></tr><tr><td>otherwise</td><td>3</td></tr></tbody></table>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. [4]</strong> Forwarding is the per-packet data-plane action: look up the forwarding table and send the packet out the chosen link. Routing is the control-plane process that computes and installs those table entries.</p>\n<p><strong>ii. [6]</strong> 8-bit addresses 00000000 to 11111111. Longest prefix match wins.</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Prefix Match</th><th>Interface</th></tr></thead><tbody><tr><td>1</td><td>0</td></tr><tr><td>10</td><td>1</td></tr><tr><td>111</td><td>2</td></tr><tr><td>otherwise</td><td>3</td></tr></tbody></table>\n<table class=\"sample-figure-table\"><thead><tr><th>Interface</th><th>Binary range</th><th>Decimal</th><th>Count</th></tr></thead><tbody>\n<tr><td>0</td><td>110xxxxx (matches 1 but not 10 and not 111)</td><td>192–223</td><td>32</td></tr>\n<tr><td>1</td><td>10xxxxxx</td><td>128–191</td><td>64</td></tr>\n<tr><td>2</td><td>111xxxxx</td><td>224–255</td><td>32</td></tr>\n<tr><td>3</td><td>0xxxxxxx</td><td>0–127</td><td>128</td></tr>\n</tbody></table>\n</div>",
          "explainHtml": "<div>\n<p><strong>Longest prefix match</strong> means the most specific rule wins. Prefix 111 is more specific than prefix 1, so addresses starting with 111 go to interface 2, not 0.</p>\n</div>",
          "keyResult": "32/64/32/128"
        },
        {
          "id": "2021-q1e",
          "label": "Question 1(e)",
          "marks": 10,
          "promptHtml": "<p>Question 1(e) [10 marks]<br>Suppose four active nodes - nodes A, B, C, and D - are competing for access to a channel<br>using slotted ALOHA. Assume each node has an infinite number of packets to send. Each<br>node attempts to transmit in each slot with probability p.</p>\n<p>i. What is the efficiency (i.e., the long-run fraction of successful slots) of this four-node<br>system? [3 marks]</p>\n<p>ii. What is the optimal value of the probability p that maximizes the efficiency of this<br>four-node system? Show your derivation. [3 marks]</p>\n<p>iii. If we use pure ALOHA instead of slotted ALOHA, do you expect that the efficiency<br>is higher or lower? Why? [4 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. [3]</strong> Four nodes, each transmits in a slot with probability p. A slot succeeds only if exactly one node transmits.</p>\n<p>E(p) = C(4,1) p (1−p)^{3} = 4p(1−p)^{3}.</p>\n<p><strong>ii. [3]</strong> Maximise E(p). Take derivative:</p>\n<p>dE/dp = 4[(1−p)^{3} − 3p(1−p)^{2}] = 4(1−p)^{2}[(1−p) − 3p] = 4(1−p)^{2}(1−4p).</p>\n<p>Set to zero on (0,1): 1−4p = 0  so  p* = 1/4.</p>\n<p>E(1/4) = 4·(1/4)·(3/4)^{3} = (3/4)^{3} = 27/64 ≈ 0.4219.</p>\n<p><strong>iii. [4]</strong> Pure ALOHA is lower. Frames may start at any time, so the vulnerable period is about two frame times instead of one. In the many-node limit, peak efficiency is about half of slotted ALOHA.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Slotted ALOHA</strong> means devices may start sending only at the beginning of a time slot. Success needs exactly one speaker in that slot.</p>\n</div>",
          "keyResult": "E=4p(1-p)^3; p*=1/4; pure lower"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 Chinese White Dolphin",
      "marks": 50,
      "parts": [
        {
          "id": "2021-q3b1",
          "label": "Question 3(b.1)",
          "marks": 15,
          "promptHtml": "<p>Part (b): (CS5489) Recognizing Chinese White Dolphin (CWD) [50 marks]</p>\n<p>Chinese White Dolphin (CWD) are dolphins that are native in Hong Kong waters. To help<br>with marine conservation, you have been asked to build a system to recognize the identity of<br>a CWD from their dorsal fin. The dorsal fin of each CWD has a unique shape and skin<br>texture, which can be used to identify each individual (similar to human fingerprints). Note<br>that the left and right side skin textures are generally different. Here are two examples of the<br>dorsal fin of two CWD, captured from the left and right sides:</p>\n<p>Your system needs to handle recognizing 50 CWD individuals. You are given a dataset of<br>1000 images, where each CWD individual has 10 images of their dorsal fin taken from left<br>side, and 10 images taken from the right side. Each image is 256x256, and has composition<br>similar to the ones shown above.</p><p>(b.1) [15 marks] Your plan to use a standard convolutional neural network (CNN), which<br>classifies an image (either the left side or right side) as one of the CWD individuals,</p>\n<p>i.e., one of 50 classes. Design the architecture of the CNN and explain your design<br>choices. Include as much information as possible, including the input image size, layer<br>types and connections, activation functions, feature map sizes, receptive field size, and<br>hyperparameters, such as number of hidden nodes, convolution filter sizes, etc.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Input 256 × 256 × 3. Fifty softmax outputs, one per CWD individual. Fin edge shape and skin texture matter; colour images help.</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody><tr><td>Input</td><td>256 × 256 × 3 RGB</td><td>r = 1</td></tr><tr><td>Conv 1</td><td>5 × 5, 16 ch, valid, ReLU  to  252 × 252 × 16</td><td>r = 5</td></tr><tr><td>MaxPool 1</td><td>2 × 2  to  126 × 126 × 16</td><td>r = 6</td></tr><tr><td>Conv 2</td><td>3 × 3, 32 ch, valid, ReLU  to  124 × 124 × 32</td><td>r = 10</td></tr><tr><td>MaxPool 2</td><td>2 × 2  to  62 × 62 × 32</td><td>r = 12</td></tr><tr><td>Conv 3</td><td>3 × 3, 64 ch, same, ReLU  to  62 × 62 × 64</td><td>r = 20</td></tr><tr><td>MaxPool 3</td><td>2 × 2  to  31 × 31 × 64</td><td>r = 24</td></tr><tr><td>Flatten</td><td>61504</td><td>r = 24</td></tr><tr><td>Dense</td><td>265 ReLU, then 32 ReLU</td><td>full</td></tr><tr><td>Output</td><td>50 nodes, softmax (50 dolphin IDs)</td><td>full</td></tr></tbody></table>\n<p><strong>Loss:</strong> categorical cross-entropy L = − Σ_c y_c log(p_c). Predicted class = class with largest probability.</p>\n<p><strong>Design words.</strong> A <em>convolution</em> is a small sliding filter that looks for patterns. <em>ReLU</em> means replace negative numbers by 0. <em>Max pooling</em> keeps the largest value in a small window and shrinks the map. <em>Softmax</em> turns raw scores into shares that add to 1.</p>\n</div>",
          "explainHtml": "<div>\n<p>Each dolphin’s dorsal fin is like a fingerprint. The CNN turns a fin photo into 50 probability shares and picks the largest share as the ID guess.</p>\n</div>",
          "keyResult": "256×256 50-class CNN"
        },
        {
          "id": "2021-q3b2",
          "label": "Question 3(b.2)",
          "marks": 10,
          "promptHtml": "<p>(b.2) [10 marks] To increase the dataset size you decide to use data augmentation. What type<br>of data augmentation will you use? Be specific and explain your reasons. What is the<br>effect of using data augmentation when training the classifier?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Use:</strong> small rotations, scaling, translation, brightness/contrast changes, and mild blur or noise that still keeps fin texture visible.</p>\n<p><strong>Be careful with flips:</strong> left-side and right-side fin textures differ. Prefer not to use horizontal flips if the model must treat left and right as different views of an individual. Do not use vertical flips.</p>\n<p><strong>Effect:</strong> a larger effective training set, better generalisation, and less overfitting on only about 20 images per class.</p>\n</div>",
          "explainHtml": "<div>\n<p>Augmentation creates new training views. For fins, a left/right flip can invent a false identity cue, so flipping is often unsafe here.</p>\n</div>",
          "keyResult": "no H-flip if L/R matter"
        },
        {
          "id": "2021-q3b3",
          "label": "Question 3(b.3)",
          "marks": 10,
          "promptHtml": "<p>(b.3) [10 marks] After training the network, you observe that the network is overfitting the<br>training set. What causes overfitting? How would you address the overfitting problem?<br>Discuss at least 3 methods, and be specific about how and why each method works.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Cause of overfitting:</strong> the network has high capacity compared with only about 20 images per dolphin, so it can memorise training fins instead of learning identity cues that transfer.</p>\n<p><strong>At least three fixes:</strong></p>\n<p>1. Stronger data augmentation to enlarge effective data.</p>\n<p>2. Dropout on dense layers so the net cannot rely on a few memorised co-activations.</p>\n<p>3. Weight decay (L2) to keep weights smaller.</p>\n<p>Also useful: early stopping on validation loss; transfer learning from a pretrained backbone; fewer dense units.</p>\n</div>",
          "explainHtml": "<div>\n<p>Overfitting means great training scores but weak new-photo scores. Too little data per class relative to network size is a common cause.</p>\n</div>",
          "keyResult": "aug/dropout/weight decay/early stop"
        },
        {
          "id": "2021-q3b4",
          "label": "Question 3(b.4)",
          "marks": 15,
          "promptHtml": "<p>(b.4) [15 marks] What is a disadvantage of using your 50-class CNN for CWD<br>identification? How would you address this problem (either by redesigning the CNN or<br>other methods)?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Disadvantage of a fixed 50-class CNN:</strong> it is a closed set. A new dolphin (class 51) requires changing the output layer and usually retraining. Scaling to hundreds of IDs is awkward. Left/right views can also confuse a flat 50-way classifier.</p>\n<p><strong>Fix:</strong> learn an embedding with metric learning (triplet or contrastive loss) and identify by nearest neighbour in a gallery that can add new IDs without a full retrain. A siamese network that compares two fins is another acceptable approach. Optionally train separate left/right models or include side as an input signal.</p>\n</div>",
          "explainHtml": "<div>\n<p>A closed 50-way quiz fails when dolphin 51 appears. Embeddings compare how similar two fins are, so the gallery can grow.</p>\n</div>",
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
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>Extracted CS5222 Question 1 and CS5489 Question 3 part (b) (bottles). Architecture follows Ken’s attached notes.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2022-q1a",
          "label": "Question 1(a)",
          "marks": 6,
          "promptHtml": "<p>Question 1 (in the area of Computer System Networking and Security)<br>[50 marks]</p>\n<p>Note: Submit your answers in a single pdf file. You may answer questions on paper and then<br>insert the pictures/scans into your answer document.</p><p>Question 1(a) [6 marks]</p>\n<p>Suppose a city of one million inhabitants builds a data network. Suppose that each inhabitant,<br>during the busiest hour of the day, is involved in an average of 4 transactions per hour that<br>use this network (such as withdrawing money from a cash machine, buying some item in a<br>store and thus generating an inventory control message, etc.). Suppose that each transaction,<br>on the average, causes 4 packets of 1000 bits each to be sent. How many 64 kbit/sec voice<br>telephone links are required to carry this traffic assuming that each packet travels over an<br>average of 3 links?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>People N = 10^6. Busy-hour transactions per person = 4. Packets per transaction = 4. Bits per packet = 1000. Average links crossed per packet = 3. Voice-link rate = 64 · 10^3 bit/s.</p>\n<p>Total bit-crossings per busy hour:</p>\n<p>10^6 · 4 · 4 · 1000 · 3 = 4.8 · 10^{10} bit·link / hour.</p>\n<p>Per second: 4.8 · 10^{10} / 3600 = 1.333… · 10^7 bit/s.</p>\n<p>Number of 64 kbit/s links = (1.333… · 10^7) / (64 · 10^3) = 208.333… = 625/3.</p>\n<p>As a continuous traffic equivalent the answer is <strong>208.33 links</strong>. If the city must provision whole circuits, round up to <strong>209</strong>.</p>\n</div>",
          "explainHtml": "<div>\n<p>Multiply people, transactions, packets, bits, and average hops to get total work on all links in one hour. Divide by 3600 for a per-second rate, then divide by 64 kb/s to see how many voice-sized pipes that rate needs.</p>\n</div>",
          "keyResult": "208.33 (ceil 209 if whole circuits)"
        },
        {
          "id": "2022-q1b",
          "label": "Question 1(b)",
          "marks": 12,
          "promptHtml": "<p>Question 1(b) [12 marks]</p>\n<p>Suppose within your Web browser you click on a link to obtain a Web page. The IP address<br>for the associated URL is not cached in your local host, so a DNS lookup is necessary to<br>obtain the IP address. Suppose that four DNS servers are visited before your host obtains the<br>IP address. The first DNS server visited is the local DNS server, with an RTT delay of RTT0<br>= 5 msecs. The second, third, and fourth DNS servers contacted have a roundtrip time of<br>RTT1=32, RTT2=11, and RTT3=31 msecs, respectively. Initially, assume that the Web page<br>associated with the link contains exactly 1 object, consisting of a small amount of HTML<br>text. Suppose the RTT between the local host and the Web server containing the object is<br>RTTHTTP = 37 msecs. In the following questions, we assume no transmission delay for HTML<br>requests/responses.</p>\n<p>i. [4 marks] How much time (in msec) elapses from when the client clicks on the link<br>until the client receives the object?</p>\n<p>ii. [4 marks] Now suppose the HTML object references 8 very small objects on the<br>same server and assume that the local DNS server has already cached the web<br>server’s IP address. Neglecting transmission times, how much time (in msec) elapses<br>from when the client clicks on the link until the base object and all 8 additional<br>objects are received from web server at the client, assuming non-persistent HTTP and<br>up to 5 parallel TCP connections?</p>\n<p>iii. [4 marks] Which transport layer protocol is used by DNS? Why?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Transmission delay of the small objects is neglected as stated.</p>\n<p><strong>i. [4]</strong> DNS lookup visits four servers: RTT_0 + RTT_1 + RTT_2 + RTT_3 = 5 + 32 + 11 + 31 = 79 ms.</p>\n<p>Then HTTP for one object on a new TCP connection: about one RTT for the handshake plus one RTT for request/response = 2 · RTT_HTTP = 2 · 37 = 74 ms.</p>\n<p>Total = 79 + 74 = <strong>153 ms</strong>.</p>\n<p><strong>ii. [4]</strong> DNS is already cached. Non-persistent HTTP with up to 5 parallel connections. Base HTML object: 2 · 37 = 74 ms. Then 8 additional objects with at most 5 in parallel need ceil(8/5) = 2 rounds, each 2 · 37 = 74 ms, so 148 ms. Total = 74 + 148 = <strong>222 ms</strong>.</p>\n<p><strong>iii. [4]</strong> DNS primarily uses <strong>UDP</strong>. Queries and answers are short, and UDP avoids connection-setup delay. TCP is used for zone transfers and when a response is truncated.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>RTT</strong> is the time for a small signal to go to a server and back. Non-persistent HTTP usually pays a TCP handshake for each object (or each parallel batch).</p>\n</div>",
          "keyResult": "153 ms; 222 ms; UDP"
        },
        {
          "id": "2022-q1c",
          "label": "Question 1(c)",
          "marks": 10,
          "promptHtml": "<p>Question 1(c) [10 marks]</p>\n<p>We know that TCP creates a reliable data transfer service on top of IP’s unreliable best-effort<br>service. State four reliable data transfer mechanisms that are used by TCP to establish a<br>reliable communication channel. Then briefly explain the functionality of each of these four<br>mechanisms.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Four TCP reliable-transfer mechanisms:</p>\n<p>1. <strong>Checksum</strong>  -  detect bit errors in a segment.</p>\n<p>2. <strong>Sequence numbers</strong>  -  put bytes in order and detect duplicates.</p>\n<p>3. <strong>Acknowledgements (ACKs)</strong>  -  confirm what has been received.</p>\n<p>4. <strong>Retransmission timer</strong>  -  resend data if an ACK does not arrive in time (TimeoutInterval).</p>\n<p>(Connection setup/teardown or flow-control windows can also be mentioned as supporting reliability.)</p>\n</div>",
          "explainHtml": "<div>\n<p>TCP builds a reliable pipe on top of unreliable IP by checking, numbering, acknowledging, and resending.</p>\n</div>",
          "keyResult": "checksum/seq/ACK/timer"
        },
        {
          "id": "2022-q1d",
          "label": "Question 1(d)",
          "marks": 12,
          "promptHtml": "<p>Question 1(d) [12 marks]</p>\n<p>i. [8 marks] Consider a datagram network using 8-bit host addresses. Suppose a router<br>uses longest prefix matching and has the following forwarding table:</p>\n<p>Prefix Match                      Interface<br>00                                0<br>01                                1<br>100                               2<br>Otherwise                         3</p>\n<p>For each of the four interfaces, give the associated range of destination host addresses<br>and the number of addresses in the range by filling in the table below. (Please copy<br>the table to your answer sheet.) Assume that we do not need to reserve any addresses<br>for both the network and broadcast addresses.</p>\n<p>Prefix      Interface Range of destination host addresses Number of addresses</p>\n<p>00          0<br>01          1<br>100         2<br>Otherwise 3</p>\n<p>ii. [4 marks] In software-defined networking (SDN), is it possible to use header fields<br>other than destination IP addresses for the packet forwarding? Please comment<br>briefly.</p>",
          "figureHtml": "<table class=\"sample-figure-table\"><thead><tr><th>Prefix Match</th><th>Interface</th></tr></thead><tbody><tr><td>00</td><td>0</td></tr><tr><td>01</td><td>1</td></tr><tr><td>100</td><td>2</td></tr><tr><td>Otherwise</td><td>3</td></tr></tbody></table>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. [8]</strong> Longest prefix matching on 8-bit addresses.</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Prefix Match</th><th>Interface</th></tr></thead><tbody><tr><td>00</td><td>0</td></tr><tr><td>01</td><td>1</td></tr><tr><td>100</td><td>2</td></tr><tr><td>Otherwise</td><td>3</td></tr></tbody></table>\n<table class=\"sample-figure-table\"><thead><tr><th>Interface</th><th>Binary</th><th>Decimal range</th><th>Count</th></tr></thead><tbody>\n<tr><td>0</td><td>00xxxxxx</td><td>0–63</td><td>64</td></tr>\n<tr><td>1</td><td>01xxxxxx</td><td>64–127</td><td>64</td></tr>\n<tr><td>2</td><td>100xxxxx</td><td>128–159</td><td>32</td></tr>\n<tr><td>3</td><td>everything else (101xxxxx and 11xxxxxx)</td><td>160–255</td><td>96</td></tr>\n</tbody></table>\n<p><strong>ii. [4]</strong> Yes. In SDN / OpenFlow, matches can use many header fields (MAC addresses, IP addresses, transport ports, VLAN tags, and more), not only destination IP.</p>\n</div>",
          "explainHtml": "<div>\n<p>Otherwise means every address not caught by a more specific prefix rule.</p>\n</div>",
          "keyResult": "64+64+32+96"
        },
        {
          "id": "2022-q1e",
          "label": "Question 1(e)",
          "marks": 10,
          "promptHtml": "<p>Question 1(e) [10 marks]</p>\n<p>Consider the network topology in the figure below.</p>\n<p>i. Consider sending an IP datagram from Host E to Host F.</p>\n<p>a) [3 marks] Will Host E ask router R1 to help forward the datagram? Why?</p>\n<p>b) [2 marks] In the Ethernet frame containing the IP datagram, what are the source and<br>destination IP and MAC addresses? (For example, you may use the notation “B's IP<br>address” and “B's MAC address” to specify what is to be put into the frame.)</p>\n<p>ii. Suppose E would like to send an IP datagram to B, and assume that E’s Address<br>Resolution Protocol (ARP) cache does not contain B’s MAC address.</p>\n<p>a) [3 marks] Will E perform an ARP query to find B’s MAC address? Why?</p>\n<p>b) [2 marks] In the Ethernet frame (containing the IP datagram destined to B) that is<br>delivered to router R1, what are the source and destination IP and MAC addresses?</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 680 260\" role=\"img\" aria-label=\"Three subnets interconnected by routers\">\n  <ellipse cx=\"110\" cy=\"80\" rx=\"100\" ry=\"55\" fill=\"#e6f4ef\" stroke=\"#1f4e79\"/>\n  <text x=\"70\" y=\"70\" font-size=\"12\" font-weight=\"700\">Subnet 1</text>\n  <text x=\"75\" y=\"92\" font-size=\"12\">Hosts A, B</text>\n  <ellipse cx=\"335\" cy=\"128\" rx=\"68\" ry=\"120\" fill=\"#e6f4ef\" stroke=\"#1f4e79\"/>\n  <rect x=\"280\" y=\"95\" width=\"110\" height=\"50\" fill=\"#dce8f5\" stroke=\"#1f4e79\" rx=\"6\"/>\n  <text x=\"300\" y=\"125\" font-size=\"13\" font-weight=\"700\">Router R1</text>\n  <text x=\"302\" y=\"30\" font-size=\"12\" font-weight=\"700\">Subnet 2</text>\n  <text x=\"312\" y=\"50\" font-size=\"12\">Host C</text>\n  <text x=\"312\" y=\"230\" font-size=\"12\">Host D</text>\n  <ellipse cx=\"560\" cy=\"120\" rx=\"100\" ry=\"55\" fill=\"#e6f4ef\" stroke=\"#1f4e79\"/>\n  <text x=\"515\" y=\"110\" font-size=\"12\" font-weight=\"700\">Subnet 3</text>\n  <text x=\"520\" y=\"132\" font-size=\"12\">Hosts E, F</text>\n  <line x1=\"210\" y1=\"80\" x2=\"280\" y2=\"115\" stroke=\"#333\"/>\n  <line x1=\"340\" y1=\"58\" x2=\"340\" y2=\"95\" stroke=\"#333\"/>\n  <line x1=\"340\" y1=\"145\" x2=\"340\" y2=\"192\" stroke=\"#333\"/>\n  <line x1=\"390\" y1=\"120\" x2=\"460\" y2=\"120\" stroke=\"#333\"/>\n</svg>\n<p class=\"muted\">Matches the June 2022 figure idea: Subnet 1 has A and B, Subnet 2 has C and D, Subnet 3 has E and F, linked through router R1.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. E to F (same Subnet 3).</strong></p>\n<p>a) <strong>No.</strong> E and F are on the same subnet, so delivery is local through the subnet switch. E does not need R1 to forward.</p>\n<p>b) Source IP = E’s IP, destination IP = F’s IP, source MAC = E’s MAC, destination MAC = F’s MAC.</p>\n<p><strong>ii. E to B (different subnet), ARP cache miss for B.</strong></p>\n<p>a) <strong>No</strong> ARP query for B’s MAC. B is not on E’s subnet. E ARPs for the MAC of its gateway router R1 instead.</p>\n<p>b) Frame delivered to R1: source IP = E’s IP, destination IP = B’s IP, source MAC = E’s MAC, destination MAC = R1’s MAC.</p>\n</div>",
          "explainHtml": "<div>\n<p>Same subnet means talk directly using MAC addresses. Different subnet means give the Ethernet frame to the gateway router; the IP destination stays the remote host.</p>\n</div>",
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
          "label": "Question 3(b.1)",
          "marks": 15,
          "promptHtml": "<p>Part (b): (CS5489) Classifying Glass and Plastic Bottles [50 marks]</p>\n<p>You are working on a machine for sorting glass and plastic bottles. The user will place the<br>bottle through a hole in the machine onto a conveyer belt. The user is supposed to put the<br>bottle with the neck first into the hole (but of course, some users may ignore this instruction).<br>A picture will then be taken of the bottle. Using the picture, the machine will classify whether<br>it is a glass bottle, a plastic bottle, or neither. Then the bottle will be sent to the correct<br>glass/plastic bin, or returned to the user. The picture will be of the bottle on its side, similar to<br>the below figures. The bottles may have labels on them.</p>\n<p>Glass bottle                                       Plastic bottle</p>\n<p>You are in charge of designing the image classifier for the machine. There are 3 classes: glass<br>bottle, plastic bottle, or neither. You are given a dataset of 300 images containing bottles or<br>other objects. The bottle images are all facing with the neck to the left. Each image is<br>256x256, and has composition similar to the ones shown above.</p><p>(b.1) [15 marks] You plan to use a standard convolutional neural network (CNN), which<br>classifies an image as one of the 3 classes. Design the architecture of the CNN and<br>explain your design choices. Include as much information as possible, including the<br>input image size, layer types and connections, activation functions, feature map sizes,<br>receptive field size, and hyperparameters, such as number of hidden nodes, convolution<br>filter sizes, etc.</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Input.</strong> Colour images of size 256 × 256, so the CNN input is 256 × 256 × 3. RGB is useful because colour, reflections, and transparency help separate glass from plastic.</p>\n<p><strong>Architecture table</strong> (matches Ken's sample notes):</p>\n<table class=\"sample-figure-table\">\n<thead><tr><th>Layer</th><th>Description</th><th>Receptive field</th></tr></thead>\n<tbody>\n<tr><td>Input</td><td>256 × 256 × 3 RGB. Output: 256 × 256 × 3</td><td>r = 1</td></tr>\n<tr><td>Conv 1</td><td>5 × 5 kernel, 16 channels, stride 1, valid padding (p = 0), ReLU. Output: 252 × 252 × 16</td><td>r = 5</td></tr>\n<tr><td>MaxPool 1</td><td>2 × 2, stride 2. Output: 126 × 126 × 16</td><td>r = 6</td></tr>\n<tr><td>Conv 2</td><td>3 × 3, 32 channels, stride 1, valid, ReLU. Output: 124 × 124 × 32</td><td>r = 10</td></tr>\n<tr><td>MaxPool 2</td><td>2 × 2, stride 2. Output: 62 × 62 × 32</td><td>r = 12</td></tr>\n<tr><td>Conv 3</td><td>3 × 3, 64 channels, stride 1, same padding (p = 1), ReLU. Output: 62 × 62 × 64</td><td>r = 20</td></tr>\n<tr><td>MaxPool 3</td><td>2 × 2, stride 2. Output: 31 × 31 × 64</td><td>r = 24</td></tr>\n<tr><td>Flatten</td><td>31 × 31 × 64 = 61504</td><td>r = 24</td></tr>\n<tr><td>Dense</td><td>265 hidden nodes, ReLU</td><td>full image</td></tr>\n<tr><td>Dense</td><td>32 hidden nodes, ReLU</td><td>full image</td></tr>\n<tr><td>Output</td><td>3 nodes, softmax: glass, plastic, neither</td><td>full image</td></tr>\n</tbody></table>\n<p>Predicted class = class with largest softmax probability.</p>\n<p><strong>Loss.</strong> Categorical cross-entropy L = − Σ_c y_c log(p_c), summing over the 3 classes.</p>\n<p><strong>Why this design.</strong> Early convolutions learn edges and reflections. Deeper layers learn bottle shape and material cues. ReLU is a simple non-linearity. Max pooling shrinks maps and adds local robustness. Softmax turns scores into shares that add to 1.</p>\n<p>Suggested training: Adam, learning rate 0.001, batch size 16 or 32, stratified train/val/test split.</p>\n</div>",
          "explainHtml": "<div>\n<p>A <strong>CNN</strong> scans the bottle photo with small filters. <strong>ReLU</strong> zeros negative values. <strong>Max pooling</strong> shrinks maps. <strong>Softmax</strong> turns three scores into three shares that add to 1. The architecture table above follows Ken’s written sample answer, including dense layers of 265 and 32 nodes.</p>\n</div>",
          "keyResult": "256×256 3-class; dense 265 then 32"
        },
        {
          "id": "2022-q3b2",
          "label": "Question 3(b.2)",
          "marks": 10,
          "promptHtml": "<p>(b.2) [10 marks] To increase the dataset size you decide to use data augmentation. What type<br>of data augmentation will you use? Be specific and explain your reasons. What is the<br>effect of using data augmentation when training the classifier?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>The dataset has only 300 images, so augmentation during training is important.</p>\n<p><strong>Use:</strong> horizontal flips (users may insert the bottle neck-right even though the instructions say neck-left), small rotations, modest scaling, translations, and colour/brightness jitter that keep glass/plastic cues visible.</p>\n<p><strong>Avoid:</strong> vertical flips (unrealistic on the conveyor) and aggressive crops that remove the bottle.</p>\n<p><strong>Effect:</strong> the model sees more placement and lighting variation, so it usually generalises better and overfits less than training on the raw 300 images alone.</p>\n</div>",
          "explainHtml": "<div>\n<p>Augmentation creates legal new training photos. Here the main real-world mistake is bottle orientation on the conveyor, so horizontal flips are useful.</p>\n</div>",
          "keyResult": "H-flip OK; avoid V-flip"
        },
        {
          "id": "2022-q3b3",
          "label": "Question 3(b.3)",
          "marks": 10,
          "promptHtml": "<p>(b.3) [10 marks] After training the network, you observe the following training/validation<br>curve:</p>\n<p>What is the problem exhibited by the curves? Give the reason why you think this. How<br>would you fix the problem? Describe the solution in detail.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 440 180\" role=\"img\" aria-label=\"Training and validation loss curves\">\n  <line x1=\"40\" y1=\"150\" x2=\"410\" y2=\"150\" stroke=\"#333\"/>\n  <line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke=\"#333\"/>\n  <text x=\"200\" y=\"170\" font-size=\"11\">epoch</text>\n  <text x=\"10\" y=\"95\" font-size=\"11\" transform=\"rotate(-90 10 95)\">loss</text>\n  <path d=\"M52 36 C120 52, 190 78, 250 98 C310 114, 350 124, 392 130\" fill=\"none\" stroke=\"#8b2e2e\" stroke-width=\"2\"/>\n  <path d=\"M52 26 C120 36, 180 50, 240 60 C300 68, 350 72, 396 74\" fill=\"none\" stroke=\"#1f4e79\" stroke-width=\"2\"/>\n  <text x=\"300\" y=\"146\" font-size=\"11\" fill=\"#8b2e2e\">training</text>\n  <text x=\"318\" y=\"66\" font-size=\"11\" fill=\"#1f4e79\">validation</text>\n</svg>\n<p class=\"muted\">Training loss keeps falling while validation loss falls then flattens, and the gap widens. That is overfitting.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>On the printed bottle curves, training loss keeps falling while validation loss falls and then flattens, and the gap between them widens. That is <strong>overfitting</strong>: the network fits training bottles more and more tightly without matching gains on held-out bottles.</p>\n<p><strong>Fixes in detail:</strong> add stronger augmentation; put dropout on the dense layers; add L2 weight decay; stop early when validation stops improving; reduce dense width if needed; collect more labelled images; use a stratified validation split so the curves are trustworthy.</p>\n</div>",
          "explainHtml": "<div>\n<p>When training keeps improving but validation stalls with a growing gap, the model is memorising training details. That is overfitting.</p>\n</div>",
          "keyResult": "overfitting (val flattens, gap widens)"
        },
        {
          "id": "2022-q3b4",
          "label": "Question 3(b.4)",
          "marks": 15,
          "promptHtml": "<p>(b.4) [15 marks] After training the CNN on desktop GPU, the company decides that they<br>will use a less powerful embedded GPU. How do you modify your trained network to<br>reduce its computation and memory requirements?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Goal: cut compute and memory for a weaker embedded GPU while keeping usable accuracy.</p>\n<p><strong>Methods to combine:</strong></p>\n<p>1. Knowledge distillation: train a smaller student network to mimic this network’s outputs.</p>\n<p>2. Pruning: remove low-magnitude weights or filters and fine-tune.</p>\n<p>3. Quantisation: store weights/activations in int8 instead of float32.</p>\n<p>4. Replace large dense layers with global average pooling plus a tiny head.</p>\n<p>5. Use depthwise-separable convolutions or fewer channels/filters.</p>\n<p>6. Lower input resolution if accuracy remains acceptable.</p>\n<p>Each step reduces FLOPs and/or parameter storage so the model fits embedded memory and latency limits.</p>\n</div>",
          "explainHtml": "<div>\n<p>An embedded GPU is a small on-device chip. Shrinking the network means fewer multiply-adds and fewer stored weights, so inference fits the device.</p>\n</div>",
          "keyResult": "distil/prune/quantise/GAP"
        }
      ]
    }
  },
  {
    "id": "2022-11",
    "title": "Sample paper D · 26 November 2022",
    "dateLabel": "26 November 2022",
    "short": "2022-11",
    "introHtml": "<div class=\"sample-warn\"><strong>Important grading rule:</strong> Question 3 has two parts. Part (a) is CS5487 (theory). Part (b) is CS5489 (application). Choose only part (b). If both parts are attempted, only part (a) is graded. Do not write CS5487 answers.</div><p>Extracted CS5222 Question 1 (including the TCP Reno plot) and CS5489 Question 3 part (b) (parked cars), using the past-paper wording.</p>",
    "cs5222": {
      "title": "Question 1 · CS5222",
      "marks": 50,
      "parts": [
        {
          "id": "2022nov-q1a",
          "label": "Question 1(a)",
          "marks": 6,
          "promptHtml": "<p>Question 1 (in the area of Computer System Networking and Security)<br>[50 marks]</p><p>Question 1(a) [6 marks]</p>\n<p>Consider a packet of length L = 1,500 bytes which begins at a source end system and<br>travels over three links to a destination end system. These three links are connected by<br>two packet switches. Suppose that the propagation speed on all three links is<br>2.5*108 m/s, the transmission rates of all three links are 2 Mbps, the packet switch<br>processing delay is 3 msec, the length of the first link is 5,000 km, the length of the<br>second link is 4,000 km, and the length of the last link is 1,000 km. Assuming no<br>queuing delays, what is the total end-to-end delay for the packet (express in the unit of<br>milliseconds)? Please show your steps. (Note that M = 106, k = 103)</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Packet length L = 1500 bytes = 1500 · 8 = 12000 bits. Three links, each rate R = 2 · 10^6 bit/s. Two switches with processing delay 3 ms each. Distances 5000 km, 4000 km, 1000 km. Propagation speed s = 2.5 · 10^8 m/s. No queuing.</p>\n<p><strong>Transmission:</strong> d_trans per link = L/R = 12000 / 2·10^6 = 0.006 s = 6 ms. Three links  so  18 ms.</p>\n<p><strong>Propagation:</strong> total distance = (5000+4000+1000)·10^3 m = 10^7 m. d_prop = 10^7 / 2.5·10^8 = 0.04 s = 40 ms.</p>\n<p><strong>Processing:</strong> 2 · 3 ms = 6 ms.</p>\n<p>Total end-to-end delay = 18 + 40 + 6 = <strong>64 ms</strong>.</p>\n</div>",
          "explainHtml": "<div>\n<p>End-to-end delay here is the sum of three kinds of waiting: time to push bits onto each wire (transmission), time for the signal to travel the metres of cable (propagation), and time each switch spends thinking (processing).</p>\n</div>",
          "keyResult": "64 ms"
        },
        {
          "id": "2022nov-q1b",
          "label": "Question 1(b)",
          "marks": 10,
          "promptHtml": "<p>Question 1(b) [10 marks]<br>Assume you request a webpage with a base HTML file of size 1 kbyte. The base HTML<br>file references five images, which all images have the same size of 50 kbytes. Assume<br>that the download rate is 1 Mbps, and the round-trip time (RTT) is 100 ms. Assume no<br>DNS name query is needed and the impact of the request line and the headers in the<br>HTTP messages is negligible. How long does it take to obtain the whole webpage under<br>the following conditions? (Note that M = 106, k = 103)</p>\n<p>i.    Non-persistent HTTP with no parallel TCP connections. [5 marks]<br>ii.   Persistent HTTP. [5 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Base HTML size = 1 kbyte = 1000 · 8 = 8000 bits. Each image = 50 kbytes = 50000 · 8 = 400000 bits. Rate R = 1 · 10^6 bit/s. RTT = 100 ms. No DNS delay. Headers neglected.</p>\n<p>tx_html = 8000 / 10^6 = 0.008 s = 8 ms.</p>\n<p>tx_img = 400000 / 10^6 = 0.4 s = 400 ms each.</p>\n<p><strong>i. Non-persistent HTTP, no parallel connections [5].</strong> There are 1 + 5 = 6 objects. For each object, non-persistent HTTP pays about 1 RTT to set up TCP and 1 RTT for request/response, then the object transmission.</p>\n<p>Time = 6 · (2 · 100 ms) + 8 ms + 5 · 400 ms = 1200 + 8 + 2000 = <strong>3208 ms</strong>.</p>\n<p><strong>ii. Persistent HTTP [5].</strong> One TCP setup (1 RTT), then each object needs 1 RTT for its GET/response plus its transmission.</p>\n<p>Time = 100 + 6 · 100 + 8 + 5 · 400 = 100 + 600 + 8 + 2000 = <strong>2708 ms</strong>.</p>\n</div>",
          "explainHtml": "<div>\n<p>Non-persistent means a new TCP conversation for every file. Persistent means reuse one conversation. Drawing a timeline of handshake, GET, and transmission before adding avoids missing an RTT.</p>\n</div>",
          "keyResult": "3208 ms; 2708 ms"
        },
        {
          "id": "2022nov-q1c",
          "label": "Question 1(c)",
          "marks": 9,
          "promptHtml": "<p>Question 1(c) [9 marks]</p>\n<p>i.    (Pipelined Protocols.) Consider the Go-Back-N (GBN) protocol with a sender<br>window size of 8. Suppose that the sender has sent packets pkt0, pkt1, ..., pkt7 in<br>the pipeline, and pkt5 is lost during transmission (i.e., pkt6 fails to arrive at the<br>receiver). Assume that the medium does not reorder messages. Please list all the<br>ACKs that the sender will receive for the pipelined 8 packets from the receiver. If<br>the Selective Repeat (SR) protocol is running, what will be your answer again?<br>[4 marks]</p>\n<p>ii.    (TCP Timeout Interval.) Suppose that the three measured SampleRTT values are<br>106 ms, 120 ms, 140 ms. Compute the Estimated RTT after each of these<br>SampleRTT values is obtained, using a value of α = 0.125 and assuming that the</p>\n<p>value of EstimatedRTT was 100 ms just before the first of these three samples<br>were obtained. Compute also the DevRTT after each sample is obtained, assuming<br>a value of β = 0.25 and assuming the value of DevRTT was 5 ms just before the<br>first of these three samples was obtained. Last, compute the TCP TimeoutInterval<br>after each of these samples is obtained. What is the value of TimeoutInterval after<br>the three measured SampleRTT? Please specify the computing process of each<br>step. [5 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. GBN vs SR ACKs [4].</strong> Sender window 8 sends pkt0…pkt7; pkt5 is lost; no reordering.</p>\n<p><strong>Wording note.</strong> The paper says pkt5 is lost, then adds “(i.e., pkt6 fails to arrive at the receiver)”. Those two phrases conflict. If pkt5 is lost and packets are not reordered, pkt6 can still arrive. The lists below follow the main statement that pkt5 is lost, so pkt6 and pkt7 may arrive.</p>\n<p><strong>ACK convention used here.</strong> A Go-Back-N ACK names the last packet received in order. ACK4 means packets 0 through 4 arrived in order. Some course notes instead name the next packet expected. Under that other convention, the same frozen acknowledgement is ACK5, because the receiver is still waiting for pkt5.</p>\n<p><strong>Go-Back-N:</strong> the receiver only advances a cumulative ACK for in-order data. It sends ACK0, ACK1, ACK2, ACK3, ACK4. When pkt5 is missing, later packets are discarded and do not advance the cumulative ACK, so the sender sees duplicate ACK4 values (not ACK6 or ACK7) until retransmission recovers the hole.</p>\n<p><strong>Selective Repeat:</strong> the receiver can acknowledge each correctly received packet selectively: ACK0, ACK1, ACK2, ACK3, ACK4, ACK6, ACK7 (no ACK5).</p>\n<p><strong>ii. TimeoutInterval updates [5].</strong> Formulas:</p>\n<p>EstimatedRTT ← (1−α)·EstimatedRTT + α·SampleRTT, with α = 0.125</p>\n<p>DevRTT ← (1−β)·DevRTT + β·|SampleRTT − EstimatedRTT_before|, with β = 0.25</p>\n<p>TimeoutInterval = EstimatedRTT + 4·DevRTT</p>\n<p>Start: EstimatedRTT = 100 ms, DevRTT = 5 ms.</p>\n<p><em>After SampleRTT = 106 ms:</em></p>\n<p>EstimatedRTT = 0.875·100 + 0.125·106 = 87.5 + 13.25 = 100.75 ms</p>\n<p>|Sample − old Est| = |106 − 100| = 6</p>\n<p>DevRTT = 0.75·5 + 0.25·6 = 3.75 + 1.5 = 5.25 ms</p>\n<p>TimeoutInterval = 100.75 + 4·5.25 = 100.75 + 21 = <strong>121.75 ms</strong></p>\n<p><em>After SampleRTT = 120 ms:</em></p>\n<p>EstimatedRTT = 0.875·100.75 + 0.125·120 = 88.15625 + 15 = 103.15625 ms</p>\n<p>|120 − 100.75| = 19.25</p>\n<p>DevRTT = 0.75·5.25 + 0.25·19.25 = 3.9375 + 4.8125 = 8.75 ms</p>\n<p>TimeoutInterval = 103.15625 + 4·8.75 = 103.15625 + 35 = <strong>138.15625 ms</strong></p>\n<p><em>After SampleRTT = 140 ms:</em></p>\n<p>EstimatedRTT = 0.875·103.15625 + 0.125·140 = 90.26171875 + 17.5 = 107.76171875 ms</p>\n<p>|140 − 103.15625| = 36.84375</p>\n<p>DevRTT = 0.75·8.75 + 0.25·36.84375 = 6.5625 + 9.2109375 = 15.7734375 ms</p>\n<p>TimeoutInterval = 107.76171875 + 4·15.7734375 = 107.76171875 + 63.09375 = <strong>170.85546875 ms ≈ 170.85 ms</strong></p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Go-Back-N</strong> only moves a single cumulative cursor: everything after a hole waits. This sample answer uses the last-in-order ACK convention. Other pages may name the next packet expected. In the first sentence of an exam answer, state which convention you are using. <strong>Selective Repeat</strong> can acknowledge packets on either side of a hole.</p>\n<p><strong>TimeoutInterval</strong> is EstimatedRTT plus four times DevRTT, a safety margin for jitter.</p>\n</div>",
          "keyResult": "GBN dup ACK4 (last in-order packet); SR ACK 0-4,6,7; TO≈170.85 ms"
        },
        {
          "id": "2022nov-q1d",
          "label": "Question 1(d)",
          "marks": 10,
          "promptHtml": "<p>Question 1(d) [10 marks]</p>\n<p>Assuming TCP Reno is the protocol experiencing the behavior shown below, answer<br>the following questions.</p>\n<p>i.   Identify the intervals of time when TCP slow start is operating. [2 marks]<br>ii.  Identify the intervals of time when TCP congestion avoidance (CWND linear<br>increase) is operating. [2 marks]<br>iii. After the 14th transmission round, is segment loss detected by a triple duplicate<br>ACK or by a timeout? What about 16th? [2 marks]<br>iv. What is the value of the ssthresh at the 1st and 15th transmission round,<br>respectively? [2 marks]<br>v. During what transmission round is the 64th segment sent? [2 marks]</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 560 230\" role=\"img\" aria-label=\"TCP Reno congestion window\">\n  <text x=\"80\" y=\"16\" font-size=\"12\">Congestion window (segments) vs transmission round</text>\n  <line x1=\"40\" y1=\"190\" x2=\"520\" y2=\"190\" stroke=\"#333\"/>\n  <line x1=\"40\" y1=\"190\" x2=\"40\" y2=\"20\" stroke=\"#333\"/>\n  <text x=\"200\" y=\"220\" font-size=\"11\">Transmission round</text>\n  <text x=\"8\" y=\"120\" font-size=\"11\" transform=\"rotate(-90 8 120)\">cwnd</text>\n  <polyline fill=\"none\" stroke=\"#1f4e79\" stroke-width=\"2\" points=\"40.0,186.0 58.5,182.0 76.9,174.0 95.4,158.0 113.8,126.0 132.3,62.0 150.8,58.0 169.2,54.0 187.7,50.0 206.2,46.0 224.6,106.0 243.1,102.0 261.5,98.0 280.0,94.0 298.5,130.0 316.9,126.0 335.4,186.0 353.8,182.0 372.3,174.0 390.8,158.0 409.2,154.0 427.7,150.0 446.2,146.0 464.6,142.0 483.1,138.0 501.5,134.0 520.0,130.0\"/>\n  <circle cx=\"40.0\" cy=\"186.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"58.5\" cy=\"182.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"76.9\" cy=\"174.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"95.4\" cy=\"158.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"113.8\" cy=\"126.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"132.3\" cy=\"62.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"150.8\" cy=\"58.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"169.2\" cy=\"54.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"187.7\" cy=\"50.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"206.2\" cy=\"46.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"224.6\" cy=\"106.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"243.1\" cy=\"102.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"261.5\" cy=\"98.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"280.0\" cy=\"94.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"298.5\" cy=\"130.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"316.9\" cy=\"126.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"335.4\" cy=\"186.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"353.8\" cy=\"182.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"372.3\" cy=\"174.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"390.8\" cy=\"158.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"409.2\" cy=\"154.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"427.7\" cy=\"150.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"446.2\" cy=\"146.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"464.6\" cy=\"142.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"483.1\" cy=\"138.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"501.5\" cy=\"134.0\" r=\"2.2\" fill=\"#1f4e79\"/><circle cx=\"520.0\" cy=\"130.0\" r=\"2.2\" fill=\"#1f4e79\"/>\n  <text x=\"70\" y=\"50\" font-size=\"10\">SS to 32</text>\n  <text x=\"230\" y=\"40\" font-size=\"10\">3-dup</text>\n  <text x=\"310\" y=\"175\" font-size=\"10\">timeout to 1</text>\n</svg>\n<p class=\"muted\">Recreated from the November 2022 figure using the readable integer heights (rounds 1 to 27).</p>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Read cwnd (segments) from the figure:</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Round</th><th>cwnd</th><th>Round</th><th>cwnd</th><th>Round</th><th>cwnd</th></tr></thead><tbody>\n<tr><td>1</td><td>1</td><td>10</td><td>36</td><td>19</td><td>4</td></tr>\n<tr><td>2</td><td>2</td><td>11</td><td>21</td><td>20</td><td>8</td></tr>\n<tr><td>3</td><td>4</td><td>12</td><td>22</td><td>21</td><td>9</td></tr>\n<tr><td>4</td><td>8</td><td>13</td><td>23</td><td>22</td><td>10</td></tr>\n<tr><td>5</td><td>16</td><td>14</td><td>24</td><td>23</td><td>11</td></tr>\n<tr><td>6</td><td>32</td><td>15</td><td>15</td><td>24</td><td>12</td></tr>\n<tr><td>7</td><td>33</td><td>16</td><td>16</td><td>25</td><td>13</td></tr>\n<tr><td>8</td><td>34</td><td>17</td><td>1</td><td>26</td><td>14</td></tr>\n<tr><td>9</td><td>35</td><td>18</td><td>2</td><td>27</td><td>15</td></tr>\n</tbody></table>\n<p><strong>i. Slow start [2].</strong> Slow start is the steep doubling phase: <strong>rounds 1 to 6</strong>, and again after the timeout <strong>rounds 17 to 20</strong> (1,2,4,8). Round 6 is the end of the first slow start (cwnd reaches ssthresh = 32). Round 20 is the end of the second slow start (cwnd reaches the new ssthresh = 8).</p>\n<p><strong>ii. Congestion avoidance [2].</strong> Linear +1 growth: <strong>rounds 6 to 10</strong> (32…36), <strong>rounds 11 to 14</strong> (21…24), and <strong>rounds 20 to 27</strong> (8…15). Round 15 is the triple duplicate ACK and fast recovery: cwnd drops from 24 to 15. Round 16 has cwnd 16. Boundary note: round 6 and round 20 sit on the boundary where slow start ends and congestion avoidance begins; round 11 begins CA after the earlier fast-recovery cut.</p>\n<p><strong>iii. Loss detection [2].</strong> After the 14th round, cwnd falls from 24 to 15. That is not a reset to 1. In Reno fast recovery, ssthresh ← cwnd/2 and cwnd is set near that half (here 15 ≈ 24/2 + 3, the classic inflate-by-3 pattern). So loss after round 14 is detected by a <strong>triple duplicate ACK</strong>. After the 16th round, cwnd falls to 1 at round 17, which is a <strong>timeout</strong>.</p>\n<p><strong>iv. ssthresh [2].</strong> At round 1, ssthresh = <strong>32</strong> (slow start ends when cwnd reaches 32 at round 6). At round 15, after the triple-dup event from cwnd 24, ssthresh = 24/2 = <strong>12</strong>.</p>\n<p><strong>v. 64th segment [2].</strong> Segments sent in rounds 1–6: 1+2+4+8+16+32 = 63. The next segment (the 64th) is therefore sent in <strong>round 7</strong>.</p>\n</div>",
          "explainHtml": "<div>\n<p><strong>Slow start</strong> doubles the window each round (1,2,4,8,…). <strong>Congestion avoidance</strong> adds about one segment per round. A <strong>triple duplicate ACK</strong> means some packets still arrive, so Reno cuts the window roughly in half and continues. A <strong>timeout</strong> means the sender heard nothing useful in time, so it restarts from cwnd = 1.</p>\n</div>",
          "keyResult": "SS 1-6 & 17-20; CA 6-10,11-14,20-27; 14:3dup; 16:timeout; ssthresh 32 then 12; 64th in round 7"
        },
        {
          "id": "2022nov-q1e",
          "label": "Question 1(e)",
          "marks": 7,
          "promptHtml": "<p>Question 1(e) [7 marks]</p>\n<p>Please answer the following questions regarding Network Address Translation (NAT)</p>\n<p>i.      Please briefly explain the function of NAT [3 marks]</p>\n<p>ii.       Please name two benefits of NAT [2 marks]</p>\n<p>iii.      Please name two disadvantages of NAT [2 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. Function of NAT [3].</strong> Network Address Translation rewrites private (internal) IP:port pairs to a public IP:port pair, and rewrites replies back, using a translation table so many hosts can share few public addresses.</p>\n<p><strong>ii. Two benefits [2].</strong> Conserves scarce public IPv4 addresses. Hides internal addressing details from the outside (basic obscurity) and eases local renumbering.</p>\n<p><strong>iii. Two disadvantages [2].</strong> Breaks pure end-to-end IP addressing. Makes inbound connections / some peer-to-peer applications harder without extra traversal tricks; some applications need ALGs.</p>\n</div>",
          "explainHtml": "<div>\n<p>NAT is like a shared lobby desk that rewrites apartment numbers to one street address and remembers who is who.</p>\n</div>",
          "keyResult": "translate; conserve IPv4; breaks e2e"
        },
        {
          "id": "2022nov-q1f",
          "label": "Question 1(f)",
          "marks": 8,
          "promptHtml": "<p>Question 1(f) [8 marks]<br>In the data link layer, we have a variety of Medium Access Control (MAC) protocols<br>to regulate access to a broadcast channel that is shared by many stations. For each of<br>the following MAC protocols, provide a brief description (either algorithmic or<br>conceptual) of how it works.<br>i. ALOHA [2 marks]<br>ii. Slotted ALOHA [2 marks]<br>iii. CSMA [2 marks]<br>iv.      CSMA/CD [2 marks]</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>i. ALOHA [2].</strong> A station sends whenever it has a frame. If a collision occurs, it waits a random time and retries.</p>\n<p><strong>ii. Slotted ALOHA [2].</strong> Same idea, but transmissions may start only at slot beginnings, which halves the vulnerable period compared with pure ALOHA.</p>\n<p><strong>iii. CSMA [2].</strong> Carrier Sense Multiple Access: listen first; send only if the channel seems idle. Collisions can still happen because of propagation delay.</p>\n<p><strong>iv. CSMA/CD [2].</strong> CSMA plus Collision Detection: if a collision is detected while sending, abort, send a jam signal, and back off before retrying (classic wired Ethernet behaviour).</p>\n</div>",
          "explainHtml": "<div>\n<p>MAC protocols are the politeness rules for a shared wire or radio channel: who may speak, and what happens after a clash.</p>\n</div>",
          "keyResult": "ALOHA / slotted / CSMA / CSMA/CD"
        }
      ]
    },
    "cs5489": {
      "title": "Question 3(b) · CS5489 Parked cars",
      "marks": 50,
      "parts": [
        {
          "id": "2022nov-q3b1",
          "label": "Question 3(b.1)",
          "marks": 15,
          "promptHtml": "<p>Part (b):   (CS5489) Detecting Parked Cars [50 marks]</p>\n<p>You are working on a system to analyze cars in a parking lot using an overhead images<br>captured from a drone. The overall goal is to detect all the cars in the parking lot in order<br>to estimate the occupancy. You are in charge of designing machine learning algorithm for<br>detecting cars. You are given 200 images, each 256 x 256. All the cars in the dataset are<br>annotated with bounding boxes , and the average box size is 50x50. Here are two example<br>images with some bounding boxes marked:</p>\n<p>The detection task will be implemented as an image classification problem on image<br>patches extracted from the image, i.e., a sliding window classifier. Thus each pixel in the<br>image can be marked as having “car” or “not car” based on whether that pixel is centered<br>in one of the marked bounding boxes.</p><p>(b.1) [15 marks] Your first attempt is to use a standard convolutional neural network (CNN),<br>which classifies an image patch as “car” or “not car”. Design the architecture of the<br>CNN and explain your design choices. Include as much information as possible, in-<br>cluding the input image size, layer types and connections, activation functions, feature<br>map sizes, receptive field size, and hyperparameters (e.g., number of hidden nodes,<br>convolution filter sizes, etc.). Which loss function will you use for training the CNN?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Use a 50 × 50 × 3 RGB patch to match the average bounding box. Sliding-window car detector.</p>\n<table class=\"sample-figure-table\"><thead><tr><th>Layer</th><th>Sizes</th><th>RF</th></tr></thead><tbody><tr><td>Input</td><td>50 × 50 × 3 RGB patch</td><td>r = 1</td></tr><tr><td>Conv 1</td><td>5 × 5, 16 ch, valid, ReLU  to  46 × 46 × 16</td><td>r = 5</td></tr><tr><td>MaxPool 1</td><td>2 × 2 stride 2  to  23 × 23 × 16</td><td>r = 6</td></tr><tr><td>Conv 2</td><td>3 × 3, 32 ch, valid, ReLU  to  21 × 21 × 32</td><td>r = 10</td></tr><tr><td>MaxPool 2</td><td>2 × 2 stride 2  to  10 × 10 × 32</td><td>r = 12</td></tr><tr><td>Conv 3</td><td>3 × 3, 64 ch, same, ReLU  to  10 × 10 × 64</td><td>r = 20</td></tr><tr><td>Flatten</td><td>10 × 10 × 64 = 6400</td><td>r = 20</td></tr><tr><td>Dense</td><td>128 ReLU, then 32 ReLU</td><td>full</td></tr><tr><td>Output</td><td>2 nodes, softmax (car / not car)</td><td>full</td></tr></tbody></table>\n<p><strong>Loss:</strong> binary cross-entropy with a sigmoid output, or 2-class softmax cross-entropy. Predicted class = class with largest probability.</p>\n<p><strong>Design words.</strong> A <em>convolution</em> is a small sliding filter that looks for patterns. <em>ReLU</em> means replace negative numbers by 0. <em>Max pooling</em> keeps the largest value in a small window and shrinks the map. <em>Softmax</em> turns raw scores into shares that add to 1.</p>\n</div>",
          "explainHtml": "<div>\n<p>The detector is really a yes/no photo quiz on small squares. Average car boxes are 50 × 50, so that is the natural patch size.</p>\n</div>",
          "keyResult": "50×50 binary CNN"
        },
        {
          "id": "2022nov-q3b2",
          "label": "Question 3(b.2)",
          "marks": 10,
          "promptHtml": "<p>(b.2) [10 marks] To increase the dataset size you decide to use data augmentation. What<br>type of data augmentation will you use? Be specific and explain your reasons. What<br>is the effect of using data augmentation when training the classifier?</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Use:</strong> rotations through many headings (overhead cars face any direction), horizontal and vertical flips, modest scaling, translations, and brightness/contrast jitter.</p>\n<p><strong>Avoid:</strong> strong warps that destroy car geometry, and crops of positive patches that cut the car in half.</p>\n<p><strong>Effect:</strong> the classifier becomes invariant to orientation and lighting, and overfits less on only 200 drone images.</p>\n</div>",
          "explainHtml": "<div>\n<p>From above, a car can point any way, so rotation and flips are natural legal edits.</p>\n</div>",
          "keyResult": "rotations + flips"
        },
        {
          "id": "2022nov-q3b3",
          "label": "Question 3(b.3)",
          "marks": 10,
          "promptHtml": "<p>(b.3) [10 marks] After training the network for 100 epochs, you observe the following train-<br>ing/validation curve:</p>\n<p>What is the problem exhibited by the curves? Give the reason why you think this.<br>How would you fix the problem? Describe the solution in detail.</p>",
          "figureHtml": "<svg class=\"sample-svg\" viewBox=\"0 0 440 180\" role=\"img\" aria-label=\"Training and validation loss curves\">\n  <line x1=\"40\" y1=\"150\" x2=\"410\" y2=\"150\" stroke=\"#333\"/>\n  <line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" stroke=\"#333\"/>\n  <text x=\"200\" y=\"170\" font-size=\"11\">epoch</text>\n  <text x=\"10\" y=\"95\" font-size=\"11\" transform=\"rotate(-90 10 95)\">loss</text>\n  <path d=\"M52 42 C140 58, 250 82, 392 112\" fill=\"none\" stroke=\"#8b2e2e\" stroke-width=\"2\"/>\n  <path d=\"M52 28 C140 42, 250 62, 392 90\" fill=\"none\" stroke=\"#1f4e79\" stroke-width=\"2\"/>\n  <text x=\"300\" y=\"128\" font-size=\"11\" fill=\"#8b2e2e\">training</text>\n  <text x=\"250\" y=\"48\" font-size=\"11\" fill=\"#1f4e79\">validation</text>\n</svg>\n<p class=\"muted\">Both losses still fall after many epochs. Validation stays above training. This is unfinished training or underfitting, not classic overfitting.</p>",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p>Reading the parked-car curves after 100 epochs: <strong>both</strong> training loss and validation loss are still decreasing, with validation above training. This is <strong>not</strong> classic overfitting (overfitting would show validation rising or clearly diverging while training keeps falling).</p>\n<p><strong>Problem:</strong> training has not finished, or the model is still underfitting. The network has not yet extracted all useful signal from the data.</p>\n<p><strong>Fixes:</strong> keep training for more epochs while watching validation. If both losses stay high, use a larger network (more filters / deeper stack), tune the learning rate (try a modest increase or a schedule), and check that augmentation is not destroying car cues. Also ensure the train/validation split is by image, not by correlated patches from the same photo.</p>\n</div>",
          "explainHtml": "<div>\n<p>If both homework and exam scores are still improving, the student simply needs more study time. That is unfinished learning, not memorisation. Same idea when both loss curves are still falling.</p>\n</div>",
          "keyResult": "underfitting / keep training"
        },
        {
          "id": "2022nov-q3b4",
          "label": "Question 3(b.4)",
          "marks": 15,
          "promptHtml": "<p>(b.4) [15 marks] After successfully implementing the car detector, it is decided that the<br>next version of the system should also output whether the car is correctly parked (i.e.,<br>within the parking lines), and the orientation of the car (in degrees). New annotations<br>for this have been collected on the existing images. How would you modify your CNN<br>to achieve the new goals? Add as much detail as possible. How will you train the new<br>network, i.e., what loss function will be used?</p>\n<p>.........</p>",
          "figureHtml": "",
          "examAnswerHtml": "<div class=\"exam-answer\">\n<p><strong>Architecture change:</strong> keep a shared CNN backbone for the car patch. Add heads:</p>\n<p>1. Car / not-car classification head (as before).</p>\n<p>2. Correctly-parked / not-correctly-parked classification head.</p>\n<p>3. Orientation head: regress angle in degrees with smooth-L1 or MSE, or predict (sin θ, cos θ) to avoid the 0°/360° wrap problem; angle bins are also acceptable.</p>\n<p><strong>Loss:</strong> L = λ_1 L_det + λ_2 L_parked + λ_3 L_angle, with positive weights λ_i chosen so the heads train on a similar scale. Train multitask end-to-end; optionally freeze the backbone briefly while warming up new heads, then fine-tune all weights.</p>\n</div>",
          "explainHtml": "<div>\n<p>One shared body with several heads is multitask learning. Each head has its own loss; weighted addition balances them.</p>\n</div>",
          "keyResult": "multitask heads + angle loss"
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
    "do": "Closed-book part (b) timed. Then open Sample paper C bottles (b.1) to (b.3) and compare.",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-16",
    "dayId": "d16",
    "title": "TCP timeout + GBN/SR",
    "do": "Lesson drills, then Sample paper D Question 1(c).",
    "paperId": "2022-11"
  },
  {
    "dateISO": "2026-12-17",
    "dayId": "d17",
    "title": "CS5489 second full block",
    "do": "Rewrite part (b). Spot-check against Sample paper A apples.",
    "paperId": "2020-08"
  },
  {
    "dateISO": "2026-12-18",
    "dayId": "d18",
    "title": "Reno cwnd reading",
    "do": "Sample paper D Question 1(d) with the cwnd sketch.",
    "paperId": "2022-11"
  },
  {
    "dateISO": "2026-12-19",
    "dayId": "d19",
    "title": "Prefix, NAT, ARP",
    "do": "Sample paper C 1(d) to 1(e) and Sample paper B 1(d).",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-20",
    "dayId": "d20",
    "title": "CS5489 maintenance",
    "do": "Sample paper B CWD (b.1) to (b.4) twists.",
    "paperId": "2021-06"
  },
  {
    "dateISO": "2026-12-21",
    "dayId": "d21",
    "title": "ALOHA + e2e + cache",
    "do": "Sample paper B 1(e) and Sample paper A 1(e).",
    "paperId": "2020-08"
  },
  {
    "dateISO": "2026-12-22",
    "dayId": "d22",
    "title": "Segmentation + HTTP bootcamp",
    "do": "Sample paper B 1(a) and Sample paper C 1(b).",
    "paperId": "2021-06"
  },
  {
    "dateISO": "2026-12-23",
    "dayId": "d23",
    "title": "CS5489 mini-mock",
    "do": "Timed Sample paper C full 3(b) then mark with reveals.",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-24",
    "dayId": "d24",
    "title": "CS5222 sample set",
    "do": "Timed Sample paper D full Question 1.",
    "paperId": "2022-11"
  },
  {
    "dateISO": "2026-12-25",
    "dayId": "d25",
    "title": "Weak-topic repair",
    "do": "Re-drill only failed subquestions across A to D.",
    "paperId": null
  },
  {
    "dateISO": "2026-12-26",
    "dayId": "d26",
    "title": "Dual practice",
    "do": "One 5489 block from A/B + one 5222 set from C.",
    "paperId": "2020-08"
  },
  {
    "dateISO": "2026-12-27",
    "dayId": "d27",
    "title": "Formula cards",
    "do": "One-page 5222 card + 5489 table card from sample answers.",
    "paperId": null
  },
  {
    "dateISO": "2026-12-28",
    "dayId": "d28",
    "title": "Timed dual mock",
    "do": "Pick two sample sections (5222+5489), 50 min each, closed book.",
    "paperId": "2022-06"
  },
  {
    "dateISO": "2026-12-29",
    "dayId": "d29",
    "title": "Calm review",
    "do": "Light rewrite only. Sleep early.",
    "paperId": null
  },
  {
    "dateISO": "2026-12-30",
    "dayId": "d30",
    "title": "Exam day",
    "do": "Morning glance at scaffolds. Exam 14:00-16:00 HKT at LT-5. Attempt Q1 CS5222 and Q3(b) CS5489.",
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
