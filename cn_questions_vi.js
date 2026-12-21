const CN_CHAPTERS_VI = {
  1: "Phần 1: Cuối kỳ 2022-2 (IT3080E)",
  2: "Phần 2: MOOC IT3080 (2022-1)",
  3: "Phần 3: Giữa kỳ Đề B (IT)",
  4: "Phần 4: IT3080E (21/6/2022)",
  5: "Phần 5: Cuối kỳ Kíp 3.1 (2022-1)"
};

const CN_QUESTIONS_VI = {
  "1-1": {
    q: "Những phát biểu nào sau đây ĐÚNG về tiện ích traceroute?",
    opts: [
      "Nó đo độ trễ lan truyền (RTT) đến từng chặng (hop) trên đường đi.",
      "Nó hiển thị các nút trung gian (bộ định tuyến) giữa nguồn và đích.",
      "Nó dựa vào quá trình bắt tay ba bước của TCP để phát hiện các bộ định tuyến.",
      "Nó tự động dừng sau 3 giây bất kể số chặng.",
      "Nó chỉ có thể hiển thị tên miền, không bao giờ hiển thị địa chỉ IP."
    ],
    exp: "Traceroute gửi các gói tin với giá trị TTL tăng dần để phát hiện các bộ định tuyến trung gian và đo độ trễ khứ hồi (RTT) đến từng chặng."
  },
  "1-2": {
    q: "Máy chủ DNS tên miền cấp cao nhất (TLD) chủ yếu quản lý thông tin nào?",
    opts: [
      "Địa chỉ IP của tất cả các máy trạm người dùng cuối trên Internet.",
      "Thông tin về các máy chủ DNS có thẩm quyền (Authoritative DNS) cho các tên miền thuộc TLD đó.",
      "Ánh xạ ARP trong mạng LAN cục bộ giữa địa chỉ IP và MAC.",
      "Bảng định tuyến cho việc thiết lập ngang hàng BGP liên miền."
    ],
    exp: "Các máy chủ TLD (ví dụ: .com, .org, .vn) biết máy chủ DNS có thẩm quyền nào lưu trữ bản ghi cho các tên miền cụ thể."
  },
  "1-3": {
    q: "Những phát biểu nào sau đây ĐÚNG về các cấu trúc liên kết mạng?",
    opts: [
      "Trong liên kết điểm-nối-điểm (P2P), liên kết nối chính xác 2 nút.",
      "Trong liên kết điểm-đa-điểm, tất cả các nút được kết nối chia sẻ chung một môi trường truyền dẫn.",
      "Trong liên kết điểm-nối-điểm, mọi khung tin (frame) đều phải được quảng bá đến tất cả các nút trong mạng.",
      "Cấu trúc mạng hình sao (star) không cần thiết bị kết nối trung tâm."
    ],
    exp: "Liên kết điểm-nối-điểm kết nối riêng một cặp nút; liên kết điểm-đa-điểm chia sẻ chung một môi trường truyền dẫn."
  },
  "1-4": {
    q: "Trong cơ chế kiểm soát luồng dùng cửa sổ trượt (sliding window), ràng buộc chính mà giao thức áp đặt là gì?",
    opts: [
      "Luôn cho phép bên gửi truyền tối đa bằng tổng kích thước bộ đệm của bên nhận.",
      "Không cho phép bên gửi truyền nhiều dữ liệu hơn phần không gian trống còn lại trong bộ đệm của bên nhận.",
      "Bắt buộc bên gửi phải chờ một bản tin ACK sau mỗi byte.",
      "Đặt cửa sổ của bên gửi bằng đúng giá trị MTU của mạng."
    ],
    exp: "Đính chính so với PDF (vốn nêu tổng kích thước bộ đệm): kiểm soát luồng đảm bảo bên gửi không bao giờ vượt quá phần không gian bộ đệm TRỐNG (khả dụng) của bên nhận (cửa sổ quảng bá, rwnd) để tránh tràn bộ đệm."
  },
  "1-5": {
    q: "Những mục nào có thể thuộc phần đầu (header) giao thức của gói tin trong mô hình OSI?",
    opts: [
      "Thông tin điều khiển của tầng hiện tại (ví dụ: số thứ tự).",
      "Kích thước/độ dài của gói tin.",
      "Các trường địa chỉ/header được sử dụng bởi giao thức của tầng đó.",
      "Toàn bộ dữ liệu tải (payload) không chỉnh sửa của gói tin tầng trên."
    ],
    exp: "Header chứa siêu dữ liệu điều khiển (số thứ tự, địa chỉ, kích thước gói tin, các cờ). Gói tin tầng trên được đóng gói làm payload, không phải một phần của header."
  },
  "1-6": {
    q: "Những giao thức ARQ nào yêu cầu đánh số thứ tự gói tin?",
    opts: [
      "Selective Repeat (Selective Reject)",
      "Go-Back-N",
      "Gửi tràn đơn giản không có xác nhận (unacknowledged flooding)",
      "Chuyển mạch kênh (Circuit switching)"
    ],
    exp: "Cả Go-Back-N và Selective Repeat đều truyền ống dẫn (pipeline) nhiều gói tin đang trên đường truyền nên cần số thứ tự để theo dõi thứ tự và xác nhận."
  },
  "1-7": {
    q: "Những chức năng nào thuộc về bộ chuyển mạch (switch) tầng 2 (chứ không phải bộ định tuyến)?",
    opts: [
      "Chuyển tiếp các khung tin (frame) giữa các nút trong cùng một mạng cục bộ (LAN).",
      "Duy trì bảng MAC tự học ánh xạ địa chỉ MAC với các cổng.",
      "Kiểm tra địa chỉ MAC trong header Ethernet để đưa ra quyết định chuyển tiếp.",
      "Xác định đường đi tối ưu giữa các mạng IP khác nhau bằng bảng định tuyến."
    ],
    exp: "Bộ chuyển mạch hoạt động ở tầng 2 sử dụng địa chỉ MAC và bảng MAC tự học bên trong mạng LAN. Bộ định tuyến hoạt động ở tầng 3 sử dụng địa chỉ IP và bảng định tuyến."
  },
  "1-8": {
    q: "Những phát biểu nào mô tả đặc điểm của kiến trúc ngang hàng (P2P)?",
    opts: [
      "Không có máy chủ quản lý trung tâm.",
      "Dễ dàng mở rộng quy mô khi có thêm các nút ngang hàng đóng góp tài nguyên.",
      "Tất cả các nút ngang hàng phải luôn trực tuyến liên tục mọi lúc.",
      "Chỉ các máy chủ trung tâm dữ liệu chuyên dụng mới có thể tải tệp lên."
    ],
    exp: "Hệ thống P2P có khả năng tự mở rộng và phi tập trung (không có quản lý trung tâm); các nút ngang hàng vừa đóng vai trò máy khách vừa là máy chủ và có thể tham gia/rời mạng linh hoạt."
  },
  "1-9": {
    q: "Sử dụng giao thức Stop-and-Wait ARQ, gửi một tệp 10.000 byte thành các gói 1.000 byte (header = 0 B) qua liên kết 1 Mbps với RTT = 100 ms. Tổng thời gian truyền (không có lỗi) là bao nhiêu?",
    opts: [
      "1000 ms",
      "1010 ms",
      "1080 ms",
      "1100 ms"
    ],
    exp: "Đính chính so với PDF (1010 ms): có 10 gói tin. Mỗi gói mất $\\displaystyle T_{\\text{tx}} = \\frac{1000 \\times 8}{10^6} = 8\\text{ ms}$, cộng thêm $\\text{RTT} = 100\\text{ ms}$ → $10 \\times (100 + 8) = 1080\\text{ ms}$."
  },
  "1-10": {
    q: "Với tốc độ xung (symbol) cố định, những phương pháp mã hóa đường truyền nào đạt tốc độ bit dữ liệu cao hơn mã hóa Manchester?",
    opts: [
      "NRZ-L và Bipolar AMI",
      "Chỉ Differential Manchester",
      "Mã hóa Manchester có tốc độ bit trên mỗi xung cao nhất",
      "Không có phương pháp nào được nêu"
    ],
    exp: "Manchester cần tới 2 lần chuyển đổi tín hiệu cho mỗi bit (0,5 bit/xung), trong khi NRZ-L và Bipolar AMI mang 1 bit trên mỗi xung — gấp đôi tốc độ bit với cùng tốc độ xung."
  },
  "1-11": {
    q: "Những giao thức nào sau đây thuộc tầng Giao vận (Transport)?",
    opts: [
      "TCP",
      "UDP",
      "IP",
      "ARP",
      "ICMP"
    ],
    exp: "TCP và UDP hoạt động ở tầng Giao vận. IP, ARP và ICMP hoạt động ở tầng Mạng / ranh giới tầng Liên kết dữ liệu - tầng Mạng."
  },
  "1-12": {
    q: "Khi nào máy chủ DHCP gửi bản tin DHCP ACK?",
    opts: [
      "Khi máy khách đăng ký (yêu cầu) một địa chỉ IP sau khi nhận được DHCP Offer.",
      "Khi máy khách gia hạn thời gian thuê địa chỉ IP đã được cấp phát.",
      "Khi máy khách mới khởi động, chưa có địa chỉ IP và phát quảng bá tìm kiếm.",
      "Khi một bộ định tuyến gặp giá trị TTL = 0."
    ],
    exp: "DHCP ACK xác nhận hợp đồng thuê cả sau khi máy khách gửi DHCP Request tiếp theo bản tin Offer, lẫn khi gia hạn thời gian thuê."
  },
  "1-13": {
    q: "Bỏ qua mất gói và chi phí header, thông lượng tối đa của giao thức cửa sổ trượt kích thước cửa sổ N so với Stop-and-Wait như thế nào?",
    opts: [
      "Cao hơn khoảng N lần",
      "Cao khoảng $1/N$ lần",
      "Cao hơn khoảng $N^2$ lần",
      "Giống hệt nhau"
    ],
    exp: "Truyền ống dẫn (pipelining) N khung tin chưa xác nhận trong mỗi RTT làm tăng hiệu suất sử dụng đường truyền và thông lượng lên tối đa N lần so với Stop-and-Wait (bị chặn bởi mức sử dụng liên kết 100%)."
  },
  "1-14": {
    q: "Khi một gói tin đi qua nút trung gian (switch hoặc router), các tầng giao thức được duyệt theo thứ tự nào?",
    opts: [
      "Ứng dụng → Vật lý → Ứng dụng",
      "Vật lý → Tầng trên (Liên kết dữ liệu / Mạng) → Vật lý",
      "Giao vận → Mạng → Vật lý",
      "Vật lý → Ứng dụng → Vật lý"
    ],
    exp: "Các thiết bị trung gian chỉ mở gói (decapsulate) lên đến tầng hoạt động của chúng (tầng 2 đối với switch, tầng 3 đối với router) rồi đóng gói lại xuống tầng Vật lý."
  },
  "1-15": {
    q: "Những phát biểu nào sau đây ĐÚNG về BGP (Border Gateway Protocol)?",
    opts: [
      "Nó ưu tiên chính sách định tuyến hơn các chỉ số hiệu năng thuần túy.",
      "Nó là giao thức định tuyến theo vector đường dẫn (path-vector).",
      "Nó chỉ được sử dụng bên trong một Hệ tự trị (AS) duy nhất.",
      "Nó thay thế ARP trong các mạng LAN Ethernet."
    ],
    exp: "BGP là giao thức vector đường dẫn liên AS của Internet; các AS lựa chọn tuyến đường dựa trên chính sách kinh doanh/bảo mật thay vì chỉ dựa vào số chặng ngắn nhất."
  },
  "1-16": {
    q: "Giao thức đa truy cập nào cho phép các nút lắng nghe kênh truyền trước khi gửi để giảm xung đột?",
    opts: [
      "ALOHA",
      "CSMA",
      "FDMA",
      "Token Bus"
    ],
    exp: "CSMA (Carrier Sense Multiple Access) lắng nghe trước khi gửi. ALOHA gửi ngay cả khi kênh đang bận; Token Bus hoạt động theo lượt tuần tự; FDMA phân chia tần số."
  },
  "1-17": {
    q: "Mục đích chính của trường TTL (Time-To-Live) trong header IPv4 là gì?",
    opts: [
      "Để mã hóa dữ liệu tải (payload) của gói tin.",
      "Để tránh gói tin bị lặp vô hạn trong mạng IP.",
      "Để đảm bảo chuyển phát gói tin đúng thứ tự.",
      "Để đo băng thông liên kết theo Mbps."
    ],
    exp: "Mỗi bộ định tuyến giảm TTL đi 1; khi TTL về 0, bộ định tuyến loại bỏ gói tin và trả về thông báo ICMP Time Exceeded, ngăn chặn vòng lặp định tuyến vô tận."
  },
  "1-18": {
    q: "Khi địa chỉ IP đích của gói tin khớp với nhiều hàng trong bảng chuyển tiếp của bộ định tuyến, hàng nào sẽ được chọn?",
    opts: [
      "Hàng đầu tiên trong bảng.",
      "Hàng có mặt nạ mạng con (subnet mask) nhỏ nhất.",
      "Hàng có mặt nạ mạng con lớn nhất (so khớp tiền tố dài nhất).",
      "Hàng có địa chỉ IP chặng kế tiếp (next-hop) thấp nhất."
    ],
    exp: "Bộ định tuyến luôn áp dụng quy tắc so khớp tiền tố dài nhất (Longest Prefix Match) — chọn tuyến cụ thể nhất (mặt nạ mạng con / độ dài tiền tố lớn nhất)."
  },
  "1-19": {
    q: "Một switch nhận được khung tin có MAC nguồn 12-12-12-ab-ab-ab và MAC đích 11-11-11-dd-dd-dd (KHÔNG có trong bảng MAC của nó). Switch sẽ thực hiện những hành động nào?",
    opts: [
      "Quảng bá (flood) khung tin ra tất cả các cổng ngoại trừ cổng nhận vào.",
      "Thêm MAC nguồn 12-12-12-ab-ab-ab (cùng với cổng nhận vào) vào bảng MAC.",
      "Loại bỏ khung tin ngay lập tức.",
      "Chỉ gửi khung tin đến bộ định tuyến cổng mặc định (default gateway)."
    ],
    exp: "Khi gặp đích unicast chưa biết, switch tự học sẽ ghi nhớ ánh xạ MAC nguồn→cổng và gửi tràn (flood) khung tin ra tất cả các cổng khác."
  },
  "1-20": {
    q: "Những phát biểu nào sau đây SAI về cơ chế kiểm soát tắc nghẽn TCP?",
    opts: [
      "ssthresh tự động thay đổi theo băng thông liên kết và được cập nhật định kỳ.",
      "Khi nhận được 3 ACK trùng lặp, cwnd luôn được đặt lại về 1 MSS.",
      "Sau 3 ACK trùng lặp, TCP lập tức quay trở lại trạng thái Slow Start.",
      "Trong giai đoạn Slow Start, cwnd tăng theo hàm mũ sau mỗi RTT."
    ],
    exp: "Đính chính so với PDF: ssthresh được cập nhật khi xảy ra sự kiện tắc nghẽn (không phải định kỳ theo băng thông); 3 ACK trùng lặp kích hoạt Fast Recovery khiến cwnd giảm một nửa (không đặt lại về 1 MSS, và KHÔNG quay lại Slow Start — chỉ khi timeout mới đặt cwnd về 1 MSS và vào Slow Start)."
  },
  "1-21": {
    q: "Tại sao các ứng dụng phát trực tuyến video thời gian thực thường ưu tiên UDP hơn TCP?",
    opts: [
      "UDP có header nhỏ hơn và chi phí phụ thấp hơn (hiệu quả tốt hơn).",
      "Phát video trực tuyến có thể chấp nhận mất gói nhỏ và không cần độ tin cậy 100%.",
      "UDP cung cấp băng thông vật lý lớn hơn trên cùng một đường truyền.",
      "UDP đảm bảo không bao giờ mất gói."
    ],
    exp: "Đính chính so với PDF: UDP không thể làm tăng băng thông vật lý của liên kết! Nó được ưu tiên vì header 8 byte có chi phí phụ thấp hơn và tránh độ trễ truyền lại của TCP đối với luồng dữ liệu chấp nhận mất gói."
  },
  "1-22": {
    q: "Thứ tự nào liệt kê các phương pháp phát hiện lỗi theo khả năng phát hiện GIẢM DẦN?",
    opts: [
      "Parity, Checksum 8-bit, CRC-12",
      "Checksum 8-bit, Parity, CRC-12",
      "CRC-12, Checksum 8-bit, Parity",
      "CRC-12, Parity, Checksum 8-bit"
    ],
    exp: "Đính chính so với PDF: CRC-12 mạnh nhất (bắt được lỗi chùm lên tới 12 bit), tiếp theo là checksum 8-bit, và cuối cùng là bit chẵn lẻ Parity đơn (yếu nhất)."
  },
  "1-23": {
    q: "Trong giao thức Go-Back-N với kích thước cửa sổ 5, bên gửi gửi pk0–pk4 và pk2 bị hỏng/mất. Những phát biểu nào sau đây SAI?",
    opts: [
      "Bên nhận gửi ack0, ack1, ack3, ack4.",
      "Bên gửi chỉ truyền lại duy nhất pk2.",
      "Bên nhận loại bỏ các gói tin đến sai thứ tự là pk3 và pk4.",
      "Bên gửi truyền lại pk2, pk3 và pk4."
    ],
    exp: "Đính chính so với PDF: GBN dùng ACK tích lũy và loại bỏ các gói đến sai thứ tự (nên bên nhận KHÔNG gửi ack3, ack4), và bên gửi phải quay lại truyền lại pk2, pk3 và pk4 (KHÔNG phải chỉ pk2)."
  },
  "1-24": {
    q: "Những phát biểu nào sau đây ĐÚNG về cookie HTTP?",
    opts: [
      "Chúng giúp duy trì trạng thái trên nền giao thức HTTP phi trạng thái (stateless).",
      "Chúng thường được dùng cho xác thực, quản lý phiên và giỏ hàng thương mại điện tử.",
      "Chúng chỉ được lưu trữ bên trong ROM của máy chủ web và không bao giờ lưu trên trình duyệt máy khách.",
      "Chúng thay thế TCP làm giao thức tầng giao vận cho HTTPS."
    ],
    exp: "Cookie giải quyết tính phi trạng thái của HTTP cho phiên làm việc/xác thực/giỏ hàng và được lưu trữ trên trình duyệt của người dùng."
  },
  "1-25": {
    q: "Một dạng sóng mã đường truyền sử dụng các mức +V, 0 và -V, trong đó bit 0 được biểu diễn bằng 0V và các bit 1 liên tiếp luân phiên giữa +V và -V. Đây là mã hóa gì?",
    opts: [
      "NRZ-L",
      "Manchester",
      "Bipolar AMI",
      "Differential Manchester"
    ],
    exp: "Bipolar AMI (Alternate Mark Inversion) mã hóa bit 0 bằng mức điện áp 0 và luân phiên các bit 1 giữa +V và -V để triệt tiêu thành phần một chiều (DC)."
  },
  "1-26": {
    q: "Những phát biểu nào sau đây ĐÚNG về các ứng dụng mạng ở tầng Ứng dụng?",
    opts: [
      "Chúng giao tiếp thông qua các socket.",
      "Chúng chỉ chạy trên các hệ thống đầu cuối (host), không chạy trên các bộ định tuyến lõi.",
      "Chúng phải chạy trên mọi bộ chuyển mạch trung gian dọc theo đường đi.",
      "Chúng điều khiển trực tiếp các mức điện áp ở tầng Vật lý."
    ],
    exp: "Các ứng dụng mạng nằm trên hệ thống đầu cuối và trao đổi thông điệp thông qua socket do hệ điều hành cung cấp."
  },
  "1-27": {
    q: "Những đặc điểm nào thuộc về chuyển mạch gói (chứ không phải chuyển mạch kênh)?",
    opts: [
      "Thông điệp được chia thành các gói tin nhỏ hơn trước khi truyền.",
      "Các gói tin được lưu tạm thời và chuyển tiếp bên trong các switch/router.",
      "Các gói tin có thể đi qua các liên kết khác nhau để đến đích.",
      "Các liên kết chuyên dụng luôn được dành riêng cho toàn bộ phiên làm việc."
    ],
    exp: "Chuyển mạch gói chia dữ liệu thành các gói, dùng cơ chế lưu và chuyển tiếp (store-and-forward) và có thể định tuyến gói tin động qua nhiều đường khác nhau. Chuyển mạch kênh dành riêng một đường truyền cố định."
  },
  "1-28": {
    q: "Những phát biểu nào sau đây ĐÚNG về NAT Overloading (PAT / Port Address Translation)?",
    opts: [
      "Các địa chỉ IP riêng (private) được chuyển đổi động sang một địa chỉ IP công cộng (public).",
      "Mỗi luồng ứng dụng cục bộ được ánh xạ tới một cổng (port) riêng biệt trên địa chỉ IP công cộng dùng chung.",
      "Mỗi địa chỉ IP riêng luôn được chuyển đổi thành một địa chỉ IP công cộng chuyên dụng duy nhất.",
      "Nó loại bỏ nhu cầu sử dụng địa chỉ IP bên trong mạng LAN."
    ],
    exp: "Đính chính so với PDF: PAT cho phép nhiều máy trạm dùng IP riêng chia sẻ MỘT (hoặc một nhóm nhỏ) IP công cộng bằng cách phân biệt các luồng qua số cổng — KHÔNG phải cấp cho mỗi máy trạm một IP công cộng riêng."
  },
  "1-29": {
    q: "Những địa chỉ IPv4 nào sau đây KHÔNG được phép gán làm địa chỉ IP unicast công cộng?",
    opts: [
      "10.20.10.1",
      "172.20.10.1",
      "192.168.10.1",
      "225.34.6.8",
      "140.50.10.1"
    ],
    exp: "10.0.0.0/8, 172.16.0.0/12 và 192.168.0.0/16 là các dải IP riêng theo RFC 1918; 225.34.6.8 thuộc lớp D multicast (224.0.0.0/4). Chỉ có 140.50.10.1 là địa chỉ IP unicast công cộng hợp lệ."
  },
  "1-30": {
    q: "Địa chỉ MAC được sử dụng để định danh các nút giao tiếp trong phạm vi nào?",
    opts: [
      "Các nút kết nối trực tiếp trên cùng một liên kết.",
      "Các nút kết nối thông qua các switch tầng 2 trong cùng một mạng LAN.",
      "Đầu-cuối (end-to-end) đi qua nhiều bộ định tuyến trên Internet toàn cầu.",
      "Bên trong header của yêu cầu HTTP."
    ],
    exp: "Địa chỉ MAC có phạm vi cục bộ (từng chặng / một mạng LAN); các bộ định tuyến bóc và thay thế header tầng 2 ở mỗi chặng."
  },
  "1-31": {
    q: "Tại sao giao thức hướng kết nối thường được coi là đáng tin cậy hơn giao thức phi kết nối?",
    opts: [
      "Nó đảm bảo bên nhận đã sẵn sàng và đồng ý nhận dữ liệu trước khi truyền.",
      "Nó bỏ qua nhu cầu sử dụng địa chỉ IP.",
      "Nó sử dụng header nhỏ hơn UDP.",
      "Nó đảm bảo tốc độ lan truyền nhanh hơn trong cáp đồng."
    ],
    exp: "Các giao thức hướng kết nối (như TCP) thực hiện quá trình bắt tay để xác nhận bên kia có thể liên lạc được và sẵn sàng trước khi gửi dữ liệu người dùng."
  },
  "1-32": {
    q: "Trường nào trong header tầng Giao vận xác định tiến trình ứng dụng gửi?",
    opts: [
      "Cổng đích (Destination port)",
      "Cổng nguồn (Source port)",
      "Số thứ tự (Sequence number)",
      "TTL"
    ],
    exp: "Cổng nguồn xác định ứng dụng/socket gửi; Cổng đích xác định ứng dụng nhận."
  },
  "1-33": {
    q: "Mã trạng thái phản hồi HTTP nào cho biết tài nguyên được yêu cầu đã được tìm thấy và trả về thành công?",
    opts: [
      "200",
      "301",
      "400",
      "404",
      "500"
    ],
    exp: "HTTP 200 OK có nghĩa là yêu cầu thành công và tài nguyên đã được trả về."
  },
  "1-34": {
    q: "Một mạng WiFi phủ sóng một quán cà phê đơn lẻ được phân loại là loại mạng nào?",
    opts: [
      "PAN",
      "LAN",
      "MAN",
      "WAN"
    ],
    exp: "Mạng trong một tòa nhà đơn lẻ hoặc một quán cà phê là mạng cục bộ (LAN - Local Area Network)."
  },
  "1-35": {
    q: "Tỷ lệ lỗi bit (BER) nào cho thấy kênh truyền tốt hơn (sạch hơn)?",
    opts: [
      "$10^{-6}$ tốt hơn $5 \\times 10^{-6}$",
      "$5 \\times 10^{-6}$ tốt hơn $10^{-6}$",
      "Cả hai như nhau",
      "BER không dùng để đo chất lượng lỗi"
    ],
    exp: "BER thấp hơn nghĩa là ít lỗi bit hơn trên mỗi bit truyền đi; $10^{-6}$ (1 lỗi trên 1.000.000 bit) tốt hơn $5\\times$ so với $5 \\times 10^{-6}$."
  },
  "1-36": {
    q: "Cổng TCP chuẩn (well-known port) được FTP sử dụng để truyền dữ liệu là gì?",
    opts: [
      "20",
      "21",
      "22",
      "23",
      "80"
    ],
    exp: "FTP sử dụng cổng 21 cho lệnh điều khiển và cổng 20 để truyền dữ liệu ở chế độ chủ động (active mode)."
  },
  "1-37": {
    q: "Những phát biểu nào sau đây ĐÚNG về định tuyến trạng thái liên kết (Link-State, ví dụ: OSPF)?",
    opts: [
      "Các bộ định tuyến phát tràn/trao đổi thông tin về trạng thái của các liên kết kết nối trực tiếp với chúng.",
      "Mỗi bộ định tuyến xây dựng một bản đồ cấu trúc liên kết hoàn chỉnh (có thể chứa thông tin về mọi liên kết trong vùng).",
      "Các bộ định tuyến chỉ chia sẻ toàn bộ bảng định tuyến của mình với các láng giềng trực tiếp như RIP.",
      "Nó chỉ là giao thức định tuyến liên miền (ngoại miền)."
    ],
    exp: "Đính chính so với PDF: các bộ định tuyến trạng thái liên kết phát quảng bá gói tin trạng thái liên kết (LSA) để mọi bộ định tuyến có toàn bộ đồ thị liên kết và chạy thuật toán đường đi ngắn nhất Dijkstra."
  },
  "1-38": {
    q: "Host A gửi một phân đoạn (segment) TCP đến Host B với Seq = 100, ACK = 200 và độ dài payload = 1.000 byte. Host B sẽ gửi các giá trị Seq và ACK nào trong phản hồi của nó?",
    opts: [
      "Seq = 1100, ACK = 200",
      "Seq = 200, ACK = 1100",
      "Seq = 200, ACK = 1000",
      "Seq = 100, ACK = 1200"
    ],
    exp: "Giá trị Seq tiếp theo của B là byte mà A đã xác nhận (200), và ACK của B xác nhận toàn bộ các byte đã nhận từ A (100 + 1000 = 1100)."
  },
  "1-39": {
    q: "Yếu tố nào sau đây KHÔNG được định nghĩa bởi một giao thức mạng?",
    opts: [
      "Định dạng thông điệp",
      "Các quy tắc xử lý thông điệp nhận được",
      "Thứ tự và thủ tục gửi/nhận",
      "Không có đáp án đúng (cả ba đều được định nghĩa bởi giao thức)"
    ],
    exp: "Đính chính so với PDF: một giao thức quy định cú pháp (định dạng), ngữ nghĩa (xử lý/hành động) và thời điểm/trình tự (thứ tự gửi/nhận). Do đó cả ba đều được định nghĩa."
  },
  "1-40": {
    q: "Những phương thức đa truy cập nào có thể được sử dụng trên cấu trúc mạng Bus dùng chung?",
    opts: [
      "CSMA",
      "FDMA",
      "Token Bus",
      "Đường thuê riêng điểm-nối-điểm"
    ],
    exp: "CSMA (truy cập ngẫu nhiên), FDMA (phân chia kênh) và Token Bus (luân phiên) đều dùng để điều phối truy cập chung trên bus."
  },
  "1-41": {
    q: "Mặt nạ mạng con (subnet mask) tối thiểu (chặt chẽ nhất hợp lệ) cần thiết để chứa 122 host trong một mạng con là gì?",
    opts: [
      "254.0.0.0",
      "255.255.255.0 (/24)",
      "255.255.255.128 (/25)",
      "255.255.255.192 (/26)"
    ],
    exp: "Đính chính so với PDF (254.0.0.0): $2^7 - 2 = 126$ host khả dụng $\\geq 122$, nên cần 7 bit host → /25 → 255.255.255.128."
  },
  "1-42": {
    q: "Một gói tin IPv4 có 5.246 byte dữ liệu tải (payload), header IP = 20 byte và đi qua một liên kết có MTU = 1.192 byte. Kích thước payload của mảnh cuối cùng là bao nhiêu (theo cách tính của đề thi)?",
    opts: [
      "558 byte",
      "574 byte",
      "1172 byte",
      "1192 byte"
    ],
    exp: "Ghi chú đề thi: dữ liệu tối đa $= 1192 - 20 = 1172\\text{ B}$. Đề thi kỳ vọng $5246 - 4 \\times 1172 = 558\\text{ B}$. Nếu tuân thủ chặt chẽ quy tắc căn chỉnh 8 byte của RFC 791 thì mỗi mảnh không phải cuối chứa $1168\\text{ B}$ → payload mảnh cuối $= 5246 - 4 \\times 1168 = 574\\text{ B}$."
  },
  "1-43": {
    q: "Địa chỉ quảng bá (broadcast) của mạng con 219.131.107.0/26 là gì?",
    opts: [
      "219.131.107.31",
      "219.131.107.63",
      "219.131.107.127",
      "219.131.107.255"
    ],
    exp: "Tiền tố /26 có kích thước khối 64 (6 bit host). Dải mạng con là .0–.63, nên địa chỉ quảng bá = 219.131.107.63."
  },
  "1-44": {
    q: "Có bao nhiêu mạng con được tạo ra khi chia mạng con cho 172.19.0.0/16 với mặt nạ 255.255.192.0 (/18)?",
    opts: [
      "2",
      "4",
      "8",
      "16"
    ],
    exp: "Số bit mượn $= 18 - 16 = 2$ bit → $2^2 = 4$ mạng con."
  },
  "1-45": {
    q: "Giá trị checksum bù 1 (one's-complement) 4-bit cho dữ liệu nhị phân 1111 1001 0011 là bao nhiêu?",
    opts: [
      "0011",
      "1100",
      "1010",
      "0101"
    ],
    exp: "Tổng: 1111 + 1001 = 11000 → cộng vòng bit nhớ: 1000 + 1 = 1001. Cộng 0011: 1001 + 0011 = 1100. Bù 1 của 1100 = 0011."
  },
  "2-1": {
    q: "Điều gì xảy ra nếu MTU (Maximum Transmission Unit) được đặt quá nhỏ?",
    opts: [
      "Hiệu suất truyền dẫn giảm do chi phí phụ của header cố định trên mỗi gói tin.",
      "Kích thước header tự động giảm về 0.",
      "Tốc độ lan truyền tăng vượt tốc độ ánh sáng.",
      "Không bao giờ có gói tin nào cần hợp nhất lại."
    ],
    exp: "MTU nhỏ hơn đồng nghĩa với nhiều gói tin hơn cho cùng một lượng dữ liệu, làm tăng tổng tỷ lệ header trên dữ liệu và giảm hiệu suất truyền."
  },
  "2-2": {
    q: "Thuật ngữ nào mô tả lượng dữ liệu tối đa có thể truyền qua một liên kết truyền thông trên một đơn vị thời gian?",
    opts: [
      "Độ trễ (Latency)",
      "Biến thiên độ trễ (Jitter)",
      "Băng thông (Bandwidth)",
      "Mất gói (Packet loss)"
    ],
    exp: "Băng thông là tốc độ truyền dữ liệu tối đa (ví dụ: bps, Mbps, Gbps) của một liên kết."
  },
  "2-3": {
    q: "Môi trường truyền dẫn nào cung cấp băng thông cao nhất và độ suy hao thấp nhất trên khoảng cách xa?",
    opts: [
      "Cáp xoắn đôi",
      "Cáp đồng trục",
      "Cáp quang",
      "Cáp đồng không bọc chống nhiễu"
    ],
    exp: "Cáp quang hỗ trợ băng thông cao nhất và khoảng cách xa nhất với tổn hao tín hiệu tối thiểu."
  },
  "2-4": {
    q: "Những nhược điểm chính của cáp quang là gì?",
    opts: [
      "Chi phí cao hơn so với cáp đồng",
      "Lắp đặt và hàn nối phức tạp",
      "Dễ vỡ / dễ hư hỏng khi bị uốn cong",
      "Rất nhạy cảm với nhiễu điện từ (EMI)"
    ],
    exp: "Cáp quang miễn nhiễm với nhiễu điện từ (EMI) — nhược điểm của nó là chi phí, độ phức tạp khi lắp đặt và độ giòn cơ học."
  },
  "2-5": {
    q: "Mã hóa Manchester và Differential Manchester giữ đồng bộ đồng hồ giữa bên gửi và bên nhận bằng cách nào?",
    opts: [
      "Chúng luôn có một lần chuyển đổi tín hiệu ở chính giữa mỗi chu kỳ bit.",
      "Chúng gửi một dây đồng hồ riêng bên trong mỗi khung tin Ethernet.",
      "Chúng sử dụng ba mức điện áp (+V, 0, -V).",
      "Chúng cấm quá hai bit 0 liên tiếp."
    ],
    exp: "Sự chuyển đổi tín hiệu đảm bảo ở giữa mỗi bit mang lại khả năng tự đồng bộ đồng hồ tích hợp sẵn."
  },
  "2-6": {
    q: "Những phát biểu nào sau đây ĐÚNG về địa chỉ MAC Ethernet?",
    opts: [
      "Nó dài 48 bit.",
      "24 bit đầu tiên xác định nhà sản xuất (OUI).",
      "Nó được phân cấp theo vùng địa lý.",
      "Nó dài 32 bit giống IPv4."
    ],
    exp: "Địa chỉ MAC dài 48 bit (6 byte); 24 bit đầu là Mã định danh duy nhất của tổ chức (OUI)."
  },
  "2-7": {
    q: "Kỹ thuật ghép kênh nào được sử dụng trong ADSL để chia sẻ đường dây điện thoại bằng đồng giữa các kênh thoại, tải lên (upstream) và tải xuống (downstream)?",
    opts: [
      "TDMA",
      "FDMA",
      "Truyền thẻ bài (Token passing)",
      "CSMA/CD"
    ],
    exp: "ADSL chia đường dây đồng thành các dải tần số riêng biệt (thoại, tải lên, tải xuống) bằng kỹ thuật FDMA/FDM."
  },
  "2-8": {
    q: "Tại sao xung đột vẫn có thể xảy ra trong CSMA ngay cả khi mọi trạm đều lắng nghe trước khi truyền?",
    opts: [
      "Độ trễ lan truyền khiến hai nút cùng cảm nhận kênh rảnh tại cùng một thời điểm.",
      "Các switch cố tình làm hỏng khung tin.",
      "Các địa chỉ IP không phải là duy nhất.",
      "TCP vô hiệu hóa chức năng phát hiện xung đột."
    ],
    exp: "Do tín hiệu cần một khoảng thời gian hữu hạn để truyền qua môi trường, một nút có thể bắt đầu truyền trước khi tín hiệu của nút khác kịp tới nơi."
  },
  "2-9": {
    q: "Một switch hiện chỉ biết B → cổng 2. Host A ở cổng 1 gửi một khung tin đến đích D (chưa biết). Switch sẽ làm gì?",
    opts: [
      "Cập nhật bảng MAC với mục A → cổng 1.",
      "Gửi tràn (flood) khung tin ra tất cả các cổng khác (cổng 2–6).",
      "Chỉ gửi khung tin ra cổng 2.",
      "Loại bỏ khung tin."
    ],
    exp: "Các switch tự học ghi lại cổng nguồn (A→cổng 1) và gửi tràn khung tin có đích chưa biết ra mọi cổng ngoại trừ cổng nhận vào."
  },
  "2-10": {
    q: "Những thiết bị nào hoạt động ở cả tầng 1, tầng 2 VÀ tầng 3 của mô hình TCP/IP?",
    opts: [
      "Bộ định tuyến (Router)",
      "Máy tính (Host)",
      "Hub tầng 1",
      "Bộ lặp thụ động (Passive Repeater)"
    ],
    exp: "Cả bộ định tuyến và máy trạm đầu cuối đều xử lý tầng Vật lý (1), tầng Liên kết dữ liệu (2) và tầng Mạng (3). Hub/repeater chỉ hoạt động ở tầng 1."
  },
  "2-11": {
    q: "Host C (IP 111.111.111.112, MAC CC-49-DE-D0-AB-7D) gửi một gói tin đến Host D (IP 222.222.222.221, MAC 88-B2-2F-54-1A-0F) qua giao diện LAN của Router R (IP 111.111.111.110, MAC E6-E9-00-17-BB-4B). Các thông tin header trên khung tin rời khỏi C hướng về phía switch là gì?",
    opts: [
      "srcMAC=CC-49-DE-D0-AB-7D, dstMAC=E6-E9-00-17-BB-4B, srcIP=111.111.111.112, dstIP=222.222.222.221",
      "srcMAC=CC-49-DE-D0-AB-7D, dstMAC=88-B2-2F-54-1A-0F, srcIP=111.111.111.112, dstIP=222.222.222.221",
      "srcMAC=CC-49-DE-D0-AB-7D, dstMAC=E6-E9-00-17-BB-4B, srcIP=111.111.111.112, dstIP=111.111.111.110",
      "srcMAC=E6-E9-00-17-BB-4B, dstMAC=88-B2-2F-54-1A-0F, srcIP=111.111.111.110, dstIP=222.222.222.221"
    ],
    exp: "Địa chỉ IP đích được giữ nguyên đầu-cuối (Host D), trong khi địa chỉ MAC đích là của chặng kế tiếp trong mạng LAN cục bộ (giao diện của Router R)."
  },
  "2-12": {
    q: "Tại sao WiFi IEEE 802.11 sử dụng CSMA/CA thay vì CSMA/CD?",
    opts: [
      "Tín hiệu không dây có thể không tới được mọi nút (vấn đề nút ẩn) và nhiễu cao khiến việc phát hiện xung đột không đáng tin cậy.",
      "WiFi sử dụng cáp quang chuyên dụng nối giữa mọi thiết bị.",
      "Chuẩn 802.11 không hỗ trợ địa chỉ MAC.",
      "Các liên kết không dây không bao giờ xảy ra xung đột."
    ],
    exp: "Các nút không dây không thể phát hiện xung đột đáng tin cậy trong lúc đang truyền và gặp vấn đề nút ẩn (hidden terminal), vì vậy chúng dùng cơ chế Tránh xung đột (CSMA/CA)."
  },
  "2-13": {
    q: "Nếu một máy khách DHCP nhận được hai bản tin DHCP Offer từ các máy chủ khác nhau, thông thường nó sẽ chọn bản tin nào?",
    opts: [
      "Đề nghị (offer) đầu tiên nhận được.",
      "Bản tin có địa chỉ IP thấp nhất.",
      "Bản tin có địa chỉ IP cao nhất.",
      "Nó gộp cả hai địa chỉ IP lại."
    ],
    exp: "Theo hành vi chuẩn của DHCP, máy khách chấp nhận bản tin DHCP Offer hợp lệ đầu tiên mà nó nhận được."
  },
  "2-14": {
    q: "192.168.1.128/25 là loại địa chỉ gì?",
    opts: [
      "Địa chỉ host",
      "Địa chỉ mạng",
      "Địa chỉ quảng bá (broadcast)",
      "Địa chỉ không hợp lệ"
    ],
    exp: "Tiền tố /25 có kích thước khối 128: .128–.255. Do đó 192.168.1.128/25 là địa chỉ mạng."
  },
  "2-15": {
    q: "192.168.1.255/23 là loại địa chỉ gì?",
    opts: [
      "Địa chỉ host",
      "Địa chỉ mạng",
      "Địa chỉ quảng bá (broadcast)",
      "Địa chỉ không hợp lệ"
    ],
    exp: "Với /23 (kích thước khối là 2 ở octet thứ 3), mạng 192.168.0.0/23 trải dài từ 192.168.0.0–192.168.1.255, nên 192.168.1.255 là địa chỉ quảng bá (Broadcast) của nó."
  },
  "2-16": {
    q: "192.168.2.255/23 là loại địa chỉ gì?",
    opts: [
      "Địa chỉ host",
      "Địa chỉ mạng",
      "Địa chỉ quảng bá (broadcast)",
      "Địa chỉ không hợp lệ"
    ],
    exp: "Mạng 192.168.2.0/23 trải dài từ 192.168.2.0 đến 192.168.3.255, nên 192.168.2.255 là một địa chỉ HOST khả dụng hợp lệ."
  },
  "2-17": {
    q: "Ưu điểm chính của CIDR so với đánh địa chỉ IP phân lớp (classful) là gì?",
    opts: [
      "Sử dụng không gian địa chỉ IPv4 hiệu quả hơn.",
      "Loại bỏ nhu cầu sử dụng mặt nạ mạng con (subnet mask).",
      "Tăng độ dài địa chỉ IPv4 từ 32 lên 128 bit.",
      "Thay thế cơ chế kiểm soát tắc nghẽn TCP."
    ],
    exp: "CIDR cho phép độ dài tiền tố tùy ý, tránh sự lãng phí địa chỉ lớn do ranh giới cố định của các lớp A/B/C."
  },
  "2-18": {
    q: "Trong đánh địa chỉ IPv4 phân lớp, 200.168.1.128 thuộc lớp nào?",
    opts: [
      "Lớp A",
      "Lớp B",
      "Lớp C",
      "Lớp D"
    ],
    exp: "Đính chính so với PDF Daotao.ai (vốn chấm sai là D): Lớp C bao gồm dải 192.0.0.0–223.255.255.255, nên 200.168.1.128 thuộc lớp C."
  },
  "2-19": {
    q: "Lý do đằng sau quy tắc so khớp tiền tố dài nhất (Longest Prefix Matching) trong bộ định tuyến là gì?",
    opts: [
      "Network ID dài hơn biểu thị một mạng con nhỏ hơn, cụ thể hơn, trỏ đến đường đi chính xác/trực tiếp hơn.",
      "Các tiền tố ngắn hơn tốn ít bộ nhớ CPU để lưu trữ hơn.",
      "Các tiền tố dài hơn luôn có băng thông thấp hơn.",
      "Nó ngăn chặn giả mạo DNS."
    ],
    exp: "Tiền tố khớp cụ thể nhất xác định chính xác nhất mạng con đích."
  },
  "2-20": {
    q: "Những phát biểu nào sau đây ĐÚNG về định tuyến nội miền (intra-domain) và định tuyến liên miền (inter-domain)?",
    opts: [
      "Định tuyến nội miền thường sử dụng các giao thức trạng thái liên kết (link-state) hoặc vector khoảng cách (distance-vector).",
      "Các Hệ tự trị (AS) khác nhau có thể chạy các giao thức định tuyến nội miền khác nhau.",
      "Mọi AS trên Internet đều bị bắt buộc chạy cùng một giao thức định tuyến nội miền.",
      "BGP là giao thức định tuyến nội miền chính bên trong một mạng LAN."
    ],
    exp: "Mỗi AS độc lập lựa chọn giao thức IGP riêng (OSPF, RIP, EIGRP, v.v.), trong khi BGP kết nối các AS khác nhau."
  },
  "2-21": {
    q: "Phát biểu nào phân loại đúng RIP và OSPF?",
    opts: [
      "RIP = Nội miền, Vector khoảng cách; OSPF = Nội miền, Trạng thái liên kết",
      "RIP = Nội miền, Trạng thái liên kết; OSPF = Nội miền, Vector khoảng cách",
      "RIP = Ngoại miền, Vector đường dẫn; OSPF = Nội miền, Vector khoảng cách",
      "Cả RIP và OSPF đều là giao thức ngoại miền"
    ],
    exp: "Đính chính so với PDF Daotao.ai (vốn đổi chỗ RIP và OSPF): RIP dùng Vector khoảng cách (Bellman-Ford, số chặng), trong khi OSPF dùng Trạng thái liên kết (Dijkstra)."
  },
  "2-22": {
    q: "Những ưu điểm của định tuyến Vector khoảng cách (Distance-Vector) so với Trạng thái liên kết (Link-State) là gì?",
    opts: [
      "Chi phí tính toán trên mỗi bộ định tuyến thấp hơn.",
      "Tốn ít băng thông hơn để trao đổi thông tin định tuyến với các nút láng giềng.",
      "Đảm bảo hội tụ nhanh hơn mà không gặp vấn đề đếm tới vô cùng (count-to-infinity).",
      "Cung cấp cho mọi bộ định tuyến một bản đồ toàn cục đầy đủ về tất cả các liên kết."
    ],
    exp: "DV đơn giản hơn và chỉ trao đổi vector với các láng giềng trực tiếp, tuy nhiên có thể gặp tình trạng hội tụ chậm và vấn đề đếm tới vô cùng (count-to-infinity)."
  },
  "2-23": {
    q: "Tại sao tầng Giao vận sử dụng số cổng (port)?",
    opts: [
      "Để phân biệt các ứng dụng khác nhau cùng chạy trên một máy trạm (host).",
      "Để xác định các card giao diện mạng (NIC) vật lý.",
      "Để xác định đường đi tối ưu qua các bộ định tuyến.",
      "Để phát hiện lỗi bit trong cáp quang."
    ],
    exp: "Số cổng cho phép ghép kênh và phân kênh (multiplexing và demultiplexing) giữa nhiều tiến trình/ứng dụng dùng chung một địa chỉ IP."
  },
  "2-24": {
    q: "Ưu điểm chính của UDP so với TCP là gì?",
    opts: [
      "Tốc độ gửi nhanh hơn và chi phí phụ thấp hơn (không cần bắt tay hay giảm tốc khi tắc nghẽn).",
      "Đảm bảo chuyển phát đúng thứ tự.",
      "Tự động truyền lại các gói tin bị mất.",
      "Có sẵn cơ chế kiểm soát luồng."
    ],
    exp: "UDP bỏ qua thiết lập kết nối, các bản tin ACK và việc truyền lại, mang lại độ trễ và chi phí phụ của header tối thiểu."
  },
  "2-25": {
    q: "Một gói tin IPv4 có tổng kích thước 2.420 byte (header 20 byte) đi qua một liên kết có MTU = 940 byte. Có bao nhiêu mảnh được tạo ra và độ lệch mảnh (fragment offset) của mảnh thứ 2 là bao nhiêu?",
    opts: [
      "3 mảnh, offset = 115",
      "3 mảnh, offset = 135",
      "2 mảnh, offset = 175",
      "4 mảnh, offset = 115"
    ],
    exp: "Payload = 2400 B. Dữ liệu tối đa/mảnh = 940 - 20 = 920 B (chia hết cho 8). ceil(2400/920) = 3 mảnh (920, 920, 560). Độ lệch mảnh thứ 2 = 920 / 8 = 115."
  },
  "2-26": {
    q: "Một gói tin IPv4 có tổng kích thước 2.820 byte (header 20 byte) đi qua một liên kết có MTU = 700 byte. Có bao nhiêu mảnh được tạo ra và độ lệch (offset) của mảnh thứ 2 là bao nhiêu?",
    opts: [
      "4 mảnh, offset = 85",
      "5 mảnh, offset = 85",
      "5 mảnh, offset = 88",
      "4 mảnh, offset = 88"
    ],
    exp: "Payload $= 2800\\text{ B}$. Dữ liệu tối đa/mảnh $= 700 - 20 = 680\\text{ B}$ (chia hết cho 8). $4 \\times 680 = 2720\\text{ B}$, còn lại $80\\text{ B}$ cho mảnh thứ 5! Độ lệch mảnh thứ 2 $= 680 / 8 = 85$."
  },
  "2-27": {
    q: "Một tệp 8 MB (hệ thập phân: $8 \\times 10^6$ byte) được gửi qua 3 liên kết nối tiếp có tốc độ 20 Mbps, 1 Mbps và 10 Mbps. Thời gian truyền dẫn qua nút cổ chai là bao nhiêu?",
    opts: [
      "3.2 s",
      "6.4 s",
      "32 s",
      "64 s"
    ],
    exp: "Nút cổ chai $= 1\\text{ Mbps}$. Số bit $= 8 \\times 10^6 \\times 8 = 64 \\times 10^6\\text{ bit}$. Thời gian $= 64\\text{ Mb} / 1\\text{ Mbps} = 64\\text{ s}$."
  },
  "2-28": {
    q: "Một gói tin 1.500 byte được truyền qua liên kết 25 Mbps dài 290 km (tốc độ lan truyền $= 2 \\times 10^5\\text{ km/s}$). Tổng độ trễ (thời gian truyền dẫn + độ trễ lan truyền) là bao nhiêu?",
    opts: [
      "$480\\,\\mu\\text{s}$",
      "$1450\\,\\mu\\text{s}$",
      "$1930\\,\\mu\\text{s}$",
      "$2100\\,\\mu\\text{s}$"
    ],
    exp: "$\\displaystyle T_{\\text{tx}} = \\frac{1500 \\times 8}{25 \\times 10^6} = 480\\,\\mu\\text{s}$. $\\displaystyle T_{\\text{prop}} = \\frac{290}{200{,}000} = 1450\\,\\mu\\text{s}$. Tổng $= 1930\\,\\mu\\text{s}$."
  },
  "2-29": {
    q: "Một gói tin 1.200 byte được gửi qua liên kết 25 Mbps dài 220 km (tốc độ lan truyền $= 2 \\times 10^5\\text{ km/s}$). Tổng độ trễ (thời gian truyền dẫn + độ trễ lan truyền) là bao nhiêu?",
    opts: [
      "$384\\,\\mu\\text{s}$",
      "$1100\\,\\mu\\text{s}$",
      "$1484\\,\\mu\\text{s}$",
      "$1800\\,\\mu\\text{s}$"
    ],
    exp: "$\\displaystyle T_{\\text{tx}} = \\frac{1200 \\times 8}{25 \\times 10^6} = 384\\,\\mu\\text{s}$. $\\displaystyle T_{\\text{prop}} = \\frac{220}{2 \\times 10^5} = 1100\\,\\mu\\text{s}$. Tổng $= 1484\\,\\mu\\text{s}$."
  },
  "2-30": {
    q: "Mượn 5 bit phần host từ mạng 172.16.0.0/16 sẽ tạo ra bao nhiêu mạng con và bao nhiêu host khả dụng trên mỗi mạng con?",
    opts: [
      "32 mạng con, mỗi mạng 2.046 host khả dụng",
      "16 mạng con, mỗi mạng 4.094 host khả dụng",
      "64 mạng con, mỗi mạng 1.022 host khả dụng",
      "32 mạng con, mỗi mạng 2.048 host khả dụng"
    ],
    exp: "Số mạng con $= 2^5 = 32$. Số bit host còn lại $= 16 - 5 = 11$ → số host khả dụng $= 2^{11} - 2 = 2{,}046$."
  },
  "2-31": {
    q: "Tính phần dư CRC cho dữ liệu D = 1010011010001 với đa thức sinh G = 10011.",
    opts: [
      "0100",
      "1010",
      "0011",
      "1100"
    ],
    exp: "Thêm 4 chữ số 0 vào cuối rồi chia theo modulo-2 giá trị $D \\cdot 2^4$ cho $G = 10011$ thu được phần dư 0100."
  },
  "3-1": {
    q: "Một tệp 20 MB (hệ thập phân) đi qua ba liên kết có tốc độ 4 Mbps, 1 Mbps và 2 Mbps. Bỏ qua độ trễ lan truyền, mất bao lâu để truyền xong tệp?",
    opts: [
      "40 s",
      "80 s",
      "120 s",
      "160 s"
    ],
    exp: "Nút cổ chai $= 1\\text{ Mbps}$. $20 \\times 8 = 160\\text{ Mb}$ → $160 / 1 = 160\\text{ s}$."
  },
  "3-2": {
    q: "Mạng chuyển mạch gói đầu tiên trở thành nền tảng của Internet hiện đại là gì?",
    opts: [
      "NSFNET",
      "ETHERNET",
      "ALOHANET",
      "ARPANET"
    ],
    exp: "ARPANET (cuối thập niên 1960) là mạng chuyển mạch gói đầu tiên đi vào hoạt động."
  },
  "3-3": {
    q: "Khi dữ liệu đi XUỐNG ngăn xếp giao thức (từ tầng trên xuống tầng dưới), các phần tiêu đề (header) sẽ được:",
    opts: [
      "Thêm vào (đóng gói)",
      "Loại bỏ",
      "Thay thế",
      "Mã hóa"
    ],
    exp: "Mỗi tầng dưới thêm phần tiêu đề (header) riêng của nó vào đơn vị dữ liệu (PDU) của tầng trên (quá trình đóng gói)."
  },
  "3-4": {
    q: "Phát biểu nào sau đây là ĐÚNG về bảng chuyển tiếp (forwarding table) của bộ định tuyến (router)?",
    opts: [
      "Bộ định tuyến tra cứu bảng chuyển tiếp dựa trên địa chỉ IP đích của gói tin.",
      "Bộ định tuyến chuyển tiếp gói tin chỉ dựa trên địa chỉ MAC nguồn.",
      "Bảng chuyển tiếp chứa tất cả các số hiệu cổng TCP đang được sử dụng.",
      "Bộ chuyển mạch (switch) sử dụng bảng chuyển tiếp IP để kết nối giữa các quốc gia."
    ],
    exp: "Bộ định tuyến so khớp địa chỉ IP đích với bảng chuyển tiếp để chọn giao diện đầu ra / chặng kế tiếp (next hop)."
  },
  "3-5": {
    q: "Những phát biểu nào sau đây là ĐÚNG về bảng MAC tự học (self-learning MAC table) của bộ chuyển mạch (switch)?",
    opts: [
      "Bộ chuyển mạch học địa chỉ MAC nguồn từ các khung tin (frame) đi vào.",
      "Các mục trong bảng tự động hết hạn sau một khoảng thời gian chờ (aging time) nếu không được làm mới.",
      "Một mục ánh xạ được giữ nguyên cho đến khi bị cập nhật hoặc hết hạn.",
      "Bảng này luôn phải do quản trị viên nhập thủ công."
    ],
    exp: "Bộ chuyển mạch tự động học ánh xạ địa chỉ MAC nguồn → cổng, giữ lại cho đến khi cập nhật hoặc làm mới, và xóa bỏ khi quá thời gian không hoạt động."
  },
  "3-6": {
    q: "Tổng kiểm tra (checksum) phần bù một 4 bit cho dãy 1001 1011 1101 là bao nhiêu?",
    opts: [
      "1111",
      "0111",
      "0011",
      "0000",
      "1110",
      "Không có đáp án nào ở trên (1100)"
    ],
    exp: "Phép tính đã kiểm chứng: 1001 + 1011 = 10100 → cộng bit nhớ vòng: 0101. 0101 + 1101 = 10010 → cộng bit nhớ vòng: 0011. Phần bù một của 0011 = 1100 → 'Không có đáp án nào ở trên'."
  },
  "3-7": {
    q: "Những địa chỉ nào sau đây là địa chỉ IPv4 công cộng (public) HỢP LỆ?",
    opts: [
      "192.168.1.5",
      "10.0.0.1",
      "172.16.9.4",
      "11.0.0.1",
      "172.15.4.9",
      "23.3.4.256"
    ],
    exp: "Các dải địa chỉ riêng (private) là 10/8, 172.16–31/12 và 192.168/16; 23.3.4.256 không hợp lệ (>255). Cả 11.0.0.1 VÀ 172.15.4.9 (nhỏ hơn 172.16!) đều là địa chỉ IPv4 công cộng hợp lệ."
  },
  "3-8": {
    q: "Loại mạng nào thường trải rộng trên phạm vi địa lý lớn sử dụng hạ tầng viễn thông/điện thoại?",
    opts: [
      "WAN",
      "LAN",
      "PAN",
      "CAN"
    ],
    exp: "Mạng diện rộng (WAN) trải dài qua các thành phố, quốc gia hoặc lục địa."
  },
  "3-9": {
    q: "Đơn vị tốc độ dữ liệu nào biểu thị tốc độ truyền nhanh nhất?",
    opts: [
      "bps",
      "Kbps",
      "Mbps",
      "Gbps"
    ],
    exp: "Gbps ($10^9\\text{ bits/s}$) là đơn vị lớn nhất trong danh sách."
  },
  "3-10": {
    q: "Tầng nào trong mô hình TCP/IP chịu trách nhiệm định tuyến gói tin qua nhiều mạng?",
    opts: [
      "Tầng Mạng (Network Layer)",
      "Tầng Giao vận (Transport Layer)",
      "Tầng Liên kết dữ liệu (Data Link Layer)",
      "Tầng Vật lý (Physical Layer)"
    ],
    exp: "Tầng Mạng (Internet) đảm nhận việc đánh địa chỉ logic và định tuyến đầu-cuối."
  },
  "3-11": {
    q: "Địa chỉ MAC Ethernet dài bao nhiêu bit?",
    opts: [
      "32 bit",
      "48 bit",
      "64 bit",
      "128 bit"
    ],
    exp: "Địa chỉ MAC Ethernet dài 48 bit (6 octet)."
  },
  "3-12": {
    q: "Phát biểu nào sau đây về Hệ tự trị (AS - Autonomous System) là SAI?",
    opts: [
      "AS là tập hợp các bộ định tuyến thuộc cùng một quyền quản trị.",
      "Các AS khác nhau trao đổi thông tin định tuyến bằng giao thức BGP.",
      "Mỗi AS được định danh bởi một số ASN.",
      "Tổng số lượng AS trên Internet được cố định vĩnh viễn trên toàn cầu."
    ],
    exp: "Các số ASN mới liên tục được cấp phát khi có thêm tổ chức tham gia Internet; số lượng AS KHÔNG cố định."
  },
  "3-13": {
    q: "Mục đích chính của DHCP là gì?",
    opts: [
      "Cấp phát động địa chỉ IP và các tham số mạng khi một máy chủ (host) tham gia vào mạng.",
      "Phân giải tên miền thành địa chỉ IP.",
      "Mã hóa lưu lượng web.",
      "Chuyển tiếp khung tin Ethernet bên trong bộ chuyển mạch."
    ],
    exp: "DHCP tự động hóa việc cấp phát IP, mặt nạ mạng con (subnet mask), cổng mặc định (default gateway) và máy chủ DNS."
  },
  "3-14": {
    q: "Các chức năng/đặc điểm chính của giao thức đa truy cập (multiple-access protocols) là gì?",
    opts: [
      "Xác định cách các nút chia sẻ quyền truy cập vào kênh truyền quảng bá chung.",
      "Mọi trao đổi thông tin về việc chia sẻ kênh đều phải sử dụng chính kênh dùng chung đó.",
      "Đảm bảo độ trễ lan truyền bằng 0.",
      "Thay thế giao thức IP trên các bộ định tuyến."
    ],
    exp: "Các giao thức đa truy cập điều phối việc truy cập môi trường dùng chung mà không cần kênh điều khiển ngoài băng (out-of-band)."
  },
  "3-15": {
    q: "Nhược điểm của định tuyến động so với định tuyến tĩnh là gì?",
    opts: [
      "Tốn thêm băng thông, CPU và chi phí quản lý để trao đổi các bản tin cập nhật định tuyến.",
      "Không thể thích ứng khi xảy ra sự cố liên kết.",
      "Yêu cầu cấu hình lại thủ công mọi bộ định tuyến khi cấu trúc mạng thay đổi.",
      "Không thể mở rộng quá 2 bộ định tuyến."
    ],
    exp: "Định tuyến động tự động thích ứng nhưng phải đánh đổi bằng chi phí phụ tải giao thức và độ phức tạp cao hơn một chút."
  },
  "3-16": {
    q: "Sử dụng kiểm tra chẵn lẻ CHẴN (even parity), cần thêm bit parity nào vào byte 1001 1100?",
    opts: [
      "0",
      "1",
      "10",
      "01"
    ],
    exp: "1001 1100 chứa bốn bit 1 (đã là số chẵn), nên bit parity chẵn là 0."
  },
  "3-17": {
    q: "Tính phần dư CRC cho dữ liệu 1011 1000 0011 1100 với đa thức sinh G = 10011.",
    opts: [
      "1100",
      "0110",
      "1010",
      "0011"
    ],
    exp: "Phép chia modulo-2 của (1011100000111100 ghép thêm 0000) cho 10011 cho phần dư là 1100."
  },
  "3-18": {
    q: "Kiến trúc phân phối quang nào về bản chất là Ethernet chuyển mạch (có bộ chuyển mạch chủ động dùng nguồn điện trong mạng phân phối)?",
    opts: [
      "PON (Passive Optical Network)",
      "AON (Active Optical Network)",
      "DSL",
      "HFC"
    ],
    exp: "AON sử dụng các bộ chuyển mạch Ethernet chủ động được cấp điện trong mạng phân phối, khác với bộ chia thụ động trong PON."
  },
  "3-19": {
    q: "Trong mạng không dây tùy biến (ad-hoc):",
    opts: [
      "KHÔNG cần điểm truy cập (AP).",
      "Mọi nút phải kết nối bằng cáp Ethernet.",
      "Chỉ một nút duy nhất được giữ địa chỉ IP.",
      "Việc liên lạc phải đi qua trạm phát sóng di động."
    ],
    exp: "Chế độ không dây ad-hoc cho phép các trạm liên lạc trực tiếp ngang hàng với nhau mà không cần AP trung tâm."
  },
  "3-20": {
    q: "Thiết bị nào KHÔNG được coi là thiết bị rìa mạng (hệ thống đầu cuối)?",
    opts: [
      "Bộ chuyển mạch tầng 2 (Layer-2 Switch)",
      "Máy tính xách tay (Laptop)",
      "Điện thoại thông minh (Smartphone)",
      "Máy chủ web (Web Server)"
    ],
    exp: "Bộ chuyển mạch và bộ định tuyến thuộc hạ tầng lõi/truy cập mạng, không phải rìa mạng (hệ thống đầu cuối)."
  },
  "3-21": {
    q: "Trường nào trong tiêu đề IPv4 cho phép máy đích lắp ráp lại chính xác các gói dữ liệu bị phân mảnh theo đúng thứ tự?",
    opts: [
      "TTL",
      "Protocol",
      "Header Checksum",
      "Fragment Offset"
    ],
    exp: "Fragment Offset chỉ ra vị trí phần dữ liệu của mỗi mảnh so với đầu gói tin gốc (theo đơn vị 8 byte)."
  },
  "3-22": {
    q: "Nhược điểm lớn của cách đánh địa chỉ IPv4 theo lớp (classful) là các khối địa chỉ lớn bị:",
    opts: [
      "Mã hóa",
      "Lãng phí",
      "Chuyển đổi sang IPv6",
      "Gán cho DNS"
    ],
    exp: "Kích thước cố định của lớp A/B/C khiến một phần rất lớn của các khối địa chỉ được cấp phát không được sử dụng."
  },
  "3-23": {
    q: "Những thiết bị nào hoạt động chủ yếu ở tầng Liên kết dữ liệu (Tầng 2)?",
    opts: [
      "Bộ định tuyến (Router)",
      "Bộ lặp (Repeater)",
      "Bộ tập trung (Hub)",
      "Bộ chuyển mạch (Switch)",
      "Cầu nối (Bridge)"
    ],
    exp: "Bộ chuyển mạch và cầu nối hoạt động ở tầng 2 dựa trên địa chỉ MAC. Hub/repeater ở tầng 1; bộ định tuyến ở tầng 3."
  },
  "3-24": {
    q: "Thiết bị nào thường KHÔNG được sử dụng bên trong một mạng LAN Ethernet hiện đại?",
    opts: [
      "Bộ chuyển mạch (Switch)",
      "Card mạng (NIC)",
      "Cáp Ethernet",
      "Modem quay số (Dial-up Modem)"
    ],
    exp: "Modem điều chế/giải điều chế tín hiệu trên đường truy cập WAN/điện thoại/cáp, không dùng bên trong mạng LAN Ethernet nội bộ."
  },
  "3-25": {
    q: "Trong cấu trúc liên kết (topology) nào mà mọi nút đều được kết nối trực tiếp với tất cả các nút còn lại?",
    opts: [
      "Lưới đầy đủ (Full Mesh)",
      "Tuyến tính (Bus)",
      "Hình sao (Star)",
      "Hình vòng (Ring)"
    ],
    exp: "Cấu trúc lưới đầy đủ kết nối trực tiếp mọi cặp nút với nhau bằng n(n−1)/2 liên kết."
  },
  "3-26": {
    q: "Giao thức Stop-and-Wait truyền 15.000 byte dưới dạng các gói 1.500 byte qua liên kết 15 Mbps với RTT = 100 ms. Tổng thời gian truyền dẫn chính xác là bao nhiêu?",
    opts: [
      "1000 ms",
      "1005 ms (đáp án gần nhất trong PDF)",
      "1008 ms (chính xác)",
      "1080 ms"
    ],
    exp: "Ghi chú đề thi: 10 gói tin. $\\displaystyle T_{\\text{tx}} = \\frac{1500 \\times 8}{15 \\times 10^6} = 0.8\\text{ ms}$ mỗi gói. Tổng $= 10 \\times (100 + 0.8) = 1008\\text{ ms}$ (lựa chọn gần nhất trong PDF là 1005 ms)."
  },
  "3-27": {
    q: "Một phần dữ liệu (payload) IPv4 dài 4.926 byte (tiêu đề 20 byte) đi qua liên kết có MTU = 880 byte. Có bao nhiêu mảnh được tạo ra khi căn chỉnh chặt chẽ theo bội số của 8 byte?",
    opts: [
      "5 mảnh",
      "6 mảnh",
      "7 mảnh",
      "8 mảnh"
    ],
    exp: "Dữ liệu tối đa $= 880 - 20 = 860\\text{ B}$; bội số lớn nhất của 8 $\\leq 860$ là $856\\text{ B}$. $\\lceil 4926 / 856 \\rceil = 6$ mảnh; phần dữ liệu mảnh cuối $= 4926 - 5 \\times 856 = 646\\text{ B}$. (Nếu không căn chỉnh 8 byte: $4926 - 5 \\times 860 = 626\\text{ B}$.)"
  },
  "3-28": {
    q: "Bảng định tuyến: 192.168.4.0/22 → if1, 192.168.0.0/16 → if3. Gói tin có địa chỉ đích 192.168.6.31 sẽ được chuyển tiếp ra giao diện nào?",
    opts: [
      "if1",
      "if3",
      "Cả if1 và if3",
      "Bị hủy"
    ],
    exp: "192.168.6.31 khớp với cả 192.168.4.0/22 (.4–.7) và 192.168.0.0/16. So khớp tiền tố dài nhất chọn /22 → if1."
  },
  "3-29": {
    q: "Sử dụng cùng bảng định tuyến trên (192.168.4.0/22 → if1, 192.168.0.0/16 → if3), gói tin có địa chỉ đích 192.168.8.31 sẽ được chuyển tiếp ra giao diện nào?",
    opts: [
      "if1",
      "if3",
      "if2",
      "Bị hủy"
    ],
    exp: "192.168.4.0/22 chỉ bao phủ dải 192.168.4.0–192.168.7.255. Vì vậy 192.168.8.31 chỉ khớp với 192.168.0.0/16 → if3."
  },
  "3-30": {
    q: "Sử dụng cùng bảng định tuyến trên (không có tuyến mặc định), điều gì sẽ xảy ra với gói tin có địa chỉ đích 10.0.1.0?",
    opts: [
      "Chuyển tiếp ra if1",
      "Chuyển tiếp ra if3",
      "Phát tràn (flood) ra tất cả giao diện",
      "Bị hủy"
    ],
    exp: "Khi không có tiền tố phù hợp và không có tuyến mặc định (0.0.0.0/0), bộ định tuyến sẽ hủy gói tin."
  },
  "3-31": {
    q: "Với khối mạng 200.23.0.0/22, phần mạng có bao nhiêu bit?",
    opts: [
      "16",
      "20",
      "22",
      "24"
    ],
    exp: "Tiền tố CIDR /22 chỉ rõ có 22 bit phần mạng."
  },
  "3-32": {
    q: "Số lượng địa chỉ IP host khả dụng tối đa trong mạng 200.23.0.0/22 là bao nhiêu?",
    opts: [
      "254",
      "510",
      "1.022",
      "1.024"
    ],
    exp: "Số bit host $= 32 - 22 = 10$ → số host khả dụng $= 2^{10} - 2 = 1{,}022$."
  },
  "3-33": {
    q: "Có thể chia được bao nhiêu mạng con /24 từ khối địa chỉ 200.23.0.0/22?",
    opts: [
      "2",
      "3",
      "4",
      "8"
    ],
    exp: "$24 - 22 = 2$ bit mạng con → $2^2 = 4$ mạng con."
  },
  "3-34": {
    q: "Nếu chia 200.23.0.0/22 thành các mạng con bằng nhau mà mỗi mạng hỗ trợ ít nhất 32 PC, thì có thể tạo ra bao nhiêu mạng con?",
    opts: [
      "16",
      "8",
      "4",
      "32"
    ],
    exp: "32 host khả dụng cần 6 bit host (/26, cho tối đa 62 host). Số bit mạng con $= 26 - 22 = 4$ → $2^4 = 16$ mạng con."
  },
  "3-35": {
    q: "Địa chỉ IP nào KHÔNG thuộc mạng 200.23.0.0/22?",
    opts: [
      "200.23.0.1",
      "200.23.1.200",
      "200.23.3.254",
      "200.23.4.1"
    ],
    exp: "200.23.0.0/22 bao phủ dải 200.23.0.0–200.23.3.255. Địa chỉ 200.23.4.1 nằm ngoài khối này."
  },
  "4-1": {
    q: "Trong mô hình TCP/IP, tầng nào chịu trách nhiệm truyền dữ liệu giữa các ứng dụng cũng như xử lý xác nhận (ACK) và truyền lại?",
    opts: [
      "Tầng Ứng dụng (Application)",
      "Tầng Giao vận (Transport)",
      "Tầng Mạng (Network)",
      "Tầng Liên kết dữ liệu (Data Link)"
    ],
    exp: "Tầng Giao vận (TCP/UDP) chuyển giao dữ liệu giữa các tiến trình; TCP cung cấp cơ chế ACK và truyền lại."
  },
  "4-2": {
    q: "Tác vụ nào sau đây thường KHÔNG được thực hiện bởi một tầng giao thức?",
    opts: [
      "Đóng gói dữ liệu bằng cách thêm tiêu đề (header).",
      "Chuyển phần dữ liệu (payload) lên tầng trên sau khi gỡ bỏ tiêu đề của nó.",
      "Kiểm tra lỗi trên các khung tin/gói tin nhận được.",
      "Thay thế tiêu đề nhận được từ tầng trên."
    ],
    exp: "Các tầng dưới coi tiêu đề và dữ liệu của tầng trên là một khối dữ liệu không xác định (opaque payload) — chúng không bao giờ thay thế tiêu đề của tầng trên."
  },
  "4-3": {
    q: "So với chuyển mạch kênh (Circuit Switching), chuyển mạch gói (Packet Switching) nhìn chung mang lại:",
    opts: [
      "Hiệu suất sử dụng đường truyền tốt hơn nhờ ghép kênh thống kê.",
      "Tốc độ bit không đổi được đảm bảo và không có độ trễ xếp hàng.",
      "Băng thông cố định dành riêng được đặt trước khi gửi.",
      "Không cần tiêu đề gói tin (header)."
    ],
    exp: "Chuyển mạch gói chia sẻ dung lượng liên kết một cách linh hoạt giữa các người dùng, giúp tăng hiệu suất sử dụng đối với lưu lượng dữ liệu có tính bùng nổ."
  },
  "4-4": {
    q: "Ưu điểm của truyền thông phi kết nối (connectionless) so với truyền thông hướng kết nối (connection-oriented) là gì?",
    opts: [
      "Đơn giản hơn",
      "Nhanh hơn (không mất độ trễ thiết lập kết nối)",
      "Đảm bảo truyền thành công 100%",
      "Tự động tránh tắc nghẽn"
    ],
    exp: "Giao thức phi kết nối bỏ qua bước bắt tay và theo dõi trạng thái, nhờ đó đơn giản hơn và có độ trễ thấp hơn."
  },
  "4-5": {
    q: "Tại sao mỗi tầng đều đóng gói dữ liệu đi xuống từ tầng ngay trên nó?",
    opts: [
      "Để bổ sung thông tin điều khiển cần thiết cho giao thức của tầng đó.",
      "Để xóa vĩnh viễn dữ liệu gốc.",
      "Để cố ý làm tăng tỷ lệ mất gói tin.",
      "Để tự động chuyển đổi IPv4 sang IPv6."
    ],
    exp: "Quá trình đóng gói bao bọc PDU của tầng trên cùng thông tin điều khiển (địa chỉ, số thứ tự, tổng kiểm tra) cần thiết cho tầng ngang hàng ở đầu nhận."
  },
  "4-6": {
    q: "Định nghĩa chính xác nhất về giao thức mạng là gì?",
    opts: [
      "Tập hợp các quy tắc cho phép cùng một tầng trên hai nút giao tiếp phối hợp với nhau.",
      "Một sợi cáp đồng vật lý nối hai bộ định tuyến.",
      "Một tường lửa phần mềm chặn cổng 80.",
      "Hệ điều hành được cài đặt trên máy chủ."
    ],
    exp: "Giao thức quy định khuôn dạng thông điệp, ý nghĩa và trình tự thời gian giữa các thực thể ngang hàng ở cùng một tầng."
  },
  "4-7": {
    q: "Những phát biểu nào mô tả mã hóa đường dây NRZ-L (Non-Return-to-Zero-Level)?",
    opts: [
      "Sử dụng hai mức điện áp (+V và -V).",
      "Mỗi bit được ánh xạ trực tiếp sang một mức điện áp không đổi (+V hoặc -V).",
      "Luôn đảm bảo có sự chuyển mức ở giữa mỗi bit.",
      "Sử dụng ba mức điện áp (+V, 0, -V)."
    ],
    exp: "NRZ-L sử dụng hai mức (+V và -V), trong đó mức điện áp biểu diễn trực tiếp giá trị bit 0 hoặc 1."
  },
  "4-8": {
    q: "Một liên kết hoạt động ở tốc độ 20 triệu xung/giây và cần đạt tốc độ tối thiểu 8 Mbps. Kiểu mã hóa nào đáp ứng yêu cầu?",
    opts: [
      "Manchester (10 Mbps)",
      "NRZ-L (20 Mbps)",
      "Bipolar AMI (20 Mbps)",
      "Tất cả các đáp án trên"
    ],
    exp: "Manchester đạt 10 Mbps, NRZ-L đạt 20 Mbps và AMI đạt 20 Mbps — tất cả đều vượt mức 8 Mbps."
  },
  "4-9": {
    q: "Những chức năng nào thuộc về tầng Liên kết dữ liệu (Data Link Layer)?",
    opts: [
      "Đánh số khung tin / đóng khung (framing)",
      "Phát hiện lỗi (ví dụ: CRC)",
      "Chuyển giao phần dữ liệu đã kiểm tra lên tầng trên",
      "Lựa chọn đường đi AS toàn cục đầu-cuối trên Internet"
    ],
    exp: "Việc chọn đường đi AS toàn cục là nhiệm vụ của BGP ở tầng 3 trở lên. Đóng khung, kiểm tra lỗi và chuyển giao lên tầng trên là các chức năng của tầng Liên kết dữ liệu."
  },
  "4-10": {
    q: "Cơ chế phát hiện lỗi nào mang lại khả năng phát hiện mạnh nhất?",
    opts: [
      "Bit chẵn lẻ (Parity bit)",
      "Tổng kiểm tra 8 bit (Checksum 8-bit)",
      "CRC-12",
      "CRC-32"
    ],
    exp: "CRC-32 phát hiện được mọi lỗi chùm (burst error) dài đến 32 bit và mạnh hơn rất nhiều so với CRC-12, tổng kiểm tra 8 bit hay bit chẵn lẻ đơn."
  },
  "4-11": {
    q: "Một máy chủ Fast Ethernet (100 Mbps) gửi dữ liệu đến máy chủ Gigabit Ethernet (1 Gbps), hoặc ngược lại. Cơ chế nào ngăn bên gửi nhanh làm quá tải bên nhận chậm?",
    opts: [
      "Kiểm soát luồng (Flow control)",
      "Lưu đệm DNS (DNS caching)",
      "Quá tải NAT (NAT overloading)",
      "Định tuyến RIP"
    ],
    exp: "Kiểm soát luồng điều chỉnh tốc độ gửi của bên phát phù hợp với khả năng xử lý/lưu đệm khung tin của bên nhận."
  },
  "4-12": {
    q: "Trong mạng Ethernet chuyển mạch hình sao hiện đại, bộ chuyển mạch (switch) làm thế nào để biết cổng nào kết nối tới từng máy chủ?",
    opts: [
      "Cơ chế tự học của bộ chuyển mạch.",
      "Thiết lập ngang hàng BGP thủ công.",
      "Tra cứu ngược DNS.",
      "Giảm giá trị TTL."
    ],
    exp: "Bộ chuyển mạch Ethernet tự động học địa chỉ MAC của các máy chủ từ địa chỉ nguồn của các khung tin đi vào."
  },
  "4-13": {
    q: "Bảng của bộ chuyển mạch chứa a1-a1-b2-b2-c3-c3 → e0. Một khung tin đi vào có src 11-22-33-11-22-33 và dst a1-a1-b2-b2-c3-c3. Bộ chuyển mạch sẽ làm gì?",
    opts: [
      "Chuyển tiếp khung tin chỉ ra cổng e0.",
      "Thêm địa chỉ MAC nguồn 11-22-33-11-22-33 vào bảng MAC.",
      "Phát tràn (flood) khung tin ra tất cả các cổng.",
      "Hủy khung tin vì chưa biết địa chỉ MAC nguồn."
    ],
    exp: "Địa chỉ MAC đích đã biết (e0), nên bộ chuyển mạch chỉ chuyển tiếp ra cổng e0 đồng thời học thêm địa chỉ MAC nguồn mới."
  },
  "4-14": {
    q: "Việc kết nối 10 máy chủ trong mạng LAN Ethernet hình sao mà không xảy ra xung đột (collision) được thực hiện tốt nhất bằng:",
    opts: [
      "Bộ tập trung (Hub)",
      "Bộ chuyển mạch tự học (Self-learning Switch)",
      "Bộ lặp thụ động (Passive Repeater)",
      "Đường truyền cáp đồng trục (Coaxial Bus)"
    ],
    exp: "Mỗi cổng của bộ chuyển mạch là một miền xung đột (collision domain) riêng biệt, khác với hub hoặc cáp đồng trục dùng chung."
  },
  "4-15": {
    q: "Có bao nhiêu mạng lớp B trong cách đánh địa chỉ IPv4 theo lớp (classful)?",
    opts: [
      "$2^7$",
      "$2^{14}$",
      "$2^{16}$",
      "$2^{21}$"
    ],
    exp: "Lớp B bắt đầu bằng tiền tố nhị phân '10', theo sau là 14 bit phần mạng → $2^{14} = 16{,}384$ mạng."
  },
  "4-16": {
    q: "Địa chỉ mạng (network address) của 97.0.3.21/21 là gì?",
    opts: [
      "97.0.0.0/21",
      "97.0.2.0/21",
      "97.0.3.0/21",
      "97.0.8.0/21"
    ],
    exp: "Tiền tố /21 áp mặt nạ cho octet thứ 3 là 248 (11111000). 3 AND 248 = 0 → địa chỉ mạng là 97.0.0.0/21."
  },
  "4-17": {
    q: "Có bao nhiêu địa chỉ IP host khả dụng trong một mạng con /25?",
    opts: [
      "62",
      "126",
      "128",
      "254"
    ],
    exp: "$32 - 25 = 7$ bit host → $2^7 - 2 = 126$ host khả dụng."
  },
  "4-18": {
    q: "Mục đích của giao thức ARP (Address Resolution Protocol) là gì?",
    opts: [
      "Phân giải một địa chỉ IP đã biết thành địa chỉ MAC tương ứng trong mạng LAN cục bộ.",
      "Phân giải tên miền thành địa chỉ IP.",
      "Cấp phát động địa chỉ IP.",
      "Phát hiện vòng lặp định tuyến."
    ],
    exp: "ARP ánh xạ địa chỉ IPv4 ở tầng 3 sang địa chỉ MAC Ethernet ở tầng 2 trong phạm vi một mạng con cục bộ."
  },
  "4-19": {
    q: "Nhóm máy chủ nào sau đây đều thuộc CÙNG một mạng LAN (mạng con)?",
    opts: [
      "192.168.1.7/24, 192.168.1.21/24, 192.168.1.31/24",
      "192.168.1.7/24, 192.168.2.21/24, 192.168.3.31/24",
      "10.0.0.1/24, 10.0.1.1/24, 10.0.2.1/24",
      "192.168.1.1/25, 192.168.1.130/25, 192.168.1.200/25"
    ],
    exp: "Cả ba địa chỉ đều dùng chung tiền tố mạng 192.168.1.0/24."
  },
  "4-20": {
    q: "Hành động nào bộ định tuyến KHÔNG thực hiện khi chuyển tiếp một gói tin IP đi vào?",
    opts: [
      "Giảm giá trị trường TTL.",
      "Tra cứu địa chỉ IP đích trong bảng chuyển tiếp.",
      "Tự động thêm địa chỉ IP đích của gói tin thành một dòng mới trong bảng định tuyến.",
      "Tính lại tổng kiểm tra tiêu đề IPv4."
    ],
    exp: "Trong quá trình chuyển tiếp, bộ định tuyến chỉ tra cứu (không bao giờ sửa đổi) bảng định tuyến với các địa chỉ IP đích tùy ý của gói tin."
  },
  "5-1": {
    q: "TDMA và FDMA thuộc nhóm giao thức đa truy cập nào?",
    opts: [
      "Phân chia kênh (Channel partitioning)",
      "Truy cập ngẫu nhiên (Random access)",
      "Lần lượt (Taking turns)",
      "Giao vận hướng kết nối (Connection-oriented transport)"
    ],
    exp: "TDMA (chia khe thời gian) và FDMA (chia dải tần) phân chia kênh truyền một cách tĩnh. CSMA là truy cập ngẫu nhiên; Token Ring là lần lượt."
  },
  "5-2": {
    q: "Cấu trúc liên kết mạng cổ điển nào kết nối tất cả các thiết bị vào một môi trường truyền dẫn dùng chung duy nhất?",
    opts: [
      "Tuyến tính (Bus)",
      "Hình sao (Star)",
      "Lưới (Mesh)",
      "Điểm-nối-điểm (Point-to-point)"
    ],
    exp: "Trong cấu trúc Bus, tất cả các trạm đều gắn vào một đường truyền trục chính tuyến tính dùng chung."
  },
  "5-3": {
    q: "Một gói tin đi từ nguồn đến đích qua 13 bộ định tuyến (với các liên kết điểm-nối-điểm hoặc mạng con giữa các chặng). Nó đi qua tổng cộng bao nhiêu mạng/liên kết?",
    opts: [
      "13",
      "14",
      "24",
      "28"
    ],
    exp: "Ghi chú đề thi: N bộ định tuyến nằm giữa N+1 mạng/liên kết → 13 bộ định tuyến = 14 mạng. (Trang PDF gốc bị lỗi in thiếu phương án 14.)"
  },
  "5-4": {
    q: "Khi bộ định tuyến hủy một gói tin IP vì giá trị TTL giảm về 0, thông báo lỗi nào sẽ được gửi trả?",
    opts: [
      "ICMP Time Exceeded",
      "TCP RST",
      "HTTP 404",
      "DHCP NACK"
    ],
    exp: "Bộ định tuyến sinh thông báo ICMP Time Exceeded (Type 11, Code 0) — cơ chế được traceroute sử dụng."
  },
  "5-5": {
    q: "Những yếu tố nào ảnh hưởng đến thời gian khứ hồi (RTT) của một gói tin?",
    opts: [
      "Độ trễ lan truyền (Propagation delay)",
      "Thời gian truyền dẫn (Transmission delay)",
      "Độ trễ xếp hàng và xử lý",
      "Tất cả các yếu tố nêu trên"
    ],
    exp: "Tổng RTT bằng tổng của độ trễ xử lý nút, độ trễ xếp hàng, thời gian truyền dẫn và độ trễ lan truyền theo cả hai chiều."
  },
  "5-6": {
    q: "Mặt nạ mạng con (subnet mask) nhỏ nhất (cụ thể nhất) cần thiết cho 51 host trong một mạng con là gì?",
    opts: [
      "255.255.255.128 (/25)",
      "255.255.255.192 (/26)",
      "255.255.255.224 (/27)",
      "255.255.255.0 (/24)"
    ],
    exp: "$2^6 - 2 = 62$ host khả dụng $\\geq 51$ → cần 6 bit host → /26 → 255.255.255.192."
  },
  "5-7": {
    q: "Một kết nối TCP có cwnd = 14.000 B, ssthresh = 11.200 B, rwnd = 65.535 B và MSS = 1.400 B. Sau một RTT đầy đủ nhận được ACK mà không mất gói, giá trị cwnd mới là bao nhiêu?",
    opts: [
      "14.000 B",
      "15.400 B",
      "28.000 B",
      "11.200 B"
    ],
    exp: "Vì $\\text{cwnd} \\geq \\text{ssthresh}$, TCP đang ở giai đoạn Tránh tắc nghẽn (tăng tuyến tính: +1 MSS mỗi RTT) → $14{,}000 + 1{,}400 = 15{,}400\\text{ B}$."
  },
  "5-8": {
    q: "Phát biểu nào sau đây là SAI về số hiệu cổng (port number)?",
    opts: [
      "Chúng định danh các ứng dụng/tiến trình trên một máy chủ.",
      "Chúng được chứa trong tiêu đề TCP và UDP.",
      "Chúng được các bộ định tuyến sử dụng để xác định đường chuyển tiếp IP.",
      "Chúng cho phép nhiều ứng dụng cùng dùng chung một địa chỉ IP."
    ],
    exp: "Quá trình chuyển tiếp IP tiêu chuẩn sử dụng địa chỉ IP đích, KHÔNG sử dụng số hiệu cổng của tầng Giao vận."
  },
  "5-9": {
    q: "Bảng của bộ chuyển mạch: 11-11-11-aa-aa-aa → e1. Một khung tin đi vào cổng e2 với src 55-55-55-ee-ee-ee và dst 11-11-11-aa-aa-aa. Bộ chuyển mạch sẽ làm gì?",
    opts: [
      "Gửi khung tin ra cổng e1.",
      "Thêm 55-55-55-ee-ee-ee → e2 vào bảng MAC.",
      "Phát tràn (flood) khung tin ra tất cả các cổng.",
      "Hủy khung tin."
    ],
    exp: "Địa chỉ đích đã biết (e1) nên bộ chuyển mạch chuyển tiếp ra e1, đồng thời ghi nhận MAC nguồn → e2."
  },
  "5-10": {
    q: "Thông lượng trung bình đầu-cuối qua 3 liên kết nối tiếp có tốc độ 5 Mbps, 10 Mbps và 15 Mbps là bao nhiêu?",
    opts: [
      "5 Mbps",
      "10 Mbps",
      "15 Mbps",
      "30 Mbps"
    ],
    exp: "Thông lượng đầu-cuối bị giới hạn bởi liên kết nút cổ chai: min(5, 10, 15) = 5 Mbps."
  },
  "5-11": {
    q: "Những phát biểu nào đặc trưng cho kiến trúc ngang hàng (P2P) so với kiến trúc Khách-Chủ (Client-Server)?",
    opts: [
      "Không nhất thiết mọi nút phải trực tuyến cùng lúc.",
      "Không yêu cầu máy chủ quản lý trung tâm.",
      "Các nút đóng vai trò vừa là máy khách vừa là máy chủ.",
      "Chỉ có một máy chủ trung tâm chuyên dụng duy nhất cung cấp toàn bộ dữ liệu."
    ],
    exp: "P2P mang tính phi tập trung; các nút ngang hàng hoạt động đối xứng như cả khách lẫn chủ và có thể tham gia/rời mạng tự do."
  },
  "5-12": {
    q: "Những phát biểu nào sau đây là ĐÚNG về chuyển mạch kênh (Circuit Switching)?",
    opts: [
      "Phải thiết lập kết nối trước khi bắt đầu truyền dữ liệu.",
      "Toàn bộ dữ liệu đều đi theo cùng một đường dẫn đã được dành trước.",
      "Các tài nguyên mạng chuyên dụng được cấp phát riêng cho phiên làm việc.",
      "Các gói tin thường xuyên đến sai thứ tự."
    ],
    exp: "Đính chính so với PDF: Chuyển mạch kênh dành sẵn một đường dẫn cố định trong giai đoạn thiết lập, nên dữ liệu luôn đến đúng thứ tự (không bao giờ sai thứ tự)."
  },
  "5-13": {
    q: "Chức năng chính của bộ chuyển mạch tự học (self-learning switch) là gì?",
    opts: [
      "Chuyển tiếp thông minh các khung tin đến đúng máy chủ bên trong mạng LAN.",
      "Cấp phát địa chỉ IP công cộng thông qua DHCP.",
      "Định tuyến gói tin giữa các AS khác nhau bằng BGP.",
      "Nén các phản hồi HTTP."
    ],
    exp: "Bộ chuyển mạch tự học xây dựng bảng ánh xạ MAC → cổng để chuyển tiếp khung tin tầng 2 bên trong mạng LAN."
  },
  "5-14": {
    q: "Những phát biểu nào sau đây là ĐÚNG về các máy chủ DNS gốc (Root DNS servers)?",
    opts: [
      "Chúng quản lý thông tin chuyển hướng đến các máy chủ tên miền cấp cao (TLD).",
      "Chúng được triển khai rộng khắp toàn cầu với nhiều bản sao (anycast).",
      "Chúng không bao giờ phản hồi bất kỳ truy vấn DNS nào.",
      "Chỉ tồn tại duy nhất một máy vật lý trên toàn thế giới."
    ],
    exp: "Đính chính so với PDF: Các máy chủ gốc CÓ phản hồi truy vấn DNS (trả về thông tin chuyển hướng tới máy chủ TLD) và được nhân bản trên toàn cầu qua anycast."
  },
  "5-15": {
    q: "Với tốc độ xung là $2^{20}$ xung/giây sử dụng mã hóa NRZ-L, tốc độ dữ liệu là bao nhiêu?",
    opts: [
      "0.5 Mbps",
      "1 Mbps",
      "2 Mbps",
      "4 Mbps"
    ],
    exp: "NRZ-L mang 1 bit/xung → $2^{20}\\text{ bits/s} \\approx 1\\text{ Mbps}$ (hệ nhị phân)."
  },
  "5-16": {
    q: "Thứ tự từ dưới lên đúng của 7 tầng trong mô hình OSI là gì?",
    opts: [
      "Vật lý → Liên kết dữ liệu → Mạng → Giao vận → Phiên → Trình diễn → Ứng dụng",
      "Ứng dụng → Trình diễn → Phiên → Giao vận → Mạng → Liên kết dữ liệu → Vật lý",
      "Vật lý → Mạng → Liên kết dữ liệu → Giao vận → Phiên → Trình diễn → Ứng dụng",
      "Vật lý → Liên kết dữ liệu → Giao vận → Mạng → Trình diễn → Phiên → Ứng dụng"
    ],
    exp: "Từ tầng 1 đến tầng 7: Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn, Ứng dụng."
  },
  "5-17": {
    q: "Về bản chất, các thuật toán định tuyến mạng tính toán đường đi giữa:",
    opts: [
      "Hai bộ định tuyến (trên đồ thị mạng)",
      "Hai nhân CPU",
      "Hai thẻ trình duyệt",
      "Hai chân trên đầu cắm RJ45"
    ],
    exp: "Thuật toán định tuyến tìm đường đi có chi phí thấp nhất giữa các bộ định tuyến trong cấu trúc mạng."
  },
  "5-18": {
    q: "Một phần dữ liệu (payload) IPv4 dài 5.354 byte (tiêu đề 20 byte) đi qua liên kết có MTU = 1.224 byte. Kích thước phần dữ liệu của mảnh cuối cùng là bao nhiêu (theo phép tính đề thi)?",
    opts: [
      "538 byte",
      "554 byte",
      "1200 byte",
      "1204 byte"
    ],
    exp: "Ghi chú đề thi: dữ liệu tối đa $= 1224 - 20 = 1204\\text{ B}$ → $5354 - 4 \\times 1204 = 538\\text{ B}$. Khi căn chỉnh chặt chẽ theo bội số của 8 byte ($1200\\text{ B/mảnh}$), phần dữ liệu mảnh cuối $= 5354 - 4 \\times 1200 = 554\\text{ B}$."
  },
  "5-19": {
    q: "Bên nhận UDP thực hiện những công việc nào khi nhận được một gói dữ liệu (datagram)?",
    opts: [
      "Kiểm tra tổng kiểm tra (checksum) để phát hiện lỗi truyền dẫn.",
      "Chuyển giao phần dữ liệu đến đúng ứng dụng dựa trên cổng đích.",
      "Gửi lại gói TCP ACK tích lũy cho bên gửi.",
      "Sắp xếp lại các phân đoạn đến sai thứ tự thành dòng byte."
    ],
    exp: "UDP kiểm tra lỗi bằng tổng kiểm tra và phân kênh (demultiplexing) theo số hiệu cổng; nó không gửi ACK và không sắp xếp lại thứ tự gói dữ liệu."
  },
  "5-20": {
    q: "Thông điệp đầu tiên được máy khách quảng bá khi tham gia mạng để xin cấp địa chỉ IP qua DHCP là gì?",
    opts: [
      "DHCP Discover",
      "DHCP Offer",
      "DHCP Request",
      "DHCP ACK"
    ],
    exp: "Đính chính so với PDF: Quá trình bắt tay 4 bước DHCP DORA bắt đầu bằng Discover → Offer → Request → ACK."
  },
  "5-21": {
    q: "Mục đích chính của các kiểu mã hóa đường dây như Manchester, NRZ-L và Bipolar AMI là gì?",
    opts: [
      "Biểu diễn dữ liệu số (bit) thành các tín hiệu vật lý để truyền đi.",
      "Cấp phát địa chỉ IP cho các máy chủ.",
      "Nén luồng video.",
      "Mã hóa mật khẩu."
    ],
    exp: "Mã hóa đường dây chuyển đổi các bit nhị phân thành dạng sóng điện áp/quang phù hợp với môi trường truyền dẫn vật lý."
  },
  "5-22": {
    q: "Những cờ điều khiển TCP nào được sử dụng trong quá trình kết thúc (đóng) kết nối?",
    opts: [
      "FIN",
      "ACK",
      "SYN",
      "URG"
    ],
    exp: "TCP đóng kết nối an toàn bằng quá trình trao đổi 4 bước FIN/ACK (SYN dùng để mở kết nối)."
  },
  "5-23": {
    q: "Giao thức ARQ nào CHỈ truyền lại gói tin bị lỗi/mất thay vì toàn bộ các gói tin phía sau nó?",
    opts: [
      "Selective Repeat",
      "Go-Back-N",
      "Stop-and-Wait",
      "CSMA/CD"
    ],
    exp: "Selective Repeat lưu đệm các gói hợp lệ đến sai thứ tự và chỉ truyền lại đúng gói bị thiếu hoặc bị lỗi."
  },
  "5-24": {
    q: "Những phát biểu nào sau đây là ĐÚNG về CSMA?",
    opts: [
      "Đây là một giao thức truy cập ngẫu nhiên.",
      "Các nút lắng nghe kênh truyền trước khi gửi.",
      "Nó loại bỏ 100% xung đột bất kể độ trễ lan truyền.",
      "Nó chia phổ tần số thành các băng tần cố định."
    ],
    exp: "CSMA là giao thức truy cập ngẫu nhiên có cảm biến sóng mang ('lắng nghe trước khi gửi'); xung đột vẫn có thể xảy ra do độ trễ lan truyền."
  },
  "5-25": {
    q: "Ưu điểm của chuyển mạch kênh (Circuit Switching) là gì?",
    opts: [
      "Đảm bảo QoS có thể dự đoán trước (băng thông cố định).",
      "Độ trễ chuyển mạch trung gian tối thiểu sau khi kênh đã được thiết lập.",
      "Hiệu suất tối đa đối với lưu lượng web bùng nổ, gián đoạn.",
      "Thời gian thiết lập bằng 0 trước khi gửi bit đầu tiên."
    ],
    exp: "Sau độ trễ thiết lập ban đầu, chuyển mạch kênh cung cấp dung lượng dành riêng không đổi với độ trễ xếp hàng không đáng kể."
  },
  "5-26": {
    q: "Mã trạng thái HTTP nào có nghĩa là 'Not Found' (tài nguyên được yêu cầu không tồn tại trên máy chủ)?",
    opts: [
      "200",
      "302",
      "404",
      "503"
    ],
    exp: "HTTP 404 chỉ ra rằng không tìm thấy tài nguyên được yêu cầu."
  },
  "5-27": {
    q: "Mục đích của trường tổng kiểm tra (checksum) là gì?",
    opts: [
      "Phát hiện lỗi",
      "Kiểm soát luồng",
      "Kiểm soát tắc nghẽn",
      "Định tuyến IP"
    ],
    exp: "Tổng kiểm tra giúp phát hiện lỗi bit phát sinh trong quá trình truyền dẫn hoặc xử lý."
  },
  "5-28": {
    q: "Tổng kiểm tra (checksum) phần bù một 4 bit của dãy 1110 0001 1101 là bao nhiêu?",
    opts: [
      "0010",
      "1101",
      "0101",
      "1010"
    ],
    exp: "1110 + 0001 = 1111. 1111 + 1101 = 11100 → cộng bit nhớ vòng: 1101. Phần bù một của 1101 = 0010."
  },
  "5-29": {
    q: "Tổng kiểm tra (checksum) phần bù một 4 bit của dãy 1000 0100 0110 là bao nhiêu?",
    opts: [
      "0011",
      "1100",
      "1001",
      "0110"
    ],
    exp: "1000 + 0100 = 1100. 1100 + 0110 = 10010 → cộng bit nhớ vòng: 0011. Phần bù một của 0011 = 1100."
  },
  "5-30": {
    q: "Địa chỉ quảng bá (broadcast address) của 222.17.188.0/25 là gì?",
    opts: [
      "222.17.188.63",
      "222.17.188.127",
      "222.17.188.191",
      "222.17.188.255"
    ],
    exp: "Tiền tố /25 có kích thước khối 128 (.0–.127) → địa chỉ quảng bá là 222.17.188.127."
  },
  "5-31": {
    q: "Địa chỉ quảng bá (broadcast address) của 199.163.32.0/27 là gì?",
    opts: [
      "199.163.32.15",
      "199.163.32.31",
      "199.163.32.63",
      "199.163.32.127"
    ],
    exp: "Tiền tố /27 có kích thước khối 32 (.0–.31) → địa chỉ quảng bá là 199.163.32.31."
  },
  "5-32": {
    q: "Có bao nhiêu mạng con được tạo ra khi chia mạng 172.31.0.0/16 với mặt nạ 255.255.128.0 (/17)?",
    opts: [
      "2",
      "4",
      "8",
      "16"
    ],
    exp: "Số bit mượn $= 17 - 16 = 1$ → $2^1 = 2$ mạng con."
  },
  "5-33": {
    q: "Khi bên nhận xử lý gói tin đi LÊN ngăn xếp giao thức, mỗi tầng sẽ:",
    opts: [
      "Gỡ bỏ tiêu đề của riêng nó và chuyển phần dữ liệu (payload) lên tầng trên.",
      "Thêm một tiêu đề khác trước khi chuyển lên trên.",
      "Mã hóa lại gói tin.",
      "Tính lại tên miền DNS."
    ],
    exp: "Quá trình mở gói (decapsulation) loại bỏ tiêu đề của tầng hiện tại ở mỗi bước đi lên."
  },
  "5-34": {
    q: "Một máy chủ xác định xem địa chỉ IP đích có nằm trong cùng mạng con cục bộ hay không bằng cách nào?",
    opts: [
      "So sánh phần mạng bằng cách sử dụng địa chỉ IP và mặt nạ mạng con của mình (phép toán bitwise AND).",
      "Kiểm tra địa chỉ MAC đích trước.",
      "Đọc cookie HTTP.",
      "Gửi gói tin TCP FIN."
    ],
    exp: "Nếu (SrcIP AND Mask) === (DstIP AND Mask) thì đích nằm trong mạng cục bộ; ngược lại nó sẽ gửi đến cổng mặc định (default gateway)."
  },
  "5-35": {
    q: "Nếu 6 mạng riêng biệt được kết nối liên thông bởi 5 bộ định tuyến, thì tổng cộng có bao nhiêu bảng định tuyến trong số các bộ định tuyến đó?",
    opts: [
      "5",
      "6",
      "11",
      "30"
    ],
    exp: "Mỗi bộ định tuyến duy trì một bảng định tuyến riêng, do đó 5 bộ định tuyến = 5 bảng định tuyến."
  },
  "5-36": {
    q: "Những giao thức ARQ nào truyền lại gói tin khi xảy ra lỗi hoặc hết thời gian chờ (timeout)?",
    opts: [
      "Stop-and-Wait",
      "Go-Back-N",
      "UDP đơn giản",
      "ALOHA không tin cậy"
    ],
    exp: "Cả Stop-and-Wait và Go-Back-N (cũng như Selective Repeat) đều sử dụng cơ chế truyền lại ARQ."
  },
  "5-37": {
    q: "Trách nhiệm chính của tầng Vật lý (Physical Layer) là gì?",
    opts: [
      "Biểu diễn bit thành tín hiệu vật lý và chuyển đổi tín hiệu nhận được ngược lại thành bit.",
      "Quản lý các phiên TCP đầu-cuối.",
      "Định tuyến gói tin IP trên Internet.",
      "Định dạng các trang web HTML."
    ],
    exp: "Tầng Vật lý đảm nhiệm việc truyền tải các bit thô qua môi trường truyền dẫn vật lý."
  },
  "5-38": {
    q: "Số hiệu cổng tiêu chuẩn (well-known port) được DNS sử dụng là gì?",
    opts: [
      "20",
      "25",
      "53",
      "80"
    ],
    exp: "DNS sử dụng cổng 53 (UDP cho hầu hết các truy vấn, TCP cho chuyển giao vùng dữ liệu và phản hồi lớn)."
  },
  "5-39": {
    q: "Trường nào trong tiêu đề IPv4 xác định giao thức tầng trên (ví dụ: TCP = 6, UDP = 17) nằm trong phần dữ liệu (payload)?",
    opts: [
      "Type of Service (ToS)",
      "Protocol",
      "Identification",
      "TTL"
    ],
    exp: "Đính chính so với PDF (sinh viên chọn nhầm ToS): trường Protocol cho biết giao thức tầng Giao vận/Mạng nào sở hữu phần dữ liệu IP."
  },
  "5-40": {
    q: "HTTP/1.1 đã bổ sung những tính năng/cải tiến mới nào so với HTTP/1.0?",
    opts: [
      "Kết nối bền vững (mặc định tái sử dụng một kết nối TCP).",
      "Gửi yêu cầu nối tiếp theo đường ống (pipelining).",
      "Bổ sung thêm các phương thức yêu cầu (ví dụ: PUT, DELETE, OPTIONS, TRACE).",
      "Cơ chế truyền tin cậy tích hợp sẵn để thay thế TCP."
    ],
    exp: "Đính chính so với PDF: Khả năng truyền tin cậy do TCP đảm nhận, KHÔNG phải HTTP/1.1. HTTP/1.1 bổ sung kết nối bền vững, pipelining và các phương thức mở rộng."
  }
};
