const { DB_PATH, openDatabase, ensureExamSetsSchema } = require("../db/helpers");

const ES_FINAL_ORDER = [
  "c5ece6", "52b812", "06c394", "1873e2", "5bfcb3",
  "dd5e82", "0c9d1a", "69ffb2", "732f8c", "7d3eab",
  "1341f2", "5cd4f8", "23b1c8", "08b884", "eecec8",
  "1c6409", "85fe1b", "111dc9", "827510", "b95ea3",
  "b5f1cb", "17699a", "246ff6", "0ce70c", "ec042b",
  "2b7448", "35951f", "14a72e", "490c01", "58a98"
];

const ES_SUBJECT = {
  id: "es",
  sort_order: 4,
  name_en: "Embedded Systems (IT4210/IT4210E)",
  name_vi: "Hệ thống nhúng (IT4210/IT4210E)",
  meta_en: "2025 Final Exam (30 real LMS Qs) · Verified against Ngô Lam Trung 2026.1 slides",
  meta_vi: "Đề thi cuối kỳ 2025 (30 câu LMS gốc) · Xác minh theo slide thầy Ngô Lam Trung 2026.1",
  unit_en: "Ch",
  unit_vi: "Chương"
};

// Only chapters with questions in Phase 1 (2026.1 EN syllabus numbering).
// Chapter 6 (Power Saving Modes) is reserved for Phase 2 expansion.
const ES_CHAPTERS = [
  { num: 1, en: "Ch 1: Intro to Embedded Systems", vi: "Chương 1: Giới thiệu Hệ nhúng" },
  { num: 2, en: "Ch 2: Embedded Hardware", vi: "Chương 2: Phần cứng Hệ nhúng" },
  { num: 3, en: "Ch 3: ARM Cortex-M4 & STM32F4", vi: "Chương 3: ARM Cortex-M4 & STM32F4" },
  { num: 4, en: "Ch 4: Serial Communication", vi: "Chương 4: Truyền thông nối tiếp" },
  { num: 5, en: "Ch 5: Real-World Interfacing", vi: "Chương 5: Ghép nối thế giới thực" },
  { num: 7, en: "Ch 7: Embedded OS & Graphics", vi: "Chương 7: Hệ điều hành nhúng & Đồ họa" }
];

