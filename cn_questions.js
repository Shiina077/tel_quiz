const CN_CHAPTERS = [
  { id: 1, title: "Part 1: Final 2022-2 (IT3080E)", count: 45 },
  { id: 2, title: "Part 2: MOOC IT3080 (2022-1)", count: 31 },
  { id: 3, title: "Part 3: Midterm Key B (IT)", count: 35 },
  { id: 4, title: "Part 4: IT3080E (21/6/2022)", count: 20 },
  { id: 5, title: "Part 5: Final Kíp 3.1 (2022-1)", count: 40 }
];

const CN_QUESTIONS = [
  // ================= PART 1: FINAL 2022-2 SESSION #2 (IT3080E) =================
  {
    ch: 1, n: 1, type: "multi",
    q: "Which statements are TRUE about the traceroute utility?",
    opts: [
      "It measures propagation latency (RTT) to each hop along the path.",
      "It displays the intermediate nodes (routers) between source and destination.",
      "It relies on TCP three-way handshakes to discover routers.",
      "It automatically stops after 3 seconds regardless of hop count.",
      "It can only display domain names, never IP addresses."
    ],
    ans: [0, 1],
    exp: "Traceroute sends packets with incrementing TTL values to discover intermediate routers and measure round-trip latency to each hop."
  },
  {
    ch: 1, n: 2, type: "single",
    q: "What information does a Top-Level Domain (TLD) DNS server primarily manage?",
    opts: [
      "The IP addresses of all end-user hosts on the Internet.",
      "Information about Authoritative DNS servers for domains under that TLD.",
      "Local LAN ARP mappings between IP and MAC addresses.",
      "Routing tables for inter-domain BGP peering."
    ],
    ans: [1],
    exp: "TLD servers (e.g., .com, .org, .vn) know which Authoritative DNS servers hold records for specific domains."
  },
  {
    ch: 1, n: 3, type: "multi",
    q: "Which statements are TRUE about network topologies?",
    opts: [
      "In a point-to-point (P2P) link, the link connects exactly 2 nodes.",
      "In a point-to-multipoint link, all connected nodes share a common medium.",
      "In a point-to-point link, every frame must be broadcast to all nodes in the network.",
      "A star topology requires no central connecting device."
    ],
    ans: [0, 1],
    exp: "Point-to-point links connect a dedicated pair of nodes; point-to-multipoint links share a common transmission medium."
  },
  {
    ch: 1, n: 4, type: "single", flag: "corrected",
    q: "In sliding-window flow control, what is the primary constraint enforced by the protocol?",
    opts: [
      "Always allow the sender to transmit up to the receiver's total buffer size.",
      "Do not allow the transmitter to send more data than the free space of the receiver buffer.",
      "Force the sender to wait for an ACK after every single byte.",
      "Set the sender window strictly equal to the network MTU."
    ],
    ans: [1],
    exp: "Corrected vs PDF (which listed total buffer size): flow control ensures the sender never exceeds the receiver's AVAILABLE (free) buffer space (advertised window, rwnd) to prevent overflow."
  },
  {
    ch: 1, n: 5, type: "multi",
    q: "Which items can belong to a packet's protocol header in the OSI model?",
    opts: [
      "Control information from the current layer (e.g., sequence number).",
      "Size/length of the packet.",
      "Addressing/header fields used by the layer protocol.",
      "The entire unmodified payload of the upper-layer packet."
    ],
    ans: [0, 1, 2],
    exp: "A header holds control metadata (sequence numbers, addresses, packet size, flags). The upper-layer packet is encapsulated as the payload, not part of the header."
  },
  {
    ch: 1, n: 6, type: "multi",
    q: "Which ARQ protocols require packet (sequence) numbering?",
    opts: [
      "Selective Repeat (Selective Reject)",
      "Go-Back-N",
      "Simple unacknowledged flooding",
      "Circuit switching"
    ],
    ans: [0, 1],
    exp: "Both Go-Back-N and Selective Repeat pipeline multiple in-flight packets and therefore need sequence numbers to track ordering and acknowledgments."
  },
  {
    ch: 1, n: 7, type: "multi",
    q: "Which functions belong to a Layer-2 Switch (rather than a Router)?",
    opts: [
      "Forwards frames between nodes in the same local network (LAN).",
      "Maintains a self-learning table mapping MAC addresses to ports.",
      "Inspects MAC addresses in Ethernet headers to make forwarding decisions.",
      "Determines optimal paths between different IP networks using routing tables."
    ],
    ans: [0, 1, 2],
    exp: "Switches operate at Layer 2 using MAC addresses and self-learning tables inside a LAN. Routers operate at Layer 3 using IP addresses and routing tables."
  },
  {
    ch: 1, n: 8, type: "multi",
    q: "Which statements describe characteristics of Peer-to-Peer (P2P) architecture?",
    opts: [
      "There is no central management server.",
      "It scales easily as new peers contribute resources.",
      "All peers must remain permanently online at all times.",
      "Only dedicated data-center servers can upload files."
    ],
    ans: [0, 1],
    exp: "P2P systems are self-scaling and decentralized (no central management); peers act as both clients and servers and may join/leave dynamically."
  },
  {
    ch: 1, n: 9, type: "single", flag: "corrected",
    q: "Using Stop-and-Wait ARQ, send a 10,000-byte file in 1,000-byte packets (header = 0 B) over a 1 Mbps link with RTT = 100 ms. What is the total transmission time (no errors)?",
    opts: [
      "1000 ms",
      "1010 ms",
      "1080 ms",
      "1100 ms"
    ],
    ans: [2],
    exp: "Corrected vs PDF (1010 ms): 10 packets. Each packet takes $\\displaystyle T_{\\text{tx}} = \\frac{1000 \\times 8}{10^6} = 8\\text{ ms}$, plus $\\text{RTT} = 100\\text{ ms}$ → $10 \\times (100 + 8) = 1080\\text{ ms}$."
  },
  {
    ch: 1, n: 10, type: "single",
    q: "For a fixed pulse (symbol) rate, which line encoding schemes achieve a higher data bit rate than Manchester encoding?",
    opts: [
      "NRZ-L and Bipolar AMI",
      "Differential Manchester only",
      "Manchester encoding has the highest bit rate per pulse",
      "None of the mentioned schemes"
    ],
    ans: [0],
    exp: "Manchester requires up to 2 signal transitions per bit (0.5 bit/pulse), whereas NRZ-L and Bipolar AMI carry 1 bit per pulse — double the bit rate for the same pulse rate."
  },
  {
    ch: 1, n: 11, type: "multi",
    q: "Which of the following are Transport Layer protocols?",
    opts: ["TCP", "UDP", "IP", "ARP", "ICMP"],
    ans: [0, 1],
    exp: "TCP and UDP operate at the Transport Layer. IP, ARP, and ICMP operate at Network / Link-Network boundary."
  },
  {
    ch: 1, n: 12, type: "multi",
    q: "When does a DHCP server send a DHCP ACK message?",
    opts: [
      "When a client registers (requests) an IP address after receiving a DHCP Offer.",
      "When a client extends (renews) the lease of its already assigned IP address.",
      "When a client first boots up with no IP address and broadcasts a search.",
      "When a router encounters TTL = 0."
    ],
    ans: [0, 1],
    exp: "DHCP ACK confirms the lease both after the client sends DHCP Request following an Offer, and upon lease renewal."
  },
  {
    ch: 1, n: 13, type: "single",
    q: "Ignoring packet loss and overhead, how does the maximum throughput of a sliding-window protocol with window size N compare to Stop-and-Wait?",
    opts: [
      "About N times higher",
      "About $1/N$ times as high",
      "About $N^2$ times higher",
      "Identical"
    ],
    ans: [0],
    exp: "Pipelining N unacknowledged frames per RTT increases utilization and throughput up to N times Stop-and-Wait (capped at 100% link utilization)."
  },
  {
    ch: 1, n: 14, type: "single",
    q: "In what order are protocol layers traversed when a packet passes through an intermediate node (switch or router)?",
    opts: [
      "Application → Physical → Application",
      "Physical → Upper layer (Data Link / Network) → Physical",
      "Transport → Network → Physical",
      "Physical → Application → Physical"
    ],
    ans: [1],
    exp: "Intermediate devices decapsulate only up to their operating layer (Layer 2 for switch, Layer 3 for router) and re-encapsulate back down to the Physical layer."
  },
  {
    ch: 1, n: 15, type: "multi",
    q: "Which statements are TRUE about BGP (Border Gateway Protocol)?",
    opts: [
      "It prioritizes routing policy over raw performance metrics.",
      "It is a path-vector routing protocol.",
      "It is used strictly inside a single Autonomous System (AS).",
      "It replaces ARP on Ethernet LANs."
    ],
    ans: [0, 1],
    exp: "BGP is the Internet's inter-AS path-vector protocol; ASes choose routes based on business/security policies rather than shortest hop count alone."
  },
  {
    ch: 1, n: 16, type: "single",
    q: "Which multiple-access protocol allows nodes to listen to the channel before transmitting to reduce collisions?",
    opts: ["ALOHA", "CSMA", "FDMA", "Token Bus"],
    ans: [1],
    exp: "CSMA (Carrier Sense Multiple Access) listens before sending. ALOHA sends immediately even if busy; Token Bus is sequential taking-turns; FDMA partitions frequencies."
  },
  {
    ch: 1, n: 17, type: "single",
    q: "What is the main purpose of the TTL (Time-To-Live) field in the IPv4 header?",
    opts: [
      "To encrypt the packet payload.",
      "To avoid infinite looping of packets in an IP network.",
      "To guarantee in-order packet delivery.",
      "To measure link bandwidth in Mbps."
    ],
    ans: [1],
    exp: "Each router decrements TTL by 1; when it reaches 0, the router drops the packet and returns ICMP Time Exceeded, preventing endless routing loops."
  },
  {
    ch: 1, n: 18, type: "single",
    q: "When a packet's destination IP matches multiple rows in a router's forwarding table, which row is chosen?",
    opts: [
      "The first row in the table.",
      "The row with the smallest subnet mask.",
      "The row with the largest subnet mask (longest prefix match).",
      "The row with the lowest next-hop IP address."
    ],
    ans: [2],
    exp: "Routers always apply Longest Prefix Match — choosing the most specific route (largest subnet mask / prefix length)."
  },
  {
    ch: 1, n: 19, type: "multi",
    q: "A switch receives a frame with source MAC 12-12-12-ab-ab-ab and destination MAC 11-11-11-dd-dd-dd (which is NOT in its MAC table). What actions does the switch take?",
    opts: [
      "Broadcast (flood) the frame out all ports except the incoming port.",
      "Add the source MAC 12-12-12-ab-ab-ab (with its incoming port) to the MAC table.",
      "Drop the frame immediately.",
      "Send the frame to the default gateway router only."
    ],
    ans: [0, 1],
    exp: "On an unknown unicast destination, a self-learning switch learns the source MAC→port mapping and floods the frame out all other ports."
  },
  {
    ch: 1, n: 20, type: "multi", flag: "corrected",
    q: "Which statements are FALSE about TCP congestion control?",
    opts: [
      "ssthresh changes automatically with link bandwidth and is updated periodically.",
      "On receiving 3 duplicate ACKs, cwnd is always reset to 1 MSS.",
      "After 3 duplicate ACKs, TCP immediately moves back to Slow Start.",
      "During Slow Start, cwnd increases exponentially each RTT."
    ],
    ans: [0, 1, 2],
    exp: "Corrected vs PDF: ssthresh is updated on congestion events (not periodically from BW); 3 duplicate ACKs trigger Fast Recovery where cwnd is halved (not reset to 1 MSS, and it does NOT return to Slow Start — only a timeout resets cwnd to 1 MSS and enters Slow Start)."
  },
  {
    ch: 1, n: 21, type: "multi", flag: "corrected",
    q: "Why do real-time video streaming applications commonly prefer UDP over TCP?",
    opts: [
      "UDP has a smaller header and lower overhead (better efficiency).",
      "Video streaming can tolerate minor packet loss and does not need 100% reliability.",
      "UDP provides a larger physical bandwidth on the same transmission line.",
      "UDP guarantees zero packet loss."
    ],
    ans: [0, 1],
    exp: "Corrected vs PDF: UDP cannot increase physical link bandwidth! It is preferred because its 8-byte header has lower overhead and avoids TCP retransmission delays for loss-tolerant streaming."
  },
  {
    ch: 1, n: 22, type: "single", flag: "corrected",
    q: "Which order lists error-detection methods in DECREASING order of detection capability?",
    opts: [
      "Parity, Checksum 8-bit, CRC-12",
      "Checksum 8-bit, Parity, CRC-12",
      "CRC-12, Checksum 8-bit, Parity",
      "CRC-12, Parity, Checksum 8-bit"
    ],
    ans: [2],
    exp: "Corrected vs PDF: CRC-12 is strongest (catches burst errors up to 12 bits), followed by 8-bit checksum, followed by single-bit parity (weakest)."
  },
  {
    ch: 1, n: 23, type: "multi", flag: "corrected",
    q: "In Go-Back-N with window size 5, the sender sends pk0–pk4 and pk2 is corrupted/lost. Which statements are FALSE?",
    opts: [
      "The receiver sends ack0, ack1, ack3, ack4.",
      "The sender retransmits only pk2.",
      "The receiver discards out-of-order packets pk3 and pk4.",
      "The sender retransmits pk2, pk3, and pk4."
    ],
    ans: [0, 1],
    exp: "Corrected vs PDF: GBN uses cumulative ACKs and discards out-of-order packets (so receiver does NOT send ack3, ack4), and the sender must go back and retransmit pk2, pk3, and pk4 (NOT only pk2)."
  },
  {
    ch: 1, n: 24, type: "multi",
    q: "Which statements are TRUE about HTTP cookies?",
    opts: [
      "They help maintain state on top of the stateless HTTP protocol.",
      "They are commonly used for authentication, sessions, and e-commerce carts.",
      "They are stored exclusively inside the web server's ROM and never on the client browser.",
      "They replace TCP as the transport protocol for HTTPS."
    ],
    ans: [0, 1],
    exp: "Cookies solve HTTP statelessness for sessions/auth/shopping carts and are stored in the user's browser."
  },
  {
    ch: 1, n: 25, type: "single",
    q: "A line code waveform uses +V, 0, and -V levels where bit 0 is represented by 0V and successive 1-bits alternate between +V and -V. What encoding is this?",
    opts: ["NRZ-L", "Manchester", "Bipolar AMI", "Differential Manchester"],
    ans: [2],
    exp: "Bipolar AMI (Alternate Mark Inversion) encodes 0 as zero voltage and alternates 1s between +V and -V to eliminate DC component."
  },
  {
    ch: 1, n: 26, type: "multi",
    q: "Which statements are TRUE about Application Layer network applications?",
    opts: [
      "They communicate through sockets.",
      "They run only on end-systems (hosts), not on core routers.",
      "They must run on every intermediate switch along the path.",
      "They directly manipulate physical-layer voltages."
    ],
    ans: [0, 1],
    exp: "Network applications reside on end-systems and exchange messages via OS-provided sockets."
  },
  {
    ch: 1, n: 27, type: "multi",
    q: "Which characteristics belong to Packet Switching (rather than Circuit Switching)?",
    opts: [
      "Messages are divided into smaller packets before transmission.",
      "Packets are temporarily stored and forwarded inside switches/routers.",
      "Packets may follow different links to reach the destination.",
      "Dedicated links are always reserved for the entire session."
    ],
    ans: [0, 1, 2],
    exp: "Packet switching splits data into packets, uses store-and-forward, and can route packets dynamically over different paths. Circuit switching reserves the same dedicated path."
  },
  {
    ch: 1, n: 28, type: "multi", flag: "corrected",
    q: "Which statements are TRUE about NAT Overloading (PAT / Port Address Translation)?",
    opts: [
      "Private IP addresses are dynamically translated to a public IP.",
      "Each local application flow is mapped to a distinct port on the shared public IP.",
      "Each private IP is always converted to its own unique dedicated public IP.",
      "It eliminates the need for IP addresses inside the LAN."
    ],
    ans: [0, 1],
    exp: "Corrected vs PDF: PAT lets many private hosts share ONE (or a small pool of) public IP by distinguishing flows with port numbers — NOT giving each host a unique public IP."
  },
  {
    ch: 1, n: 29, type: "multi",
    q: "Which of the following IPv4 addresses are NOT allowed to be assigned as public unicast IP addresses?",
    opts: [
      "10.20.10.1",
      "172.20.10.1",
      "192.168.10.1",
      "225.34.6.8",
      "140.50.10.1"
    ],
    ans: [0, 1, 2, 3],
    exp: "10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 are RFC 1918 private ranges; 225.34.6.8 is in Class D multicast (224.0.0.0/4). Only 140.50.10.1 is a valid public unicast IP."
  },
  {
    ch: 1, n: 30, type: "multi",
    q: "Within what scope are MAC addresses used to identify communicating nodes?",
    opts: [
      "Nodes directly connected on the same link.",
      "Nodes connected through Layer-2 switches in the same LAN.",
      "End-to-end across multiple routers over the global Internet.",
      "Inside HTTP request headers."
    ],
    ans: [0, 1],
    exp: "MAC addresses have local (hop-by-hop / single-LAN) scope; routers strip and replace Layer-2 headers at every hop."
  },
  {
    ch: 1, n: 31, type: "single",
    q: "Why is a connection-oriented protocol generally considered more reliable than a connectionless one?",
    opts: [
      "It makes sure the receiver is ready and agrees to receive data before transmission.",
      "It bypasses the need for IP addresses.",
      "It uses a smaller header than UDP.",
      "It guarantees faster propagation speed in copper cables."
    ],
    ans: [0],
    exp: "Connection-oriented protocols (like TCP) perform a handshake to confirm the peer is reachable and ready before sending user data."
  },
  {
    ch: 1, n: 32, type: "single",
    q: "Which Transport Layer header field identifies the sending application process?",
    opts: ["Destination port", "Source port", "Sequence number", "TTL"],
    ans: [1],
    exp: "Source port identifies the sending application/socket; Destination port identifies the receiving application."
  },
  {
    ch: 1, n: 33, type: "single",
    q: "Which HTTP response status code indicates the requested resource was found and returned successfully?",
    opts: ["200", "301", "400", "404", "500"],
    ans: [0],
    exp: "HTTP 200 OK means the request succeeded and the resource is returned."
  },
  {
    ch: 1, n: 34, type: "single",
    q: "A WiFi network covering a single coffee shop is classified as what type of network?",
    opts: ["PAN", "LAN", "MAN", "WAN"],
    ans: [1],
    exp: "A single building or coffee shop network is a Local Area Network (LAN)."
  },
  {
    ch: 1, n: 35, type: "single",
    q: "Which Bit Error Rate (BER) indicates a better (cleaner) transmission channel?",
    opts: ["$10^{-6}$ is better than $5 \\times 10^{-6}$", "$5 \\times 10^{-6}$ is better than $10^{-6}$", "Both are identical", "BER does not measure error quality"],
    ans: [0],
    exp: "Lower BER means fewer bit errors per bit transmitted; $10^{-6}$ (1 in 1,000,000) is $5\\times$ better than $5 \\times 10^{-6}$."
  },
  {
    ch: 1, n: 36, type: "single",
    q: "What is the standard well-known TCP port used by FTP for data transfer?",
    opts: ["20", "21", "22", "23", "80"],
    ans: [0],
    exp: "FTP uses port 21 for control commands and port 20 for active-mode data transfer."
  },
  {
    ch: 1, n: 37, type: "multi", flag: "corrected",
    q: "Which statements are TRUE about Link-State routing (e.g., OSPF)?",
    opts: [
      "Routers flood/exchange information about the state of their directly connected links.",
      "Every router builds a complete topology map (may have info about all links in the area).",
      "Routers share their entire routing table only with immediate neighbors like RIP.",
      "It is strictly an inter-domain (exterior) protocol."
    ],
    ans: [0, 1],
    exp: "Corrected vs PDF: Link-state routers broadcast link-state advertisements (LSAs) so every router has the full link graph and runs Dijkstra's shortest-path algorithm."
  },
  {
    ch: 1, n: 38, type: "single",
    q: "Host A sends a TCP segment to Host B with Seq = 100, ACK = 200, and payload length = 1,000 bytes. What Seq and ACK values will Host B send in its reply?",
    opts: [
      "Seq = 1100, ACK = 200",
      "Seq = 200, ACK = 1100",
      "Seq = 200, ACK = 1000",
      "Seq = 100, ACK = 1200"
    ],
    ans: [1],
    exp: "B's next Seq is the byte A acknowledged (200), and B's ACK acknowledges all bytes received from A (100 + 1000 = 1100)."
  },
  {
    ch: 1, n: 39, type: "single", flag: "corrected",
    q: "Which of the following is NOT defined by a network protocol?",
    opts: [
      "Message format",
      "Processing rules for received messages",
      "Send/receive order and procedure",
      "No correct answer (all three are defined by a protocol)"
    ],
    ans: [3],
    exp: "Corrected vs PDF: A protocol specifies syntax (format), semantics (processing/actions), and timing (send/receive order). Therefore all three are defined."
  },
  {
    ch: 1, n: 40, type: "multi",
    q: "Which multiple-access methods can be used on a shared Bus topology?",
    opts: ["CSMA", "FDMA", "Token Bus", "Point-to-point dedicated leased line"],
    ans: [0, 1, 2],
    exp: "CSMA (random access), FDMA (channel partitioning), and Token Bus (taking turns) all coordinate shared access on a bus."
  },
  {
    ch: 1, n: 41, type: "single", flag: "corrected",
    q: "What is the minimum (most restrictive valid) subnet mask needed to accommodate 122 hosts in one subnet?",
    opts: ["254.0.0.0", "255.255.255.0 (/24)", "255.255.255.128 (/25)", "255.255.255.192 (/26)"],
    ans: [2],
    exp: "Corrected vs PDF (254.0.0.0): $2^7 - 2 = 126$ usable hosts $\\geq 122$, so we need 7 host bits → /25 → 255.255.255.128."
  },
  {
    ch: 1, n: 42, type: "single", flag: "typo",
    q: "An IPv4 packet has 5,246 bytes of payload, IP header = 20 bytes, and traverses a link with MTU = 1,192 bytes. What is the payload size of the last fragment (exam calculation)?",
    opts: ["558 bytes", "574 bytes", "1172 bytes", "1192 bytes"],
    ans: [0],
    exp: "Exam note: max data $= 1192 - 20 = 1172\\text{ B}$. Exam expects $5246 - 4 \\times 1172 = 558\\text{ B}$. Strictly enforcing RFC 791 8-byte alignment gives $1168\\text{ B}$ per non-final fragment → last payload $= 5246 - 4 \\times 1168 = 574\\text{ B}$."
  },
  {
    ch: 1, n: 43, type: "single",
    q: "What is the broadcast address of the subnet 219.131.107.0/26?",
    opts: ["219.131.107.31", "219.131.107.63", "219.131.107.127", "219.131.107.255"],
    ans: [1],
    exp: "A /26 has block size 64 (6 host bits). Subnet range is .0–.63, so broadcast = 219.131.107.63."
  },
  {
    ch: 1, n: 44, type: "single",
    q: "How many subnets are created when subnetting 172.19.0.0/16 with mask 255.255.192.0 (/18)?",
    opts: ["2", "4", "8", "16"],
    ans: [1],
    exp: "Borrowed bits $= 18 - 16 = 2$ bits → $2^2 = 4$ subnets."
  },
  {
    ch: 1, n: 45, type: "single",
    q: "What is the 4-bit one's-complement checksum for the binary data 1111 1001 0011?",
    opts: ["0011", "1100", "1010", "0101"],
    ans: [0],
    exp: "Sum: 1111 + 1001 = 11000 → wrap carry: 1000 + 1 = 1001. Add 0011: 1001 + 0011 = 1100. One's complement of 1100 = 0011."
  },

  // ================= PART 2: MOOC IT3080 (2022-1) =================
  {
    ch: 2, n: 1, type: "single",
    q: "What happens if the MTU (Maximum Transmission Unit) is set too small?",
    opts: [
      "Transmission efficiency decreases due to fixed header overhead on every packet.",
      "Header size shrinks automatically to zero.",
      "Propagation speed increases above the speed of light.",
      "No packet ever needs reassembly."
    ],
    ans: [0],
    exp: "Smaller MTU means more packets for the same payload, increasing total header-to-data overhead and reducing efficiency."
  },
  {
    ch: 2, n: 2, type: "single",
    q: "What term describes the maximum amount of data that can be transmitted over a communication link per unit of time?",
    opts: ["Latency", "Jitter", "Bandwidth", "Packet loss"],
    ans: [2],
    exp: "Bandwidth is the maximum data transfer rate (e.g., bps, Mbps, Gbps) of a link."
  },
  {
    ch: 2, n: 3, type: "single",
    q: "Which transmission medium provides the highest bandwidth and lowest attenuation over long distances?",
    opts: ["Twisted pair", "Coaxial cable", "Fiber optic cable", "Unshielded copper"],
    ans: [2],
    exp: "Optical fiber supports the highest bandwidth and longest distances with minimal signal loss."
  },
  {
    ch: 2, n: 4, type: "multi",
    q: "What are the main disadvantages of fiber optic cable?",
    opts: [
      "Higher cost compared to copper",
      "Complex installation and splicing",
      "Fragile / susceptible to bending damage",
      "Extreme sensitivity to electromagnetic interference (EMI)"
    ],
    ans: [0, 1, 2],
    exp: "Fiber is immune to EMI — its drawbacks are cost, installation complexity, and mechanical fragility."
  },
  {
    ch: 2, n: 5, type: "single",
    q: "How do Manchester and Differential Manchester encodings keep sender and receiver clocks synchronized?",
    opts: [
      "They always include a signal transition in the middle of each bit period.",
      "They send a separate clock wire inside every Ethernet frame.",
      "They use three voltage levels (+V, 0, -V).",
      "They prohibit more than two consecutive zeros."
    ],
    ans: [0],
    exp: "The guaranteed mid-bit transition provides built-in self-clocking synchronization."
  },
  {
    ch: 2, n: 6, type: "multi",
    q: "Which statements are TRUE about an Ethernet MAC address?",
    opts: [
      "It is 48 bits long.",
      "The first 24 bits identify the manufacturer (OUI).",
      "It is hierarchically assigned by geographic region.",
      "It is 32 bits long like IPv4."
    ],
    ans: [0, 1],
    exp: "MAC addresses are 48 bits (6 bytes); the first 24 bits are the Organizationally Unique Identifier (OUI)."
  },
  {
    ch: 2, n: 7, type: "single",
    q: "Which multiplexing technique is used in ADSL to share copper phone lines between voice, upstream, and downstream channels?",
    opts: ["TDMA", "FDMA", "Token passing", "CSMA/CD"],
    ans: [1],
    exp: "ADSL divides the copper line into separate frequency bands (voice, upstream, downstream) using FDMA/FDM."
  },
  {
    ch: 2, n: 8, type: "single",
    q: "Why can collisions still happen in CSMA even when every station listens before transmitting?",
    opts: [
      "Propagation delay lets two nodes sense the channel idle simultaneously.",
      "Switches corrupt frames intentionally.",
      "IP addresses are not unique.",
      "TCP disables collision detection."
    ],
    ans: [0],
    exp: "Because signals take finite time to travel across the medium, a node can start transmitting before another node's signal arrives."
  },
  {
    ch: 2, n: 9, type: "multi",
    q: "A switch currently knows only B → port 2. Host A on port 1 sends a frame destined for D (unknown). What does the switch do?",
    opts: [
      "Updates its MAC table with A → port 1.",
      "Floods the frame out all other ports (ports 2–6).",
      "Sends the frame only out port 2.",
      "Discards the frame."
    ],
    ans: [0, 1],
    exp: "Self-learning switches record the source port (A→port 1) and flood unknown destinations out every port except the arrival port."
  },
  {
    ch: 2, n: 10, type: "multi",
    q: "Which devices operate at Layers 1, 2, AND 3 of the TCP/IP model?",
    opts: ["Router", "Computer (Host)", "Layer-1 Hub", "Passive Repeater"],
    ans: [0, 1],
    exp: "Both routers and end-hosts process Physical (1), Data Link (2), and Network (3) layers. Hubs/repeaters are Layer 1 only."
  },
  {
    ch: 2, n: 11, type: "single",
    q: "Host C (IP 111.111.111.112, MAC CC-49-DE-D0-AB-7D) sends a packet to Host D (IP 222.222.222.221, MAC 88-B2-2F-54-1A-0F) via Router R's LAN interface (IP 111.111.111.110, MAC E6-E9-00-17-BB-4B). What are the headers on the frame leaving C toward the switch?",
    opts: [
      "srcMAC=CC-49-DE-D0-AB-7D, dstMAC=E6-E9-00-17-BB-4B, srcIP=111.111.111.112, dstIP=222.222.222.221",
      "srcMAC=CC-49-DE-D0-AB-7D, dstMAC=88-B2-2F-54-1A-0F, srcIP=111.111.111.112, dstIP=222.222.222.221",
      "srcMAC=CC-49-DE-D0-AB-7D, dstMAC=E6-E9-00-17-BB-4B, srcIP=111.111.111.112, dstIP=111.111.111.110",
      "srcMAC=E6-E9-00-17-BB-4B, dstMAC=88-B2-2F-54-1A-0F, srcIP=111.111.111.110, dstIP=222.222.222.221"
    ],
    ans: [0],
    exp: "Destination IP stays end-to-end (Host D), while destination MAC is the next hop on the local LAN (Router R's interface)."
  },
  {
    ch: 2, n: 12, type: "single",
    q: "Why does IEEE 802.11 WiFi use CSMA/CA instead of CSMA/CD?",
    opts: [
      "Wireless signals may not reach all nodes (hidden node problem) and high noise makes collision detection unreliable.",
      "WiFi uses dedicated fiber cables between every device.",
      "802.11 does not support MAC addresses.",
      "Wireless links never experience collisions."
    ],
    ans: [0],
    exp: "Wireless nodes cannot reliably detect collisions while transmitting and face the hidden-terminal problem, so they use Collision Avoidance (CSMA/CA)."
  },
  {
    ch: 2, n: 13, type: "single",
    q: "If a DHCP client receives two DHCP Offer messages from different servers, which one does it normally choose?",
    opts: [
      "The first offer received.",
      "The one with the lowest IP address.",
      "The one with the highest IP address.",
      "It merges both IP addresses."
    ],
    ans: [0],
    exp: "In standard DHCP behavior, the client accepts the first valid DHCP Offer it receives."
  },
  {
    ch: 2, n: 14, type: "single",
    q: "What type of address is 192.168.1.128/25?",
    opts: ["Host address", "Network address", "Broadcast address", "Invalid address"],
    ans: [1],
    exp: "/25 has block size 128: .128–.255. Therefore 192.168.1.128/25 is the network address."
  },
  {
    ch: 2, n: 15, type: "single",
    q: "What type of address is 192.168.1.255/23?",
    opts: ["Host address", "Network address", "Broadcast address", "Invalid address"],
    ans: [2],
    exp: "With /23 (block size 2 in 3rd octet), 192.168.0.0/23 spans 192.168.0.0–192.168.1.255, so 192.168.1.255 is its Broadcast address."
  },
  {
    ch: 2, n: 16, type: "single",
    q: "What type of address is 192.168.2.255/23?",
    opts: ["Host address", "Network address", "Broadcast address", "Invalid address"],
    ans: [0],
    exp: "192.168.2.0/23 spans 192.168.2.0 through 192.168.3.255, so 192.168.2.255 is a valid usable HOST address."
  },
  {
    ch: 2, n: 17, type: "single",
    q: "What is the main advantage of CIDR over classful IP addressing?",
    opts: [
      "More efficient utilization of the IPv4 address space.",
      "Eliminates the need for subnet masks.",
      "Increases IPv4 address length from 32 to 128 bits.",
      "Replaces TCP congestion control."
    ],
    ans: [0],
    exp: "CIDR allows arbitrary prefix lengths, avoiding the massive address waste of fixed Class A/B/C boundaries."
  },
  {
    ch: 2, n: 18, type: "single", flag: "corrected",
    q: "In classful IPv4 addressing, which class does 200.168.1.128 belong to?",
    opts: ["Class A", "Class B", "Class C", "Class D"],
    ans: [2],
    exp: "Corrected vs Daotao.ai PDF (which wrongly graded D): Class C covers 192.0.0.0–223.255.255.255, so 200.168.1.128 is Class C."
  },
  {
    ch: 2, n: 19, type: "single",
    q: "What is the rationale behind Longest Prefix Matching in routers?",
    opts: [
      "A longer Network ID represents a smaller, more specific subnet, pointing to a more accurate/direct path.",
      "Shorter prefixes require less CPU memory to store.",
      "Longer prefixes always carry lower bandwidth.",
      "It prevents DNS spoofing."
    ],
    ans: [0],
    exp: "The most specific matching prefix best identifies the exact destination subnet."
  },
  {
    ch: 2, n: 20, type: "multi",
    q: "Which statements are TRUE about intra-domain vs. inter-domain routing?",
    opts: [
      "Intra-domain routing typically uses link-state or distance-vector protocols.",
      "Different Autonomous Systems (ASes) may run different intra-domain routing protocols.",
      "Every AS on the Internet is forced to run the exact same internal routing protocol.",
      "BGP is the main intra-domain protocol inside a LAN."
    ],
    ans: [0, 1],
    exp: "Each AS independently chooses its own IGP (OSPF, RIP, EIGRP, etc.), while BGP interconnects different ASes."
  },
  {
    ch: 2, n: 21, type: "single", flag: "corrected",
    q: "Which statement correctly classifies RIP and OSPF?",
    opts: [
      "RIP = Interior Distance-Vector; OSPF = Interior Link-State",
      "RIP = Interior Link-State; OSPF = Interior Distance-Vector",
      "RIP = Exterior Path-Vector; OSPF = Interior Distance-Vector",
      "Both RIP and OSPF are Exterior protocols"
    ],
    ans: [0],
    exp: "Corrected vs Daotao.ai PDF (which swapped RIP and OSPF): RIP uses Distance-Vector (Bellman-Ford, hop count), while OSPF uses Link-State (Dijkstra)."
  },
  {
    ch: 2, n: 22, type: "multi",
    q: "What are the advantages of Distance-Vector routing over Link-State routing?",
    opts: [
      "Lower computational overhead per router.",
      "Less bandwidth required to exchange routing info with neighbors.",
      "Guaranteed faster convergence without count-to-infinity issues.",
      "Gives every router a complete global map of all links."
    ],
    ans: [0, 1],
    exp: "DV is simpler and exchanges vectors only with immediate neighbors, though it can suffer from slow convergence and count-to-infinity."
  },
  {
    ch: 2, n: 23, type: "single",
    q: "Why does the Transport Layer use port numbers?",
    opts: [
      "To distinguish different applications running on the same host.",
      "To identify physical network interface cards (NICs).",
      "To determine optimal routing paths across routers.",
      "To detect bit errors in fiber optics."
    ],
    ans: [0],
    exp: "Ports enable multiplexing and demultiplexing among multiple processes/apps sharing one IP address."
  },
  {
    ch: 2, n: 24, type: "single",
    q: "What is a primary advantage of UDP over TCP?",
    opts: [
      "Faster sending speed and lower overhead (no handshake or congestion backoff).",
      "Guaranteed in-order delivery.",
      "Automatic retransmission of lost packets.",
      "Built-in flow control."
    ],
    ans: [0],
    exp: "UDP skips connection setup, ACKs, and retransmissions, giving minimal latency and header overhead."
  },
  {
    ch: 2, n: 25, type: "single",
    q: "An IPv4 datagram of total size 2,420 bytes (20-byte header) crosses a link with MTU = 940 bytes. How many fragments are produced, and what is the fragment offset of the 2nd fragment?",
    opts: [
      "3 fragments, offset = 115",
      "3 fragments, offset = 135",
      "2 fragments, offset = 175",
      "4 fragments, offset = 115"
    ],
    ans: [0],
    exp: "Payload = 2400 B. Max data/frag = 940 - 20 = 920 B (divisible by 8). ceil(2400/920) = 3 fragments (920, 920, 560). 2nd fragment offset = 920 / 8 = 115."
  },
  {
    ch: 2, n: 26, type: "single",
    q: "An IPv4 datagram of total size 2,820 bytes (20-byte header) crosses a link with MTU = 700 bytes. How many fragments are produced, and what is the offset of the 2nd fragment?",
    opts: [
      "4 fragments, offset = 85",
      "5 fragments, offset = 85",
      "5 fragments, offset = 88",
      "4 fragments, offset = 88"
    ],
    ans: [1],
    exp: "Payload $= 2800\\text{ B}$. Max data/frag $= 700 - 20 = 680\\text{ B}$ (divisible by 8). $4 \\times 680 = 2720\\text{ B}$, leaving $80\\text{ B}$ for a 5th fragment! 2nd fragment offset $= 680 / 8 = 85$."
  },
  {
    ch: 2, n: 27, type: "single",
    q: "An 8 MB file (decimal: $8 \\times 10^6$ bytes) is sent across 3 consecutive links of 20 Mbps, 1 Mbps, and 10 Mbps. What is the bottleneck transmission time?",
    opts: ["3.2 s", "6.4 s", "32 s", "64 s"],
    ans: [3],
    exp: "Bottleneck $= 1\\text{ Mbps}$. Bits $= 8 \\times 10^6 \\times 8 = 64 \\times 10^6\\text{ bits}$. Time $= 64\\text{ Mb} / 1\\text{ Mbps} = 64\\text{ s}$."
  },
  {
    ch: 2, n: 28, type: "single",
    q: "A 1,500-byte packet is transmitted over a 25 Mbps link of length 290 km (propagation speed $= 2 \\times 10^5\\text{ km/s}$). What is the total (transmission + propagation) delay?",
    opts: ["$480\\,\\mu\\text{s}$", "$1450\\,\\mu\\text{s}$", "$1930\\,\\mu\\text{s}$", "$2100\\,\\mu\\text{s}$"],
    ans: [2],
    exp: "$\\displaystyle T_{\\text{tx}} = \\frac{1500 \\times 8}{25 \\times 10^6} = 480\\,\\mu\\text{s}$. $\\displaystyle T_{\\text{prop}} = \\frac{290}{200{,}000} = 1450\\,\\mu\\text{s}$. Total $= 1930\\,\\mu\\text{s}$."
  },
  {
    ch: 2, n: 29, type: "single",
    q: "A 1,200-byte packet is sent over a 25 Mbps link of length 220 km (speed $= 2 \\times 10^5\\text{ km/s}$). What is the total (transmission + propagation) delay?",
    opts: ["$384\\,\\mu\\text{s}$", "$1100\\,\\mu\\text{s}$", "$1484\\,\\mu\\text{s}$", "$1800\\,\\mu\\text{s}$"],
    ans: [2],
    exp: "$\\displaystyle T_{\\text{tx}} = \\frac{1200 \\times 8}{25 \\times 10^6} = 384\\,\\mu\\text{s}$. $\\displaystyle T_{\\text{prop}} = \\frac{220}{2 \\times 10^5} = 1100\\,\\mu\\text{s}$. Total $= 1484\\,\\mu\\text{s}$."
  },
  {
    ch: 2, n: 30, type: "single",
    q: "Borrowing 5 host bits from 172.16.0.0/16 creates how many subnets and how many usable hosts per subnet?",
    opts: [
      "32 subnets, 2,046 usable hosts each",
      "16 subnets, 4,094 usable hosts each",
      "64 subnets, 1,022 usable hosts each",
      "32 subnets, 2,048 usable hosts each"
    ],
    ans: [0],
    exp: "Subnets $= 2^5 = 32$. Remaining host bits $= 16 - 5 = 11$ → usable hosts $= 2^{11} - 2 = 2{,}046$."
  },
  {
    ch: 2, n: 31, type: "single",
    q: "Compute the CRC remainder for data D = 1010011010001 with generator G = 10011.",
    opts: ["0100", "1010", "0011", "1100"],
    ans: [0],
    exp: "Appending 4 zeros and dividing $D \\cdot 2^4$ by $G = 10011$ modulo-2 yields remainder 0100."
  },

  // ================= PART 3: MIDTERM EXAM KEY B (IT) =================
  {
    ch: 3, n: 1, type: "single",
    q: "A 20 MB file (decimal) traverses three links of 4 Mbps, 1 Mbps, and 2 Mbps. Ignoring propagation delay, how long does it take to transmit?",
    opts: ["40 s", "80 s", "120 s", "160 s"],
    ans: [3],
    exp: "Bottleneck $= 1\\text{ Mbps}$. $20 \\times 8 = 160\\text{ Mb}$ → $160 / 1 = 160\\text{ s}$."
  },
  {
    ch: 3, n: 2, type: "single",
    q: "What was the first packet-switched network that became the foundation of the modern Internet?",
    opts: ["NSFNET", "ETHERNET", "ALOHANET", "ARPANET"],
    ans: [3],
    exp: "ARPANET (late 1960s) was the first operational packet-switched network."
  },
  {
    ch: 3, n: 3, type: "single",
    q: "As data moves DOWN the protocol stack (from upper layer to lower layer), headers are:",
    opts: ["Added (encapsulation)", "Removed", "Replaced", "Encrypted"],
    ans: [0],
    exp: "Each lower layer adds its own header to the upper-layer PDU (encapsulation)."
  },
  {
    ch: 3, n: 4, type: "single",
    q: "Which statement is TRUE about a router's forwarding table?",
    opts: [
      "The router consults its forwarding table using the packet's destination IP address.",
      "The router forwards packets strictly using the source MAC address.",
      "The forwarding table contains every TCP port number in use.",
      "Switches use IP forwarding tables to connect different countries."
    ],
    ans: [0],
    exp: "Routers match the destination IP address against their forwarding table to select the outgoing interface / next hop."
  },
  {
    ch: 3, n: 5, type: "multi",
    q: "Which statements are TRUE about a switch's self-learning MAC table?",
    opts: [
      "The switch learns source MAC addresses from incoming frames.",
      "Entries expire automatically after a timeout (aging time) if not refreshed.",
      "An entry remains mapped until updated or aged out.",
      "The table must always be typed in manually by an administrator."
    ],
    ans: [0, 1, 2],
    exp: "Switches dynamically learn source MAC→port mappings, keep them until updated or refreshed, and age them out after an inactivity timeout."
  },
  {
    ch: 3, n: 6, type: "single", flag: "corrected",
    q: "What is the 4-bit one's-complement checksum for 1001 1011 1101?",
    opts: ["1111", "0111", "0011", "0000", "1110", "None of the mentioned (1100)"],
    ans: [5],
    exp: "Verified calculation: 1001 + 1011 = 10100 → wrap: 0101. 0101 + 1101 = 10010 → wrap: 0011. One's complement of 0011 = 1100 → 'None of the mentioned'."
  },
  {
    ch: 3, n: 7, type: "multi", flag: "corrected",
    q: "Which of the following are VALID public IPv4 addresses?",
    opts: [
      "192.168.1.5",
      "10.0.0.1",
      "172.16.9.4",
      "11.0.0.1",
      "172.15.4.9",
      "23.3.4.256"
    ],
    ans: [3, 4],
    exp: "Private ranges are 10/8, 172.16–31/12, and 192.168/16; 23.3.4.256 is invalid (>255). Both 11.0.0.1 AND 172.15.4.9 (below 172.16!) are valid public IPv4 addresses."
  },
  {
    ch: 3, n: 8, type: "single",
    q: "Which network type typically spans large geographic distances using telecom/phone infrastructure?",
    opts: ["WAN", "LAN", "PAN", "CAN"],
    ans: [0],
    exp: "Wide Area Networks (WANs) span cities, countries, or continents."
  },
  {
    ch: 3, n: 9, type: "single",
    q: "Which data-rate unit represents the fastest transmission speed?",
    opts: ["bps", "Kbps", "Mbps", "Gbps"],
    ans: [3],
    exp: "Gbps ($10^9\\text{ bits/s}$) is the largest unit listed."
  },
  {
    ch: 3, n: 10, type: "single",
    q: "Which TCP/IP layer is responsible for routing packets across multiple networks?",
    opts: ["Network Layer", "Transport Layer", "Data Link Layer", "Physical Layer"],
    ans: [0],
    exp: "The Network (Internet) Layer handles logical addressing and end-to-end routing."
  },
  {
    ch: 3, n: 11, type: "single",
    q: "How long is an Ethernet MAC address?",
    opts: ["32 bits", "48 bits", "64 bits", "128 bits"],
    ans: [1],
    exp: "Ethernet MAC addresses are 48 bits (6 octets)."
  },
  {
    ch: 3, n: 12, type: "single",
    q: "Which statement about Autonomous Systems (ASes) is WRONG?",
    opts: [
      "An AS is a collection of routers under common administrative control.",
      "Different ASes exchange routes using BGP.",
      "Each AS is identified by an ASN.",
      "The total number of ASes in the Internet is permanently fixed globally."
    ],
    ans: [3],
    exp: "New ASNs are continuously allocated as organizations join the Internet; the number of ASes is NOT fixed."
  },
  {
    ch: 3, n: 13, type: "single",
    q: "What is the main purpose of DHCP?",
    opts: [
      "Dynamically assign IP addresses and network parameters when a host joins a network.",
      "Translate domain names into IP addresses.",
      "Encrypt web traffic.",
      "Forward Ethernet frames inside a switch."
    ],
    ans: [0],
    exp: "DHCP automates IP, subnet mask, default gateway, and DNS server assignment."
  },
  {
    ch: 3, n: 14, type: "multi",
    q: "What are the main functions/characteristics of multiple-access protocols?",
    opts: [
      "Determine how nodes share access to a common broadcast channel.",
      "Any communication about channel sharing must use the shared channel itself.",
      "Guarantee zero propagation delay.",
      "Replace the IP protocol on routers."
    ],
    ans: [0, 1],
    exp: "Multiple-access protocols coordinate shared-medium access without an out-of-band control channel."
  },
  {
    ch: 3, n: 15, type: "single",
    q: "What is a disadvantage of dynamic routing compared to static routing?",
    opts: [
      "Extra bandwidth, CPU, and management overhead to exchange routing updates.",
      "Cannot adapt to link failures.",
      "Requires manually reconfiguring every router on topology changes.",
      "Cannot scale beyond 2 routers."
    ],
    ans: [0],
    exp: "Dynamic routing adapts automatically, at the cost of protocol overhead and slightly greater complexity."
  },
  {
    ch: 3, n: 16, type: "single",
    q: "Using EVEN parity, what parity bit should be appended to the byte 1001 1100?",
    opts: ["0", "1", "10", "01"],
    ans: [0],
    exp: "1001 1100 contains four 1-bits (already even), so the even parity bit is 0."
  },
  {
    ch: 3, n: 17, type: "single",
    q: "Compute the CRC remainder for data 1011 1000 0011 1100 with generator G = 10011.",
    opts: ["1100", "0110", "1010", "0011"],
    ans: [0],
    exp: "Modulo-2 division of (1011100000111100 followed by 0000) by 10011 gives remainder 1100."
  },
  {
    ch: 3, n: 18, type: "single",
    q: "Which optical distribution architecture is essentially switched Ethernet (active powered switch in the distribution network)?",
    opts: ["PON (Passive Optical Network)", "AON (Active Optical Network)", "DSL", "HFC"],
    ans: [1],
    exp: "AON uses electrically powered active Ethernet switches in the distribution network, unlike passive splitters in PON."
  },
  {
    ch: 3, n: 19, type: "single",
    q: "In a wireless ad-hoc network:",
    opts: [
      "An access point (AP) is NOT required.",
      "Every node must connect by Ethernet cable.",
      "Only one node can ever hold an IP address.",
      "Communication must pass through a cellular tower."
    ],
    ans: [0],
    exp: "Ad-hoc wireless mode lets stations communicate directly peer-to-peer without a central AP."
  },
  {
    ch: 3, n: 20, type: "single",
    q: "Which device is NOT considered a network-edge device (end-system)?",
    opts: ["Layer-2 Switch", "Laptop", "Smartphone", "Web Server"],
    ans: [0],
    exp: "Switches and routers belong to the network core/access infrastructure, not the end-system edge."
  },
  {
    ch: 3, n: 21, type: "single",
    q: "Which IPv4 header field allows the destination host to correctly reassemble fragmented datagrams in order?",
    opts: ["TTL", "Protocol", "Header Checksum", "Fragment Offset"],
    ans: [3],
    exp: "Fragment Offset indicates the position of each fragment's payload relative to the start of the original datagram (in 8-byte units)."
  },
  {
    ch: 3, n: 22, type: "single",
    q: "A major drawback of classful IPv4 addressing is that large blocks of addresses are:",
    opts: ["Encrypted", "Wasted", "Converted to IPv6", "Assigned to DNS"],
    ans: [1],
    exp: "Fixed Class A/B/C sizes left huge portions of allocated address blocks unused."
  },
  {
    ch: 3, n: 23, type: "multi",
    q: "Which devices operate primarily at the Data Link Layer (Layer 2)?",
    opts: ["Router", "Repeater", "Hub", "Switch", "Bridge"],
    ans: [3, 4],
    exp: "Switches and bridges operate at Layer 2 using MAC addresses. Hubs/repeaters are Layer 1; routers are Layer 3."
  },
  {
    ch: 3, n: 24, type: "single",
    q: "Which device is typically NOT used inside a modern Ethernet LAN?",
    opts: ["Switch", "NIC", "Ethernet cable", "Dial-up Modem"],
    ans: [3],
    exp: "A modem modulates/demodulates signals over WAN/phone/cable access links, not inside an internal Ethernet LAN."
  },
  {
    ch: 3, n: 25, type: "single",
    q: "In which topology is every node connected directly to every other node?",
    opts: ["Full Mesh", "Bus", "Star", "Ring"],
    ans: [0],
    exp: "A full mesh connects all pairs of nodes directly with n(n−1)/2 links."
  },
  {
    ch: 3, n: 26, type: "single", flag: "typo",
    q: "Stop-and-Wait sends 15,000 bytes in 1,500-byte packets over a 15 Mbps link with RTT = 100 ms. What is the exact total transmission time?",
    opts: ["1000 ms", "1005 ms (closest PDF key)", "1008 ms (exact)", "1080 ms"],
    ans: [2],
    exp: "Exam note: 10 packets. $\\displaystyle T_{\\text{tx}} = \\frac{1500 \\times 8}{15 \\times 10^6} = 0.8\\text{ ms}$ per packet. Total $= 10 \\times (100 + 0.8) = 1008\\text{ ms}$ (closest PDF option was 1005 ms)."
  },
  {
    ch: 3, n: 27, type: "single", flag: "typo",
    q: "A 4,926-byte IPv4 payload (20-byte header) crosses a link with MTU = 880 bytes. How many fragments are produced with strict 8-byte alignment?",
    opts: ["5 fragments", "6 fragments", "7 fragments", "8 fragments"],
    ans: [1],
    exp: "Max data $= 880 - 20 = 860\\text{ B}$; largest multiple of 8 $\\leq 860$ is $856\\text{ B}$. $\\lceil 4926 / 856 \\rceil = 6$ fragments; last payload $= 4926 - 5 \\times 856 = 646\\text{ B}$. (Without 8-byte alignment: $4926 - 5 \\times 860 = 626\\text{ B}$.)"
  },
  {
    ch: 3, n: 28, type: "single",
    q: "Routing table: 192.168.4.0/22 → if1, 192.168.0.0/16 → if3. Where is a packet destined for 192.168.6.31 forwarded?",
    opts: ["if1", "if3", "Both if1 and if3", "Discarded"],
    ans: [0],
    exp: "192.168.6.31 matches both 192.168.4.0/22 (.4–.7) and 192.168.0.0/16. Longest prefix match selects /22 → if1."
  },
  {
    ch: 3, n: 29, type: "single",
    q: "Using the same table (192.168.4.0/22 → if1, 192.168.0.0/16 → if3), where is a packet destined for 192.168.8.31 forwarded?",
    opts: ["if1", "if3", "if2", "Discarded"],
    ans: [1],
    exp: "192.168.4.0/22 only covers 192.168.4.0–192.168.7.255. So 192.168.8.31 matches only 192.168.0.0/16 → if3."
  },
  {
    ch: 3, n: 30, type: "single",
    q: "Using the same table (no default route), what happens to a packet destined for 10.0.1.0?",
    opts: ["Forwarded to if1", "Forwarded to if3", "Flooded to all interfaces", "Discarded"],
    ans: [3],
    exp: "With no matching prefix and no default route (0.0.0.0/0), the router discards the packet."
  },
  {
    ch: 3, n: 31, type: "single",
    q: "For the network block 200.23.0.0/22, how many bits are in the network portion?",
    opts: ["16", "20", "22", "24"],
    ans: [2],
    exp: "The CIDR prefix /22 directly specifies 22 network bits."
  },
  {
    ch: 3, n: 32, type: "single",
    q: "What is the maximum number of usable host IP addresses in 200.23.0.0/22?",
    opts: ["254", "510", "1,022", "1,024"],
    ans: [2],
    exp: "Host bits $= 32 - 22 = 10$ → usable hosts $= 2^{10} - 2 = 1{,}022$."
  },
  {
    ch: 3, n: 33, type: "single",
    q: "How many /24 subnets can be carved out of 200.23.0.0/22?",
    opts: ["2", "3", "4", "8"],
    ans: [2],
    exp: "$24 - 22 = 2$ subnet bits → $2^2 = 4$ subnets."
  },
  {
    ch: 3, n: 34, type: "single",
    q: "If 200.23.0.0/22 is subdivided into equal subnets that each support at least 32 PCs, how many subnets can be created?",
    opts: ["16", "8", "4", "32"],
    ans: [0],
    exp: "32 usable hosts requires 6 host bits (/26, giving 62 hosts). Subnet bits $= 26 - 22 = 4$ → $2^4 = 16$ subnets."
  },
  {
    ch: 3, n: 35, type: "single",
    q: "Which IP address does NOT belong to 200.23.0.0/22?",
    opts: ["200.23.0.1", "200.23.1.200", "200.23.3.254", "200.23.4.1"],
    ans: [3],
    exp: "200.23.0.0/22 spans 200.23.0.0–200.23.3.255. 200.23.4.1 is outside that block."
  },

  // ================= PART 4: IT3080E 21/6/2022 (GROUP 2) =================
  {
    ch: 4, n: 1, type: "single",
    q: "In the TCP/IP model, which layer is responsible for transferring data between applications as well as acknowledgments and retransmissions?",
    opts: ["Application", "Transport", "Network", "Data Link"],
    ans: [1],
    exp: "Transport Layer (TCP/UDP) delivers data process-to-process; TCP provides ACKs and retransmissions."
  },
  {
    ch: 4, n: 2, type: "single",
    q: "Which of the following is NOT normally performed by a protocol layer?",
    opts: [
      "Encapsulating data by adding a header.",
      "Passing the payload up to the higher layer after removing its header.",
      "Checking errors on received frames/packets.",
      "Replacing the header received from the upper layer."
    ],
    ans: [3],
    exp: "Lower layers treat the upper layer's header+payload as an opaque payload — they never replace the upper layer's header."
  },
  {
    ch: 4, n: 3, type: "single",
    q: "Compared to Circuit Switching, Packet Switching generally offers:",
    opts: [
      "Better line efficiency through statistical multiplexing.",
      "Guaranteed constant bit rate with zero queuing delay.",
      "Dedicated fixed bandwidth reserved before sending.",
      "No need for packet headers."
    ],
    ans: [0],
    exp: "Packet switching shares link capacity dynamically among users, giving much better utilization for bursty data traffic."
  },
  {
    ch: 4, n: 4, type: "multi",
    q: "What are the advantages of connectionless communication over connection-oriented communication?",
    opts: ["Simpler", "Faster (no connection setup delay)", "100% guaranteed delivery", "Automatic congestion avoidance"],
    ans: [0, 1],
    exp: "Connectionless protocols skip handshakes and state tracking, making them simpler and lower-latency."
  },
  {
    ch: 4, n: 5, type: "single",
    q: "Why does each layer encapsulate incoming data from the layer above?",
    opts: [
      "To add control information required by that layer's protocol.",
      "To permanently delete the original data.",
      "To increase packet loss deliberately.",
      "To convert IPv4 to IPv6 automatically."
    ],
    ans: [0],
    exp: "Encapsulation wraps the upper PDU with control metadata (addresses, sequence numbers, checksums) needed by the peer layer."
  },
  {
    ch: 4, n: 6, type: "single",
    q: "How is a network protocol best defined?",
    opts: [
      "Rules allowing the same layer on two communicating nodes to collaborate.",
      "A physical copper cable connecting two routers.",
      "A software firewall blocking port 80.",
      "The operating system installed on a server."
    ],
    ans: [0],
    exp: "Protocols define message format, meaning, and timing between peer entities at the same layer."
  },
  {
    ch: 4, n: 7, type: "multi",
    q: "Which statements describe NRZ-L (Non-Return-to-Zero-Level) encoding?",
    opts: [
      "Uses two voltage levels (+V and -V).",
      "Each bit is mapped directly to a constant voltage level (+V or -V).",
      "Always guarantees a transition in the middle of every bit.",
      "Uses three voltage levels (+V, 0, -V)."
    ],
    ans: [0, 1],
    exp: "NRZ-L uses two levels (+V and -V) where the voltage level directly indicates bit value 0 or 1."
  },
  {
    ch: 4, n: 8, type: "single",
    q: "A link runs at 20 million pulses/second and must carry at least 8 Mbps. Which encoding(s) meet the requirement?",
    opts: ["Manchester (10 Mbps)", "NRZ-L (20 Mbps)", "Bipolar AMI (20 Mbps)", "All of the above"],
    ans: [3],
    exp: "Manchester yields 10 Mbps, NRZ-L yields 20 Mbps, and AMI yields 20 Mbps — all exceed 8 Mbps."
  },
  {
    ch: 4, n: 9, type: "multi",
    q: "Which functions belong to the Data Link Layer?",
    opts: [
      "Frame numbering / framing",
      "Error detection (e.g., CRC)",
      "Delivering verified payload to the upper layer",
      "Choosing end-to-end global AS paths across the Internet"
    ],
    ans: [0, 1, 2],
    exp: "Global AS path selection is BGP's job at Layer 3+. Framing, error checking, and upward delivery are Data Link functions."
  },
  {
    ch: 4, n: 10, type: "single",
    q: "Which error-detection scheme provides the strongest detection capability?",
    opts: ["Parity bit", "Checksum 8-bit", "CRC-12", "CRC-32"],
    ans: [3],
    exp: "CRC-32 catches all burst errors up to 32 bits and is far stronger than CRC-12, 8-bit checksum, or single parity."
  },
  {
    ch: 4, n: 11, type: "single",
    q: "A Fast Ethernet host (100 Mbps) sends data to a Gigabit Ethernet host (1 Gbps), or vice versa. What mechanism prevents the faster sender from overwhelming the slower receiver?",
    opts: ["Flow control", "DNS caching", "NAT overloading", "RIP routing"],
    ans: [0],
    exp: "Flow control matches the sender's transmission rate to the receiver's ability to process/buffer frames."
  },
  {
    ch: 4, n: 12, type: "single",
    q: "In a modern switched Ethernet star topology, how does the switch know which port connects to each host?",
    opts: [
      "Self-learning mechanism of the switch.",
      "Manual BGP peering.",
      "DNS reverse lookup.",
      "TTL decrementing."
    ],
    ans: [0],
    exp: "Ethernet switches learn host MAC addresses automatically from incoming frame source addresses."
  },
  {
    ch: 4, n: 13, type: "multi",
    q: "Switch table contains a1-a1-b2-b2-c3-c3 → e0. A frame arrives with src 11-22-33-11-22-33 and dst a1-a1-b2-b2-c3-c3. What does the switch do?",
    opts: [
      "Forward the frame out the single port e0.",
      "Add the source MAC 11-22-33-11-22-33 to the MAC table.",
      "Flood the frame to all ports.",
      "Drop the frame because src MAC is unknown."
    ],
    ans: [0, 1],
    exp: "Destination MAC is known (e0), so it forwards only out e0 while learning the new source MAC."
  },
  {
    ch: 4, n: 14, type: "single",
    q: "Connecting 10 hosts in an Ethernet star LAN without collisions is best accomplished using a:",
    opts: ["Hub", "Self-learning Switch", "Passive Repeater", "Coaxial Bus"],
    ans: [1],
    exp: "Each switch port is its own collision domain, unlike a shared hub or coaxial bus."
  },
  {
    ch: 4, n: 15, type: "single",
    q: "How many Class B networks exist in classful IPv4 addressing?",
    opts: ["$2^7$", "$2^{14}$", "$2^{16}$", "$2^{21}$"],
    ans: [1],
    exp: "Class B starts with binary prefix '10' followed by 14 network bits → $2^{14} = 16{,}384$ networks."
  },
  {
    ch: 4, n: 16, type: "single",
    q: "What is the network address of 97.0.3.21/21?",
    opts: ["97.0.0.0/21", "97.0.2.0/21", "97.0.3.0/21", "97.0.8.0/21"],
    ans: [0],
    exp: "/21 masks the 3rd octet with 248 (11111000). 3 AND 248 = 0 → network address is 97.0.0.0/21."
  },
  {
    ch: 4, n: 17, type: "single",
    q: "How many usable host IP addresses are available in a /25 subnet?",
    opts: ["62", "126", "128", "254"],
    ans: [1],
    exp: "$32 - 25 = 7$ host bits → $2^7 - 2 = 126$ usable hosts."
  },
  {
    ch: 4, n: 18, type: "single",
    q: "What is the purpose of ARP (Address Resolution Protocol)?",
    opts: [
      "Resolve a known IP address to its corresponding MAC address on the local LAN.",
      "Resolve a domain name to an IP address.",
      "Dynamically assign IP addresses.",
      "Detect routing loops."
    ],
    ans: [0],
    exp: "ARP maps Layer-3 IPv4 addresses to Layer-2 Ethernet MAC addresses within a local subnet."
  },
  {
    ch: 4, n: 19, type: "single",
    q: "Which set of hosts all belong to the SAME LAN (subnet)?",
    opts: [
      "192.168.1.7/24, 192.168.1.21/24, 192.168.1.31/24",
      "192.168.1.7/24, 192.168.2.21/24, 192.168.3.31/24",
      "10.0.0.1/24, 10.0.1.1/24, 10.0.2.1/24",
      "192.168.1.1/25, 192.168.1.130/25, 192.168.1.200/25"
    ],
    ans: [0],
    exp: "All three share the same 192.168.1.0/24 network prefix."
  },
  {
    ch: 4, n: 20, type: "single",
    q: "Which action does a router NOT perform when forwarding an incoming IP packet?",
    opts: [
      "Decrement the TTL field.",
      "Look up the destination IP in its forwarding table.",
      "Automatically add the packet's destination IP as a new row in its routing table.",
      "Recompute the IPv4 header checksum."
    ],
    ans: [2],
    exp: "Routers consult (never mutate) their routing table with arbitrary packet destination IPs during forwarding."
  },

  // ================= PART 5: FINAL EXAM KÍP 3.1 (2022-1) =================
  {
    ch: 5, n: 1, type: "single",
    q: "Which multiple-access protocol category do TDMA and FDMA belong to?",
    opts: ["Channel partitioning", "Random access", "Taking turns", "Connection-oriented transport"],
    ans: [0],
    exp: "TDMA (time slots) and FDMA (frequency bands) statically partition the channel. CSMA is random access; Token Ring is taking turns."
  },
  {
    ch: 5, n: 2, type: "single",
    q: "Which classic network topology connects all devices to a single shared transmission medium?",
    opts: ["Bus", "Star", "Mesh", "Point-to-point"],
    ans: [0],
    exp: "In a Bus topology, all stations tap into one shared linear backbone medium."
  },
  {
    ch: 5, n: 3, type: "single", flag: "typo",
    q: "A packet travels from source to destination across 13 routers (with point-to-point links or subnets between hops). How many networks/links does it cross?",
    opts: ["13", "14", "24", "28"],
    ans: [1],
    exp: "Exam note: N routers sit between N+1 networks/links → 13 routers = 14 networks. (The PDF page had a typo omitting 14 from the rendered choices.)"
  },
  {
    ch: 5, n: 4, type: "single",
    q: "When a router drops an IP packet because its TTL reaches 0, which error message is returned?",
    opts: ["ICMP Time Exceeded", "TCP RST", "HTTP 404", "DHCP NACK"],
    ans: [0],
    exp: "Routers generate ICMP Time Exceeded (Type 11, Code 0) — the mechanism used by traceroute."
  },
  {
    ch: 5, n: 5, type: "single",
    q: "Which factors affect the Round-Trip Time (RTT) of a packet?",
    opts: ["Propagation delay", "Transmission delay", "Queuing & processing delays", "All of the mentioned"],
    ans: [3],
    exp: "Total RTT equals the sum of nodal processing, queuing, transmission, and propagation delays in both directions."
  },
  {
    ch: 5, n: 6, type: "single",
    q: "What is the minimum (most specific) subnet mask required for 51 hosts in one subnet?",
    opts: ["255.255.255.128 (/25)", "255.255.255.192 (/26)", "255.255.255.224 (/27)", "255.255.255.0 (/24)"],
    ans: [1],
    exp: "$2^6 - 2 = 62$ usable hosts $\\geq 51$ → 6 host bits → /26 → 255.255.255.192."
  },
  {
    ch: 5, n: 7, type: "single",
    q: "A TCP connection has cwnd = 14,000 B, ssthresh = 11,200 B, rwnd = 65,535 B, and MSS = 1,400 B. After one full RTT of ACKs with no loss, what is the new cwnd?",
    opts: ["14,000 B", "15,400 B", "28,000 B", "11,200 B"],
    ans: [1],
    exp: "Since $\\text{cwnd} \\geq \\text{ssthresh}$, TCP is in Congestion Avoidance (linear growth: +1 MSS per RTT) → $14{,}000 + 1{,}400 = 15{,}400\\text{ B}$."
  },
  {
    ch: 5, n: 8, type: "single",
    q: "Which statement is FALSE about port numbers?",
    opts: [
      "They identify applications/processes on a host.",
      "They are carried in TCP and UDP headers.",
      "They are used by routers to determine the IP forwarding path.",
      "They allow multiple apps to share one IP address."
    ],
    ans: [2],
    exp: "Standard IP forwarding uses destination IP addresses, NOT Transport Layer port numbers."
  },
  {
    ch: 5, n: 9, type: "multi",
    q: "Switch table: 11-11-11-aa-aa-aa → e1. A frame arrives on port e2 with src 55-55-55-ee-ee-ee and dst 11-11-11-aa-aa-aa. What does the switch do?",
    opts: [
      "Send the frame out port e1.",
      "Add 55-55-55-ee-ee-ee → e2 to its MAC table.",
      "Flood the frame out all ports.",
      "Discard the frame."
    ],
    ans: [0, 1],
    exp: "Destination is known (e1) so it forwards out e1, while recording source MAC → e2."
  },
  {
    ch: 5, n: 10, type: "single",
    q: "What is the average end-to-end throughput across 3 sequential links of 5 Mbps, 10 Mbps, and 15 Mbps?",
    opts: ["5 Mbps", "10 Mbps", "15 Mbps", "30 Mbps"],
    ans: [0],
    exp: "End-to-end throughput is limited by the bottleneck link: min(5, 10, 15) = 5 Mbps."
  },
  {
    ch: 5, n: 11, type: "multi",
    q: "Which statements characterize P2P compared to Client-Server architecture?",
    opts: [
      "Not all nodes need to be online simultaneously.",
      "No central management server is required.",
      "Nodes act as both clients and servers.",
      "Only one dedicated central server provides all data."
    ],
    ans: [0, 1, 2],
    exp: "P2P is decentralized; peers act symmetrically as clients/servers and can come and go freely."
  },
  {
    ch: 5, n: 12, type: "multi", flag: "corrected",
    q: "Which statements are TRUE about Circuit Switching?",
    opts: [
      "A connection must be set up before data transmission begins.",
      "All data travels along the same reserved path.",
      "Dedicated network resources are allocated for the session.",
      "Packets frequently arrive out of order."
    ],
    ans: [0, 1, 2],
    exp: "Corrected vs PDF: Circuit switching reserves a fixed path during setup, so data arrives strictly in order (never out-of-order)."
  },
  {
    ch: 5, n: 13, type: "single",
    q: "What is the main function of a self-learning switch?",
    opts: [
      "Forward frames intelligently to the correct host inside a LAN.",
      "Assign public IP addresses via DHCP.",
      "Route packets between different ASes using BGP.",
      "Compress HTTP responses."
    ],
    ans: [0],
    exp: "A self-learning switch builds a MAC→port table to forward Layer-2 frames inside a LAN."
  },
  {
    ch: 5, n: 14, type: "multi", flag: "corrected",
    q: "Which statements are TRUE about Root DNS servers?",
    opts: [
      "They manage referral information for Top-Level Domain (TLD) servers.",
      "They are deployed globally across many instances (anycast).",
      "They never respond to any DNS queries.",
      "Only one single physical machine exists worldwide."
    ],
    ans: [0, 1],
    exp: "Corrected vs PDF: Root servers DO answer DNS queries (returning referrals to TLD servers) and are replicated globally via anycast."
  },
  {
    ch: 5, n: 15, type: "single",
    q: "With a pulse rate of $2^{20}$ pulses/second using NRZ-L encoding, what is the data rate?",
    opts: ["0.5 Mbps", "1 Mbps", "2 Mbps", "4 Mbps"],
    ans: [1],
    exp: "NRZ-L carries 1 bit/pulse → $2^{20}\\text{ bits/s} \\approx 1\\text{ Mbps}$ (binary)."
  },
  {
    ch: 5, n: 16, type: "single",
    q: "Which is the correct bottom-to-top order of the 7 OSI layers?",
    opts: [
      "Physical → Data Link → Network → Transport → Session → Presentation → Application",
      "Application → Presentation → Session → Transport → Network → Data Link → Physical",
      "Physical → Network → Data Link → Transport → Session → Presentation → Application",
      "Physical → Data Link → Transport → Network → Presentation → Session → Application"
    ],
    ans: [0],
    exp: "Layers 1 to 7: Physical, Data Link, Network, Transport, Session, Presentation, Application."
  },
  {
    ch: 5, n: 17, type: "single",
    q: "Network routing algorithms fundamentally compute paths between:",
    opts: ["Two routers (across the network graph)", "Two CPU cores", "Two browser tabs", "Two pins on an RJ45 plug"],
    ans: [0],
    exp: "Routing algorithms find least-cost paths between routers in the network topology."
  },
  {
    ch: 5, n: 18, type: "single", flag: "typo",
    q: "An IPv4 payload of 5,354 bytes (20-byte header) crosses a link with MTU = 1,224 bytes. What is the last fragment payload size (exam calculation)?",
    opts: ["538 bytes", "554 bytes", "1200 bytes", "1204 bytes"],
    ans: [0],
    exp: "Exam note: max data $= 1224 - 20 = 1204\\text{ B}$ → $5354 - 4 \\times 1204 = 538\\text{ B}$. With strict 8-byte alignment ($1200\\text{ B/frag}$), last payload $= 5354 - 4 \\times 1200 = 554\\text{ B}$."
  },
  {
    ch: 5, n: 19, type: "multi",
    q: "What tasks does a UDP receiver perform when a datagram arrives?",
    opts: [
      "Checks the checksum for transmission errors.",
      "Delivers the payload to the right application using the destination port.",
      "Sends a cumulative TCP ACK back to the sender.",
      "Reorders out-of-order segments into a byte stream."
    ],
    ans: [0, 1],
    exp: "UDP checks errors via checksum and demultiplexes by port number; it sends no ACKs and does not reorder datagrams."
  },
  {
    ch: 5, n: 20, type: "single", flag: "corrected",
    q: "What is the very first message broadcast by a client joining a network to obtain an IP address via DHCP?",
    opts: ["DHCP Discover", "DHCP Offer", "DHCP Request", "DHCP ACK"],
    ans: [0],
    exp: "Corrected vs PDF: The 4-step DHCP DORA handshake starts with Discover → Offer → Request → ACK."
  },
  {
    ch: 5, n: 21, type: "single",
    q: "What is the primary purpose of line coding schemes like Manchester, NRZ-L, and Bipolar AMI?",
    opts: [
      "Represent digital data (bits) as physical signals for transmission.",
      "Assign IP addresses to hosts.",
      "Compress video streams.",
      "Encrypt passwords."
    ],
    ans: [0],
    exp: "Line coding converts binary bits into voltage/optical waveforms suitable for the physical medium."
  },
  {
    ch: 5, n: 22, type: "multi",
    q: "Which TCP control flags are used during connection termination (closing)?",
    opts: ["FIN", "ACK", "SYN", "URG"],
    ans: [0, 1],
    exp: "TCP closes a connection gracefully using a 4-way FIN/ACK exchange (SYN is used for opening)."
  },
  {
    ch: 5, n: 23, type: "single",
    q: "Which ARQ protocol retransmits ONLY the corrupted/lost packet rather than all subsequent packets?",
    opts: ["Selective Repeat", "Go-Back-N", "Stop-and-Wait", "CSMA/CD"],
    ans: [0],
    exp: "Selective Repeat buffers valid out-of-order packets and retransmits only the specific missing/errored ones."
  },
  {
    ch: 5, n: 24, type: "multi",
    q: "Which statements are TRUE about CSMA?",
    opts: [
      "It is a random-access protocol.",
      "Nodes listen to the channel before sending.",
      "It eliminates 100% of collisions regardless of propagation delay.",
      "It divides frequency spectrum into fixed bands."
    ],
    ans: [0, 1],
    exp: "CSMA is random access with carrier sensing ('listen before talk'); collisions can still occur due to propagation delay."
  },
  {
    ch: 5, n: 25, type: "multi",
    q: "What are the advantages of Circuit Switching?",
    opts: [
      "Guaranteed, predictable QoS (fixed bandwidth).",
      "Minimal intermediate switching delay once the circuit is established.",
      "Maximum efficiency for very bursty, intermittent web traffic.",
      "Zero setup time before sending the first bit."
    ],
    ans: [0, 1],
    exp: "After setup latency, circuit switching delivers constant reserved capacity with negligible queuing delay."
  },
  {
    ch: 5, n: 26, type: "single",
    q: "Which HTTP status code means 'Not Found' (requested resource does not exist on the server)?",
    opts: ["200", "302", "404", "503"],
    ans: [2],
    exp: "HTTP 404 indicates the requested resource could not be found."
  },
  {
    ch: 5, n: 27, type: "single",
    q: "What is the purpose of a checksum field?",
    opts: ["Error detection", "Flow control", "Congestion control", "IP routing"],
    ans: [0],
    exp: "Checksums detect bit corruption introduced during transmission or processing."
  },
  {
    ch: 5, n: 28, type: "single",
    q: "What is the 4-bit one's-complement checksum of 1110 0001 1101?",
    opts: ["0010", "1101", "0101", "1010"],
    ans: [0],
    exp: "1110 + 0001 = 1111. 1111 + 1101 = 11100 → wrap: 1101. One's complement of 1101 = 0010."
  },
  {
    ch: 5, n: 29, type: "single",
    q: "What is the 4-bit one's-complement checksum of 1000 0100 0110?",
    opts: ["0011", "1100", "1001", "0110"],
    ans: [1],
    exp: "1000 + 0100 = 1100. 1100 + 0110 = 10010 → wrap: 0011. One's complement of 0011 = 1100."
  },
  {
    ch: 5, n: 30, type: "single",
    q: "What is the broadcast address of 222.17.188.0/25?",
    opts: ["222.17.188.63", "222.17.188.127", "222.17.188.191", "222.17.188.255"],
    ans: [1],
    exp: "/25 has block size 128 (.0–.127) → broadcast address is 222.17.188.127."
  },
  {
    ch: 5, n: 31, type: "single",
    q: "What is the broadcast address of 199.163.32.0/27?",
    opts: ["199.163.32.15", "199.163.32.31", "199.163.32.63", "199.163.32.127"],
    ans: [1],
    exp: "/27 has block size 32 (.0–.31) → broadcast address is 199.163.32.31."
  },
  {
    ch: 5, n: 32, type: "single",
    q: "How many subnets are created when 172.31.0.0/16 is subnetted with mask 255.255.128.0 (/17)?",
    opts: ["2", "4", "8", "16"],
    ans: [0],
    exp: "Borrowed bits $= 17 - 16 = 1$ → $2^1 = 2$ subnets."
  },
  {
    ch: 5, n: 33, type: "single",
    q: "When a receiver processes a packet moving UP the protocol stack, each layer:",
    opts: [
      "Strips its own header and passes the payload to the upper layer.",
      "Adds another header before passing it up.",
      "Encrypts the packet again.",
      "Recomputes the DNS name."
    ],
    ans: [0],
    exp: "Decapsulation removes the layer's header at each step upward."
  },
  {
    ch: 5, n: 34, type: "single",
    q: "How does a host determine whether a destination IP address is inside its own local subnet?",
    opts: [
      "By comparing the network portions using its IP address and subnet mask (bitwise AND).",
      "By checking the destination MAC address first.",
      "By reading the HTTP cookie.",
      "By sending a TCP FIN packet."
    ],
    ans: [0],
    exp: "If (SrcIP AND Mask) === (DstIP AND Mask), the destination is local; otherwise it sends to the default gateway."
  },
  {
    ch: 5, n: 35, type: "single",
    q: "If 6 separate networks are interconnected by 5 routers, how many routing tables exist in total among those routers?",
    opts: ["5", "6", "11", "30"],
    ans: [0],
    exp: "Each router maintains its own routing table, so 5 routers = 5 routing tables."
  },
  {
    ch: 5, n: 36, type: "multi",
    q: "Which ARQ protocols retransmit packets when an error or timeout occurs?",
    opts: ["Stop-and-Wait", "Go-Back-N", "Simple UDP", "Unreliable ALOHA"],
    ans: [0, 1],
    exp: "Both Stop-and-Wait and Go-Back-N (as well as Selective Repeat) use ARQ retransmissions."
  },
  {
    ch: 5, n: 37, type: "single",
    q: "What is the main responsibility of the Physical Layer?",
    opts: [
      "Represent bits as physical signals and convert received signals back to bits.",
      "Manage end-to-end TCP sessions.",
      "Route IP packets across the Internet.",
      "Format HTML web pages."
    ],
    ans: [0],
    exp: "The Physical Layer handles raw bit transmission over the physical medium."
  },
  {
    ch: 5, n: 38, type: "single",
    q: "What is the standard well-known port number used by DNS?",
    opts: ["20", "25", "53", "80"],
    ans: [2],
    exp: "DNS uses port 53 (UDP for most queries, TCP for zone transfers and large responses)."
  },
  {
    ch: 5, n: 39, type: "single", flag: "corrected",
    q: "Which IPv4 header field identifies the upper-layer protocol (e.g., TCP = 6, UDP = 17) carried in the payload?",
    opts: ["Type of Service (ToS)", "Protocol", "Identification", "TTL"],
    ans: [1],
    exp: "Corrected vs PDF (student picked ToS): the Protocol field indicates which Transport/Network protocol owns the IP payload."
  },
  {
    ch: 5, n: 40, type: "multi", flag: "corrected",
    q: "What new features/improvements did HTTP/1.1 introduce compared to HTTP/1.0?",
    opts: [
      "Persistent connections (reusing one TCP connection by default).",
      "Request pipelining.",
      "Additional request methods (e.g., PUT, DELETE, OPTIONS, TRACE).",
      "A built-in reliable delivery mechanism replacing TCP."
    ],
    ans: [0, 1, 2],
    exp: "Corrected vs PDF: Reliable delivery is provided by TCP, NOT HTTP/1.1. HTTP/1.1 added persistent connections, pipelining, and extra methods."
  }
];
