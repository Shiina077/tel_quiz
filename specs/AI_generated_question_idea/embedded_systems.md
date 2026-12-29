# Embedded Systems (IT4210/IT4210E) — AI Question Idea Spec

> **Status:** Active (**95 AI-generated MCQs** in `db/ai_qbank.sqlite` + **30 real 2025 LMS MCQs** in `db/tel_quiz.sqlite` → **125 total**).
> **Sources:** Lecturer Ngô Lam Trung's `2026.1` EN slides (Ch 1–7), `2024.2` VN slides (for exact Vietnamese terminology), and `Lab3_IT4210E-Low power modes.pdf`.
> **Importer & Seed:** [import-es-ai.js](../../scripts/import-es-ai.js) · [es_ai_questions.json](../../scripts/data/es_ai_questions.json).

---

## Overall Design Strategy & Rationale

The real 2025 Final Exam PDF had only **30 single-choice MCQs**, with heavy gaps:
- **0 real questions** in **Chapter 6 (Power Saving Modes — brand new in `2026.1` + Lab 3)**
- **0 real questions** on **USB** (nearly half of Chapter 4!)
- **Only 1 real question** on **TouchGFX** (a major section of Chapter 7)
- **Zero numerical calculation drills** (TIM6 `PSC`/`ARR`, HC-SR04 Echo distance, I2C `DevAddress` shift, ADC/DAC resolution & voltage, R-2R ladder, Dual-Slope ADC, FreeRTOS stack bytes, TouchGFX RGB565 framebuffer RAM)

All 95 AI questions mirror the exact **HUST LMS style**: concise single-choice stems, 4 plausible distractors, bilingual EN/VI terminology matching the slides, KaTeX math, shuffle-safe `{{OPT:0..3}}` citations, and exact `slide_ref` grounding.

### Explicit Exclusions (User Approved)
- **Chapters 1 & 2:** Skipped in this batch (1 real Q each; foundational intro & basic electronic parts — lower exam density than STM32 peripherals, serial buses, ADC/DMA, low-power modes, RTOS, and TouchGFX).
- **I2S (`2024.2` VN Ch 4.3):** Skipped because it was removed from the `2026.1` EN Chapter 4 syllabus.
- **Arduino / ESP32 (`2024.2` VN Ch 7):** Skipped because it was removed from the `2026.1` EN syllabus in favor of Power Saving Modes (Ch 6) and Embedded OS + TouchGFX (Ch 7).

### Coverage Mix Across the 95 AI Questions

| Ch | Real Qs | AI Qs | Total | Theory / Concept | API / Hardware / Config | Calculation | Pitfall / Debug |
|---:|---:|---:|---:|---:|---:|---:|---:|
| **1** | 1 | 0 | 1 | — | — | — | — |
| **2** | 1 | 0 | 1 | — | — | — | — |
| **3** | 10 | **22** | 32 | 6 | 10 | **4** | 2 |
| **4** | 5 | **20** | 25 | 8 | 10 | **1** | 1 |
| **5** | 8 | **17** | 25 | 7 | 4 | **5** | 1 |
| **6** | 0 | **16** | 16 | 5 | 6 | 0 | **5** |
| **7** | 5 | **20** | 25 | 9 | 7 | **2** | 2 |
| **Total** | **30** | **95** | **125** | **35** | **37** | **12** | **11** |

---

## Chapter-by-Chapter Theory & Generation Rationale

### Chapter 1 — Introduction to Embedded Systems (`1` Real Q, `0` AI Qs — Skipped)
- **Theory:** Dortmund & Wikipedia definitions (computer embedded in a larger product), dependability metrics ($R(t)$, $M(d)$, $A(t)$, Safety vs. Security), efficiency constraints (cost, code size, runtime, weight, energy), hardware-in-the-loop / CPS, hard vs. soft real-time deadlines, Microprocessor vs. MCU vs. SoC, memory types (RAM, ROM, EEPROM, Flash), and peripheral I/O models.
- **Why skipped:** Foundational conceptual chapter with only 1 question in the 2025 Final Exam; prioritizing Ch 3–7 yields much higher exam return.