// All 30 real HUST 2025 Final Exam LMS MCQs (June 12, 2025), verified against
// Ngô Lam Trung's 2026.1 EN and 2024.2 VN lecture slides.
const ES_QUESTIONS = [
  // ===================== CHAPTER 1 (1 Q) =====================
  {
    ch: 1,
    n: 1,
    lmsId: "14a72e",
    q: {
      en: "Why are embedded systems typically compact in size?",
      vi: "Tại sao hệ nhúng thường có kích thước nhỏ gọn?"
    },
    opts: [
      { en: "To reduce manufacturing cost", vi: "Để giảm chi phí sản xuất" },
      { en: "To increase processing performance", vi: "Để tăng hiệu suất xử lý" },
      { en: "To support many complex features", vi: "Để hỗ trợ nhiều tính năng phức tạp" },
      { en: "To be easily integrated into devices", vi: "Để dễ dàng tích hợp vào các thiết bị" }
    ],
    ans: [3],
    exp: {
      rule: {
        en: "Per Chapter 1 (slide 11, Dortmund definition by Peter Marwedel), embedded systems are information processing systems embedded into a larger product or device. Because they live inside host products (appliances, cars, sensors, wearables), compact size is primarily required so they integrate easily into those devices.",
        vi: "Theo Chương 1 (slide 10–11, định nghĩa Dortmund của Peter Marwedel), hệ thống nhúng là hệ thống xử lý thông tin được nhúng bên trong một sản phẩm/thiết bị lớn hơn. Do đó, kích thước nhỏ gọn trước hết là để dễ dàng tích hợp vào các thiết bị đích đó."
      },
      wrong: {
        en: "{{OPT:0}} is a separate constraint/benefit of embedded design (cost), not the primary reason for physical compactness. {{OPT:1}} is achieved via architecture/clock/memory design rather than making the board smaller. {{OPT:2}} actually tends to demand more hardware resources and larger size, contradicting compactness.",
        vi: "{{OPT:0}} là một ràng buộc/lợi ích riêng (chi phí), không phải lý do chính khiến hệ thống phải nhỏ gọn. {{OPT:1}} phụ thuộc vào kiến trúc, xung nhịp và bộ nhớ chứ không phải kích thước nhỏ. {{OPT:2}} thường đòi hỏi nhiều phần cứng hơn nên có xu hướng làm tăng kích thước."
      }
    }
  },

  // ===================== CHAPTER 2 (1 Q) =====================
  {
    ch: 2,
    n: 1,
    lmsId: "0ce70c",
    q: {
      en: "In an embedded system reset circuit (e.g., with STM32F429), which component is used to hold the voltage at the reset pin at its active level long enough for the reset process to complete?",
      vi: "Trong mạch reset của các hệ nhúng, ví dụ với STM32F429, thành phần nào được sử dụng để giữ điện áp tại chân reset tích cực trong khoảng thời gian đủ lâu, giúp cho quá trình reset được trọn vẹn?"
    },
    opts: [
      { en: "Resistor", vi: "Điện trở" },
      { en: "Transformer", vi: "Biến áp" },
      { en: "Voltage regulator IC", vi: "IC ổn áp" },
      { en: "Capacitor", vi: "Tụ điện" }
    ],
    ans: [3],
    exp: {
      rule: {
        en: "Per Chapter 2 (EN slide 32 / VN slide 30, Reset circuit), upon power-on the reset pin must stay at its active level for at least $T_{\\text{reset}}$ so the CPU initializes safely to the reset vector. This delay is implemented using a capacitor (in an RC charging/discharging circuit) that holds the pin voltage during startup.",
        vi: "Theo Chương 2 (slide VN 30, Mạch Reset), khi cấp nguồn, điện áp tại chân reset phải được giữ ở mức tích cực trong tối thiểu khoảng thời gian $T_{\\text{reset}}$ để CPU khởi tạo trạng thái an toàn (PC trỏ vào Reset vector). Nguyên tắc thực hiện trên slide nêu rõ: dùng 1 tụ điện (trong mạch RC nạp/xả)."
      },
      wrong: {
        en: "{{OPT:0}} sets the current/time constant together with the capacitor (or pulls up/down the line), but alone cannot store charge to hold the voltage for $T_{\\text{reset}}$. {{OPT:1}} is used in AC power conversion/isolation, not MCU reset timing. {{OPT:2}} stabilizes the DC supply rail ($V_{\\text{DD}}$) rather than holding the reset pulse.",
        vi: "{{OPT:0}} chỉ đóng vai trò kéo mức/hạn dòng và kết hợp với tụ tạo hằng số thời gian, bản thân nó không tích điện để giữ điện áp trong $T_{\\text{reset}}$. {{OPT:1}} dùng để biến đổi/cách ly nguồn xoay chiều AC. {{OPT:2}} dùng để ổn định điện áp nguồn nuôi DC chứ không giữ xung reset."
      }
    }
  },

  // ===================== CHAPTER 3 (10 Qs) =====================
  {
    ch: 3,
    n: 1,
    lmsId: "7d3eab",
    q: {
      en: "Among the ARM Cortex processor families, which family is designed as Application Processors for high-performance systems such as smartphones and tablets running Linux or Android?",
      vi: "Trong các dòng vi xử lý ARM Cortex, dòng nào được thiết kế làm Application Processors cho các hệ thống hiệu năng cao như smartphone, tablet chạy Linux, Android?"
    },
    opts: [
      { en: "ARM Cortex-A family", vi: "ARM Cortex-A family" },
      { en: "ARM Cortex-X family", vi: "ARM Cortex-X family" },
      { en: "ARM Cortex-M family", vi: "ARM Cortex-M family" },
      { en: "ARM Cortex-R family", vi: "ARM Cortex-R family" }
    ],
    ans: [0],
    exp: {
      rule: {
        en: "ARM organizes Cortex cores into three classic profiles covered in Chapter 3: Cortex-A (Application) for high-performance devices running full OSes like Linux/Android (smartphones, tablets), Cortex-R (Real-time) for deterministic hard real-time control, and Cortex-M (Microcontroller) for low-cost, low-power embedded MCUs.",
        vi: "Theo phân loại ARM Cortex trong Chương 3: dòng Cortex-A (Application) được thiết kế làm vi xử lý ứng dụng hiệu năng cao chạy hệ điều hành đầy đủ như Linux, Android trên smartphone/tablet; Cortex-R dành cho thời gian thực nghiêm ngặt; Cortex-M dành cho vi điều khiển nhúng."
      },
      wrong: {
        en: "{{OPT:1}} is not one of the three core A/R/M embedded profiles taught in the course (it refers to specialized ultra-big mobile cores built atop Cortex-A architecture). {{OPT:2}} targets low-cost, power-efficient microcontrollers (like STM32F429), not Linux/Android application processors. {{OPT:3}} targets high-reliability hard real-time systems (e.g., automotive braking, baseband).",
        vi: "{{OPT:1}} không thuộc 3 nhánh chuẩn A/R/M được giảng trong học phần (chỉ là nhân hiệu năng cực đại phát triển trên nền Cortex-A). {{OPT:2}} là dòng vi điều khiển giá rẻ, tiết kiệm năng lượng (như STM32F429). {{OPT:3}} chuyên cho hệ thống thời gian thực nghiêm ngặt (ô tô, công nghiệp)."
      }
    }
  },
  {
    ch: 3,
    n: 2,
    lmsId: "490c01",
    q: {
      en: "Which ARM Cortex processor family is widely used as Microcontrollers in embedded systems, emphasizing low cost and low power consumption?",
      vi: "Dòng vi xử lý ARM Cortex nào phổ biến được sử dụng làm Microcontroller trong các hệ nhúng, chú trọng đến giá rẻ, tiết kiệm năng lượng?"
    },
    opts: [
      { en: "ARM Cortex-M family", vi: "ARM Cortex-M family" },
      { en: "ARM Cortex-A family", vi: "ARM Cortex-A family" },
      { en: "ARM Cortex-X family", vi: "ARM Cortex-X family" },
      { en: "ARM Cortex-R family", vi: "ARM Cortex-R family" }
    ],
    ans: [0],
    exp: {
      rule: {
        en: "The ARM Cortex-M family (e.g., Cortex-M4 inside the STM32F429ZIT6 used in IT4210/IT4210E) is specifically designed for embedded microcontrollers, prioritizing low cost, low power consumption, deterministic interrupt handling (NVIC), and easy C programming.",
        vi: "Dòng ARM Cortex-M (ví dụ nhân Cortex-M4 trên chip STM32F429ZIT6 của môn học) được thiết kế chuyên biệt làm vi điều khiển (Microcontroller) cho hệ nhúng, chú trọng giá thành rẻ, tiết kiệm năng lượng và đáp ứng ngắt nhanh."
      },
      wrong: {
        en: "{{OPT:1}} targets high-performance application processors running rich OSes (Linux/Android) with higher power and cost. {{OPT:2}} is not a standard microcontroller family. {{OPT:3}} is aimed at deterministic hard real-time safety-critical processors rather than low-cost general MCUs.",
        vi: "{{OPT:1}} là dòng Application Processor hiệu năng cao chạy Linux/Android, tiêu thụ điện lớn hơn. {{OPT:2}} không phải dòng vi điều khiển chuẩn trong phân loại Cortex. {{OPT:3}} là dòng thời gian thực chuyên dụng đòi hỏi độ tin cậy cao, không ưu tiên giá rẻ như Cortex-M."
      }
    }
  },
  {
    ch: 3,
    n: 3,
    lmsId: "dd5e82",
    q: {
      en: "What is the maximum CPU clock speed recorded for the STM32F429ZIT6 chip?",
      vi: "Tốc độ CPU tối đa được ghi nhận cho chip STM32F429ZIT6 là bao nhiêu?"
    },
    opts: [
      { en: "90 MHz", vi: "90 MHz" },
      { en: "160 MHz", vi: "160 MHz" },
      { en: "180 MHz", vi: "180 MHz" },
      { en: "10-20 MHz", vi: "10-20 MHz" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 3 (EN slide 12, STM32F429ZI MCU specs), the STM32F429ZIT6 features an ARM Cortex-M4 core with a maximum CPU clock ($f_{\\text{HCLK}}$) of $180\\text{ MHz}$ (driven from a $4\\text{–}26\\text{ MHz}$ external crystal via PLL, with $2\\text{ MB}$ Flash and $256\\text{ KB} + 4\\text{ KB}$ SRAM).",
        vi: "Theo Chương 3 (slide EN 12, thông số STM32F429ZI), chip STM32F429ZIT6 đạt tốc độ xung nhịp CPU tối đa (HCLK) là $180\\text{ MHz}$ (sử dụng thạch anh ngoài $4\\text{–}26\\text{ MHz}$ qua PLL, kèm $2\\text{ MB}$ Flash và $256\\text{ KB} + 4\\text{ KB}$ SRAM)."
      },
      wrong: {
        en: "{{OPT:0}} is the APB1/APB2 timer clock rate configured in the course lab (half of the $180\\text{ MHz}$ CPU clock), not the max CPU speed. {{OPT:1}} is incorrect — STM32F429 reaches $180\\text{ MHz}$ (while STM32F407 is $168\\text{ MHz}$). {{OPT:3}} is the typical clock range of 8-bit MCUs (8051, AVR, PIC) listed on slide 2.",
        vi: "{{OPT:0}} là tốc độ xung clock cho timer trên bus APB1/APB2 (bằng một nửa HCLK $180\\text{ MHz}$), không phải xung CPU tối đa. {{OPT:1}} không đúng thông số datasheet của STM32F429ZIT6. {{OPT:3}} là dải xung nhịp điển hình của vi điều khiển 8-bit (8051, PIC, AVR) ở slide 2."
      }
    }
  },
  {
    ch: 3,
    n: 4,
    lmsId: "1873e2",
    q: {
      en: "GPIO (General Purpose Input/Output), the most basic peripheral of a microcontroller, allows I/O pins to operate in which two main states?",
      vi: "GPIO (General Purpose Input/Output), ngoại vi cơ bản nhất của vi điều khiển, cho phép các chân vào ra (pin) hoạt động ở hai trạng thái chính là gì?"
    },
    opts: [
      { en: "Clock and Data", vi: "Clock và Data" },
      { en: "Input and Output", vi: "Input và Output" },
      { en: "Analog and Digital", vi: "Analog và Digital" },
      { en: "Read and Write", vi: "Read và Write" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 3 (EN slide 24, General Purpose Input/Output), GPIO pins are digital signal pins supporting two main modes/states: Input (reading signals from buttons, switches, sensors) and Output (driving LEDs or controlling external ICs/devices).",
        vi: "Theo Chương 3 (slide EN 24, General Purpose Input/Output), chân GPIO là các chân tín hiệu số cơ bản nhất của MCU, hỗ trợ 2 trạng thái/chế độ chính: Input (nhận tín hiệu từ nút bấm, công tắc, cảm biến) và Output (xuất tín hiệu điều khiển LED, IC/thiết bị ngoài)."
      },
      wrong: {
        en: "{{OPT:0}} refers to serial bus line roles (such as I2C SCL/SDA or SPI SCLK/MOSI), not GPIO's primary pin directions. {{OPT:2}} is wrong because GPIO specifically handles digital signals (analog functions use ADC/DAC). {{OPT:3}} describes bus/register operations (such as LCD R/W) rather than the two main GPIO modes.",
        vi: "{{OPT:0}} là vai trò đường tín hiệu của giao tiếp nối tiếp (như SCL/SDA của I2C), không phải 2 trạng thái cơ bản của GPIO. {{OPT:2}} chưa chính xác vì bản chất GPIO là chân số (digital), còn tín hiệu analog đi qua ADC/DAC. {{OPT:3}} là thao tác đọc/ghi dữ liệu trên bus/thanh ghi."
      }
    }
  },
  {
    ch: 3,
    n: 5,
    lmsId: "08b884",
    q: {
      en: "Which activity does the \"Interrupt\" concept in a CPU describe?",
      vi: "Khái niệm \"Ngắt\" (Interrupt) trong CPU mô tả hoạt động nào?"
    },
    opts: [
      { en: "Displaying information on a screen.", vi: "Việc hiển thị thông tin lên màn hình." },
      { en: "The CPU's ability to temporarily pause its current work to handle a request from a peripheral.", vi: "Khả năng CPU tạm dừng công việc hiện tại để xử lý một yêu cầu từ ngoại vi." },
      { en: "The process of converting data from analog to digital form.", vi: "Quá trình chuyển đổi dữ liệu từ dạng analog sang digital." },
      { en: "Executing tasks strictly sequentially inside main().", vi: "Chỉ việc thực hiện các tác vụ theo thứ tự trong hàm main()." }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 3 (EN slide 52, Interrupt handling), an interrupt triggers execution of a specific handler (ISR) on the CPU when a given event occurs. The CPU pauses its current flow, saves context, executes the handler for the peripheral/event request, and then resumes.",
        vi: "Theo Chương 3 (slide EN 52, Interrupt handling), ngắt (Interrupt) là cơ chế cho phép CPU tạm dừng luồng thực thi hiện tại khi có sự kiện/yêu cầu từ ngoại vi để chuyển sang chạy hàm xử lý ngắt (ISR) tương ứng, sau đó quay lại tiếp tục công việc dang dở."
      },
      wrong: {
        en: "{{OPT:0}} describes display output interfacing (LCD/OLED), not an interrupt mechanism. {{OPT:2}} is the definition of Analog-to-Digital Conversion (ADC). {{OPT:3}} describes normal sequential/polling execution without interrupts.",
        vi: "{{OPT:0}} là chức năng hiển thị ngoại vi (LCD/OLED). {{OPT:2}} là định nghĩa của bộ chuyển đổi tương tự sang số (ADC). {{OPT:3}} mô tả cách chạy tuần tự/polling thông thường khi không dùng ngắt."
      }
    }
  },
  {
    ch: 3,
    n: 6,
    lmsId: "0c9d1a",
    q: {
      en: "To use an external interrupt (EXTI) on a GPIO pin (e.g., PA0) to detect an event (such as a button press), which mode must that GPIO pin be configured in?",
      vi: "Để sử dụng ngắt ngoài (EXTI) từ một chân GPIO (ví dụ PA0) nhằm phát hiện sự kiện (như bấm nút), chân GPIO đó cần được cấu hình ở chế độ nào?"
    },
    opts: [
      { en: "GPIO_Output Mode", vi: "GPIO_Output Mode" },
      { en: "Alternate function Mode", vi: "Alternate function Mode" },
      { en: "GPIO_EXTI Mode", vi: "GPIO_EXTI Mode" },
      { en: "GPIO_Input Mode", vi: "GPIO_Input Mode" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 3 (EN slide 55, Exercise 4: Handling external interrupt), in STM32CubeMX/STM32CubeIDE you configure pin PA0 as GPIO_EXTI0 (GPIO_EXTI Mode), choose rising/falling edge detection, enable the corresponding EXTI line in NVIC, and implement EXTI0_IRQHandler().",
        vi: "Theo Chương 3 (slide EN 55, Exercise 4: Handling external interrupt), trên STM32CubeMX/STM32CubeIDE ta phải cấu hình chân PA0 ở chế độ GPIO_EXTI0 (GPIO_EXTI Mode), chọn sườn kích hoạt (Rising/Falling edge), bật ngắt trong NVIC rồi viết xử lý trong EXTI0_IRQHandler()."
      },
      wrong: {
        en: "{{OPT:0}} drives signals outward (e.g., LEDs) rather than sensing external interrupt events. {{OPT:1}} routes the pin to internal peripherals like UART/SPI/I2C/TIM rather than EXTI button events. {{OPT:3}} only configures basic digital polling input and does not route the pin edge trigger to the EXTI/NVIC interrupt controller.",
        vi: "{{OPT:0}} dùng để xuất tín hiệu điều khiển (như LED), không dùng bắt sự kiện ngắt ngoài. {{OPT:1}} dùng để gắn chân cho các ngoại vi khác như UART/SPI/I2C/TIM. {{OPT:3}} chỉ đọc mức logic kiểu polling thông thường, không kích hoạt mạch ngắt EXTI/NVIC."
      }
    }
  },
  {
    ch: 3,
    n: 7,
    lmsId: "5bfcb3",
    q: {
      en: "Timers in microcontrollers have many applications. Which of the following is one of the primary applications of a Timer?",
      vi: "Timer trong vi điều khiển có rất nhiều ứng dụng. Đâu là một trong những ứng dụng chính của Timer?"
    },
    opts: [
      { en: "Measuring the Echo pulse width from an ultrasonic sensor.", vi: "Đo độ rộng xung Echo từ cảm biến siêu âm." },
      { en: "Generating accurate time-based events.", vi: "Tạo ra các sự kiện chính xác theo thời gian." },
      { en: "Reading values from a temperature sensor over time.", vi: "Đọc giá trị từ cảm biến nhiệt độ theo thời gian." },
      { en: "Communicating with a PC via a USB port.", vi: "Giao tiếp với PC qua cổng USB." }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 3 (VN slide 56 / EN slide 59, Working with Timer), the lecture defines a Timer verbatim as a hardware counter used to generate accurate time-based events (tạo ra các sự kiện chính xác theo thời gian) — e.g., periodic interrupts, SysTick, ADC/DAC triggering, PWM, and watchdog.",
        vi: "Theo Chương 3 (slide VN 56, Ghép nối timer), bài giảng định nghĩa nguyên văn: \"Timer: bộ đếm thời gian bằng phần cứng, dùng để tạo ra các sự kiện chính xác theo thời gian\" (ví dụ tạo ngắt định kỳ, SysTick, kích hoạt ADC/DAC, PWM, watchdog)."
      },
      wrong: {
        en: "{{OPT:0}} is a specific lab application example combining external interrupts (EXTI15_10) with TIM6 to time the HC-SR04 Echo pulse, whereas the exam question directly tests the textbook definition {{OPT:1}} quoted from the slide. {{OPT:2}} is primarily done using ADC/I2C/SPI sensor reading (possibly triggered periodically by a timer). {{OPT:3}} is handled by the USB peripheral, not a Timer.",
        vi: "{{OPT:0}} là một bài tập thực hành cụ thể (kết hợp ngắt EXTI15_10 và TIM6 để đo cảm biến HC-SR04), trong khi câu hỏi lấy nguyên văn định nghĩa tổng quát trên slide là {{OPT:1}}. {{OPT:2}} là tác vụ của ADC hoặc bus giao tiếp cảm biến (SPI/I2C). {{OPT:3}} do ngoại vi USB đảm nhiệm, không phải Timer."
      }
    }
  },
  {
    ch: 3,
    n: 8,
    lmsId: "58a98",
    q: {
      en: "For Basic Timers such as TIM6/TIM7 on STM32F4, how is the interrupt frequency calculated from the peripheral clock ($f_{\\text{APB}}$), Prescaler, and Counter Period?",
      vi: "Đối với Basic Timer như TIM6/TIM7 trên STM32F4, tần số ngắt được tính dựa trên tần số clock ngoại vi ($f_{\\text{APB}}$), Prescaler và Counter Period theo công thức nào?"
    },
    opts: [
      { en: "$f_{\\text{APB}} / (\\text{Prescaler} + 1) / (\\text{Counter Period} + 1)$", vi: "$f_{\\text{APB}} / (\\text{Prescaler} + 1) / (\\text{Counter Period} + 1)$" },
      { en: "$f_{\\text{APB}} \\times (\\text{Prescaler} + 1) \\times (\\text{Counter Period} + 1)$", vi: "$f_{\\text{APB}} \\times (\\text{Prescaler} + 1) \\times (\\text{Counter Period} + 1)$" },
      { en: "$(\\text{Prescaler} + 1) \\times (\\text{Counter Period} + 1)$", vi: "$(\\text{Prescaler} + 1) \\times (\\text{Counter Period} + 1)$" },
      { en: "$f_{\\text{APB}} \\times (\\text{Prescaler} + 1)$", vi: "$f_{\\text{APB}} \\times (\\text{Prescaler} + 1)$" }
    ],
    ans: [0],
    exp: {
      rule: {
        en: "Per Chapter 3 (VN slide 58 & EN slide 66), both the 16-bit Prescaler (PSC) and 16-bit Counter Period (ARR) divide the APB1 timer clock before raising an update interrupt/event: $$f_{\\text{int}} = \\frac{f_{\\text{APB}}}{(\\text{Prescaler} + 1)(\\text{Counter Period} + 1)}$$ Slide example: with $f_{\\text{APB}} = 90\\text{ MHz}$, $\\text{Prescaler} = 89$, and $\\text{Counter Period} = 99$, $f_{\\text{int}} = 90\\text{ MHz} / 90 / 100 = 10\\text{ kHz}$.",
        vi: "Theo Chương 3 (slide VN 58 & EN 66), đồng hồ đầu vào từ bus APB1 lần lượt bị chia cho $(\\text{Prescaler} + 1)$ và $(\\text{Counter Period} + 1)$ trước khi sinh ngắt tràn: $$f_{\\text{int}} = \\frac{f_{\\text{APB}}}{(\\text{Prescaler} + 1)(\\text{Counter Period} + 1)}$$ Ví dụ trên slide: $f_{\\text{APB}} = 90\\text{ MHz}$, $\\text{Prescaler} = 89$, $\\text{Counter Period} = 99 \\Rightarrow f_{\\text{int}} = 90\\text{ MHz} / 90 / 100 = 10\\text{ kHz}$."
      },
      wrong: {
        en: "{{OPT:1}} multiplies instead of dividing, producing an impossibly high frequency above $f_{\\text{APB}}$. {{OPT:2}} is only the total division factor (missing $f_{\\text{APB}}$), so it is dimensionless rather than a frequency in Hz. {{OPT:3}} multiplies by $(\\text{Prescaler} + 1)$ and omits the Counter Period completely.",
        vi: "{{OPT:1}} nhân thay vì chia nên cho tần số lớn hơn cả xung gốc $f_{\\text{APB}}$, sai bản chất bộ chia tần. {{OPT:2}} chỉ là hệ số chia tổng (thiếu $f_{\\text{APB}}$), không có đơn vị tần số. {{OPT:3}} vừa nhân sai phép toán vừa thiếu Counter Period."
      }
    }
  },
  {
    ch: 3,
    n: 9,
    lmsId: "35951f",
    q: {
      en: "When interfacing with an LCD 1602 in 8-bit mode, the RS (Register Select) pin distinguishes between sending a Command and sending Data. To send Data (e.g., character codes), what logic level must the RS pin be set to?",
      vi: "Khi giao tiếp với màn hình LCD 1602 ở chế độ 8 bit, chân RS (Register Select) được sử dụng để phân biệt giữa việc gửi Lệnh (Command) và gửi Dữ liệu (Data). Để gửi dữ liệu (ví dụ: mã ký tự), chân RS cần được đặt ở mức logic nào?"
    },
    opts: [
      { en: "Don't care", vi: "Không quan trọng" },
      { en: "High level (1)", vi: "Mức cao (1)" },
      { en: "High-Z (high-impedance) mode", vi: "Chế độ Z (trở kháng cao)" },
      { en: "Low level (0)", vi: "Mức thấp (0)" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 3 (EN slide 78 / VN slides 74–78, LCD 16x2 pinout & LCD_Write_One_Char), pin 4 (RS — Register Select) selects the internal register: RS = 0 sends a Command (e.g., 0x38, 0x01), while RS = 1 (High) writes Data such as ASCII character codes (with R/W = 0 for write and falling edge on EN).",
        vi: "Theo Chương 3 (slide EN 78 / VN 74–78, Sơ đồ chân LCD 16x2 & hàm LCD_Write_One_Char), chân số 4 (RS — Register Select) chọn thanh ghi nội: RS = 0 để gửi Lệnh (Command, VD 0x38, 0x01), còn RS = 1 (mức cao) để gửi Dữ liệu hiển thị (mã ký tự ASCII), kết hợp R/W = 0 (ghi) và xung EN."
      },
      wrong: {
        en: "{{OPT:0}} is wrong because setting RS incorrectly interprets display bytes as commands (or vice versa). {{OPT:2}} leaves the control input floating and undefined. {{OPT:3}} (RS = 0) selects the Command register, used in LCD_Send_Command(), not for sending character data.",
        vi: "{{OPT:0}} sai vì RS sai mức sẽ làm màn hình hiểu nhầm mã ký tự thành lệnh điều khiển (hoặc ngược lại). {{OPT:2}} làm chân điều khiển thả nổi không xác định. {{OPT:3}} (RS = 0) dùng để chọn thanh ghi lệnh trong LCD_Send_Command(), không dùng gửi ký tự."
      }
    }
  },
  {
    ch: 3,
    n: 10,
    lmsId: "69ffb2",
    q: {
      en: "When decoding an NEC-protocol infrared signal received from an HS0038 receiver, what output pulse period corresponds to a logic '1' bit?",
      vi: "Khi giải mã tín hiệu hồng ngoại theo chuẩn NEC nhận được từ bộ thu HS0038, khoảng thời gian nào của xung đầu ra tương ứng với bit '1' logic?"
    },
    opts: [
      { en: "$562.5\\ \\mu\\text{s}$", vi: "$562.5\\ \\mu\\text{s}$" },
      { en: "$1.125\\ \\text{ms}$", vi: "$1.125\\ \\text{ms}$" },
      { en: "$2.25\\ \\text{ms}$", vi: "$2.25\\ \\text{ms}$" },
      { en: "$1.25\\ \\text{ms}$", vi: "$1.25\\ \\text{ms}$" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "The NEC infrared protocol uses pulse-distance encoding on top of a $38\\text{ kHz}$ carrier (demodulated by the HS0038 receiver): a logic '0' consists of a $562.5\\ \\mu\\text{s}$ burst + $562.5\\ \\mu\\text{s}$ space $= 1.125\\ \\text{ms}$ total, whereas a logic '1' consists of a $562.5\\ \\mu\\text{s}$ burst + $1.6875\\ \\text{ms}$ space $= 2.25\\ \\text{ms}$ total.",
        vi: "Chuẩn hồng ngoại NEC sử dụng mã hóa khoảng cách xung (pulse-distance coding) trên sóng mang $38\\text{ kHz}$ (bộ thu HS0038 giải điều chế): bit '0' gồm $562.5\\ \\mu\\text{s}$ xung + $562.5\\ \\mu\\text{s}$ nghỉ $= 1.125\\ \\text{ms}$; bit '1' gồm $562.5\\ \\mu\\text{s}$ xung + $1.6875\\ \\text{ms}$ nghỉ $= 2.25\\ \\text{ms}$."
      },
      wrong: {
        en: "{{OPT:0}} is only the duration of a single carrier burst (half of a '0' bit period), not a full bit '1'. {{OPT:1}} is the total duration of a logic '0' bit ($2 \\times 562.5\\ \\mu\\text{s}$). {{OPT:3}} is not a standard NEC bit duration.",
        vi: "{{OPT:0}} chỉ là độ rộng của một xung burst đơn lẻ (một nửa bit '0'), không phải chu kỳ bit '1'. {{OPT:1}} là tổng khoảng thời gian của bit '0' logic ($2 \\times 562.5\\ \\mu\\text{s}$). {{OPT:3}} không phải khoảng thời gian chuẩn của NEC."
      }
    }
  },

  // ===================== CHAPTER 4 (5 Qs) =====================
  {
    ch: 4,
    n: 1,
    lmsId: "246ff6",
    q: {
      en: "What is the main advantage of serial communication compared to parallel communication?",
      vi: "Ưu điểm chính của truyền dữ liệu nối tiếp so với truyền song song là gì?"
    },
    opts: [
      { en: "Requires separate control, address, and data buses", vi: "Cần có bus điều khiển, địa chỉ, dữ liệu riêng biệt" },
      { en: "Can transmit multiple data bits simultaneously", vi: "Có thể truyền đồng thời nhiều bit dữ liệu" },
      { en: "Requires fewer I/O pins", vi: "Cần ít chân vào/ra hơn" },
      { en: "Higher data transfer speed", vi: "Tốc độ truyền dữ liệu cao hơn" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 4 (EN/VN slide 2, Introduction), parallel communication sends multiple bits simultaneously and needs many GPIO pins plus separate control/address/data buses. Serial communication sends bits one after another over very few wires, so its main advantage is requiring far fewer I/O pins (simpler routing, lower cost, smaller packages).",
        vi: "Theo Chương 4 (slide EN/VN 2, Giới thiệu), truyền song song gửi nhiều bit cùng lúc nên cần nhiều chân GPIO và nhiều bus riêng biệt. Truyền nối tiếp gửi từng bit tuần tự nên ưu điểm chính là cần rất ít chân vào/ra (GPIO), giúp đơn giản hóa mạch và tiết kiệm chân MCU."
      },
      wrong: {
        en: "{{OPT:0}} and {{OPT:1}} are characteristics (and pin-count drawbacks) of parallel communication, not serial. {{OPT:3}} is generally a trade-off — at the same clock rate, parallel transfers more bits per cycle (though modern high-speed serial links overcome skew at very high frequencies).",
        vi: "{{OPT:0}} và {{OPT:1}} là đặc điểm của truyền song song (cần nhiều đường dây), không phải ưu điểm của nối tiếp. {{OPT:3}} không phải ưu điểm bản chất khi so sánh ở cùng xung nhịp vì truyền song song gửi nhiều bit trong 1 chu kỳ."
      }
    }
  },
  {
    ch: 4,
    n: 2,
    lmsId: "b95ea3",
    q: {
      en: "Which standard provides a high-speed, synchronous, full-duplex serial link commonly used to interface high-speed peripherals on the same PCB?",
      vi: "Chuẩn nào sau đây cung cấp đường truyền nối tiếp tốc độ cao, đồng bộ, hai chiều đồng thời (full-duplex) thường được sử dụng để ghép nối các ngoại vi tốc độ cao trên cùng một mạch?"
    },
    opts: [
      { en: "USB", vi: "USB" },
      { en: "SPI", vi: "SPI" },
      { en: "UART", vi: "UART" },
      { en: "I2C", vi: "I2C" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 4 (VN slide 3, 4.1 SPI), SPI (Serial Peripheral Interface) is defined verbatim as a high-speed, synchronous, full-duplex (tốc độ cao, đồng bộ, hai chiều đồng thời) serial protocol commonly used to connect high-speed peripherals on the same board (SD cards, Flash, MEMS sensors, displays).",
        vi: "Theo Chương 4 (slide VN 3, 4.1 SPI), SPI được mô tả nguyên văn: \"Là chuẩn truyền nối tiếp tốc độ cao, đồng bộ, hai chiều đồng thời\", rất thông dụng để ghép nối các ngoại vi tốc độ cao trên cùng một mạch (thẻ nhớ, chip Flash, cảm biến MEMS, màn hình...)."
      },
      wrong: {
        en: "{{OPT:0}} is primarily used for external host-to-device connections (e.g., PC peripherals) and is half-duplex on a differential pair (D+/D−). {{OPT:2}} is asynchronous (no shared clock line). {{OPT:3}} is synchronous but half-duplex (single shared SDA line) and slower than SPI.",
        vi: "{{OPT:0}} thường dùng kết nối thiết bị ngoài (như ngoại vi PC) và truyền bán song công trên cặp dây vi sai D+/D−. {{OPT:2}} là chuẩn truyền không đồng bộ (không có dây clock). {{OPT:3}} là chuẩn đồng bộ nhưng bán song công (dùng chung 1 dây SDA) và tốc độ thấp hơn SPI."
      }
    }
  },
  {
    ch: 4,
    n: 3,
    lmsId: "1341f2",
    q: {
      en: "In the SPI interface standard, which signal is generated by the Master device to control the data transfer rate?",
      vi: "Trong chuẩn ghép nối SPI, tín hiệu nào được tạo ra bởi thiết bị Master để điều khiển tốc độ truyền dữ liệu?"
    },
    opts: [
      { en: "MISO", vi: "MISO" },
      { en: "MOSI", vi: "MOSI" },
      { en: "SCLK", vi: "SCLK" },
      { en: "CS/SS", vi: "CS/SS" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "SPI uses 4 standard signals: SCLK (Serial Clock), MOSI, MISO, and CS/SS. Because SPI is synchronous, the Master generates the clock signal on SCLK to synchronize bit sampling and set the data transfer rate.",
        vi: "SPI sử dụng 4 tín hiệu chuẩn: SCLK, MOSI, MISO, CS/SS. Vì là chuẩn đồng bộ, thiết bị Master tạo ra tín hiệu xung nhịp SCLK (Serial Clock) để đồng bộ việc lấy mẫu bit và quyết định tốc độ truyền dữ liệu."
      },
      wrong: {
        en: "{{OPT:0}} (Master In, Slave Out) carries data from the Slave back to the Master. {{OPT:1}} (Master Out, Slave In) carries data from the Master to the Slave. {{OPT:3}} (Chip Select / Slave Select) activates which Slave device participates in the transaction.",
        vi: "{{OPT:0}} (Master In, Slave Out) là đường dữ liệu từ Slave về Master. {{OPT:1}} (Master Out, Slave In) là đường dữ liệu từ Master tới Slave. {{OPT:3}} (Chip Select / Slave Select) dùng để chọn thiết bị Slave giao tiếp."
      }
    }
  },
  {
    ch: 4,
    n: 4,
    lmsId: "c5ece6",
    q: {
      en: "Which serial communication standard do the Tiny RTC module (DS1307 + AT24C32) and the SH1106 OLED display (used in the lab) use?",
      vi: "Module Tiny RTC (DS1307 + AT24C32) và màn hình OLED SH1106 (có sử dụng trong bài thực hành) sử dụng chuẩn giao tiếp nối tiếp nào?"
    },
    opts: [
      { en: "SPI", vi: "SPI" },
      { en: "I2C", vi: "I2C" },
      { en: "USB", vi: "USB" },
      { en: "UART", vi: "UART" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 4 (EN slides 28–29, interfacing with OLED SH1106), both the SH1106 OLED display (7-bit I2C address 0x3C) and the Tiny RTC module chips — DS1307 RTC (0x68) and AT24C32 EEPROM (0x50) — communicate over the 2-wire I2C bus (SCL, SDA; configured on I2C3 via header CN2 in the STM32F429 lab).",
        vi: "Theo Chương 4 (slide EN 28–29), cả màn hình OLED SH1106 (địa chỉ I2C 0x3C) lẫn hai chip trên module Tiny RTC là DS1307 (0x68) và AT24C32 (0x50) đều giao tiếp qua chuẩn I2C (2 dây SCL, SDA; cấu hình I2C3 qua cổng CN2 trong bài thực hành)."
      },
      wrong: {
        en: "{{OPT:0}} uses 4 lines (SCLK, MOSI, MISO, CS) and is used in the lab for RC522 RFID and the I3G4250D gyroscope, not Tiny RTC or the I2C SH1106 module. {{OPT:2}} is for PC/high-speed external links. {{OPT:3}} is a point-to-point asynchronous link without multi-slave addressing like 0x3C/0x68/0x50.",
        vi: "{{OPT:0}} dùng 4 dây và trong bài học được dùng cho module RC522 hoặc con quay I3G4250D, không phải Tiny RTC. {{OPT:2}} dùng kết nối thiết bị ngoài tốc độ cao với PC. {{OPT:3}} là kết nối điểm–điểm không đồng bộ, không hỗ trợ gắn nhiều slave theo địa chỉ như I2C."
      }
    }
  },
  {
    ch: 4,
    n: 5,
    lmsId: "111dc9",
    q: {
      en: "On the STM32F429I-DISCOVERY kit, which UART port is pre-connected to the onboard debugger and mapped to a COM port on the PC?",
      vi: "Trên kit STM32F429I-DISCOVERY, cổng UART nào được nối sẵn với mạch debug và ánh xạ vào cổng COM trên PC?"
    },
    opts: [
      { en: "UART4", vi: "UART4" },
      { en: "UART5", vi: "UART5" },
      { en: "USART1", vi: "USART1" },
      { en: "USART2", vi: "USART2" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 4 (VN slides 40–41, UART trên STM32F429), on the STM32F429I-DISCOVERY board, USART1 (pins PA9 TX / PA10 RX) is wired directly to the onboard ST-LINK debugger and exposed to the PC as a Virtual COM Port (typically configured at $115200\\text{ bps}$, 8N1).",
        vi: "Theo Chương 4 (slide VN 40–41, UART trên STM32F429), trên kit STM32F429I-DISCOVERY, cổng USART1 (chân PA9 TX / PA10 RX) được nối sẵn với mạch debug ST-LINK và ánh xạ thành cổng COM ảo (Virtual COM Port) trên PC (thường cấu hình $115200\\text{ bps}$, 8N1)."
      },
      wrong: {
        en: "{{OPT:0}}, {{OPT:1}}, and {{OPT:3}} are separate serial peripherals available on the MCU, none of which is pre-routed to the STM32F429I-DISCOVERY board's ST-LINK Virtual COM Port.",
        vi: "{{OPT:0}}, {{OPT:1}} và {{OPT:3}} là các ngoại vi nối tiếp khác trên chip STM32F429, không được nối sẵn với mạch debug ST-LINK thành cổng COM ảo trên kit này."
      }
    }
  },

  // ===================== CHAPTER 5 (8 Qs) =====================
  {
    ch: 5,
    n: 1,
    lmsId: "85fe1b",
    q: {
      en: "Which device detects changes in a physical quantity and converts them into an electrical signal that can be measured by a computer?",
      vi: "Thiết bị nào phát hiện sự thay đổi của đại lượng vật lý và biến đổi nó thành tín hiệu điện để có thể được đo lường bởi máy tính?"
    },
    opts: [
      { en: "Central Processing Unit (CPU)", vi: "Bộ xử lý trung tâm (CPU)" },
      { en: "Actuator", vi: "Cơ cấu chấp hành (Actuator)" },
      { en: "ADC converter", vi: "Bộ chuyển đổi ADC" },
      { en: "Sensor", vi: "Cảm biến (Sensor)" }
    ],
    ans: [3],
    exp: {
      rule: {
        en: "Per Chapter 5 (EN/VN slide 4, Sensors), a Sensor (Cảm biến) is defined as a device that detects changes in a physical quantity (temperature, pressure, distance, light, etc.) and converts them into a measurable electrical signal.",
        vi: "Theo Chương 5 (slide EN/VN 4, Cảm biến), cảm biến (Sensor) được định nghĩa nguyên văn là thiết bị phát hiện sự thay đổi của đại lượng vật lý và biến đổi nó thành tín hiệu điện để máy tính có thể đo lường được."
      },
      wrong: {
        en: "{{OPT:0}} executes software instructions and processes digital data. {{OPT:1}} does the opposite direction of a sensor — converting electrical control signals into physical actions (e.g., motors, valves, relays). {{OPT:2}} converts an already-electrical analog voltage into a digital number for the CPU.",
        vi: "{{OPT:0}} chỉ thực thi lệnh và xử lý dữ liệu số. {{OPT:1}} làm chiều ngược lại: biến tín hiệu điều khiển điện thành tác động vật lý (động cơ, van, rơ-le). {{OPT:2}} chỉ chuyển đổi tín hiệu điện tương tự (analog) sang dữ liệu số (digital)."
      }
    }
  },
  {
    ch: 5,
    n: 2,
    lmsId: "06c394",
    q: {
      en: "The ADC/DAC conversion formula involves a constant voltage parameter of the circuit. What is this voltage called?",
      vi: "Công thức chuyển đổi trong ADC/DAC có liên quan đến một điện áp hằng số của mạch. Điện áp này được gọi là gì?"
    },
    opts: [
      { en: "Supply voltage (VCC)", vi: "Điện áp nguồn (VCC)" },
      { en: "Reference voltage (Uref)", vi: "Điện áp tham chiếu (Uref)" },
      { en: "Input voltage (Uin)", vi: "Điện áp đầu vào (Uin)" },
      { en: "Output voltage (Uout)", vi: "Điện áp đầu ra (Uout)" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 5 (EN/VN slide 7, ADC/DAC), the conversion formula is: $$U = U_{\\text{ref}} \\cdot \\frac{x_{n-1}x_{n-2}\\dots x_1 x_0}{2^n}$$ where $U_{\\text{ref}}$ is the reference voltage (điện áp tham chiếu), a constant circuit parameter defining the full-scale range of the ADC/DAC.",
        vi: "Theo Chương 5 (slide EN/VN 7, ADC/DAC), công thức chuyển đổi là: $$U = U_{\\text{ref}} \\cdot \\frac{x_{n-1}x_{n-2}\\dots x_1 x_0}{2^n}$$ trong đó $U_{\\text{ref}}$ là điện áp tham chiếu — hằng số của mạch ADC/DAC xác định dải đo toàn thang."
      },
      wrong: {
        en: "{{OPT:0}} powers the chip and may fluctuate under load; it is not necessarily the precision constant used in the conversion formula. {{OPT:2}} is the unknown analog voltage measured by an ADC. {{OPT:3}} is the analog voltage generated by a DAC for a given digital code $X$.",
        vi: "{{OPT:0}} là điện áp nguồn nuôi mạch, không được gọi là hằng số tham chiếu của công thức chuyển đổi. {{OPT:2}} là điện áp tương tự cần đo ở đầu vào ADC. {{OPT:3}} là điện áp tương tự đầu ra do DAC tạo ra."
      }
    }
  },
  {
    ch: 5,
    n: 3,
    lmsId: "827510",
    q: {
      en: "Which isolation device uses light to suppress noise for the control circuit and can be used for both input and output signals?",
      vi: "Thiết bị cách ly nào sử dụng ánh sáng để chống nhiễu cho mạch điều khiển và có thể dùng cho cả tín hiệu vào và ra?"
    },
    opts: [
      { en: "Optocoupler", vi: "Optocoupler" },
      { en: "Relay", vi: "Relay" },
      { en: "Transistor", vi: "Transistor" },
      { en: "Diode", vi: "Diode" }
    ],
    ans: [0],
    exp: {
      rule: {
        en: "Per Chapter 5 (VN slide 14 / EN slide 14, Isolation with relay and optocoupler), an Optocoupler provides optical isolation (cách ly quang chống nhiễu) using an internal LED and phototransistor so two circuits transfer signals via light without direct electrical connection; the slide explicitly notes it can be used for both input and output (Có thể dùng cả input và output).",
        vi: "Theo Chương 5 (slide VN 14, Ghép nối thiết bị công suất cao), Optocoupler thực hiện cách ly quang (truyền tín hiệu bằng ánh sáng qua LED và phototransistor) để chống nhiễu cho mạch điều khiển và slide ghi rõ: \"Có thể dùng cả input và output\"."
      },
      wrong: {
        en: "{{OPT:1}} uses an electromagnetic coil and mechanical contacts to switch high-voltage output loads (not optical isolation, and not used for input isolation). {{OPT:2}} and {{OPT:3}} are non-isolated semiconductor components sharing a common electrical ground.",
        vi: "{{OPT:1}} dùng cuộn dây điện từ để đóng cắt tải công suất cao ở ngõ ra, không dùng ánh sáng để cách ly cả vào và ra. {{OPT:2}} và {{OPT:3}} là linh kiện bán dẫn không có chức năng cách ly điện giữa hai mạch."
      }
    }
  },
  {
    ch: 5,
    n: 4,
    lmsId: "52b812",
    q: {
      en: "Which I/O method is described as CPU-resource-consuming and inefficient when the CPU is fast?",
      vi: "Phương pháp vào/ra (I/O) nào được mô tả là tốn tài nguyên CPU và không hiệu quả khi CPU nhanh?"
    },
    opts: [
      { en: "Interrupt", vi: "Ngắt (Interrupt)" },
      { en: "DMA (Direct Memory Access)", vi: "DMA (Direct Memory Access)" },
      { en: "Synchronous", vi: "Đồng bộ (Synchronous)" },
      { en: "Polling", vi: "Polling" }
    ],
    ans: [3],
    exp: {
      rule: {
        en: "Per Chapter 5 (VN slide 21 / EN slide 21, Efficient I/O with Interrupt and DMA), polling functions such as HAL_ADC_Start() and HAL_ADC_PollForConversion() are blocking: the CPU must wait until the slow peripheral finishes, which wastes CPU resources and is inefficient when the CPU is fast (tốn tài nguyên của CPU, không hiệu quả khi CPU nhanh).",
        vi: "Theo Chương 5 (slide VN 21, Vào ra với ngắt và với DMA), vào ra bằng Polling (các hàm blocking như HAL_ADC_Start(), HAL_ADC_PollForConversion()) bắt CPU ngồi chờ ngoại vi xong việc nên \"tốn tài nguyên của CPU, không hiệu quả khi CPU nhanh\"."
      },
      wrong: {
        en: "{{OPT:0}} frees the CPU from busy-waiting while the peripheral converts (though frequent interrupts still incur overhead at high data rates). {{OPT:1}} is the most efficient method for large data streams because it transfers data directly without CPU involvement. {{OPT:2}} is a clock-sharing communication classification, not the blocking I/O method criticized on slide 21.",
        vi: "{{OPT:0}} tránh việc CPU phải chờ chủ động (blocking) trong lúc ngoại vi đang chạy. {{OPT:1}} là cơ chế hiệu quả nhất cho lưu lượng dữ liệu lớn vì không cần CPU sao chép từng mẫu. {{OPT:2}} là khái niệm phân loại truyền thông có xung nhịp, không phải phương pháp polling."
      }
    }
  },
  {
    ch: 5,
    n: 5,
    lmsId: "b5f1cb",
    q: {
      en: "To start an ADC conversion using interrupt-driven I/O, which HAL library function is typically called?",
      vi: "Để bắt đầu một lần chuyển đổi ADC sử dụng cơ chế vào ra bằng ngắt (interrupt), hàm nào trong thư viện HAL thường được gọi?"
    },
    opts: [
      { en: "HAL_ADC_Start_DMA()", vi: "HAL_ADC_Start_DMA()" },
      { en: "HAL_ADC_PollForConversion()", vi: "HAL_ADC_PollForConversion()" },
      { en: "HAL_ADC_Start_IT()", vi: "HAL_ADC_Start_IT()" },
      { en: "HAL_ADC_Start()", vi: "HAL_ADC_Start()" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 5 (VN slides 22–23, Vào ra bằng ngắt), STM32 HAL uses the _IT suffix for non-blocking interrupt mode: call HAL_ADC_Start_IT() (with the ADC interrupt enabled in NVIC) to start conversion without blocking the CPU.",
        vi: "Theo Chương 5 (slide VN 22–23, Vào ra bằng ngắt), trong thư viện HAL hậu tố _IT biểu thị chế độ ngắt: gọi hàm HAL_ADC_Start_IT() (sau khi bật ngắt ADC trong NVIC) để khởi động chuyển đổi mà không bắt CPU chờ."
      },
      wrong: {
        en: "{{OPT:0}} starts ADC in DMA mode (direct peripheral-to-memory transfer). {{OPT:1}} is the blocking wait function used in polling mode. {{OPT:3}} starts ADC for basic polling mode without enabling the conversion-complete interrupt.",
        vi: "{{OPT:0}} dùng cho chế độ DMA (truyền thẳng vào bộ nhớ). {{OPT:1}} là hàm chờ blocking trong chế độ Polling. {{OPT:3}} chỉ khởi động ADC ở chế độ cơ bản (Polling), không kích hoạt ngắt."
      }
    }
  },
  {
    ch: 5,
    n: 6,
    lmsId: "ec042b",
    q: {
      en: "When using interrupt-driven I/O for the ADC, when is the callback function (HAL_ADC_ConvCpltCallback) invoked?",
      vi: "Khi sử dụng chế độ vào ra bằng ngắt cho ADC, hàm callback (HAL_ADC_ConvCpltCallback) sẽ được gọi vào thời điểm nào?"
    },
    opts: [
      { en: "When the ADC finishes a conversion", vi: "Khi ADC thực hiện conversion xong" },
      { en: "Immediately after calling HAL_ADC_Start_IT()", vi: "Ngay sau khi gọi HAL_ADC_Start_IT()" },
      { en: "Continuously inside the main loop", vi: "Liên tục trong vòng lặp chính (main loop)" },
      { en: "After the CPU calls HAL_ADC_GetValue()", vi: "Sau khi CPU gọi HAL_ADC_GetValue()" }
    ],
    ans: [0],
    exp: {
      rule: {
        en: "Per Chapter 5 (VN slides 22 & 24), once started with HAL_ADC_Start_IT(), the CPU proceeds with other work. When the ADC hardware completes a conversion, it raises an interrupt and HAL automatically invokes HAL_ADC_ConvCpltCallback(), where user code reads the sample via HAL_ADC_GetValue().",
        vi: "Theo Chương 5 (slide VN 22 & 24), sau khi gọi HAL_ADC_Start_IT(), CPU không cần chờ. Khi ADC thực hiện xong một lần chuyển đổi (conversion complete), ngắt xảy ra và hàm HAL_ADC_ConvCpltCallback() được gọi tự động để người dùng lấy dữ liệu (bằng HAL_ADC_GetValue())."
      },
      wrong: {
        en: "{{OPT:1}} is wrong because the conversion takes finite sampling/conversion time after starting — the callback is asynchronous, not immediate. {{OPT:2}} describes polling inside while (1), not an interrupt callback. {{OPT:3}} reverses the order: HAL_ADC_GetValue() is typically called inside the callback, not before it.",
        vi: "{{OPT:1}} sai vì ADC cần thời gian lấy mẫu và chuyển đổi, ngắt chỉ phát sinh khi xong chứ không gọi ngay lúc bắt đầu. {{OPT:2}} mô tả vòng lặp chính kiểu polling, không phải callback ngắt. {{OPT:3}} ngược thứ tự: ta gọi HAL_ADC_GetValue() bên trong callback."
      }
    }
  },
  {
    ch: 5,
    n: 7,
    lmsId: "2b7448",
    q: {
      en: "Which I/O mechanism allows data to be transferred directly from the ADC into memory without passing through the CPU?",
      vi: "Cơ chế vào ra nào cho phép dữ liệu được truyền trực tiếp từ ADC vào bộ nhớ mà không cần đi qua CPU?"
    },
    opts: [
      { en: "Polling", vi: "Polling" },
      { en: "Serial Communication", vi: "Truyền nối tiếp (Serial Communication)" },
      { en: "Interrupt", vi: "Ngắt (Interrupt)" },
      { en: "DMA (Direct Memory Access)", vi: "DMA (Direct Memory Access)" }
    ],
    ans: [3],
    exp: {
      rule: {
        en: "Per Chapter 5 (VN slide 26, Vào ra bằng DMA), DMA (Direct Memory Access) uses a dedicated DMA Controller (DMAC — STM32F429 has 2 DMACs) to transfer blocks of data directly between peripherals (like ADC) and memory without passing through the CPU.",
        vi: "Theo Chương 5 (slide VN 26, Vào ra bằng DMA), cơ chế DMA (Direct Memory Access) sử dụng bộ điều khiển DMAC (STM32F429 có 2 DMAC) để truyền dữ liệu trực tiếp giữa ngoại vi (như ADC) và bộ nhớ mà không đi qua CPU."
      },
      wrong: {
        en: "{{OPT:0}} uses the CPU both to wait for readiness and to copy every sample. {{OPT:1}} (SPI/I2C/UART) refers to serial data transmission protocols, not CPU-bypassing memory transfer. {{OPT:2}} still requires the CPU to enter the ISR and call HAL_ADC_GetValue() for every single sample.",
        vi: "{{OPT:0}} bắt CPU vừa chờ vừa tự đọc từng mẫu dữ liệu. {{OPT:1}} là chuẩn truyền thông giữa các thiết bị ngoại vi, không phải cơ chế ghi thẳng vào RAM bỏ qua CPU. {{OPT:2}} vẫn yêu cầu CPU chạy ngắt và gọi HAL_ADC_GetValue() cho từng giá trị."
      }
    }
  },
  {
    ch: 5,
    n: 8,
    lmsId: "eecec8",
    q: {
      en: "When configuring DMA for ADC in STM32CubeIDE, what does the FIFO Threshold Half Full option signify (per the course lecture)?",
      vi: "Khi cấu hình DMA cho ADC trên STM32CubeIDE, tùy chọn FIFO Threshold Half Full có ý nghĩa gì?"
    },
    opts: [
      { en: "Do not use interrupts/callbacks", vi: "Không sử dụng ngắt/callback" },
      { en: "Invoke interrupts/callbacks when the buffer is half full and completely full", vi: "Gọi ngắt/callback khi buffer đầy một nửa dung lượng và đầy hoàn toàn" },
      { en: "Invoke an interrupt/callback only when half of the buffer is empty", vi: "Gọi ngắt/callback khi chỉ còn một nửa dung lượng trống trong buffer" },
      { en: "Invoke an interrupt/callback when the buffer is empty", vi: "Gọi ngắt/callback khi buffer rỗng" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "Per Chapter 5 (VN slide 27, Vào ra bằng DMA), with circular/ping-pong buffering the slide states verbatim: \"Fifo, Threshold Half Full: gọi ngắt/call back khi buffer đầy một nửa dung lượng (+ đầy hoàn toàn)\" — firing HAL_ADC_ConvHalfCpltCallback() at half-full and HAL_ADC_ConvCpltCallback() at full so the CPU can safely process one half while DMA fills the other.",
        vi: "Theo Chương 5 (slide VN 27, Vào ra bằng DMA), bài giảng ghi nguyên văn: \"Fifo, Threshold Half Full: gọi ngắt/call back khi buffer đầy một nửa dung lượng (+ đầy hoàn toàn)\" — tức gọi HAL_ADC_ConvHalfCpltCallback() khi đầy nửa buffer và HAL_ADC_ConvCpltCallback() khi đầy hoàn toàn (kỹ thuật ping-pong/double buffer)."
      },
      wrong: {
        en: "{{OPT:0}} is wrong because DMA callbacks are specifically enabled to notify the CPU when each half/full block is ready. {{OPT:2}} misses the full-buffer callback emphasized in the lecture slide. {{OPT:3}} describes an empty-buffer event rather than half/full completion notifications.",
        vi: "{{OPT:0}} sai vì mục đích của tùy chọn này chính là kích hoạt ngắt/callback theo từng nửa và toàn bộ buffer. {{OPT:2}} thiếu sự kiện đầy hoàn toàn được nhấn mạnh trên slide. {{OPT:3}} mô tả trạng thái rỗng, không phải hai mốc đầy một nửa / đầy hoàn toàn."
      }
    }
  },

  // ===================== CHAPTER 7 (5 Qs — VN 2024.2 Ch 6) =====================
  {
    ch: 7,
    n: 1,
    lmsId: "23b1c8",
    q: {
      en: "Which component of ARM CMSIS provides a standardized, vendor-independent interface for real-time operating systems (RTOS)?",
      vi: "Thành phần nào của ARM CMSIS cung cấp giao diện chuẩn, độc lập với nhà cung cấp (vendor), cho các hệ điều hành thời gian thực?"
    },
    opts: [
      { en: "CMSIS-RTOS", vi: "CMSIS-RTOS" },
      { en: "CMSIS-Driver", vi: "CMSIS-Driver" },
      { en: "CMSIS-DSP", vi: "CMSIS-DSP" },
      { en: "CMSIS-CORE", vi: "CMSIS-CORE" }
    ],
    ans: [0],
    exp: {
      rule: {
        en: "Per Chapter 7 EN / Chapter 6 VN (CMSIS overview), CMSIS-RTOS (e.g., CMSIS-RTOS v2 / osThread*, osDelay, osMessageQueue*) defines a standardized, vendor-independent RTOS API layer so application code stays portable across different real-time operating systems like FreeRTOS.",
        vi: "Theo Chương 7 EN / Chương 6 VN (giới thiệu ARM CMSIS), CMSIS-RTOS (ví dụ CMSIS-OS2 với các API osThread*, osDelay, osMessageQueue*) cung cấp giao diện chuẩn, độc lập với nhà cung cấp cho các hệ điều hành thời gian thực như FreeRTOS."
      },
      wrong: {
        en: "{{OPT:1}} standardizes peripheral driver interfaces (SPI/I2C/UART/USB), not the RTOS kernel API. {{OPT:2}} provides optimized digital signal processing (DSP) math libraries. {{OPT:3}} defines low-level Cortex-M processor core register and NVIC/SysTick access.",
        vi: "{{OPT:1}} chuẩn hóa giao diện driver ngoại vi (SPI/I2C/UART/USB), không phải API cho RTOS. {{OPT:2}} là thư viện xử lý tín hiệu số (DSP). {{OPT:3}} cung cấp truy cập thanh ghi lõi Cortex-M, NVIC và SysTick."
      }
    }
  },
  {
    ch: 7,
    n: 2,
    lmsId: "1c6409",
    q: {
      en: "What is the main benefit of using a real-time operating system (RTOS) like FreeRTOS in an embedded system compared to using only a main loop and interrupts?",
      vi: "Lợi ích chính của việc sử dụng một hệ điều hành thời gian thực (RTOS) như FreeRTOS trên hệ nhúng so với chỉ dùng vòng lặp chính (main loop) và ngắt là gì?"
    },
    opts: [
      { en: "Eliminates the need for interrupts and DMA", vi: "Loại bỏ nhu cầu sử dụng ngắt và DMA" },
      { en: "Always guarantees that all tasks run at the highest priority", vi: "Luôn đảm bảo tất cả các tác vụ chạy với độ ưu tiên cao nhất" },
      { en: "Enables a multitasking execution model to utilize CPU resources more efficiently", vi: "Cho phép triển khai mô hình thực thi đa luồng (multitasking) để tận dụng tài nguyên CPU tốt hơn" },
      { en: "Reduces the program source code size", vi: "Giảm kích thước mã nguồn chương trình" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 7 EN / Chapter 6 VN, FreeRTOS enables structured multitasking (independent tasks with priorities, scheduler/context switching, queues, semaphores, mutexes), allowing the embedded application to utilize CPU time much more effectively than a bare-metal super-loop + interrupts.",
        vi: "Theo Chương 7 EN / Chương 6 VN, lợi ích chính của RTOS (như FreeRTOS) là cho phép triển khai mô hình đa luồng/đa nhiệm (multitasking) với lập lịch theo độ ưu tiên, đồng bộ hóa bằng queue/semaphore để tận dụng tài nguyên CPU hiệu quả hơn so với super-loop + ngắt."
      },
      wrong: {
        en: "{{OPT:0}} is false — RTOS applications still rely heavily on interrupts and DMA for responsive, low-overhead I/O. {{OPT:1}} is contradictory — priorities exist precisely to differentiate task urgency. {{OPT:3}} is false — adding an RTOS kernel actually increases Flash/ROM footprint (e.g., ~10 KB ROM on STM32F4).",
        vi: "{{OPT:0}} sai vì hệ thống dùng RTOS vẫn cần ngắt và DMA để giao tiếp phần cứng hiệu quả. {{OPT:1}} mâu thuẫn vì lập lịch dựa trên sự phân biệt độ ưu tiên giữa các task. {{OPT:3}} sai vì tích hợp nhân FreeRTOS làm tăng dung lượng ROM/Flash (trên STM32F4 khoảng 10 KB ROM)."
      }
    }
  },
  {
    ch: 7,
    n: 3,
    lmsId: "732f8c",
    q: {
      en: "Which of the following statements is TRUE about a Task in FreeRTOS?",
      vi: "Phát biểu nào sau đây là đúng về một Task trong FreeRTOS?"
    },
    opts: [
      { en: "A task always has a higher priority than interrupts", vi: "Task luôn có độ ưu tiên cao hơn ngắt" },
      { en: "A task is an execution thread implemented as a function containing an infinite loop, with its own stack and priority", vi: "Task là luồng thực thi nằm trong một hàm có chứa vòng lặp vô hạn, có vùng stack và độ ưu tiên riêng" },
      { en: "A task cannot be dynamically created or deleted at runtime", vi: "Task không thể được tạo hoặc xóa động trong quá trình chạy" },
      { en: "A task always runs inside a single function without an infinite loop", vi: "Task luôn chạy trong một hàm duy nhất không có vòng lặp vô hạn" }
    ],
    ans: [1],
    exp: {
      rule: {
        en: "In FreeRTOS (Chapter 7 EN / Chapter 6 VN), each task is an independent thread of execution written as a C function containing an infinite loop (for(;;) or while(1)), allocated its own private stack and assigned a scheduling priority.",
        vi: "Trong FreeRTOS (Chương 7 EN / Chương 6 VN), mỗi Task là một luồng thực thi độc lập nằm trong một hàm C chứa vòng lặp vô hạn (for(;;) hoặc while(1)), sở hữu vùng nhớ stack riêng và độ ưu tiên (priority) riêng để bộ lập lịch quản lý."
      },
      wrong: {
        en: "{{OPT:0}} is false — hardware interrupts (ISRs managed by NVIC) always preempt FreeRTOS tasks. {{OPT:2}} is false — FreeRTOS supports dynamic task creation/deletion (osThreadNew() / osThreadTerminate()). {{OPT:3}} is false — normal FreeRTOS tasks run inside an infinite loop (a function returning without calling delete would crash).",
        vi: "{{OPT:0}} sai vì ngắt phần cứng (ISR) luôn được ưu tiên hơn task của FreeRTOS. {{OPT:2}} sai vì FreeRTOS cho phép tạo và xóa task động khi đang chạy (osThreadNew() / osThreadTerminate()). {{OPT:3}} sai vì task thông thường phải chạy trong vòng lặp vô hạn."
      }
    }
  },
  {
    ch: 7,
    n: 4,
    lmsId: "5cd4f8",
    q: {
      en: "What can happen if a high-priority Task calls HAL_Delay() inside its loop instead of osDelay()?",
      vi: "Điều gì có thể xảy ra nếu một Task có độ ưu tiên cao sử dụng hàm HAL_Delay() trong vòng lặp của nó mà không dùng osDelay()?"
    },
    opts: [
      { en: "The task will automatically be suspended by the scheduler", vi: "Task đó sẽ tự động bị suspend bởi scheduler" },
      { en: "The task will yield CPU execution to lower-priority tasks", vi: "Task đó sẽ nhường quyền thực thi cho các task có độ ưu tiên thấp hơn" },
      { en: "The execution speed of that task will slow down", vi: "Tốc độ thực thi của Task đó sẽ chậm lại" },
      { en: "The task can monopolize 100% of CPU time and prevent lower-priority tasks from running, causing CPU starvation", vi: "Task đó có thể chiếm 100% thời gian CPU và ngăn các task có độ ưu tiên thấp hơn chạy, gây ra hiện tượng đói tài nguyên CPU (starvation)" }
    ],
    ans: [3],
    exp: {
      rule: {
        en: "Per Chapter 7 EN / Chapter 6 VN (VN slides 25 & 28, Example 2), HAL_Delay() is a busy-wait polling function — the task stays in the Running/Ready state continuously at its high priority and consumes 100% of CPU time, starving all lower-priority tasks. Replacing it with osDelay() blocks the task and lets the scheduler switch to other tasks.",
        vi: "Theo Chương 6 VN (slide 25 & 28, Ví dụ 2), HAL_Delay() là hàm polling (chờ bận): task độ ưu tiên cao vẫn ở trạng thái sẵn sàng/chạy liên tục nên chiếm 100% thời gian CPU và khiến các task độ ưu tiên thấp hơn không bao giờ được lập lịch (starvation). Vì vậy vòng lặp task luôn phải dùng osDelay() để nhường CPU."
      },
      wrong: {
        en: "{{OPT:0}} and {{OPT:1}} describe what osDelay() does (blocking/yielding so lower-priority tasks can run), NOT what HAL_Delay() does. {{OPT:2}} misses the critical scheduling bug — the high-priority task itself keeps running on schedule while starving lower-priority tasks.",
        vi: "{{OPT:0}} và {{OPT:1}} mô tả hành vi của osDelay() (đưa task về trạng thái chờ để nhường CPU), ngược lại với HAL_Delay(). {{OPT:2}} không nêu đúng lỗi lập lịch: task ưu tiên cao vẫn chạy đúng, còn các task ưu tiên thấp bị đói CPU."
      }
    }
  },
  {
    ch: 7,
    n: 5,
    lmsId: "17699a",
    q: {
      en: "Which technique should be used to exchange information between the TouchGFX frontend/model and the backend task responsible for hardware communication?",
      vi: "Kỹ thuật nào nên được sử dụng để truyền nhận thông tin giữa frontend và model trên TouchGFX với backend phụ trách giao tiếp phần cứng?"
    },
    opts: [
      { en: "Direct SPI bus communication between hardware and the TouchGFX screen", vi: "Giao tiếp trực tiếp qua SPI bus giữa phần cứng và màn hình TouchGFX" },
      { en: "Using DMA to transfer data directly from peripherals into TouchGFX memory", vi: "Sử dụng DMA để truyền dữ liệu trực tiếp từ ngoại vi vào bộ nhớ của TouchGFX" },
      { en: "Using a FreeRTOS Queue", vi: "Sử dụng Queue của FreeRTOS" },
      { en: "Using global variables accessed directly by both TouchGFX and hardware interrupt handlers", vi: "Sử dụng biến toàn cục được truy cập trực tiếp bởi cả TouchGFX và hàm ngắt phần cứng" }
    ],
    ans: [2],
    exp: {
      rule: {
        en: "Per Chapter 7 EN / Chapter 6 VN (VN slide 46, Backend communication), the recommended architecture runs a dedicated backend task for hardware I/O and pushes data safely to the TouchGFX frontend/Model via a FreeRTOS Queue (đẩy dữ liệu sang TouchGFX qua queue của FreeRTOS), decoupling real-time I/O from the ~60 Hz UI tick() loop.",
        vi: "Theo Chương 6 VN (slide 46, Backend communication), phương án chuẩn được khuyến nghị là tạo một task riêng giao tiếp phần cứng (backend) và \"đẩy dữ liệu sang TouchGFX qua queue của FreeRTOS\", đảm bảo an toàn đa luồng và không làm giật/chậm vòng lặp tick() ~60 Hz của giao diện."
      },
      wrong: {
        en: "{{OPT:0}} bypasses the clean Model/Presenter/View software separation. {{OPT:1}} is incorrect — peripherals should not write raw hardware data straight into TouchGFX framebuffer/UI objects. {{OPT:3}} risks race conditions and inconsistent UI state compared to thread-safe FreeRTOS message queues.",
        vi: "{{OPT:0}} phá vỡ kiến trúc phân tách phần cứng – giao diện (MVP). {{OPT:1}} sai vì dữ liệu ngoại vi không thể ghi trực tiếp bằng DMA vào đối tượng đồ họa TouchGFX. {{OPT:3}} dễ gây xung đột dữ liệu (race condition) và không an toàn giữa ngắt/task nền và luồng UI."
      }
    }
  }
];

