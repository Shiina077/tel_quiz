// Software Engineering (IT3180 / IT4082E) Written Diagram Case Studies
// Strict provenance rule:
//   - "verified_lecturer": Official HUST lecturer solution / chalkboard barem
//   - "unverified_model":  Prompt-only PDF — reference solution NOT verified by lecturer

window.WRITTEN_SE_DATA = {
  version: "1.0",
  caseStudies: [
    // =========================================================================
    // 1. SMART LIBRARY MANAGEMENT SYSTEM (VERIFIED LECTURER — Exam with ans/)
    // =========================================================================
    {
      id: "smart_library",
      semester: "2026.1",
      sourceStatus: "verified_lecturer",
      totalPoints: 4.0,
      title: {
        en: "Smart Library Management System",
        vi: "Hệ thống Quản lý Thư viện Thông minh"
      },
      sourceNote: {
        en: "Official lecturer solution transcribed from classroom chalkboard photos (Exam with ans/Ans/ans_1.jpg, ans_2.jpg, ans_3.jpg) and projector prompt.",
        vi: "Đáp án chính thức của giảng viên được số hóa từ ảnh bảng trên lớp (Exam with ans/Ans/ans_1.jpg, ans_2.jpg, ans_3.jpg) và đề bài chiếu bảng."
      },
      prompt: {
        en: "A university is developing a Smart Library Management System to replace manual Excel record-keeping.\n• Students can search for books.\n• Students can reserve books that are currently on loan.\n• Students can borrow and return books using QR codes.\n• Librarians can manage the book catalog.\n• Administrators can manage user accounts and access permissions.\n• The system sends email reminders for overdue or upcoming book returns.\n• The system provides statistics on borrowing frequency per book.\n• The system must be easily extensible for future integration with the LMS and new notification channels (SMS, Push).",
        vi: "Một trường đại học phát triển Hệ thống Quản lý Thư viện Thông minh thay thế Excel và ghi chép thủ công.\n• Sinh viên tìm kiếm sách.\n• Sinh viên đặt trước sách khi sách đang được mượn.\n• Sinh viên mượn và trả sách bằng mã QR.\n• Thủ thư quản lý đầu sách.\n• Quản trị viên quản lý tài khoản và phân quyền.\n• Hệ thống gửi email nhắc trả sách sắp đến hạn/quá hạn.\n• Hệ thống thống kê số lượt mượn theo từng đầu sách.\n• Yêu cầu hệ thống dễ mở rộng để tích hợp cổng học tập LMS và các kênh thông báo mới (SMS, Push) trong tương lai."
      },
      parts: [
        {
          id: "q1_ba",
          label: { en: "Q1: BA Analysis", vi: "Câu 1: Phân tích BA" },
          points: 1.0,
          prompt: {
            en: "As a Business Analyst:\n1. Identify at least 4 Functional Requirements (FR) and 2 Non-Functional Requirements (NFR). (0.6 pts)\n2. List at least 5 customer elicitation questions before starting design. (0.4 pts)",
            vi: "Trong vai trò BA:\n1. Xác định ít nhất 4 yêu cầu chức năng (FR) và 2 yêu cầu phi chức năng (NFR). (0.6đ)\n2. Liệt kê ít nhất 5 câu hỏi đặt cho khách hàng trong buổi thu thập yêu cầu. (0.4đ)"
          },
          diagram: null,
          modelAnswer: {
            en: "FRs: (1) Search books by title/author/ISBN; (2) Reserve currently loaned books; (3) Borrow & return via QR code scan; (4) Manage book catalog (CRUD); (5) Manage accounts & RBAC permissions; (6) Send automated email reminders; (7) Generate borrowing statistics.\nNFRs: (1) Extensibility for future LMS & multi-channel notification integration; (2) Security/RBAC for accounts & permissions; (3) Performance (QR scan response < 2s); (4) Reliability (scheduled reminders never silently dropped).\nElicitation Qs: Max books per student? Loan duration & fine rules? Reservation hold timeout? Who generates QR labels? Peak concurrent students during exams? Which LMS API/auth standard (SSO/OAuth2)?",
            vi: "FR: (1) Tìm kiếm sách; (2) Đặt trước sách đang mượn; (3) Mượn/trả qua quét QR; (4) Quản lý đầu sách (CRUD); (5) Quản lý tài khoản & phân quyền; (6) Gửi email nhắc hạn tự động; (7) Thống kê lượt mượn.\nNFR: (1) Khả năng mở rộng tích hợp LMS và đa kênh thông báo; (2) Bảo mật/phân quyền RBAC; (3) Hiệu năng (phản hồi quét QR < 2 giây); (4) Độ tin cậy của lịch nhắc.\nCâu hỏi gợi mở: Số sách mượn tối đa? Thời hạn mượn & quy tắc phạt? Thời gian giữ sách đặt trước? Ai cấp/in mã QR? Lưu lượng đồng thời giờ cao điểm? Cổng LMS dùng chuẩn tích hợp nào (API/SSO)?"
          },
          commonMistakes: {
            en: "Do not mix FRs and NFRs (e.g., 'send email' is FR, not NFR). Make NFRs measurable where possible.",
            vi: "Tránh nhầm FR với NFR (ví dụ 'gửi email' là FR, không phải NFR). Nên viết NFR có thể đo lường được."
          },
          rubric: [
            { id: "sl_q1_fr", pts: 0.4, text: { en: "At least 4 valid Functional Requirements (FR) clearly mapped from prompt", vi: "Nêu đúng ≥ 4 yêu cầu chức năng (FR) bám sát đề bài" } },
            { id: "sl_q1_nfr", pts: 0.2, text: { en: "At least 2 valid Non-Functional Requirements (NFR: extensibility, security, performance)", vi: "Nêu đúng ≥ 2 yêu cầu phi chức năng (mở rộng, bảo mật, hiệu năng)" } },
            { id: "sl_q1_eq", pts: 0.4, text: { en: "At least 5 concrete, non-trivial elicitation questions covering business rules & edge cases", vi: "Đặt ≥ 5 câu hỏi khảo sát cụ thể về quy tắc nghiệp vụ và ngoại lệ" } }
          ]
        },
        {
          id: "q2_uc",
          label: { en: "Q2: Use Case", vi: "Câu 2: Use Case" },
          points: 1.5,
          prompt: {
            en: "Draw a Use Case Diagram identifying all actors, main use cases, and necessary relationships (association, «include», «extend», generalization).",
            vi: "Xây dựng Use Case Diagram thể hiện đầy đủ actor, các use case chính và quan hệ cần thiết (association, «include», «extend», generalization)."
          },
          diagram: "images/written/smart_library_usecase.svg",
          modelAnswer: {
            en: "Lecturer's chalkboard model uses abstract base actor «abstract» User (Login) generalized by Student (Search Book, Reserve Book, Borrow Book, Return Book), Librarian (Manage Books), and Admin (Manage Accounts, Manage Permissions, Dashboard). Borrow Book and Return Book both «include» QR Scan and Send Notify; Send Notify associates with secondary actor Email Service.",
            vi: "Lời giải trên bảng của giảng viên dùng actor cơ sở «abstract» User (Login) có 3 actor con: Student (Search Book, Reserve Book, Borrow Book, Return Book), Librarian (Manage Books), Admin (Manage Accounts, Manage Permissions, Dashboard). Borrow Book và Return Book đều «include» QR Scan và Send Notify; Send Notify nối với actor phụ Email Service."
          },
          commonMistakes: {
            en: "Reversing «include» arrow direction (must point FROM base UC TO included UC), forgetting Email Service as secondary actor, or drawing Login duplicated per role instead of generalizing User.",
            vi: "Vẽ ngược mũi tên «include» (phải hướng từ UC gốc sang UC được bao hàm), quên actor phụ Email Service, hoặc lặp Login cho từng vai trò thay vì kế thừa từ User."
          },
          rubric: [
            { id: "sl_q2_act", pts: 0.5, text: { en: "Correct actors (User, Student, Librarian, Admin, secondary Email Service) + generalization", vi: "Xác định đúng actor (User, Student, Librarian, Admin, Email Service) và quan hệ kế thừa" } },
            { id: "sl_q2_uc", pts: 0.5, text: { en: "Main use cases inside system boundary (Login, Search, Reserve, Borrow, Return, Manage Books/Accounts/Permissions, Dashboard, QR Scan, Send Notify)", vi: "Đủ các use case chính trong biên hệ thống" } },
            { id: "sl_q2_rel", pts: 0.5, text: { en: "Correct associations + «include» arrows (Borrow/Return → QR Scan, Send Notify)", vi: "Liên kết đúng và mũi tên «include» đúng chiều (Borrow/Return → QR Scan, Send Notify)" } }
          ]
        },
        {
          id: "q3_comp",
          label: { en: "Q3a: Component", vi: "Câu 3a: Component" },
          points: 0.75,
          prompt: {
            en: "Design a high-level 3-Layer Component Diagram (Presentation – Business – Data) for the Borrow Book scenario (verify student, check max borrow limit, verify book availability, create borrow record, update status, send confirmation email, schedule reminder).",
            vi: "Thiết kế Component Diagram 3 lớp (Presentation – Business – Data) cho luồng Borrow Book (xác minh sinh viên, kiểm tra hạn mức, kiểm tra sách còn trống, tạo phiếu mượn, cập nhật trạng thái, gửi email xác nhận, đặt lịch nhắc)."
          },
          diagram: "images/written/smart_library_component.svg",
          modelAnswer: {
            en: "Presentation: Student UI Page + Scan QR calls Borrow Page via borrow(bookId). Business: Book Borrow Service invokes Student Verify (verifyBorrower), Book Service (verifyAvailability), and Notification Service (Scheduler) → Email Service (sendEmail). Data: Student Repo, Book Repo, and Book Borrow Repo (createBorrow) backed by Library Database.",
            vi: "Presentation: Student UI Page + Scan QR gọi Borrow Page qua borrow(bookId). Business: Book Borrow Service gọi Student Verify (verifyBorrower), Book Service (verifyAvailability) và Notification Service (Scheduler) → Email Service (sendEmail). Data: Student Repo, Book Repo, Book Borrow Repo (createBorrow) nối Library Database."
          },
          commonMistakes: {
            en: "Letting Presentation call Data Layer directly (violates 3-layer separation), or omitting provided/required interface lollipops between components.",
            vi: "Cho tầng Presentation gọi thẳng tầng Data (vi phạm kiến trúc 3 lớp), hoặc thiếu ký hiệu giao diện/API (lollipop) giữa các component."
          },
          rubric: [
            { id: "sl_q3c_layers", pts: 0.3, text: { en: "Clear 3-layer separation (Presentation, Business, Data) with all required components", vi: "Tách rõ 3 tầng (Presentation, Business, Data) đủ các component chính" } },
            { id: "sl_q3c_if", pts: 0.25, text: { en: "Provided/required APIs labeled cleanly (verifyBorrower, verifyAvailability, createBorrow, sendEmail)", vi: "Ghi rõ interface/API giữa các component" } },
            { id: "sl_q3c_flow", pts: 0.2, text: { en: "Includes Notification Service / Scheduler → Email Service and Library Database", vi: "Có Notification Service/Scheduler → Email Service và Library Database" } }
          ]
        },
        {
          id: "q4_cls",
          label: { en: "Q3b: Class Design", vi: "Câu 3b: Class Diagram" },
          points: 0.75,
          prompt: {
            en: "Identify which component(s) must be extended to add SMS/Push notifications without redesigning the system, and propose a high-level Class Diagram showing how extensibility is achieved.",
            vi: "Chỉ ra component cần mở rộng để hỗ trợ thêm SMS/Push mà không thiết kế lại toàn hệ thống, và vẽ Class Diagram thể hiện thiết kế mở rộng đó."
          },
          diagram: "images/written/smart_library_class.svg",
          modelAnswer: {
            en: "Stage 1 tightly couples NotificationService to EmailService (violates Open-Closed Principle). Stage 2 introduces «abstract» NotificationChannel with +sendMessage(), depended on by NotificationService and generalized by EmailChannel, SMSChannel, and PushChannel. New channels only add a new subclass.",
            vi: "Stage 1 gắn cứng NotificationService với EmailService (vi phạm OCP). Stage 2 tách «abstract» NotificationChannel có +sendMessage(); NotificationService chỉ phụ thuộc lớp trừu tượng này, còn EmailChannel, SMSChannel, PushChannel kế thừa nó. Thêm kênh mới chỉ cần tạo lớp con mới."
          },
          commonMistakes: {
            en: "Connecting NotificationService directly to every concrete channel (Email, SMS, Push) instead of programming to an abstraction/interface.",
            vi: "Để NotificationService phụ thuộc trực tiếp vào từng lớp cụ thể (Email, SMS, Push) thay vì phụ thuộc lớp trừu tượng/interface."
          },
          rubric: [
            { id: "sl_q3k_abs", pts: 0.3, text: { en: "Introduces «abstract» NotificationChannel (or interface) with +sendMessage()", vi: "Tạo lớp trừu tượng/interface NotificationChannel với +sendMessage()" } },
            { id: "sl_q3k_sub", pts: 0.25, text: { en: "Concrete subclasses EmailChannel, SMSChannel, PushChannel inherit correctly (hollow triangle)", vi: "Các lớp con Email/SMS/PushChannel kế thừa đúng ký hiệu tam giác rỗng" } },
            { id: "sl_q3k_ocp", pts: 0.2, text: { en: "NotificationService depends ONLY on the abstraction (satisfies OCP)", vi: "NotificationService chỉ phụ thuộc lớp trừu tượng (đảm bảo OCP)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 2. VCB MOBILE BANKING 20242 (VERIFIED LECTURER — Official Barem PDF)
    // =========================================================================
    {
      id: "vcb_banking_20242",
      semester: "20242",
      sourceStatus: "verified_lecturer",
      totalPoints: 4.0,
      title: {
        en: "VCB Mobile Banking App (20242)",
        vi: "Ứng dụng Mobile Banking VCB (20242)"
      },
      sourceNote: {
        en: "Official HUST final exam grading rubric / barem (Exam/Công nghệ phần mềm - đáp án phần tự luận cuối kì 20242.pdf).",
        vi: "Đáp án và barem chấm điểm chính thức kỳ 20242 (Exam/Công nghệ phần mềm - đáp án phần tự luận cuối kì 20242.pdf)."
      },
      prompt: {
        en: "VCB Bank wants a mobile banking app for personal customers: 1 current account, multiple saving accounts (flexible withdrawal vs. fixed-term), and loan accounts (monthly debt deducted on the 30th). Features: Login, Register Loan, Open Saving Account, Internal Transfer, Interbank Transfer & Tuition Payment (via Napas connected to universities/schools), Phone Top-up (via Viettel, MobiFone, VinaFone), Query Transactions, Query Balance.",
        vi: "Ngân hàng VCB xây dựng ứng dụng mobile banking cho khách hàng cá nhân: 1 tài khoản thanh toán, nhiều tài khoản tiết kiệm (linh hoạt / bền vững) và tài khoản vay (trừ công nợ vào ngày 30 hàng tháng). Chức năng: Đăng nhập, Đăng ký tài khoản vay, Mở tài khoản tiết kiệm, Chuyển khoản nội bộ, Chuyển khoản liên ngân hàng & Thanh toán học phí (qua cổng Napas), Thanh toán tiền điện thoại (qua Viettel, MobiFone, VinaFone), Truy vấn giao dịch, Truy vấn số dư."
      },
      parts: [
        {
          id: "vcb_a",
          label: { en: "Part (a): Use Case", vi: "Câu (a): Use Case" },
          points: 1.5,
          prompt: {
            en: "Draw the overall Use Case Diagram for the mobile banking application (1.5 pts).",
            vi: "Hãy vẽ sơ đồ Usecase tổng quan cho mô tả trên của ứng dụng (1.5 điểm)."
          },
          diagram: "images/written/vcb_banking_usecase.svg",
          modelAnswer: {
            en: "Actors (0.6 pts): Bank User, Napas Service, Telecom Provider with 3 sub-actors Viettel, MobiFone, VinaFone. Use cases (0.35 pts = 7 × 0.05): Login, Register Loan, Open Saving Account, Internal Transfer, Interbank Transfer, Tuition Payment, Phone Bill Payment. Relationships (0.55 pts): Bank User ↔ 7 UCs; Napas ↔ Interbank & Tuition; Telecom Provider ↔ Phone Bill.",
            vi: "Actors (0.6đ): Bank User, Napas Service, Telecom Provider và 3 sub-actor Viettel/MobiFone/VinaFone. Use cases (0.35đ = 7 × 0.05): Đăng nhập, Đăng ký tài khoản vay, Mở tài khoản tiết kiệm, Chuyển khoản nội bộ, Chuyển khoản liên ngân hàng, Thanh toán học phí, Thanh toán tiền điện thoại. Quan hệ (0.55đ): Bank User ↔ 7 UC; Napas ↔ Liên ngân hàng & Học phí; Telecom Provider ↔ Tiền điện thoại."
          },
          commonMistakes: {
            en: "Forgetting the 3 telecom sub-actors (costs 0.3 pts!) or connecting Viettel/MobiFone/VinaFone individually instead of generalizing Telecom Provider.",
            vi: "Quên 3 sub-actor Viettel/MobiFone/VinaFone (mất 0.3đ!) hoặc thiếu mũi tên kế thừa lên Telecom Provider."
          },
          rubric: [
            { id: "vcb_a_act", pts: 0.6, text: { en: "Bank User (0.1) + Napas Service (0.1) + Telecom Provider (0.1) + Viettel/MobiFone/VinaFone (0.1×3)", vi: "Đủ 6 actor: Bank User, Napas, Telecom Provider và 3 nhà mạng (0.1đ × 6)" } },
            { id: "vcb_a_uc", pts: 0.35, text: { en: "All 7 main Use Cases drawn & named accurately (0.05 × 7)", vi: "Đủ 7 Use Case chính đúng ký pháp UML (0.05đ × 7)" } },
            { id: "vcb_a_rel", pts: 0.55, text: { en: "Bank User→7 UCs (0.35) + Napas→2 UCs (0.10) + Telecom→Phone Bill (0.10)", vi: "Đủ liên kết: Bank User (0.35đ) + Napas (0.10đ) + Telecom (0.10đ)" } }
          ]
        },
        {
          id: "vcb_b",
          label: { en: "Part (b): Component", vi: "Câu (b): Component" },
          points: 1.0,
          prompt: {
            en: "Draw the Component Diagram for: Login, Authentication, CurrentAccountService, BankingService, NapasService, showing APIs for internal and interbank transfers (1.0 pt).",
            vi: "Vẽ Component Diagram cho các thành phần: Login, Authentication, CurrentAccountService, BankingService, NapasService thể hiện API chuyển khoản nội bộ và liên ngân hàng (1.0 điểm)."
          },
          diagram: "images/written/vcb_banking_component.svg",
          modelAnswer: {
            en: "Provided APIs (0.5 pts): Login→CurrentAccountLogin, Authentication→Authenticate, BankService→InternalTransfer & ExternalTransfer, NapasService→InterbankTransfer. Dependencies (0.5 pts): CurrentAccountService uses CurrentAccountLogin, InternalTransfer, ExternalTransfer; Login uses Authenticate; BankService uses InterbankTransfer.",
            vi: "API cung cấp (0.5đ): Login→CurrentAccountLogin, Authentication→Authenticate, BankService→InternalTransfer & ExternalTransfer, NapasService→InterbankTransfer. Giao tiếp (0.5đ): CurrentAccountService gọi CurrentAccountLogin, InternalTransfer, ExternalTransfer; Login gọi Authenticate; BankService gọi InterbankTransfer."
          },
          commonMistakes: {
            en: "Connecting CurrentAccountService directly to NapasService instead of routing interbank transfer through BankService.",
            vi: "Cho CurrentAccountService nối thẳng sang NapasService thay vì đi qua BankService."
          },
          rubric: [
            { id: "vcb_b_prov", pts: 0.5, text: { en: "5 provided APIs: CurrentAccountLogin, Authenticate, InternalTransfer, ExternalTransfer, InterbankTransfer (0.1×5)", vi: "Đủ 5 API cung cấp (0.1đ × 5)" } },
            { id: "vcb_b_use", pts: 0.5, text: { en: "5 required dependencies connecting caller → provider API (0.1×5)", vi: "Đủ 5 kết nối gọi API giữa các component (0.1đ × 5)" } }
          ]
        },
        {
          id: "vcb_c",
          label: { en: "Part (c): Class", vi: "Câu (c): Class" },
          points: 1.5,
          prompt: {
            en: "Draw the Class Diagram for User, CurrentAccount, SavingAccount, LoanAccount (plus needed base/helper classes). All accounts have distinct monthly interest/debt calculation (1.5 pts).",
            vi: "Vẽ Class Diagram cho User, CurrentAccount, SavingAccount, LoanAccount (bổ sung lớp cần thiết). Các tài khoản có cơ chế tính lãi/công nợ hàng tháng khác nhau (1.5 điểm)."
          },
          diagram: "images/written/vcb_banking_class.svg",
          modelAnswer: {
            en: "User (0.25) has aggregation (0.25) to «abstract» BankAccount (0.25) declaring deposit(), withdraw(), queryBalance(), and abstract interest(). CurrentAccount, SavingAccount, and LoanAccount extend BankAccount and override interest() (0.25 × 3).",
            vi: "User (0.25đ) có quan hệ aggregation (0.25đ) tới «abstract» BankAccount (0.25đ) gồm deposit(), withdraw(), queryBalance() và interest(). Ba lớp con CurrentAccount, SavingAccount, LoanAccount kế thừa BankAccount và cài đặt lại interest() (0.25đ × 3)."
          },
          commonMistakes: {
            en: "Using a solid composition diamond instead of hollow aggregation diamond between User and BankAccount, or omitting abstract interest() on BankAccount.",
            vi: "Dùng sai quan hệ composition thay vì aggregation (hình thoi rỗng), hoặc quên phương thức trừu tượng interest() ở BankAccount."
          },
          rubric: [
            { id: "vcb_c_user", pts: 0.25, text: { en: "Class User with suitable attributes and operations", vi: "Lớp User có thuộc tính và thao tác phù hợp" } },
            { id: "vcb_c_abs", pts: 0.25, text: { en: "«abstract» BankAccount with deposit(), withdraw(), queryBalance(), interest()", vi: "«abstract» BankAccount có deposit(), withdraw(), queryBalance(), interest()" } },
            { id: "vcb_c_agg", pts: 0.25, text: { en: "Aggregation relationship (hollow diamond) User ◇── BankAccount", vi: "Quan hệ aggregation (hình thoi rỗng) giữa User và BankAccount" } },
            { id: "vcb_c_sub", pts: 0.75, text: { en: "3 subclasses (CurrentAccount, SavingAccount, LoanAccount) overriding interest() (0.25×3)", vi: "3 lớp con kế thừa và override interest() (0.25đ × 3)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 3. NEWS READER APP 20251 (VERIFIED LECTURER — Official Barem PDF)
    // =========================================================================
    {
      id: "news_20251",
      semester: "20251",
      sourceStatus: "verified_lecturer",
      totalPoints: 4.0,
      title: {
        en: "News / Article Reader App (20251)",
        vi: "Ứng dụng Đọc báo / Tin tức (20251)"
      },
      sourceNote: {
        en: "Official HUST final exam barem (Exam/Công nghệ phần mềm - đáp án phần tự luận cuối kì 20251.pdf, Kíp 3).",
        vi: "Barem chấm điểm chính thức đề thi IT3180 kỳ 20251 (Exam/Công nghệ phần mềm - đáp án phần tự luận cuối kì 20251.pdf, Kíp 3)."
      },
      prompt: {
        en: "Mobile News Reader system with: (1) Mobile client allowing users to browse article list, search articles, read an article, optionally comment after reading, and share if it is a trending article; (2) Database server storing processed articles; (3) Backend server running Data Crawler and Data Pre-Processor.\nMain data entities: Article, Topic, Image, Category.",
        vi: "Hệ thống ứng dụng đọc tin tức gồm: (1) Mobile client cho phép xem danh sách bài viết, tìm kiếm bài viết, đọc bài viết, bình luận dưới bài viết và chia sẻ nếu là bài viết thịnh hành; (2) Database server lưu bài viết đã xử lý; (3) Backend server chạy ứng dụng crawl data và pre-processing data.\nCác lớp dữ liệu chính: Article, Topic, Image, Category."
      },
      parts: [
        {
          id: "n251_uc",
          label: { en: "Q1: Use Case", vi: "Câu 1: Use Case" },
          points: 1.25,
          prompt: {
            en: "Draw the Use Case Diagram of Module 1 (1.25 pts).",
            vi: "Vẽ biểu đồ Usecase của module 1 (1.25 điểm)."
          },
          diagram: "images/written/news_20251_usecase.svg",
          modelAnswer: {
            en: "1 actor User (0.25). 5 UCs (0.1×5 = 0.5): View Article List, Search Article, Read Article, Comment Article, Share Article. Comment and Share both «extend» Read Article (0.25×2 = 0.5, with extension point 'trending article' for Share).",
            vi: "1 actor Người dùng (0.25đ). 5 UC (0.1×5 = 0.5đ): Xem danh sách bài viết, Tìm kiếm bài viết, Đọc bài viết, Bình luận bài viết, Chia sẻ bài viết. Bình luận và Chia sẻ đều «extend» sang Đọc bài viết (0.25×2 = 0.5đ, kèm điểm mở rộng 'bài viết thịnh hành')."
          },
          commonMistakes: {
            en: "Pointing «extend» arrow from base (Read) to extension (Share) — it MUST point FROM extension TO base!",
            vi: "Vẽ ngược mũi tên «extend» từ Đọc sang Chia sẻ — đúng chuẩn phải hướng TỪ Chia sẻ/Bình luận VỀ Đọc bài viết!"
          },
          rubric: [
            { id: "n251_q1_act", pts: 0.25, text: { en: "Actor User / Người dùng (0.25)", vi: "Đúng actor Người dùng (0.25đ)" } },
            { id: "n251_q1_uc", pts: 0.5, text: { en: "All 5 use cases properly named in system boundary (0.1×5)", vi: "Đủ 5 use case trong biên hệ thống (0.1đ × 5)" } },
            { id: "n251_q1_ext", pts: 0.5, text: { en: "Both «extend» arrows pointing toward Read Article with condition (0.25×2)", vi: "2 mũi tên «extend» hướng về Đọc bài viết kèm điều kiện (0.25đ × 2)" } }
          ]
        },
        {
          id: "n251_spec",
          label: { en: "Q2: UC Spec", vi: "Câu 2: Đặc tả UC" },
          points: 0.5,
          prompt: {
            en: "Write the Use Case Specification for 'Read Article' (0.5 pts).",
            vi: "Viết chi tiết Use Case 'Đọc bài viết' (0.5 điểm)."
          },
          diagram: null,
          modelAnswer: {
            en: "Primary Actor: User. Precondition: None. Main flow: (1) User picks an article; (2) System displays article & comments; (3) User finishes reading (may comment); (4) If trending, user may share; (5) End UC. Alternate flows: (a) At step 3, invoke Comment UC; (b) At step 4, invoke Share UC; return to step 5. Postcondition: None.",
            vi: "Primary Actor: Người dùng. Tiền điều kiện: không có. Luồng chính: (1) Chọn bài viết; (2) Hiển thị bài viết và bình luận; (3) Đọc hết bài (có thể bình luận); (4) Nếu là bài thịnh hành có thể chia sẻ; (5) Kết thúc UC. Luồng thay thế: (a) Tại bước 3 gọi UC Bình luận; (b) Tại bước 4 gọi UC Chia sẻ rồi quay về bước 5. Hậu điều kiện: không có."
          },
          commonMistakes: {
            en: "Omitting alternate flows corresponding to the «extend» arrows in Q1.",
            vi: "Thiếu luồng thay thế tương ứng với 2 quan hệ «extend» đã vẽ ở Câu 1."
          },
          rubric: [
            { id: "n251_q2_meta", pts: 0.15, text: { en: "Actor, precondition, and postcondition stated", vi: "Có đầy đủ actor, tiền điều kiện và hậu điều kiện" } },
            { id: "n251_q2_main", pts: 0.2, text: { en: "Clear numbered main flow (steps 1–5)", vi: "Luồng sự kiện chính rõ ràng theo từng bước" } },
            { id: "n251_q2_alt", pts: 0.15, text: { en: "Alternate flows for Comment & Share returning to end", vi: "Luồng thay thế cho Bình luận và Chia sẻ" } }
          ]
        },
        {
          id: "n251_dep",
          label: { en: "Q3: Deployment", vi: "Câu 3: Deployment" },
          points: 1.25,
          prompt: {
            en: "Draw the Deployment Diagram showing Mobile Client, Database Server (Article Data), and Backend Server (Data Crawler + Data Pre-Processor) (1.25 pts).",
            vi: "Vẽ biểu đồ Deployment thể hiện Mobile client, Database server (Article Data) và Server (Data Crawler + Data Pre-Processor) (1.25 điểm)."
          },
          diagram: "images/written/news_20251_deployment.svg",
          modelAnswer: {
            en: "3D nodes: Mobile Application Client (0.25), Database Server containing «artifact» Article Data (0.25), Server hosting Data Crawler (0.25) and Data Pre-Processor (0.25). Connections properly drawn (0.25): Mobile ↔ DB Server, Crawler → Pre-Processor, Pre-Processor - - > Article Data.",
            vi: "Các node 3D: Mobile Application Client (0.25đ), Database Server chứa Article Data (0.25đ), Server chứa Data Crawler (0.25đ) và Data Pre-Processor (0.25đ). Các kết nối chính xác (0.25đ): Mobile ↔ DB Server, Crawler → Pre-Processor, Pre-Processor - - > Article Data."
          },
          commonMistakes: {
            en: "Drawing flat rectangles instead of 3D cube nodes for hardware/execution environments.",
            vi: "Vẽ hình chữ nhật phẳng thay vì khối lập phương 3D cho các node triển khai."
          },
          rubric: [
            { id: "n251_q3_m", pts: 0.25, text: { en: "Mobile Application Client node", vi: "Node Mobile Application Client" } },
            { id: "n251_q3_db", pts: 0.25, text: { en: "Database Server node with Article Data artifact", vi: "Node Database Server chứa Article Data" } },
            { id: "n251_q3_c", pts: 0.25, text: { en: "Server node hosting Data Crawler", vi: "Node Server chứa Data Crawler" } },
            { id: "n251_q3_p", pts: 0.25, text: { en: "Data Pre-Processor hosted on Server", vi: "Data Pre-Processor đặt trên Server" } },
            { id: "n251_q3_l", pts: 0.25, text: { en: "Correct links & diagram notation", vi: "Đúng ký pháp và các đường kết nối giữa node/component" } }
          ]
        },
        {
          id: "n251_cls",
          label: { en: "Q4: Class", vi: "Câu 4: Class" },
          points: 1.0,
          prompt: {
            en: "Draw the Class Diagram for: Article, Topic, Image, Category (1.0 pt).",
            vi: "Vẽ sơ đồ lớp cho: Article, Topic, Image, Category (1.0 điểm)."
          },
          diagram: "images/written/news_20251_class.svg",
          modelAnswer: {
            en: "All 4 classes (0.25). Exact 3 relationships per official barem (0.25×3): Article ◇──→ Image (aggregation), Article ◇──→ Topic (aggregation), Category ──→ Article (association). Official barem warns: using composition instead of aggregation, or aggregation between Category & Article, loses full points for that link!",
            vi: "Đủ 4 lớp (0.25đ). Đúng 3 quan hệ theo barem chính thức (0.25×3): Article ◇──→ Image (aggregation), Article ◇──→ Topic (aggregation), Category ──→ Article (association). Lưu ý barem: dùng sai loại quan hệ (ví dụ composition thay aggregation hoặc aggregation giữa Category và Article) sẽ bị trừ hết 0.25đ cho quan hệ đó!"
          },
          commonMistakes: {
            en: "Confusing aggregation (hollow diamond) with composition (solid diamond) or directed association.",
            vi: "Nhầm aggregation (thoi rỗng) với composition (thoi đặc) hoặc association thường."
          },
          rubric: [
            { id: "n251_q4_c", pts: 0.25, text: { en: "All 4 classes: Article, Topic, Image, Category", vi: "Vẽ đủ 4 lớp: Article, Topic, Image, Category" } },
            { id: "n251_q4_r1", pts: 0.25, text: { en: "Article ◇──→ Image (aggregation, NOT composition)", vi: "Article ◇──→ Image (aggregation, không phải composition)" } },
            { id: "n251_q4_r2", pts: 0.25, text: { en: "Article ◇──→ Topic (aggregation, NOT composition)", vi: "Article ◇──→ Topic (aggregation, không phải composition)" } },
            { id: "n251_q4_r3", pts: 0.25, text: { en: "Category ──→ Article (association, NOT aggregation)", vi: "Category ──→ Article (association, không phải aggregation)" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 4. HANOI METRO LINE 2024II (UNVERIFIED REFERENCE — Prompt Only)
    // =========================================================================
    {
      id: "hanoi_metro_2024ii",
      semester: "2024II",
      sourceStatus: "unverified_model",
      totalPoints: 4.0,
      title: {
        en: "Hanoi Metro Line System (2024II)",
        vi: "Hệ thống Đường sắt đô thị Hà Nội (2024II)"
      },
      sourceNote: {
        en: "UNVERIFIED reference solution: Source PDF (Exam/Công nghệ phần mềm - ôn tập tự luận.pdf, k2) contains only the problem statement without an official lecturer answer key.",
        vi: "CHƯA XÁC MINH từ giảng viên: File nguồn (Exam/Công nghệ phần mềm - ôn tập tự luận.pdf, k2) chỉ có đề bài, không có barem chính thức."
      },
      prompt: {
        en: "Hanoi Metro has two-way lines with 6 gates (A–F). Tickets: One-way, 24h, and Pre-paid (balance reduced per entry gate). Users scan barcode tickets at a Ticket-Post machine. The mobile app allows: buy One-way/24h tickets, top up Pre-paid tickets, sign in, sign up, change password, search gate info, view incoming train times, and get disruption notifications.",
        vi: "Hệ thống Metro Hà Nội có 6 cổng A–F với 3 loại vé: Vé một lượt (One-way), Vé 24h và Vé trả trước (Pre-paid, trừ tiền theo cổng vào). Hành khách quét mã vạch ở máy Ticket-Post. Ứng dụng di động cho phép: mua vé 1 lượt/24h, nạp tiền vé trả trước, đăng ký/đăng nhập/đổi mật khẩu, tra cứu cổng, xem giờ tàu đến và nhận thông báo sự cố."
      },
      parts: [
        {
          id: "hm_a",
          label: { en: "Part (a): Use Case", vi: "Câu (a): Use Case" },
          points: 1.5,
          prompt: {
            en: "Provide the general Use Case Diagram for the mobile application (1.5 pts).",
            vi: "Vẽ sơ đồ Use Case tổng quan cho ứng dụng Metro (1.5 điểm)."
          },
          diagram: "images/written/hanoi_metro_usecase.svg",
          modelAnswer: {
            en: "Actors: Passenger (primary) and Ticket-Post Machine (secondary device). UCs: Sign Up/In, Change Password, Buy One-Way/24h, Top Up Pre-paid, Scan Barcode/Enter («include» Verify Ticket ↔ Ticket-Post), Search Gate Info, View Incoming Time, Line Alert Notify.",
            vi: "Actor: Passenger (chính) và Ticket-Post Machine (thiết bị phụ). UC: Sign Up/In, Change Password, Buy One-Way/24h, Top Up Pre-paid, Scan Barcode/Enter («include» Verify Ticket ↔ Ticket-Post), Search Gate Info, View Incoming Time, Line Alert Notify."
          },
          commonMistakes: {
            en: "Omitting Ticket-Post Machine or forgetting barcode verification when entering a gate.",
            vi: "Quên actor thiết bị Ticket-Post Machine hoặc thiếu bước xác thực vé khi qua cổng."
          },
          rubric: [
            { id: "hm_a_act", pts: 0.4, text: { en: "Passenger and Ticket-Post Machine actors identified", vi: "Xác định đúng actor Passenger và Ticket-Post Machine" } },
            { id: "hm_a_uc", pts: 0.7, text: { en: "All mobile app & gate verification use cases present", vi: "Đủ các chức năng mua/nạp vé, tài khoản, tra cứu, cảnh báo" } },
            { id: "hm_a_rel", pts: 0.4, text: { en: "Valid associations & «include» Verify Ticket", vi: "Liên kết đúng và có «include» Verify Ticket" } }
          ]
        },
        {
          id: "hm_b",
          label: { en: "Part (b): Component", vi: "Câu (b): Component" },
          points: 1.0,
          prompt: {
            en: "Draw the Component Diagram for Login, Authentication, OneWayTicketService, 24hTicketService, PrePaidTicketService, and InformationService (buying/using Pre-paid Ticket) (1.0 pt).",
            vi: "Vẽ Component Diagram cho Login, Authentication, OneWayTicketService, 24hTicketService, PrePaidTicketService, InformationService (1.0 điểm)."
          },
          diagram: "images/written/hanoi_metro_component.svg",
          modelAnswer: {
            en: "Mobile UI / Ticket-Post consumes Login (which depends on Authentication), OneWayTicketService, 24hTicketService, and PrePaidTicketService. PrePaidTicketService queries InformationService via fareByGate() to deduct the right fare.",
            vi: "Mobile UI / Ticket-Post gọi Login (dùng Authentication), OneWayTicketService, 24hTicketService và PrePaidTicketService. PrePaidTicketService gọi InformationService qua fareByGate() để trừ tiền theo cổng."
          },
          commonMistakes: {
            en: "Skipping the dependency between PrePaidTicketService and InformationService for gate fare lookup.",
            vi: "Thiếu kết nối từ PrePaidTicketService sang InformationService để tính giá theo cổng."
          },
          rubric: [
            { id: "hm_b_comp", pts: 0.4, text: { en: "All 6 named components present", vi: "Đủ 6 component đề bài yêu cầu" } },
            { id: "hm_b_api", pts: 0.6, text: { en: "Clean lollipop/socket APIs for login, auth, ticket services, and gate fare lookup", vi: "API/interface rõ ràng cho đăng nhập, xác thực, dịch vụ vé và tra cứu giá" } }
          ]
        },
        {
          id: "hm_c",
          label: { en: "Part (c): Class", vi: "Câu (c): Class" },
          points: 1.5,
          prompt: {
            en: "Provide the Class Diagram with Line, Gate, User, Ticket, PrePaidTicketControl, and any helper classes needed for buying/using Pre-paid tickets (1.5 pts).",
            vi: "Vẽ Class Diagram gồm Line, Gate, User, Ticket, PrePaidTicketControl và các lớp cần thiết khác (1.5 điểm)."
          },
          diagram: "images/written/hanoi_metro_class.svg",
          modelAnswer: {
            en: "«abstract» Ticket (verify()) generalized by OneWayTicket, Ticket24h, PrePaidTicket (balance, deduct()). User aggregates Tickets. TicketPost scans barcode, delegates to PrePaidTicketControl (charge(t, g)), and triggers Gate.open(). Line aggregates Gates A–F.",
            vi: "«abstract» Ticket (verify()) có 3 lớp con OneWayTicket, Ticket24h, PrePaidTicket (balance, deduct()). User kết tập Ticket. TicketPost quét mã gọi PrePaidTicketControl (charge(t, g)) rồi mở Gate. Line kết tập 6 Gate A–F."
          },
          commonMistakes: {
            en: "Putting fare deduction logic inside Gate instead of PrePaidTicketControl / PrePaidTicket.",
            vi: "Đặt logic trừ tiền trong Gate thay vì PrePaidTicketControl / PrePaidTicket."
          },
          rubric: [
            { id: "hm_c_inh", pts: 0.6, text: { en: "«abstract» Ticket generalized by 3 concrete ticket subclasses", vi: "«abstract» Ticket có 3 lớp con tương ứng 3 loại vé" } },
            { id: "hm_c_ctrl", pts: 0.5, text: { en: "TicketPost, PrePaidTicketControl, Gate interaction modeled cleanly", vi: "Mô hình hóa rõ TicketPost, PrePaidTicketControl và Gate" } },
            { id: "hm_c_line", pts: 0.4, text: { en: "User ◇── Ticket and Line ◇── Gate relationships", vi: "Đủ quan hệ User ◇── Ticket và Line ◇── Gate" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 5. COMPANY PAYROLL SYSTEM 2024II (UNVERIFIED REFERENCE — Prompt Only)
    // =========================================================================
    {
      id: "payroll_2024ii",
      semester: "2024II",
      sourceStatus: "unverified_model",
      totalPoints: 4.0,
      title: {
        en: "Company Payroll System (2024II)",
        vi: "Hệ thống Trả lương Công ty (2024II)"
      },
      sourceNote: {
        en: "UNVERIFIED reference solution: Source PDF (Exam/Công nghệ phần mềm - ôn tập tự luận.pdf, k3) contains only the problem statement without an official lecturer answer key.",
        vi: "CHƯA XÁC MINH từ giảng viên: File nguồn (Exam/Công nghệ phần mềm - ôn tập tự luận.pdf, k3) chỉ có đề bài, không có barem chính thức."
      },
      prompt: {
        en: "A company payroll app pays employees on time and accurately. Employees are Hourly (1.5× overtime > 8h/day, paid every Friday), Salaried (monthly, last working day), or Commissioned (salaried + commission from sales receipts, biweekly Friday). Payment methods: Mail check, Hold for pickup, or Direct deposit. HR manages employee records (CRUD/search). Time Clock sends time cards; CRM sends sales receipts. Payroll runs once per working day using an in-memory data warehouse.",
        vi: "Hệ thống trả lương gồm 3 nhóm nhân viên: Theo giờ (làm >8h trả 1.5x, trả thứ Sáu hàng tuần), Lương cứng (ngày làm việc cuối tháng), Hoa hồng (lương cứng + biên lai bán hàng, trả thứ Sáu cách tuần). Phương thức: gửi séc bưu điện, giữ tại quầy, chuyển khoản trực tiếp. Phòng Nhân sự CRUD/tìm kiếm nhân viên. Máy chấm công gửi thẻ chấm công; CRM gửi biên lai. Dữ liệu lưu trên bộ nhớ dưới dạng kho dữ liệu."
      },
      parts: [
        {
          id: "pr_a",
          label: { en: "Part (a): Use Case", vi: "Câu (a): Use Case" },
          points: 1.5,
          prompt: {
            en: "Draw the Use Case Diagram for the payroll application (1.5 pts).",
            vi: "Vẽ sơ đồ Use Case cho ứng dụng trả lương (1.5 điểm)."
          },
          diagram: "images/written/payroll_usecase.svg",
          modelAnswer: {
            en: "Actors: HR Department, Employee, Time Clock, CRM Software, Bank / Mail. Main UCs: Manage Employee (CRUD), Search/View Employee, Choose Payment Method, Record Time Card, Record Sales Receipt, Run Daily Payroll.",
            vi: "Actor: Phòng Nhân sự, Nhân viên, Máy chấm công, Phần mềm CRM, Ngân hàng/Bưu điện. UC chính: Quản lý nhân viên, Tìm kiếm/Xem, Chọn phương thức thanh toán, Ghi nhận thẻ chấm công, Ghi nhận biên lai, Chạy tính lương hàng ngày."
          },
          commonMistakes: {
            en: "Forgetting external system actors (Time Clock, CRM Software) that initiate automated input use cases.",
            vi: "Quên các actor hệ thống ngoài (Time Clock, CRM Software)."
          },
          rubric: [
            { id: "pr_a_act", pts: 0.5, text: { en: "HR, Employee, Time Clock, CRM, Bank/Mail actors", vi: "Đủ các actor HR, Employee, Time Clock, CRM, Bank/Mail" } },
            { id: "pr_a_uc", pts: 0.6, text: { en: "CRUD, search, payment method, time card, sales receipt, run payroll UCs", vi: "Đủ các use case quản lý, chấm công, biên lai, chọn phương thức, tính lương" } },
            { id: "pr_a_rel", pts: 0.4, text: { en: "Valid actor-to-use-case associations inside boundary", vi: "Liên kết đúng giữa từng actor và use case" } }
          ]
        },
        {
          id: "pr_b",
          label: { en: "Part (b): Deployment", vi: "Câu (b): Deployment" },
          points: 1.0,
          prompt: {
            en: "Draw the Deployment Diagram for the whole system (note: in-memory data warehouse) (1.0 pt).",
            vi: "Vẽ sơ đồ triển khai (deployment diagram) cho toàn bộ hệ thống (1.0 điểm)."
          },
          diagram: "images/written/payroll_deployment.svg",
          modelAnswer: {
            en: "3D nodes: HR Workstation, Time Clock, and CRM Server all communicate with Payroll App Server hosting Payroll Engine and In-Memory Data Warehouse (no separate DB server required per prompt), which calls Bank / Postal Gateway.",
            vi: "Các node 3D: HR Workstation, Time Clock, CRM Server kết nối tới Payroll App Server chứa Payroll Engine và In-Memory Data Warehouse (đề bài nêu rõ không cần DB ngoài), từ đó kết nối Bank/Postal Gateway."
          },
          commonMistakes: {
            en: "Adding an unnecessary external Database Server node when the prompt explicitly specifies an in-memory data warehouse.",
            vi: "Vẽ thêm Database Server rời khi đề bài nói rõ dữ liệu lưu trong bộ nhớ."
          },
          rubric: [
            { id: "pr_b_nodes", pts: 0.6, text: { en: "Client/input nodes + Payroll App Server (with In-Memory Warehouse) + Gateway", vi: "Đủ các node đầu vào, Payroll App Server (kèm In-Memory Warehouse) và Gateway" } },
            { id: "pr_b_links", pts: 0.4, text: { en: "Correct communication links and 3D node notation", vi: "Đúng ký pháp node 3D và đường truyền" } }
          ]
        },
        {
          id: "pr_c",
          label: { en: "Part (c): Class", vi: "Câu (c): Class" },
          points: 1.5,
          prompt: {
            en: "Draw the Class Diagram including Employee, Payment, SaleRecipe (SalesReceipt), and additional needed classes (1.5 pts).",
            vi: "Vẽ Class Diagram gồm Employee, Payment, SaleRecipe và bổ sung các lớp cần thiết (1.5 điểm)."
          },
          diagram: "images/written/payroll_class.svg",
          modelAnswer: {
            en: "Uses classic Strategy pattern (Robert C. Martin's Payroll case study): Employee composes «abstract» PaymentClassification (Hourly, Salaried, Commissioned) and «abstract» Payment (DirectDeposit, MailMethod, HoldMethod). Commissioned uses SalesReceipt (SaleRecipe).",
            vi: "Áp dụng mẫu Strategy kinh điển: Employee sở hữu «abstract» PaymentClassification (Hourly, Salaried, Commissioned) và «abstract» Payment (DirectDeposit, MailMethod, HoldMethod). Commissioned liên kết với SalesReceipt (SaleRecipe)."
          },
          commonMistakes: {
            en: "Putting both employee pay type and payment delivery method into a single deep inheritance tree (combinatorial explosion!).",
            vi: "Gộp cả loại lương lẫn phương thức trả thành 1 cây kế thừa duy nhất (gây bùng nổ tổ hợp lớp!)."
          },
          rubric: [
            { id: "pr_c_emp", pts: 0.5, text: { en: "Employee composed with «abstract» PaymentClassification (3 subclasses)", vi: "Employee kết hợp với «abstract» PaymentClassification (3 lớp con)" } },
            { id: "pr_c_pay", pts: 0.6, text: { en: "«abstract» Payment generalized by DirectDeposit, MailMethod, HoldMethod", vi: "«abstract» Payment có 3 lớp con DirectDeposit, MailMethod, HoldMethod" } },
            { id: "pr_c_sr", pts: 0.4, text: { en: "SalesReceipt / SaleRecipe linked cleanly to Commissioned", vi: "SalesReceipt / SaleRecipe liên kết đúng với Commissioned" } }
          ]
        }
      ]
    },

    // =========================================================================
    // 6. AIMS MEDIA & BOOK STORE 20232 (UNVERIFIED REFERENCE — Prompt Only)
    // =========================================================================
    {
      id: "aims_20232",
      semester: "20232",
      sourceStatus: "unverified_model",
      totalPoints: 5.0,
      title: {
        en: "AIMS Media & Book Store (20232)",
        vi: "Hệ thống Cửa hàng AIMS (20232)"
      },
      sourceNote: {
        en: "UNVERIFIED reference solution: Source PDF (Exam/Công nghệ phần mềm - phần tự luận cuối kì 20231.pdf, printed header 20232) contains only the exam paper without an official answer key.",
        vi: "CHƯA XÁC MINH từ giảng viên: File nguồn (Exam/Công nghệ phần mềm - phần tự luận cuối kì 20231.pdf, đề thi 20232) chỉ có đề thi, không có đáp án chính thức."
      },
      prompt: {
        en: "Q1: Actor & Use Case generalization clipping.\nQ2: AIMS sells CDs, DVDs, and Books both in-store and online. Customers search products, manage cart, place order (delivery info + cash or bank card payment). Store manager confirms orders and forwards to ViettelPost for online delivery (or hands over directly in-store).\nClass diagram: Order, Aims, Media, Book (Chapter), Disc → DVD/CD (Track, max 10/CD), and «interface» Playable.",
        vi: "Câu 1: Câu hỏi kế thừa actor & use case.\nCâu 2: Cửa hàng AIMS bán CD, DVD, Book (trực tiếp & online). Khách hàng tìm kiếm, quản lý giỏ, đặt hàng (thông tin giao hàng + thanh toán tiền mặt/thẻ). Quản lý xác nhận đơn và chuyển ViettelPost giao hàng online.\nSơ đồ lớp: Order, Aims, Media, Book (Chapter), Disc → DVD/CD (Track, tối đa 10/CD), và «interface» Playable."
      },
      parts: [
        {
          id: "aims_q1",
          label: { en: "Q1: Inheritance", vi: "Câu 1: Kế thừa UC" },
          points: 1.5,
          prompt: {
            en: "Given actor Y inheriting from X, X associated with A, and use case B inheriting from A: which actors interact with UC B? Explain (1.5 pts).",
            vi: "Cho actor Y kế thừa X, X giao tiếp với A, và UC B kế thừa A. Những tác nhân nào giao tiếp với UC B? Giải thích (1.5 điểm)."
          },
          diagram: "images/written/aims_20232_q1_uc_inherit.svg",
          modelAnswer: {
            en: "Both X and Y interact with B. Because B specializes A, B inherits A's association with X (so X ↔ B). Because Y specializes X, Y inherits X's associations (so Y ↔ A and Y ↔ B).",
            vi: "Cả X và Y đều giao tiếp với B. Do B kế thừa từ A nên B thừa hưởng liên kết với X (X ↔ B). Do Y kế thừa từ X nên Y thừa hưởng mọi liên kết của X (Y ↔ A và Y ↔ B)."
          },
          commonMistakes: {
            en: "Answering only X (forgetting actor inheritance) or only Y (forgetting that X itself is directly connected to A).",
            vi: "Chỉ trả lời X (quên kế thừa actor) hoặc chỉ Y (quên X liên kết trực tiếp với A)."
          },
          rubric: [
            { id: "aims_q1_ans", pts: 0.5, text: { en: "States clearly that BOTH X and Y interact with UC B", vi: "Kết luận rõ CẢ X và Y đều giao tiếp với UC B" } },
            { id: "aims_q1_uc", pts: 0.5, text: { en: "Explains B → A means B inherits X's association", vi: "Giải thích B kế thừa A nên X giao tiếp được với B" } },
            { id: "aims_q1_act", pts: 0.5, text: { en: "Explains Y → X means Y inherits X's associations including B", vi: "Giải thích Y kế thừa X nên Y cũng giao tiếp được với B" } }
          ]
        },
        {
          id: "aims_q2a",
          label: { en: "Q2a: Place Order UC", vi: "Câu 2a: UC Đặt hàng" },
          points: 2.0,
          prompt: {
            en: "Draw the Use Case Diagram for the Order Placement workflow (2.0 pts).",
            vi: "Vẽ biểu đồ Use Case cho chức năng Đặt hàng (2.0 điểm)."
          },
          diagram: "images/written/aims_20232_usecase.svg",
          modelAnswer: {
            en: "Actors: Customer, Store Manager, Payment Gateway, ViettelPost. Place Order «includes» Delivery Info and Pay Order (generalized by Pay by Card ↔ Payment Gateway, and Pay by Cash). Store Manager runs Confirm Order «include» Ship Order ↔ ViettelPost (for online orders).",
            vi: "Actor: Customer, Store Manager, Payment Gateway, ViettelPost. Place Order «include» Delivery Info và Pay Order (con: Pay by Card ↔ Payment Gateway và Pay by Cash). Store Manager thực hiện Confirm Order «include» Ship Order ↔ ViettelPost."
          },
          commonMistakes: {
            en: "Modeling card and cash payment as «include» instead of generalization under Pay Order.",
            vi: "Dùng «include» cho cả Pay by Card và Pay by Cash thay vì kế thừa từ Pay Order."
          },
          rubric: [
            { id: "aims_q2a_act", pts: 0.5, text: { en: "Customer, Store Manager, Payment Gateway, ViettelPost actors", vi: "Đủ 4 actor: Customer, Store Manager, Payment Gateway, ViettelPost" } },
            { id: "aims_q2a_uc", pts: 0.8, text: { en: "Search, Manage Cart, Place Order, Delivery Info, Pay Order (Card/Cash), Confirm, Ship", vi: "Đủ các use case chính của quy trình đặt hàng & giao hàng" } },
            { id: "aims_q2a_rel", pts: 0.7, text: { en: "Correct «include» arrows & Pay by Card/Cash generalization", vi: "Đúng mũi tên «include» và kế thừa hình thức thanh toán" } }
          ]
        },
        {
          id: "aims_q2b",
          label: { en: "Q2b: Class Diagram", vi: "Câu 2b: Class Diagram" },
          points: 1.5,
          prompt: {
            en: "Draw the relationships connecting Aims, Order, Media, Book, Chapter, Disc, DigitalVideoDisc, CompactDisc, Track (max 10/CD), and «interface» Playable (1.5 pts).",
            vi: "Vẽ các quan hệ giữa Aims, Order, Media, Book, Chapter, Disc, DigitalVideoDisc, CompactDisc, Track (tối đa 10/CD) và «interface» Playable (1.5 điểm)."
          },
          diagram: "images/written/aims_20232_class.svg",
          modelAnswer: {
            en: "Aims → Order ◇── Media (0..*). Book and Disc inherit Media. Book ◆── Chapter (composition). DigitalVideoDisc and CompactDisc inherit Disc. CompactDisc ◇── Track (0..10). Both DigitalVideoDisc and CompactDisc realize «interface» Playable (dashed line + hollow triangle).",
            vi: "Aims → Order ◇── Media (0..*). Book và Disc kế thừa Media. Book ◆── Chapter (composition). DigitalVideoDisc và CompactDisc kế thừa Disc. CompactDisc ◇── Track (0..10). Cả DVD và CD hiện thực hóa «interface» Playable (nét đứt + tam giác rỗng)."
          },
          commonMistakes: {
            en: "Drawing solid lines instead of dashed realization lines to «interface» Playable, or forgetting the 0..10 multiplicity on CompactDisc–Track.",
            vi: "Dùng nét liền thay vì nét đứt hiện thực hóa (realization) tới «interface» Playable, hoặc quên bội số 0..10 giữa CompactDisc và Track."
          },
          rubric: [
            { id: "aims_q2b_inh", pts: 0.6, text: { en: "Inheritance hierarchy: Media ← Book, Disc ← DVD, CD", vi: "Đúng cây kế thừa Media ← Book, Disc ← DVD, CD" } },
            { id: "aims_q2b_agg", pts: 0.5, text: { en: "Order ◇── Media, Book ◆── Chapter, CD ◇── Track (0..10)", vi: "Đúng aggregation/composition: Order–Media, Book–Chapter, CD–Track (0..10)" } },
            { id: "aims_q2b_if", pts: 0.4, text: { en: "Dashed realization arrows from DVD and CD to «interface» Playable", vi: "Nét đứt tam giác rỗng từ DVD/CD tới «interface» Playable" } }
          ]
        }
      ]
    }
  ]
};