### Chapter 2 — Embedded Hardware (`1` Real Q, `0` AI Qs — Skipped)
- **Theory:** Basic electronic parts (resistors/pull-up/divider, capacitors, inductors, diodes/Zener/Schottky, crystal), ICs, lab tools (JTAG/SWD/ISP debuggers, multimeter, oscilloscope, simulators), central system blocks (power supply, oscillator, RC reset), switch/button key bouncing, 7-segment AC/CC LEDs, optocoupler/relay, overview of serial/analog interfaces, and STM32F429I-DISC1 kit summary.
- **Why skipped:** Mostly introductory electronics review with 1 real exam question (RC reset capacitor). Key practical hardware facts (STM32F429I-DISC1 resources, 7-seg multiplexing, optocoupler/relay) are tested deeper inside Ch 3 and Ch 5.

---

### Chapter 3 — ARM Cortex-M4 & STM32F4 (`10` Real Qs + `22` AI Qs = `32` Total)
- **Brief theory:** Compares 8-bit vs. 32-bit MCUs; ARM Cortex-A/R/M profiles; STM32F429ZIT6 specs (180 MHz, FPU+DSP, 2 MB Flash, 256+4 KB SRAM, 17 timers, LQFP144, PA–PH); STM32F429I-DISCOVERY pinout (`PG13`/`PG14` LEDs, `PA0` button, 8 MB SDRAM, ST-LINK SWD); GPIO registers (`MODER`, `OTYPER`, `OSPEEDR`, `PUPDR`, `IDR`, `ODR`, `BSRR`), push-pull vs. open-drain; HAL vs. LL drivers; 7-segment multiplexing with NPN transistors; NVIC (91 interrupts, 16 priority levels) and Interrupt vs. Event; EXTI0 workflow; HC-SR04 ultrasonic sensor timing; Basic Timers TIM6/TIM7 (16-bit prescaler & auto-reload on 90 MHz APB1); LCD 1602 pinout (`RS`, `R/W`, `EN`, `VEE`) and init commands (`0x38`, `0x01`, `0x80`).
- **Why these questions were generated:**
  - The 10 real Qs covered only high-level basics (Cortex-A/M, 180 MHz, GPIO Input/Output, generic Interrupt/EXTI, TIM6 formula, LCD `RS`, NEC bit `'1'`).
  - **Calculations (4 Qs):** Added TIM6 `PSC`/`ARR` problems (`200 Hz`, `1 kHz`, `1 Hz` from $90\text{ MHz}$) and HC-SR04 Echo-to-distance math because the real exam gave the formula — students need practice inverting and applying it under time pressure.
  - **Register / API / Hardware (10 Qs) & Pitfalls (2 Qs):** Filled concrete CubeMX/lab knowledge (LED/button pins, GPIO registers, HAL vs. LL, `HAL_TIM_Base_Start_IT()` vs. `Start()`, LCD `VEE`/commands, and why `HAL_Delay()` fails inside `EXTI0_IRQHandler()`).