function main() {
  const db = openDatabase(DB_PATH);
  ensureExamSetsSchema(db);
  db.exec("BEGIN");
  try {
    db.prepare(`
      INSERT INTO exam_sets (id, subject_id, sort_order, title_en, title_vi, duration_min)
      VALUES ('es_final_2025', 'es', 1, 'Final Exam 2025 (IT4210/IT4210E)', 'Đề thi cuối kỳ 2025 (IT4210/IT4210E)', 35)
      ON CONFLICT(id) DO UPDATE SET
        sort_order = excluded.sort_order,
        title_en = excluded.title_en,
        title_vi = excluded.title_vi,
        duration_min = excluded.duration_min
    `).run();
    db.prepare(`
      INSERT INTO subjects (id, sort_order, name_en, name_vi, meta_en, meta_vi, unit_en, unit_vi)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        sort_order = excluded.sort_order,
        name_en = excluded.name_en,
        name_vi = excluded.name_vi,
        meta_en = excluded.meta_en,
        meta_vi = excluded.meta_vi,
        unit_en = excluded.unit_en,
        unit_vi = excluded.unit_vi
    `).run(
      ES_SUBJECT.id, ES_SUBJECT.sort_order,
      ES_SUBJECT.name_en, ES_SUBJECT.name_vi,
      ES_SUBJECT.meta_en, ES_SUBJECT.meta_vi,
      ES_SUBJECT.unit_en, ES_SUBJECT.unit_vi
    );

    const insCh = db.prepare(`
      INSERT INTO chapters (subject_id, chapter_num, title_en, title_vi)
      VALUES ('es', ?, ?, ?)
      ON CONFLICT(subject_id, chapter_num) DO UPDATE SET
        title_en = excluded.title_en,
        title_vi = excluded.title_vi
    `);
    for (const c of ES_CHAPTERS) {
      insCh.run(c.num, c.en, c.vi);
    }

    // Replace only ES questions (keeps ICE, CN, SE untouched)
    db.prepare("DELETE FROM questions WHERE subject_id = 'es'").run();

    const insQ = db.prepare(`
      INSERT INTO questions (
        subject_id, chapter_num, question_num, type, flag,
        q_en, q_vi,
        exp_rule_en, exp_rule_vi,
        exp_wrong_en, exp_wrong_vi,
        exp_note_en, exp_note_vi,
        image_path, exam_set_id, exam_order
      ) VALUES ('es', ?, ?, 'single', NULL, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, 'es_final_2025', ?)
    `);
    const insOpt = db.prepare(`
      INSERT INTO options (question_id, opt_index, text_en, text_vi, is_correct)
      VALUES (?, ?, ?, ?, ?)
    `);

    const byCh = {};
    for (const q of ES_QUESTIONS) {
      byCh[q.ch] = (byCh[q.ch] || 0) + 1;
      const examOrd = ES_FINAL_ORDER.indexOf(q.lmsId);
      const res = insQ.run(
        q.ch, q.n,
        q.q.en, q.q.vi,
        q.exp.rule.en, q.exp.rule.vi,
        q.exp.wrong.en, q.exp.wrong.vi,
        examOrd >= 0 ? examOrd + 1 : null
      );
      const qid = res.lastInsertRowid;
      const ansSet = new Set(q.ans);
      q.opts.forEach((o, idx) => {
        insOpt.run(qid, idx, o.en, o.vi, ansSet.has(idx) ? 1 : 0);
      });
    }

    db.exec("COMMIT");
    console.log(`Imported ${ES_QUESTIONS.length} Embedded Systems (es) questions.`);
    console.log("By chapter:", JSON.stringify(byCh));
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  } finally {
    const totals = db.prepare(
      "SELECT subject_id, COUNT(*) AS cnt FROM questions GROUP BY subject_id ORDER BY subject_id"
    ).all();
    console.log("DB totals:", JSON.stringify(totals));
    db.close();
  }
}

main();
