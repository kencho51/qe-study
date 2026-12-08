/**
 * Absolute-beginner primer for CS5222 networks.
 * Plain words first. Jargon name second. Tiny numeric examples.
 * Original analogue numbers only (not from Sem A notes, manuals, or past papers).
 */

export const cs5222Primer = {
  id: 'cs5222-primer',
  title: 'CS5222 words you will need (start here)',
  blurb:
    'Read these cards in order before the calculation lessons. Each card explains one idea in everyday language, then gives the exam word and a tiny number example you can copy into an answer book.',
  cards: [
    {
      id: 'packet',
      title: '1. What a packet is',
      plain:
        'A message is cut into small chunks so the network can move them hop by hop. Each chunk carries a little address label (a header) plus the useful data (the payload). Think of labelled envelopes going through a post office chain.',
      examWord: 'packet / datagram / frame (name depends on the layer)',
      example:
        'You want to send 12,000 bits.\nEach packet carries 3,000 bits of data.\nNumber of packets = 12,000 / 3,000 = 4 packets.\n(If headers add 40 bits each, total bits on the wire = 4 × (3,000 + 40) = 12,160 bits.)',
    },
    {
      id: 'bandwidth',
      title: '2. Bandwidth (link rate) vs delay',
      plain:
        'Bandwidth is how many bits the wire can push per second (like a pipe width). Delay is how long something takes. A fat pipe can still be slow if the destination is far away, because the signal needs travel time.',
      examWord: 'bandwidth R (bits/s); delay (seconds)',
      example:
        'Link rate R = 2,000,000 bits/s (2 Mbps).\nPacket length L = 4,000 bits.\nTime to push the packet onto the wire = L/R = 4,000 / 2,000,000 = 0.002 s = 2 ms.\nThat push time is called transmission delay.',
    },
    {
      id: 'four-delays',
      title: '3. Four delay pieces on one hop',
      plain:
        'On one hop a packet can wait four kinds of time: (1) a tiny look-at-header time, (2) waiting in a queue behind other packets, (3) the time to push bits onto the wire, (4) the time for the signal to travel the distance.',
      examWord: 'processing, queuing, transmission (L/R), propagation (d/s)',
      example:
        'L = 8,000 bits, R = 1,000,000 bps → transmission = 8 ms.\nDistance d = 400 km = 4×10^5 m, speed s = 2×10^8 m/s → propagation = 2 ms.\nIf processing = 1 ms and queue = 5 ms,\nnodal delay ≈ 1 + 5 + 8 + 2 = 16 ms.',
    },
    {
      id: 'store-forward',
      title: '4. Store-and-forward',
      plain:
        'A router usually receives the whole packet, stores it, then starts sending it on the next link. It does not forward the first bits while later bits are still arriving (unless a special cut-through mode is used).',
      examWord: 'store-and-forward',
      example:
        'One switch between sender and receiver. Packet L bits. Link rates R1 then R2.\nTime = L/R1 (arrive at switch) + L/R2 (leave toward receiver).\nWith equal rates R and N links: first packet needs about N × (L/R).',
    },
    {
      id: 'circuit-packet',
      title: '5. Circuit switching vs packet switching',
      plain:
        'Circuit switching reserves a private slice of the link for your call, even when you are quiet. Packet switching lets many users share the link; you only use capacity when you actually send. Sharing helps when users are bursty, but queues can form.',
      examWord: 'circuit switching; packet switching; statistical multiplexing',
      example:
        'Link 6 Mbps. Each active user needs 1.5 Mbps.\nCircuit: max users = 6 / 1.5 = 4 (each reserved).\nPacket: if each user is active only 20% of the time, expected load from 10 users = 10 × 0.2 × 1.5 = 3 Mbps < 6 Mbps, so more users can share.',
    },
    {
      id: 'rtt',
      title: '6. RTT: round-trip time',
      plain:
        'RTT is the time for a tiny signal to go to the other end and come back. Many exam timing answers are counted in units of RTT.',
      examWord: 'RTT (round-trip time)',
      example:
        'One-way delay ≈ 40 ms → RTT ≈ 80 ms.\nClient can put the first data on the wire after about 1 RTT in a normal TCP handshake (after SYN-ACK returns).\nServer often receives that first data after about 1.5 RTT.',
    },
    {
      id: 'tcp-udp',
      title: '7. UDP vs TCP in one sentence each',
      plain:
        'UDP is a lightweight mail service: send a datagram, no built-in guarantee it arrived. TCP is a careful courier: sequence numbers, acknowledgments, retransmissions, and a congestion window so it slows down when the network is busy.',
      examWord: 'UDP; TCP; ACK; sequence number; cwnd',
      example:
        'DNS queries often use UDP (one short question/answer).\nA file download uses TCP so missing pieces are resent and order is restored.',
    },
    {
      id: 'cwnd-plain',
      title: '8. Congestion window (cwnd) growth',
      plain:
        'cwnd is how many unacknowledged bytes TCP is willing to have in flight. Slow start roughly doubles cwnd each RTT. Congestion avoidance adds about one MSS each RTT. After loss, TCP cuts the window.',
      examWord: 'cwnd; ssthresh; slow start; congestion avoidance',
      example:
        'MSS = 1 KB, start cwnd = 1, ssthresh = 8.\nRTT0: 1 → RTT1: 2 → RTT2: 4 → RTT3: 8 (still slow start).\nRTT4: 9 (now +1 each RTT in congestion avoidance).',
    },
    {
      id: 'ip-subnet',
      title: '9. IP address and subnet mask',
      plain:
        'An IPv4 address is 32 bits, often written as four decimals. A prefix length like /26 means the first 26 bits name the network; the remaining bits name hosts inside it. Two addresses are reserved in a subnet: the network address and the broadcast address.',
      examWord: 'prefix length /ℓ; usable hosts = 2^(host bits) − 2',
      example:
        'Network 10.8.4.0/26.\nHost bits = 32 − 26 = 6.\nBlock size = 2^6 = 64 addresses.\nUsable hosts = 64 − 2 = 62.\nSubnets in this example start at .0, .64, .128, .192.',
    },
    {
      id: 'longest-prefix',
      title: '10. Longest prefix match',
      plain:
        'A router may have several table rows that match a destination. It chooses the match with the longest (most specific) prefix. The default route /0 matches everything but loses to any longer match.',
      examWord: 'longest prefix match; forwarding table',
      example:
        'Dest 203.0.113.200.\nTable has 203.0.113.0/24 → link A and 203.0.113.192/26 → link B.\nBoth match, but /26 is longer, so use link B.',
    },
    {
      id: 'nat-plain',
      title: '11. NAT in plain words',
      plain:
        'Many home devices share one public IP. The NAT box rewrites the private source address and port to a public address and port, and remembers the mapping so replies can find the right device.',
      examWord: 'NAT; translation table',
      example:
        'Inside: 192.168.10.7:4500 → Outside becomes 198.51.100.9:61000.\nReply to 198.51.100.9:61000 is mapped back to 192.168.10.7:4500.',
    },
    {
      id: 'routing-plain',
      title: '12. Link-state vs distance-vector (exam hint topic)',
      plain:
        'Link-state: every router learns the whole map, then runs Dijkstra (shortest-path) locally. Distance-vector: each router only tells neighbours “my best cost to each destination,” and they iteratively improve using Bellman-Ford.',
      examWord: 'Dijkstra (OSPF-style); distance vector / Bellman-Ford (RIP-style)',
      example:
        'Dijkstra step idea: keep a set of finished nodes; always add the unfinished node with the smallest known cost; then relax its neighbours.\nDistance vector update: Dx(y) = min over neighbours v of [ cost(x,v) + Dv(y) ].',
    },
    {
      id: 'mac-plain',
      title: '13. Sharing a cable or radio (MAC)',
      plain:
        'When many hosts share one medium, they need rules so they do not talk over each other too often. ALOHA sends and hopes. Slotted ALOHA aligns to time slots. CSMA listens first. CSMA/CD also detects collisions on wired Ethernet.',
      examWord: 'MAC; ALOHA; slotted ALOHA; CSMA/CD',
      example:
        'Slotted ALOHA with N stations each transmitting with probability p in a slot:\nP(success for one station) = p(1−p)^{N−1}.\nEfficiency peaks near 1/e ≈ 0.37 when Np ≈ 1.',
    },
    {
      id: 'gbn-sr',
      title: '14. Go-Back-N vs Selective Repeat',
      plain:
        'Both send several packets before needing an ACK (a window). Go-Back-N: after a loss, the sender resends that packet and everything after it; the receiver keeps only the next in-order packet. Selective Repeat: sender resends only the missing ones; receiver can buffer out-of-order packets.',
      examWord: 'GBN; SR; send window',
      example:
        'Window N=4. Packets 0,1,2,3 sent. Packet 2 lost.\nGBN: timeout → resend 2,3 (and later ones still in window).\nSR: timeout → resend only 2; 3 may already be buffered at the receiver.',
    },
    {
      id: 'units',
      title: '15. Units checklist (saves marks)',
      plain:
        'Most calculation mistakes are unit mistakes. Convert everything to bits and seconds before multiplying. Cable signal speed is often 2×10^8 m/s in exam problems, not the vacuum speed of light.',
      examWord: 'bits vs bytes; Mbps; ms; µs',
      example:
        '1 byte = 8 bits.\n1 Mbps = 10^6 bits/s (usual networking decimal).\n250 ms = 0.25 s.\nAlways write the formula, then substitute numbers, then box the answer with units.',
    },
  ],
};