- **Generated Qs (`n = 11..32`):**
  - `Q11`: 8-bit vs. 32-bit MCUs (`Ch 3 EN p2 / VN p2`)
  - `Q12`: ARM Cortex-R domain & clock range (`Ch 3 EN p5-6 / VN p6-7`)
  - `Q13`: STM32F429ZIT6 specs (`Ch 3 EN p12-13 / VN p13-14`)
  - `Q14`: Discovery LD3/LD4 (`PG13`/`PG14`) & B1 (`PA0`) (`Ch 3 EN p22-23, p37 / VN p35, p49`)
  - `Q15`: Discovery 8 MB SDRAM & ST-LINK SWD (`Ch 3 EN p16, p40 / VN p17, p38`)
  - `Q16`: Event vs. Interrupt (`Ch 3 EN p52 / VN p50`)
  - `Q17`: NVIC 91 interrupts / 16 priorities (`Ch 3 EN p52 / VN p50`)
  - `Q18`: GPIO config vs. data/control registers (`Ch 3 EN p28 / VN p27`)
  - `Q19`: Push-pull vs. open-drain & pull-up/down (`Ch 3 EN p25, p27 / VN p24, p26`)
  - `Q20`: HAL vs. LL drivers (`Ch 3 EN p30 / VN p28`)
  - `Q21`: 7-segment 5161AS multiplexing with NPN transistors (`Ch 3 EN p46, p48-49 / VN p43, p45-46`)
  - `Q22`: `EXTI0_IRQHandler()` configuration workflow (`Ch 3 EN p55-57 / VN p53-55`)
  - `Q23`: HC-SR04 Trig $\ge 10\ \mu\text{s}$ & ISR `HAL_Delay()` pitfall (`Ch 3 EN p72, p74 / VN p68, p70`)
  - `Q24`: **Calc** — HC-SR04 Echo `2.5 ms` → distance `42.5 cm` (`Ch 3 EN p72, p75 / VN p68, p71`)
  - `Q25`: TIM6/TIM7 16-bit prescaler/ARR & 90 MHz APB1 (`Ch 3 EN p61, p65 / VN p58, p62`)
  - `Q26`: `HAL_TIM_Base_Start_IT()` vs. `HAL_TIM_Base_Start()` (`Ch 3 EN p62, p68 / VN p59, p65`)
  - `Q27`: **Calc** — TIM6 `PSC`/`ARR` for `200 Hz` (`Ch 3 EN p61, p65-66 / VN p58, p62-63`)
  - `Q28`: **Calc** — TIM6 `ARR` for `1 kHz` with `PSC = 89` (`Ch 3 EN p61, p65-66 / VN p58, p62-63`)
  - `Q29`: **Calc** — TIM6 `PSC`/`ARR` for `1 Hz` (`Ch 3 EN p61, p65-66 / VN p58, p62-63`)
  - `Q30`: LCD 1602 `R/W` & `EN` falling edge (`Ch 3 EN p78, p80-82 / VN p74, p76-78`)
  - `Q31`: LCD 1602 `VEE`/`VO` contrast pin (`Ch 3 EN p78, p85 / VN p74, p81`)
  - `Q32`: LCD 1602 `LCD_init()` commands (`0x38`, `0x01`, `0x80`) (`Ch 3 EN p83-84 / VN p79-80`)

---

### Chapter 4 — Serial Communication (`5` Real Qs + `20` AI Qs = `25` Total; *no I2S*)
- **Brief theory:**
  - **SPI:** 4 modes (CPOL/CPHA), multi-slave `CS/SS`, board mapping (`RC522` on `SPI4`/`PE4`, `I3G4250D` gyro & `ILI9341` LCD on `SPI5`).
  - **I2C:** 2-wire `SCL`/`SDA` multi-slave/multi-master bus, Start/Stop/7-or-10-bit addr + R/W + ACK/NACK framing, STM32 HAL 8-bit shifted `DevAddress`, `SH1106` 128×64 OLED on `I2C3`/`CN2`, `STMPE811` touch controller.
  - **UART / RS232C / RS485:** async framing (Start, Data, Parity, Stop), baud-rate sync, TX↔RX crossover, RS232C inverted bipolar levels (`0: +3..+15 V`, `1: −3..−15 V`), RS485 differential long-distance bus (`1200 m`, `10 Mbps`, Modbus).
  - **USB:** Host/Hub/Device roles, differential `D+`/`D−` (no clock), NRZI + bit stuffing + SYNC, Enumeration (`00H` → `Get_Device_Descriptor` 8 bytes → `Set_Address` → Config/Interface), VID/PID driver binding, HID class `0x03` (4-byte Mouse & 8-byte Keyboard reports), `HCLK = 168 MHz` for exact `48 MHz` USB clock.
- **Why these questions were generated:**
  - **USB had 0 real exam questions** despite spanning nearly 30 slides (`p45–p73`), so 7 AI Qs close that entire blind spot.
  - **1 calculation Q (`Q12`):** Shifting 7-bit I2C address `0x3C` → `0x78` for HAL writes is one of the most frequent real-world STM32 lab bugs.
  - **1 pitfall Q (`Q14`):** Explains why slow I2C OLED updates inside `TIM6` ISR risk stack overflow/system hang.
- **Generated Qs (`n = 6..25`):**
  - `Q6`: SPI Mode 0–3 / Mode 2 (`Ch 4 EN p5 / VN p5`)
  - `Q7`: SPI multi-slave wiring (`Ch 4 EN p4 / VN p4`)
  - `Q8`: `RC522` (`SPI4`/`PE4`) vs. `I3G4250D` (`SPI5`) (`Ch 4 EN p9-10, p14 / VN p9-10, p14`)
  - `Q9`: Built-in touch LCD (`ILI9341` SPI5 + `STMPE811` I2C) (`Ch 4 EN p19-20 / VN p19-20`)
  - `Q10`: I2C advantages over SPI (`Ch 4 EN p23-24 / VN p24-25`)
  - `Q11`: I2C frame structure (`Ch 4 EN p25 / VN p26`)
  - `Q12`: **Calc** — SH1106 7-bit `0x3C` → HAL write `DevAddress = 0x78` (`Ch 4 EN p27-28 / VN p28-29`)
  - `Q13`: SH1106 128×64, `0x3C`, `I2C3`/`CN2` (`Ch 4 EN p28-29 / VN p29-30`)
  - `Q14`: Avoiding slow I2C updates inside `TIM6` ISR (`Ch 4 EN p32 / VN p32`)
  - `Q15`: UART async framing (`Ch 4 EN p33-34 / VN p35-36`)
  - `Q16`: Two-board `USART1` crossover (`PA9`↔`PA10`, GND) (`Ch 4 EN p38, p40 / VN p42, p45`)
  - `Q17`: RS232C inverted voltage levels vs. 3.3 V UART (`Ch 4 EN p35-36 / VN p39-40`)
  - `Q18`: RS485 differential, 1200 m, 10 Mbps, Modbus (`Ch 4 EN p42-44 / VN p47-49`)
  - `Q19`: USB Host/Hub/Device roles (`Ch 4 EN p46, p51 / VN p51, p55, p64`)
  - `Q20`: USB 2.0 4 wires & differential `D+`/`D−` voltages (`Ch 4 EN p48-49 / VN p53`)
  - `Q21`: NRZI + bit stuffing + SYNC clock recovery (`Ch 4 EN p50 / VN p54`)
  - `Q22`: USB Enumeration sequence (`00H`, first 8 bytes) (`Ch 4 EN p53-54, p56 / VN p57-58, p60`)
  - `Q23`: VID/PID driver matching (`Ch 4 EN p54, p59 / VN p58, p63`)
  - `Q24`: USB HID `0x03`, 4-byte mouse & 8-byte keyboard reports (`Ch 4 EN p61-63, p68 / VN p70`)
  - `Q25`: `HCLK = 168 MHz` for `48 MHz` USB clock (`Ch 4 EN p65-66 / VN p67-68`)

---

### Chapter 5 — Real-World Interfacing (`8` Real Qs + `17` AI Qs = `25` Total)
- **Brief theory:** Actuators vs. sensors; sampling & quantization; signal conditioning & sample-and-hold; converter architectures (R-2R ladder DAC, Flash ADC, SAR ADC, Dual-Slope Integration ADC); noise filters & relays; STM32F429 ADC specs (`3 × 12-bit`, 16 ch each, 24 pins, $f_{\text{ADC,max}} = 30\text{ MHz}$); joystick 2-ADC lab; Interrupt overhead vs. DMA (2 DMACs, circular ring / double buffer, start/stop & half/full callbacks).
- **Why these questions were generated:**
  - The 8 real Qs heavily tested I/O definitions and basic HAL calls, leaving **zero questions on ADC/DAC architectures or actual numeric conversions**.
  - **Calculations (5 Qs):** Added R-2R ladder output (`Q12`), Dual-Slope integration (`Q15`), 12-bit LSB step size (`Q16`), 8-bit ADC code (`Q17`), and 12-bit DAC output (`Q18`) — directly turning slide formulas into exam-ready fluency.
- **Generated Qs (`n = 9..25`):**
  - `Q9`: Actuator definition vs. sensor (`Ch 5 EN p5 / VN p5`)
  - `Q10`: ADC sampling & quantization (`Ch 5 EN p6 / VN p6`)
  - `Q11`: Signal conditioning & sample-and-hold (`Ch 5 EN p12 / VN p12`)
  - `Q12`: **Calc** — 4-bit R-2R ladder DAC output (`Ch 5 EN p8 / VN p8`)
  - `Q13`: Flash ADC ($2^n - 1$ comparators, fastest) (`Ch 5 EN p9 / VN p9`)
  - `Q14`: SAR ADC binary search (`Ch 5 EN p10 / VN p10`)
  - `Q15`: **Calc** — Dual-slope integration $V_A = -V_{\text{ref}} \cdot t_1 / t_2$ (`Ch 5 EN p11 / VN p11`)
  - `Q16`: **Calc** — 12-bit ADC step size ($3.3 / 4096 \approx 0.806\text{ mV}$) (`Ch 5 EN p7, p15 / VN p7`)
  - `Q17`: **Calc** — 8-bit ADC code ($U_{\text{in}} = 3.125\text{ V} \to 160$) (`Ch 5 EN p7 / VN p7`)
  - `Q18`: **Calc** — 12-bit DAC output voltage (`Ch 5 EN p7 / VN p7`)
  - `Q19`: Relay high-power load switching (`Ch 5 EN p14 / VN p14`)
  - `Q20`: Analog & digital noise filtering (`Ch 5 EN p13 / VN p13`)
  - `Q21`: STM32F429ZIT6 ADC hardware specs (`Ch 5 EN p15`)
  - `Q22`: Joystick 2-ADC setup (`PC3/ADC1_IN13`, `PA5/ADC2_IN5`) (`Ch 5 EN p17-p20 / VN p16-p19`)
  - `Q23`: Interrupt-driven ADC overhead pitfall (`Ch 5 EN p25 / VN p25`)
  - `Q24`: DMA hardware (2 DMACs) & Circular/ping-pong buffer (`Ch 5 EN p26-p27 / VN p26-p27`)
  - `Q25`: DMA HAL API (`Start_DMA`, `Stop_DMA`, Half/Full callbacks) (`Ch 5 EN p28 / VN p28`)

---

### Chapter 6 — Power Saving Modes (`0` Real Qs + `16` AI Qs = `16` Total)
- **Brief theory:** STM32F429 power hierarchy (`RUN → SLEEP → STOP → STANDBY`), clock-rate dynamic power scaling, Sleep mode (CPU halted, SRAM/context/peripherals retained, WFI wakes & resumes after ISR), Stop mode (HSI/HSE/PLL off, SRAM/GPIO retained, `TIM1–TIM14` stop, RTC runs on LSE/LSI, wakes to HSI needing clock restore), Standby mode (regulator off, main SRAM lost, GPIOs High-Z, wakes via `PA0/WKUP`/RTC/NRST restarting from Reset vector), backup domain retention (`RTC_BKP_DRx`), and Lab 3 measurement caveats.
- **Why these questions were generated:**
  - **100% uncovered** in the 2025 Final Exam (introduced in `2026.1`!).
  - **Pitfall-heavy (5 Qs):** Real low-power bugs are almost always sequencing/state-retention traps (forgetting `HAL_SuspendTick()`, forgetting `SystemClock_Config()` after Stop, putting code after `EnterSTANDBYMode()`, failing to release `PA0`/clear `PWR_FLAG_WU`, overwriting RTC time after Standby wake-up).
  - No pure math Qs were forced here because the slides & Lab 3 emphasize qualitative mode comparison, measured current trade-offs, and HAL sequencing rather than formula derivation.
- **Generated Qs (`n = 1..16`):**
  - `Q1`: `RUN → SLEEP → STOP → STANDBY` trade-off (`Ch 6 EN p2 / Lab 3 p2`)
  - `Q2`: Clock speed vs. power (`180 → 96 → 16 MHz`) (`Ch 6 EN p2 / Lab 3 p3`)
  - `Q3`: Whole-board USB measurement caveat (`Ch 6 EN p2, p5 / Lab 3 p2-3`)
  - `Q4`: Sleep mode state & active peripherals (`Ch 6 EN p2-3 / Lab 3 p1-2`)
  - `Q5`: `HAL_PWR_EnterSLEEPMode` WFI resume flow (`Ch 6 EN p3 / Lab 3 p2, p4-5`)
  - `Q6`: SysTick 1 ms wake-up & `HAL_SuspendTick()` (`Ch 6 EN p3, p6 / Lab 3 p4-6`)
  - `Q7`: Stop mode clocks, SRAM, GPIOs, `TIM1–14` vs. RTC (`Ch 6 EN p4 / Lab 3 p1-2, p6`)
  - `Q8`: Stop wake-up restores `HSI` → reconfigure clocks (`Ch 6 EN p4 / Lab 3 p2, p6-7`)
  - `Q9`: `HAL_PWR_EnterSTOPMode` & active SPI/DMA pitfall (`Ch 6 EN p4, p6 / Lab 3 p6`)
  - `Q10`: Standby regulator off, SRAM lost, High-Z GPIOs (`Ch 6 EN p5 / Lab 3 p1-2, p7`)
  - `Q11`: Unreachable code after `HAL_PWR_EnterSTANDBYMode()` (`Ch 6 EN p5-6 / Lab 3 p2, p7, p9`)
  - `Q12`: Release `PA0`, clear `PWR_FLAG_WU`, enable `WKUP1` (`Ch 6 EN p5-6 / Lab 3 p9`)
  - `Q13`: `PWR_FLAG_SB` check & Lab 3 Digital Clock RTC preservation (`Ch 6 EN p6 / Lab 3 p8-11`)
  - `Q14`: Backup domain (`EnableBkUpAccess`, `BKUPRead`/`Write`) (`Ch 6 EN p5-6 / Lab 3 p7-9`)
  - `Q15`: Periodic RTC wake-up (`HAL_RTCEx_SetWakeUpTimer_IT()`) (`Ch 6 EN p4-6 / Lab 3 p2`)
  - `Q16`: Scenario selection: lowest power retaining SRAM/GPIO → Stop (`Ch 6 EN p2-5 / Lab 3 p1-2`)

---

### Chapter 7 — Embedded OS & Graphics (`5` Real Qs + `20` AI Qs = `25` Total; *Ch 6 in `2024.2` VN; no Arduino*)
- **Brief theory:**
  - **ARM CMSIS v5:** Core, Driver (`GetVersion`, `Initialize`, `SignalEvent`, `PowerControl`), DSP, CMSIS-OS v2 wrapper over FreeRTOS.
  - **FreeRTOS:** ~10 KB Flash footprint, 4 task states (Ready/Running/Blocked/Suspended), `xTaskCreate` stack depth in words, `vTaskDelay` vs. `vTaskDelayUntil`, critical sections & `taskYIELD`, preemptive + round-robin scheduling, context-switch triggers, `SYS Timebase Source = TIM6`, IPC primitives & `osMessageQueue*`.
  - **TouchGFX:** GPU-less embedded graphics constraints, `RGB565` (16-bit), single vs. double framebuffer (using 8 MB SDRAM), ~60 Hz Collect→Update→Render loop, `handleTickEvent()` framerate impact, MVP & `Screen1ViewBase`/`Screen1View`, polling vs. dedicated backend task trade-off.
- **Why these questions were generated:**
  - The 5 real Qs had **only 1 TouchGFX question** and skipped CMSIS Driver/DSP, FreeRTOS internals, scheduling rules, and the critical CubeMX `TIM6` timebase requirement.
  - **Calculations (2 Qs):** `usStackDepth` in 32-bit words → bytes (`Q11`: $256 \times 4 = 1024$ bytes — classic Cortex-M4 overflow bug) and TouchGFX `RGB565` framebuffer RAM (`Q20`: $240 \times 320 \times 2 = 153{,}600$ bytes = 150 KB).
- **Generated Qs (`n = 6..25`):**
  - `Q6`: CMSIS-Driver default APIs vs. Core/DSP (`Ch 7 EN p5-p7 / VN Ch6 p4-p6`)
  - `Q7`: CMSIS-OS v2 → FreeRTOS API wrapper mapping (`Ch 7 EN p19-p20 / VN Ch6 p18-p19`)
  - `Q8`: HAL/CMSIS portability scope & super-loop limit (`Ch 7 EN p3, p10 / VN Ch6 p2, p9`)
  - `Q9`: FreeRTOS ~10 KB Flash & characteristics (`Ch 7 EN p11-p12 / VN Ch6 p10-p11`)
  - `Q10`: 4-state task lifecycle transition (`Ch 7 EN p13 / VN Ch6 p12`)
  - `Q11`: **Calc** — `xTaskCreate()` `usStackDepth` words → bytes & `vTaskDelete()` (`Ch 7 EN p14, p16 / VN Ch6 p13, p15`)
  - `Q12`: `vTaskDelay()` vs. `vTaskDelayUntil()` (`Ch 7 EN p17 / VN Ch6 p16`)
  - `Q13`: Critical sections (`FROM_ISR`) & `taskYIELD()` (`Ch 7 EN p18 / VN Ch6 p17`)
  - `Q14`: Preemptive + round-robin scheduling (`Ch 7 EN p25 / VN Ch6 p24`)
  - `Q15`: Context-switch triggers vs. `HAL_Delay()` (`Ch 7 EN p26 / VN Ch6 p25`)
  - `Q16`: Why `SYS Timebase Source = TIM6` with FreeRTOS (`Ch 7 EN p22 / VN Ch6 p21`)
  - `Q17`: FreeRTOS IPC primitives (`Ch 7 EN p32-p33 / VN Ch6 p31-p32`)
  - `Q18`: `osMessageQueueGetCount()` (`Ch 7 EN p34, p54 / VN Ch6 p33, p53`)
  - `Q19`: Embedded graphics without GPU traits (`Ch 7 EN p39 / VN Ch6 p38`)
  - `Q20`: **Calc** — `RGB565` 240×320 framebuffer size = 150 KB (`Ch 7 EN p39, p42 / VN Ch6 p38, p41`)
  - `Q21`: Single vs. double framebuffer trade-off (`Ch 7 EN p39-p40, p42 / VN Ch6 p38-p39, p41`)
  - `Q22`: ~60 Hz Collect → Update → Render loop (`Ch 7 EN p40 / VN Ch6 p39`)
  - `Q23`: Slow `handleTickEvent()` drops framerate (`Ch 7 EN p40, p46 / VN Ch6 p39, p45`)
  - `Q24`: MVP & `Screen1ViewBase` vs. `Screen1View` (`Ch 7 EN p44, p50, p54 / VN Ch6 p43, p49, p53`)
  - `Q25`: Polling in `tick()` vs. backend task trade-off (`Ch 7 EN p47 / VN Ch6 p46`)
