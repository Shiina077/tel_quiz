"""Generate 18 clean standalone UML2 vector SVGs for SE Written Diagram Case Studies.

Output directory: tel_quiz/images/written/
Pure Python XML/SVG generation (zero matplotlib, crisp vector text, works offline).
"""
from __future__ import annotations

import html
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent.parent / "images" / "written"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def esc(s: str) -> str:
    return html.escape(str(s), quote=True)


class SVG:
    def __init__(self, w: int, h: int, title: str = ""):
        self.w = w
        self.h = h
        self.title = title
        self.defs: list[str] = [
            '<marker id="arrow-open" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">'
            '<path d="M1,1 L11,6 L1,11" fill="none" stroke="#334155" stroke-width="1.6"/></marker>',
            '<marker id="arrow-solid" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">'
            '<path d="M1,1 L11,6 L1,11 Z" fill="#334155"/></marker>',
            '<marker id="tri-hollow" viewBox="0 0 16 16" refX="15" refY="8" markerWidth="13" markerHeight="13" orient="auto-start-reverse">'
            '<path d="M1,1 L15,8 L1,15 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/></marker>',
            '<marker id="diamond-hollow" viewBox="0 0 22 14" refX="1" refY="7" markerWidth="18" markerHeight="12" orient="auto">'
            '<path d="M1,7 L11,1 L21,7 L11,13 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/></marker>',
            '<marker id="diamond-solid" viewBox="0 0 22 14" refX="1" refY="7" markerWidth="18" markerHeight="12" orient="auto">'
            '<path d="M1,7 L11,1 L21,7 L11,13 Z" fill="#0f172a" stroke="#0f172a" stroke-width="1.2"/></marker>',
        ]
        self.els: list[str] = []

    def add(self, s: str) -> None:
        self.els.append(s)

    def rect(self, x, y, w, h, fill="#ffffff", stroke="#334155", sw=1.5, rx=6, dash="") -> None:
        da = f' stroke-dasharray="{dash}"' if dash else ""
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{da}/>')

    def text(self, x, y, s, size=12, fill="#0f172a", weight="normal", anchor="middle", style="normal") -> None:
        self.add(
            f'<text x="{x}" y="{y}" font-family="Segoe UI, Arial, sans-serif" font-size="{size}" '
            f'fill="{fill}" font-weight="{weight}" font-style="{style}" text-anchor="{anchor}">{esc(s)}</text>'
        )

    def mtext(self, x, y, lines: list[str], size=12, lh=16, fill="#0f172a", weight="normal", anchor="middle") -> None:
        y0 = y - (len(lines) - 1) * lh / 2
        for i, ln in enumerate(lines):
            self.text(x, y0 + i * lh + 4, ln, size=size, fill=fill, weight=weight, anchor=anchor)

    def line(self, x1, y1, x2, y2, stroke="#334155", sw=1.5, dash="", m_start="", m_end="") -> None:
        da = f' stroke-dasharray="{dash}"' if dash else ""
        ms = f' marker-start="url(#{m_start})"' if m_start else ""
        me = f' marker-end="url(#{m_end})"' if m_end else ""
        self.add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{sw}"{da}{ms}{me}/>')

    def poly(self, pts: list[tuple[float, float]], stroke="#334155", sw=1.5, dash="", m_start="", m_end="") -> None:
        pstr = " ".join(f"{x},{y}" for x, y in pts)
        da = f' stroke-dasharray="{dash}"' if dash else ""
        ms = f' marker-start="url(#{m_start})"' if m_start else ""
        me = f' marker-end="url(#{m_end})"' if m_end else ""
        self.add(f'<polyline points="{pstr}" fill="none" stroke="{stroke}" stroke-width="{sw}"{da}{ms}{me}/>')

    def actor(self, cx, cy, label: str, stereotype: str = "", color="#0f172a", secondary=False) -> None:
        fill = "#fef3c7" if secondary else "#e0f2fe"
        stroke = "#b45309" if secondary else "#005a9e"
        if stereotype:
            self.text(cx, cy - 30, stereotype, size=10, fill="#64748b", style="italic")
        self.add(f'<circle cx="{cx}" cy="{cy - 14}" r="10" fill="{fill}" stroke="{stroke}" stroke-width="1.8"/>')
        self.line(cx, cy - 4, cx, cy + 20, stroke=stroke, sw=1.8)
        self.line(cx - 16, cy + 4, cx + 16, cy + 4, stroke=stroke, sw=1.8)
        self.line(cx, cy + 20, cx - 13, cy + 38, stroke=stroke, sw=1.8)
        self.line(cx, cy + 20, cx + 13, cy + 38, stroke=stroke, sw=1.8)
        self.mtext(cx, cy + 54, label.split("\n"), size=11.5, lh=14, fill=color, weight="bold")

    def usecase(self, cx, cy, rx, ry, label: str, ext_point: str = "", fill="#eff6ff", stroke="#0078d4") -> None:
        self.add(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
        if ext_point:
            self.text(cx, cy - 7, label, size=11.5, weight="bold", fill="#0f172a")
            self.line(cx - rx + 14, cy + 1, cx + rx - 14, cy + 1, stroke="#94a3b8", sw=1.0)
            self.text(cx, cy + 13, f"ext: {ext_point}", size=9.2, fill="#475569", style="italic")
        else:
            self.mtext(cx, cy, label.split("\n"), size=11.5, lh=14, fill="#0f172a", weight="bold")

    def comp(self, x, y, w, h, label: str, fill="#ffffff", stroke="#005a9e") -> None:
        self.rect(x, y, w, h, fill=fill, stroke=stroke, sw=1.6, rx=5)
        # UML2 component icon in top-right
        ix, iy = x + w - 20, y + 6
        self.rect(ix + 4, iy, 10, 14, fill="#e0f2fe", stroke=stroke, sw=1.1, rx=1)
        self.rect(ix, iy + 2.5, 7, 3.5, fill="#ffffff", stroke=stroke, sw=1.0, rx=0.5)
        self.rect(ix, iy + 8, 7, 3.5, fill="#ffffff", stroke=stroke, sw=1.0, rx=0.5)
        self.mtext(x + w / 2 - 4, y + h / 2 + 2, label.split("\n"), size=11.3, lh=14, fill="#0f172a", weight="bold")

    def lollipop_h(self, cx, cy, label: str, side: str = "left", dist: int = 34, ldy: int = -11) -> tuple[float, float]:
        """Draw provided interface (circle) on horizontal line from component edge (cx,cy). Return circle center."""
        ox = cx - dist if side == "left" else cx + dist
        self.line(cx, cy, ox, cy, stroke="#0f766e", sw=1.6)
        self.add(f'<circle cx="{ox}" cy="{cy}" r="6.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>')
        if label:
            self.text(ox, cy + ldy, label, size=9.6, fill="#0f766e", weight="bold")
        return (ox, cy)

    def lollipop_v(self, cx, cy, label: str, side: str = "top", dist: int = 24, lx: float = 0, ly: float = 0) -> tuple[float, float]:
        oy = cy - dist if side == "top" else cy + dist
        self.line(cx, cy, cx, oy, stroke="#0f766e", sw=1.6)
        self.add(f'<circle cx="{cx}" cy="{oy}" r="6.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>')
        if label:
            self.text(cx + lx, oy + ly, label, size=9.6, fill="#0f766e", weight="bold")
        return (cx, oy)

    def node3d(self, x, y, w, h, label: str, sub: str = "", fill="#fefce8", stroke="#a16207") -> None:
        d = 14
        # Top face
        self.add(f'<polygon points="{x},{y} {x+d},{y-d} {x+w+d},{y-d} {x+w},{y}" fill="#fef9c3" stroke="{stroke}" stroke-width="1.4"/>')
        # Right face
        self.add(f'<polygon points="{x+w},{y} {x+w+d},{y-d} {x+w+d},{y+h-d} {x+w},{y+h}" fill="#fde68a" stroke="{stroke}" stroke-width="1.4"/>')
        # Front face
        self.rect(x, y, w, h, fill=fill, stroke=stroke, sw=1.6, rx=1)
        if sub:
            self.text(x + w / 2, y + 18, sub, size=9.8, fill="#78350f", style="italic")
            self.text(x + w / 2, y + 34, label, size=12, fill="#0f172a", weight="bold")
        else:
            self.text(x + w / 2, y + 22, label, size=12, fill="#0f172a", weight="bold")

    def cls_box(self, x, y, w, name: str, attrs: list[str], methods: list[str],
                stereotype: str = "", fill="#f8fafc", head_fill="#e0f2fe", stroke="#005a9e") -> float:
        hh = 42 if stereotype else 30
        ah = max(20, len(attrs) * 16 + 10) if attrs else 18
        mh = max(20, len(methods) * 16 + 10) if methods else 18
        th = hh + ah + mh
        self.rect(x, y, w, th, fill=fill, stroke=stroke, sw=1.6, rx=3)
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{hh}" rx="3" fill="{head_fill}" stroke="{stroke}" stroke-width="1.5"/>')
        if stereotype:
            self.text(x + w / 2, y + 15, stereotype, size=10, fill="#475569", style="italic")
            self.text(x + w / 2, y + 32, name, size=12, fill="#0f172a", weight="bold",
                      style="italic" if "abstract" in stereotype.lower() else "normal")
        else:
            self.text(x + w / 2, y + 20, name, size=12, fill="#0f172a", weight="bold")
        self.line(x, y + hh + ah, x + w, y + hh + ah, stroke=stroke, sw=1.2)
        for i, a in enumerate(attrs):
            self.text(x + 8, y + hh + 15 + i * 16, a, size=10.2, fill="#1e293b", anchor="start")
        for i, m in enumerate(methods):
            self.text(x + 8, y + hh + ah + 15 + i * 16, m, size=10.2, fill="#1e293b", anchor="start")
        return th

    def save(self, filename: str) -> None:
        banner = ""
        if self.title:
            banner = f'<text x="{self.w/2}" y="24" font-family="Segoe UI, Arial, sans-serif" font-size="14.5" font-weight="bold" fill="#0f172a" text-anchor="middle">{esc(self.title)}</text>'
        svg = (
            f'<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}">\n'
            f'<rect width="100%" height="100%" fill="#ffffff"/>\n'
            f'<defs>{"".join(self.defs)}</defs>\n'
            f'{banner}\n'
            + "\n".join(self.els)
            + "\n</svg>\n"
        )
        (OUT_DIR / filename).write_text(svg, encoding="utf-8")


# ============================================================
# 1. SMART LIBRARY (verified_lecturer — Exam with ans/)
# ============================================================
def gen_smart_library():
    # Use Case Diagram
    s = SVG(920, 560, "Smart Library Management System — Use Case Diagram (Lecturer Solution)")
    s.rect(195, 48, 520, 486, fill="#f8fafc", stroke="#0f172a", sw=1.8, rx=8)
    s.text(455, 68, "Smart Library System", size=12.5, weight="bold", fill="#334155")

    s.actor(75, 118, "User", stereotype="«abstract»")
    s.actor(75, 255, "Student")
    s.actor(75, 385, "Librarian")
    s.actor(75, 480, "Admin")
    # Generalization Student, Librarian, Admin -> User
    s.line(75, 212, 75, 188, stroke="#0f172a", sw=1.5, m_end="tri-hollow")
    s.poly([(36, 385), (22, 385), (22, 165), (56, 165)], stroke="#0f172a", sw=1.4, m_end="tri-hollow")
    s.poly([(36, 480), (10, 480), (10, 152), (56, 152)], stroke="#0f172a", sw=1.4, m_end="tri-hollow")

    s.actor(830, 320, "Email Service", secondary=True, stereotype="«system»")

    s.usecase(345, 108, 72, 22, "Login")
    s.usecase(345, 170, 82, 22, "Search Book")
    s.usecase(345, 226, 84, 22, "Reserve Book")
    s.usecase(345, 282, 84, 22, "Borrow Book")
    s.usecase(345, 338, 84, 22, "Return Book")
    s.usecase(345, 398, 86, 22, "Manage Books")
    s.usecase(345, 452, 92, 22, "Manage Accounts")
    s.usecase(345, 504, 102, 22, "Manage Permissions")
    s.usecase(585, 486, 78, 22, "Dashboard")

    s.usecase(585, 248, 72, 22, "QR Scan", fill="#ecfdf5", stroke="#0f766e")
    s.usecase(585, 326, 82, 22, "Send Notify", fill="#fffbeb", stroke="#b45309")

    # Associations
    s.line(100, 118, 273, 108)
    s.line(100, 248, 263, 170)
    s.line(100, 253, 261, 226)
    s.line(100, 258, 261, 282)
    s.line(100, 264, 261, 338)
    s.line(100, 385, 259, 398)
    s.line(100, 476, 253, 452)
    s.line(100, 484, 243, 504)
    s.poly([(100, 468), (225, 428), (508, 486)])

    # <<include>> relations
    s.line(426, 278, 513, 250, dash="6,4", m_end="arrow-open", stroke="#0f766e")
    s.text(468, 255, "«include»", size=9.6, fill="#0f766e", weight="bold")
    s.line(426, 332, 520, 264, dash="6,4", m_end="arrow-open", stroke="#0f766e")
    s.text(476, 290, "«include»", size=9.6, fill="#0f766e", weight="bold")
    s.line(428, 288, 504, 320, dash="6,4", m_end="arrow-open", stroke="#b45309")
    s.text(464, 315, "«include»", size=9.6, fill="#b45309", weight="bold")
    s.line(428, 340, 503, 330, dash="6,4", m_end="arrow-open", stroke="#b45309")
    s.text(468, 348, "«include»", size=9.6, fill="#b45309", weight="bold")
    s.line(667, 326, 804, 320, stroke="#b45309", sw=1.6)
    s.save("smart_library_usecase.svg")

    # 3-Layer Component Diagram
    s = SVG(960, 500, "Smart Library — 3-Layer Component Diagram (Borrow Book)")
    # Swimlanes
    s.rect(20, 48, 920, 96, fill="#eff6ff", stroke="#bfdbfe", sw=1.2, rx=8)
    s.text(36, 70, "PRESENTATION", size=10.5, weight="bold", fill="#1d4ed8", anchor="start")
    s.text(36, 84, "LAYER", size=10.5, weight="bold", fill="#1d4ed8", anchor="start")

    s.rect(20, 162, 920, 180, fill="#f0fdf4", stroke="#bbf7d0", sw=1.2, rx=8)
    s.text(36, 186, "BUSINESS", size=10.5, weight="bold", fill="#15803d", anchor="start")
    s.text(36, 200, "LAYER", size=10.5, weight="bold", fill="#15803d", anchor="start")

    s.rect(20, 360, 920, 120, fill="#fff7ed", stroke="#fed7aa", sw=1.2, rx=8)
    s.text(36, 384, "DATA", size=10.5, weight="bold", fill="#b45309", anchor="start")
    s.text(36, 398, "LAYER", size=10.5, weight="bold", fill="#b45309", anchor="start")

    # Presentation
    s.comp(190, 68, 175, 56, "Student UI Page\n+ Scan QR")
    s.comp(445, 68, 155, 56, "Borrow Page")
    s.lollipop_h(445, 96, "borrow(bookId)", "left", 36, -12)
    s.line(365, 96, 401, 96, dash="5,4", m_end="arrow-open")

    # Business
    s.comp(175, 190, 155, 50, "Student Verify")
    s.comp(175, 268, 155, 50, "Book Service")
    s.comp(425, 214, 175, 58, "Book Borrow\nService")
    s.comp(700, 182, 185, 52, "Notification Service\n(Scheduler)")
    s.comp(700, 268, 185, 50, "Email Service")

    # Interfaces Business
    s.lollipop_v(512, 214, "sendRequest", "top", 24, 48, 4)
    s.line(512, 124, 512, 183, dash="5,4", m_end="arrow-open")

    s.lollipop_h(330, 215, "verifyBorrower", "right", 34, -11)
    s.line(425, 232, 371, 215, dash="5,4", m_end="arrow-open")

    s.lollipop_h(330, 293, "verifyAvailability", "right", 34, 24)
    s.line(425, 256, 371, 291, dash="5,4", m_end="arrow-open")

    s.lollipop_h(700, 208, "schedule()", "left", 32, -12)
    s.line(600, 230, 661, 208, dash="5,4", m_end="arrow-open")

    s.lollipop_v(792, 268, "sendEmail()", "top", 18, 46, 4)
    s.line(792, 234, 792, 243, dash="5,4", m_end="arrow-open")

    # Data
    s.comp(175, 378, 155, 44, "Student Repo")
    s.comp(380, 378, 155, 44, "Book Repo")
    s.comp(585, 378, 165, 44, "Book Borrow Repo")
    s.rect(340, 438, 250, 32, fill="#fef3c7", stroke="#b45309", sw=1.6, rx=14)
    s.text(465, 459, "Library Database", size=11.5, weight="bold", fill="#78350f")

    s.line(252, 240, 252, 378, dash="5,4", m_end="arrow-open")
    s.line(305, 318, 430, 378, dash="5,4", m_end="arrow-open")
    s.lollipop_v(667, 378, "createBorrow", "top", 14, 52, -4)
    s.line(540, 272, 667, 355, dash="5,4", m_end="arrow-open")
    s.line(252, 422, 360, 444, dash="4,3")
    s.line(458, 422, 458, 438, dash="4,3")
    s.line(667, 422, 570, 444, dash="4,3")
    s.save("smart_library_component.svg")

    # Class Diagram Stage 1 -> Stage 2
    s = SVG(920, 410, "Smart Library — Notification Class Design (Stage 1 → Stage 2)")
    # Stage 1
    s.rect(28, 48, 270, 330, fill="#fef2f2", stroke="#fca5a5", sw=1.4, rx=8, dash="6,4")
    s.text(163, 72, "Stage 1: Tightly Coupled", size=12, weight="bold", fill="#b91c1c")
    s.cls_box(55, 96, 216, "NotificationService", [], ["+ sendConfirmEmail()", "+ sendReminderEmail()"])
    s.cls_box(70, 245, 186, "EmailService", [], ["+ sendMail()"])
    s.line(163, 180, 163, 245, m_end="arrow-open")
    s.text(163, 352, "Adding SMS/Push modifies", size=10.5, fill="#991b1b")
    s.text(163, 366, "NotificationService (violates OCP)", size=10.5, fill="#991b1b")

    # Stage 2
    s.rect(340, 48, 552, 330, fill="#f0fdf4", stroke="#86efac", sw=1.4, rx=8)
    s.text(616, 72, "Stage 2: Extensible (Strategy / OCP)", size=12, weight="bold", fill="#15803d")
    s.cls_box(508, 92, 216, "NotificationService", [], ["+ sendConfirm()", "+ sendReminder()"])
    s.cls_box(508, 198, 216, "NotificationChannel", [], ["+ sendMessage()"], stereotype="«abstract»", head_fill="#dcfce7", stroke="#0f766e")
    s.line(616, 176, 616, 198, m_end="arrow-open")

    s.cls_box(360, 300, 156, "EmailChannel", [], ["+ sendMessage()"], head_fill="#e0f2fe")
    s.cls_box(538, 300, 156, "SMSChannel", [], ["+ sendMessage()"], head_fill="#e0f2fe")
    s.cls_box(716, 300, 156, "PushChannel", [], ["+ sendMessage()"], head_fill="#e0f2fe")

    s.poly([(438, 300), (438, 282), (616, 282), (616, 276)], m_end="tri-hollow", stroke="#0f172a")
    s.line(616, 300, 616, 276, m_end="tri-hollow", stroke="#0f172a")
    s.poly([(794, 300), (794, 282), (616, 282), (616, 276)], m_end="tri-hollow", stroke="#0f172a")
    s.save("smart_library_class.svg")


# ============================================================
# 2. VCB MOBILE BANKING 20242 (verified_lecturer — official barem)
# ============================================================
def gen_vcb_banking():
    s = SVG(900, 500, "VCB Mobile Banking (20242) — Use Case Diagram (Official Barem)")
    s.rect(180, 48, 460, 428, fill="#f8fafc", stroke="#0f172a", sw=1.8, rx=8)
    s.text(410, 68, "VCB Mobile Banking App", size=12.5, weight="bold", fill="#334155")

    s.actor(82, 240, "Bank User")
    s.actor(758, 178, "Napas Service", secondary=True)
    s.actor(758, 315, "Telecom\nProvider", secondary=True)
    s.actor(690, 440, "Viettel", secondary=True)
    s.actor(762, 440, "MobiFone", secondary=True)
    s.actor(836, 440, "VinaFone", secondary=True)
    s.line(690, 412, 742, 376, stroke="#0f172a", m_end="tri-hollow")
    s.line(762, 412, 758, 376, stroke="#0f172a", m_end="tri-hollow")
    s.line(836, 412, 774, 376, stroke="#0f172a", m_end="tri-hollow")

    ucs = [
        (410, 102, 86, 20, "Đăng nhập"),
        (410, 154, 108, 20, "Đăng ký tài khoản vay"),
        (410, 206, 108, 20, "Mở tài khoản tiết kiệm"),
        (410, 258, 104, 20, "Chuyển khoản nội bộ"),
        (410, 310, 126, 20, "Chuyển khoản liên ngân hàng"),
        (410, 362, 106, 20, "Thanh toán học phí"),
        (410, 414, 118, 20, "Thanh toán tiền điện thoại"),
    ]
    for cx, cy, rx, ry, lbl in ucs:
        s.usecase(cx, cy, rx, ry, lbl)
        s.line(110, 240, cx - rx, cy)

    s.line(536, 310, 730, 182, stroke="#b45309")
    s.line(516, 362, 730, 192, stroke="#b45309")
    s.line(528, 414, 730, 320, stroke="#b45309")
    s.save("vcb_banking_usecase.svg")

    # Component Diagram
    s = SVG(920, 360, "VCB Mobile Banking (20242) — Component Diagram (Official Barem)")
    s.comp(350, 62, 140, 56, "Login")
    s.comp(690, 62, 155, 56, "Authentication")
    s.comp(50, 178, 190, 62, "CurrentAccount\nService")
    s.comp(475, 178, 155, 62, "BankService")
    s.comp(690, 278, 155, 56, "NapasService")

    s.lollipop_h(350, 90, "CurrentAccountLogin", "left", 52, -12)
    s.line(145, 178, 291, 90, dash="5,4", m_end="arrow-open")

    s.lollipop_h(690, 90, "Authenticate", "left", 48, -12)
    s.line(490, 90, 635, 90, dash="5,4", m_end="arrow-open")

    s.lollipop_h(475, 196, "InternalTransfer", "left", 54, -12)
    s.line(240, 196, 414, 196, dash="5,4", m_end="arrow-open")

    s.lollipop_h(475, 226, "ExternalTransfer", "left", 54, 18)
    s.line(240, 226, 414, 226, dash="5,4", m_end="arrow-open")

    s.lollipop_h(690, 306, "InterbankTransfer", "left", 54, 18)
    s.line(552, 240, 629, 306, dash="5,4", m_end="arrow-open")
    s.save("vcb_banking_component.svg")

    # Class Diagram
    s = SVG(860, 400, "VCB Mobile Banking (20242) — Class Diagram (Official Barem)")
    s.cls_box(50, 90, 190, "User", ["- userId: String", "- name: String"], ["+ login()"])
    s.cls_box(360, 68, 230, "BankAccount", ["- accountNo: String", "- balance: double"], ["+ deposit()", "+ withdraw()", "+ queryBalance()", "+ interest()"], stereotype="«abstract»", head_fill="#dcfce7", stroke="#0f766e")
    s.line(240, 128, 360, 128, m_start="diamond-hollow")
    s.text(298, 120, "owns", size=10, fill="#475569")
    s.text(255, 146, "1", size=10, fill="#475569")
    s.text(345, 146, "1..*", size=10, fill="#475569")

    s.cls_box(160, 270, 185, "CurrentAccount", ["- dailyLimit: double"], ["+ interest()"])
    s.cls_box(382, 270, 185, "SavingAccount", ["- term: int", "- savingType: String"], ["+ interest()"])
    s.cls_box(604, 270, 185, "LoanAccount", ["- principal: double", "- dueDay: int = 30"], ["+ interest()"])

    s.poly([(252, 270), (252, 246), (475, 246), (475, 224)], m_end="tri-hollow", stroke="#0f172a")
    s.line(475, 270, 475, 224, m_end="tri-hollow", stroke="#0f172a")
    s.poly([(696, 270), (696, 246), (475, 246), (475, 224)], m_end="tri-hollow", stroke="#0f172a")
    s.save("vcb_banking_class.svg")


# ============================================================
# 3. NEWS / ARTICLE READER 20251 (verified_lecturer — official barem)
# ============================================================
def gen_news_20251():
    s = SVG(760, 420, "News Reader Module 1 (20251) — Use Case Diagram (Official Barem)")
    s.rect(195, 48, 520, 345, fill="#f8fafc", stroke="#0f172a", sw=1.8, rx=8)
    s.text(455, 68, "News Reader Mobile App", size=12.5, weight="bold", fill="#334155")
    s.actor(92, 210, "Người dùng\n(User)")

    s.usecase(455, 108, 112, 22, "Xem danh sách bài viết")
    s.usecase(365, 168, 92, 22, "Tìm kiếm bài viết")
    s.usecase(365, 232, 92, 22, "Bình luận bài viết")
    s.usecase(365, 340, 92, 22, "Chia sẻ bài viết")
    s.usecase(585, 286, 112, 32, "Đọc bài viết", ext_point="Bài viết thịnh hành", fill="#fef3c7", stroke="#b45309")

    s.line(120, 198, 343, 108)
    s.line(120, 204, 273, 168)
    s.line(120, 210, 273, 232)
    s.line(120, 220, 273, 340)
    s.line(120, 214, 473, 286)

    s.line(450, 244, 515, 263, dash="6,4", m_end="arrow-open", stroke="#b45309")
    s.text(496, 242, "«extend»", size=9.8, fill="#b45309", weight="bold")
    s.line(446, 328, 512, 305, dash="6,4", m_end="arrow-open", stroke="#b45309")
    s.text(492, 330, "«extend»", size=9.8, fill="#b45309", weight="bold")
    s.save("news_20251_usecase.svg")

    # Deployment Diagram
    s = SVG(820, 380, "News Reader (20251) — Deployment Diagram (Official Barem)")
    s.node3d(42, 140, 215, 76, "Mobile Application Client", sub="«device»")
    s.node3d(380, 74, 220, 96, "Database Server", sub="«server»")
    s.rect(418, 118, 144, 34, fill="#ffffff", stroke="#a16207", sw=1.2, rx=3)
    s.text(490, 139, "«artifact» Article Data", size=10.5, fill="#0f172a", weight="bold")

    s.node3d(380, 218, 240, 138, "Server", sub="«server»")
    s.comp(422, 260, 155, 34, "Data Crawler")
    s.comp(422, 310, 155, 34, "Data Pre-Processor")
    s.line(500, 294, 500, 310, m_end="arrow-open")

    s.poly([(257, 178), (320, 178), (320, 122), (380, 122)], stroke="#334155", sw=1.6)
    s.poly([(620, 326), (725, 326), (725, 122), (614, 122)], dash="6,4", stroke="#0f766e", m_end="arrow-open")
    s.text(725, 225, "writes", size=10.5, fill="#0f766e", weight="bold")
    s.save("news_20251_deployment.svg")

    # Class Diagram (exact official barem)
    s = SVG(700, 340, "News Reader (20251) — Class Diagram (Official Barem)")
    s.cls_box(60, 118, 180, "Article", ["- articleId", "- title", "- content"], ["+ read()"])
    s.cls_box(420, 56, 170, "Image", ["- url", "- caption"], [])
    s.cls_box(420, 168, 170, "Category", ["- name"], [])
    s.cls_box(60, 250, 180, "Topic", ["- topicName"], [])

    s.poly([(240, 136), (340, 136), (340, 88), (420, 88)], m_start="diamond-hollow", m_end="arrow-open")
    s.text(320, 78, "aggregation", size=10, fill="#475569")

    s.line(420, 188, 240, 164, m_end="arrow-open")
    s.text(330, 192, "association", size=10, fill="#475569")

    s.line(150, 210, 150, 250, m_start="diamond-hollow")
    s.text(192, 232, "aggregation", size=10, fill="#475569")
    s.save("news_20251_class.svg")


# ============================================================
# 4. HANOI METRO 2024II (unverified_model — prompt only)
# ============================================================
def gen_hanoi_metro():
    s = SVG(900, 500, "Hanoi Metro Line (2024II) — Use Case Diagram (Unverified Reference)")
    s.rect(190, 48, 495, 428, fill="#f8fafc", stroke="#0f172a", sw=1.8, rx=8)
    s.text(437, 68, "Hanoi Metro Mobile App & Gate System", size=12.5, weight="bold", fill="#334155")
    s.actor(88, 250, "Passenger")
    s.actor(792, 315, "Ticket-Post\nMachine", secondary=True, stereotype="«device»")

    ucs = [
        (375, 102, 82, 20, "Sign Up / Sign In"),
        (375, 154, 88, 20, "Change Password"),
        (375, 206, 98, 20, "Buy One-Way / 24h"),
        (375, 258, 104, 20, "Top Up Pre-paid Ticket"),
        (375, 312, 102, 20, "Scan Barcode / Enter"),
        (375, 366, 94, 20, "Search Gate Info"),
        (375, 418, 104, 20, "View Incoming Time"),
    ]
    for cx, cy, rx, ry, lbl in ucs:
        s.usecase(cx, cy, rx, ry, lbl)
        s.line(114, 250, cx - rx, cy)
    s.usecase(585, 418, 86, 22, "Line Alert Notify", fill="#fffbeb", stroke="#b45309")
    s.usecase(585, 312, 74, 22, "Verify Ticket", fill="#ecfdf5", stroke="#0f766e")
    s.line(477, 312, 511, 312, dash="6,4", m_end="arrow-open", stroke="#0f766e")
    s.text(494, 300, "«include»", size=9, fill="#0f766e", weight="bold")
    s.line(659, 312, 764, 312, stroke="#b45309")
    s.line(479, 418, 499, 418, dash="6,4", m_end="arrow-open", stroke="#b45309")
    s.save("hanoi_metro_usecase.svg")

    s = SVG(940, 390, "Hanoi Metro (2024II) — Component Diagram (Unverified Reference)")
    s.comp(340, 56, 150, 52, "Login")
    s.comp(690, 56, 160, 52, "Authentication")
    s.comp(40, 185, 195, 58, "Mobile UI /\nTicket-Post")
    s.comp(340, 150, 180, 48, "OneWayTicketService")
    s.comp(340, 218, 180, 48, "24hTicketService")
    s.comp(340, 286, 180, 52, "PrePaidTicketService")
    s.comp(690, 220, 180, 54, "InformationService")

    s.lollipop_h(340, 82, "login()", "left", 42, -11)
    s.line(140, 185, 291, 82, dash="5,4", m_end="arrow-open")
    s.lollipop_h(690, 82, "auth()", "left", 44, -11)
    s.line(490, 82, 639, 82, dash="5,4", m_end="arrow-open")
    s.lollipop_h(340, 174, "buyOneWay()", "left", 42, -11)
    s.lollipop_h(340, 242, "buy24h()", "left", 42, -11)
    s.lollipop_h(340, 312, "buy/verifyPrePaid()", "left", 42, 16)
    s.line(235, 200, 291, 174, dash="5,4", m_end="arrow-open")
    s.line(235, 214, 291, 242, dash="5,4", m_end="arrow-open")
    s.line(235, 228, 291, 312, dash="5,4", m_end="arrow-open")
    s.lollipop_h(690, 247, "fareByGate()", "left", 50, -12)
    s.line(520, 310, 634, 250, dash="5,4", m_end="arrow-open")
    s.save("hanoi_metro_component.svg")

    s = SVG(920, 420, "Hanoi Metro (2024II) — Class Diagram (Unverified Reference)")
    s.cls_box(40, 60, 165, "User", ["- userId", "- email"], ["+ signIn()", "+ buyTicket()"])
    s.cls_box(275, 56, 200, "Ticket", ["- ticketId", "- barcode"], ["+ verify(): bool"], stereotype="«abstract»", head_fill="#dcfce7", stroke="#0f766e")
    s.cls_box(570, 56, 175, "PrePaidTicket\nControl", ["- minFare"], ["+ charge(t, g)"])
    s.cls_box(768, 195, 130, "Line", ["- lineId"], ["+ getStatus()"])
    s.cls_box(570, 290, 175, "Gate", ["- code: A..F"], ["+ open()"])
    s.cls_box(360, 290, 160, "TicketPost", ["- postId"], ["+ scan(barcode)"])

    s.cls_box(40, 215, 145, "OneWayTicket", ["- used: bool"], ["+ verify()"])
    s.cls_box(205, 215, 140, "Ticket24h", ["- expireAt"], ["+ verify()"])
    s.cls_box(40, 315, 180, "PrePaidTicket", ["- balance: double"], ["+ verify()", "+ deduct(amt)"])

    s.line(205, 98, 275, 98, m_start="diamond-hollow")
    s.poly([(112, 215), (112, 188), (375, 188), (375, 148)], m_end="tri-hollow")
    s.poly([(275, 215), (275, 188), (375, 188)], stroke="#0f172a")
    s.poly([(130, 315), (130, 286), (195, 286), (195, 188)], stroke="#0f172a")
    s.line(475, 100, 570, 100, m_end="arrow-open")
    s.line(520, 322, 570, 322, m_end="arrow-open")
    s.line(440, 290, 620, 136, dash="5,4", m_end="arrow-open")
    s.poly([(745, 322), (833, 322), (833, 272)], m_end="diamond-hollow")
    s.save("hanoi_metro_class.svg")


# ============================================================
# 5. COMPANY PAYROLL SYSTEM 2024II (unverified_model — prompt only)
# ============================================================
def gen_payroll():
    s = SVG(900, 470, "Company Payroll System (2024II) — Use Case Diagram (Unverified Reference)")
    s.rect(195, 48, 495, 398, fill="#f8fafc", stroke="#0f172a", sw=1.8, rx=8)
    s.text(442, 68, "Company Payroll Application", size=12.5, weight="bold", fill="#334155")
    s.actor(86, 155, "HR\nDepartment")
    s.actor(86, 330, "Employee")
    s.actor(792, 165, "Time Clock", secondary=True, stereotype="«system»")
    s.actor(792, 280, "CRM Software", secondary=True, stereotype="«system»")
    s.actor(792, 390, "Bank / Mail", secondary=True, stereotype="«system»")

    ucs = [
        (442, 102, 118, 20, "Manage Employee (CRUD)"),
        (442, 154, 110, 20, "Search / View Employee"),
        (442, 210, 112, 20, "Record Time Card"),
        (442, 266, 112, 20, "Record Sales Receipt"),
        (442, 322, 118, 20, "Choose Payment Method"),
        (442, 382, 112, 20, "Run Daily Payroll"),
    ]
    for cx, cy, rx, ry, lbl in ucs:
        s.usecase(cx, cy, rx, ry, lbl)
    s.line(114, 148, 324, 102)
    s.line(114, 158, 332, 154)
    s.line(114, 328, 324, 322)
    s.line(554, 210, 764, 168, stroke="#b45309")
    s.line(554, 266, 764, 280, stroke="#b45309")
    s.line(554, 382, 764, 390, stroke="#b45309")
    s.save("payroll_usecase.svg")

    # Deployment Diagram
    s = SVG(880, 380, "Company Payroll (2024II) — Deployment Diagram (Unverified Reference)")
    s.node3d(38, 64, 180, 64, "HR Workstation", sub="«device»")
    s.node3d(38, 168, 180, 64, "Time Clock", sub="«device»")
    s.node3d(38, 272, 180, 64, "CRM Server", sub="«server»")

    s.node3d(340, 108, 260, 190, "Payroll App Server", sub="«server»")
    s.comp(378, 156, 184, 48, "Payroll Engine\n(Daily Scheduler)")
    s.comp(378, 228, 184, 48, "In-Memory\nData Warehouse")
    s.line(470, 204, 470, 228, m_end="arrow-open")

    s.node3d(680, 168, 170, 72, "Bank / Postal\nGateway", sub="«external»")

    s.poly([(218, 96), (290, 96), (290, 178), (340, 178)])
    s.line(218, 200, 340, 200)
    s.poly([(218, 304), (290, 304), (290, 222), (340, 222)])
    s.line(600, 204, 680, 204, dash="5,4", m_end="arrow-open")
    s.save("payroll_deployment.svg")

    # Class Diagram
    s = SVG(940, 420, "Company Payroll (2024II) — Class Diagram (Unverified Reference)")
    s.cls_box(360, 48, 200, "Employee", ["- empId, name", "- schedule: String"], ["+ calculatePay()"])
    s.cls_box(40, 150, 210, "PaymentClassification", [], ["+ calculatePay()"], stereotype="«abstract»", head_fill="#dcfce7", stroke="#0f766e")
    s.cls_box(360, 162, 200, "Payment", ["- payDate: Date", "- amount: double"], ["+ execute()"], stereotype="«abstract»", head_fill="#dcfce7", stroke="#0f766e")
    s.cls_box(680, 150, 220, "SaleRecipe / SalesReceipt", ["- date: Date", "- amount: double"], [])

    s.cls_box(20, 286, 128, "Hourly", ["- hourlyRate"], ["+ calcOvertime()"])
    s.cls_box(164, 286, 120, "Salaried", ["- monthlySalary"], [])
    s.cls_box(300, 286, 134, "Commissioned", ["- commRate"], [])
    s.cls_box(470, 286, 130, "DirectDeposit", ["- bank, acctNo"], ["+ execute()"])
    s.cls_box(620, 286, 120, "MailMethod", ["- address"], ["+ execute()"])
    s.cls_box(760, 286, 120, "HoldMethod", [], ["+ execute()"])

    s.poly([(360, 88), (145, 88), (145, 150)], m_start="diamond-solid")
    s.line(460, 138, 460, 162, m_start="diamond-solid")
    s.line(434, 330, 680, 186, dash="5,4", m_end="arrow-open")
    s.text(566, 232, "uses", size=9.8, fill="#475569")

    s.poly([(84, 286), (84, 260), (145, 260), (145, 228)], m_end="tri-hollow")
    s.poly([(224, 286), (224, 260), (145, 260)], stroke="#0f172a")
    s.poly([(367, 286), (367, 260), (145, 260)], stroke="#0f172a")

    s.poly([(535, 286), (535, 262), (460, 262), (460, 244)], m_end="tri-hollow")
    s.poly([(680, 286), (680, 262), (460, 262)], stroke="#0f172a")
    s.poly([(820, 286), (820, 262), (460, 262)], stroke="#0f172a")
    s.save("payroll_class.svg")


# ============================================================
# 6. AIMS MEDIA & BOOK STORE 20232 (unverified_model — prompt only)
# ============================================================
def gen_aims_20232():
    # Q1 Actor & UC Inheritance mini-diagram
    s = SVG(620, 320, "AIMS (20232) Q1 — Actor & Use Case Generalization")
    s.actor(120, 88, "X")
    s.actor(120, 230, "Y")
    s.line(120, 188, 120, 152, stroke="#0f172a", sw=1.6, m_end="tri-hollow")

    s.rect(240, 48, 200, 245, fill="#f8fafc", stroke="#0f172a", sw=1.6, rx=8)
    s.usecase(340, 108, 62, 28, "A")
    s.usecase(340, 232, 62, 28, "B")
    s.line(340, 204, 340, 136, stroke="#0f172a", sw=1.6, m_end="tri-hollow")
    s.line(146, 100, 278, 108)

    s.rect(470, 82, 130, 155, fill="#f0fdf4", stroke="#86efac", sw=1.3, rx=8)
    s.text(535, 110, "Answer:", size=11.5, weight="bold", fill="#15803d")
    s.text(535, 136, "Both X and Y", size=11.5, weight="bold", fill="#0f172a")
    s.text(535, 160, "Y inherits from X", size=10.2, fill="#334155")
    s.text(535, 178, "and B specializes A,", size=10.2, fill="#334155")
    s.text(535, 196, "so both actors can", size=10.2, fill="#334155")
    s.text(535, 214, "interact with B.", size=10.2, fill="#334155")
    s.save("aims_20232_q1_uc_inherit.svg")

    # Place Order Use Case Diagram
    s = SVG(900, 480, "AIMS Store (20232) — Place Order Use Case Diagram (Unverified Reference)")
    s.rect(190, 48, 505, 410, fill="#f8fafc", stroke="#0f172a", sw=1.8, rx=8)
    s.text(442, 68, "AIMS Media & Book Store", size=12.5, weight="bold", fill="#334155")
    s.actor(86, 190, "Customer")
    s.actor(86, 365, "Store Manager")
    s.actor(792, 230, "Payment\nGateway", secondary=True, stereotype="«system»")
    s.actor(792, 375, "ViettelPost", secondary=True, stereotype="«system»")

    s.usecase(340, 108, 76, 20, "Search Product")
    s.usecase(340, 162, 76, 20, "Manage Cart")
    s.usecase(340, 224, 78, 22, "Place Order")
    s.usecase(565, 168, 92, 20, "Delivery Info")
    s.usecase(565, 234, 88, 20, "Pay Order")
    s.usecase(515, 298, 68, 18, "Pay by Card", fill="#eff6ff")
    s.usecase(635, 298, 68, 18, "Pay by Cash", fill="#eff6ff")
    s.usecase(340, 355, 86, 22, "Confirm Order")
    s.usecase(565, 375, 84, 22, "Ship Order")

    s.line(114, 180, 264, 108)
    s.line(114, 186, 264, 162)
    s.line(114, 196, 262, 224)
    s.line(114, 365, 254, 355)

    s.line(412, 212, 480, 174, dash="6,4", m_end="arrow-open", stroke="#0f766e")
    s.text(448, 182, "«include»", size=9, fill="#0f766e", weight="bold")
    s.line(418, 226, 477, 232, dash="6,4", m_end="arrow-open", stroke="#0f766e")
    s.text(448, 244, "«include»", size=9, fill="#0f766e", weight="bold")
    s.line(515, 280, 550, 254, m_end="tri-hollow")
    s.line(635, 280, 582, 254, m_end="tri-hollow")
    s.line(426, 358, 481, 373, dash="6,4", m_end="arrow-open", stroke="#0f766e")
    s.line(653, 234, 764, 232, stroke="#b45309")
    s.line(649, 375, 764, 375, stroke="#b45309")
    s.save("aims_20232_usecase.svg")

    # AIMS Class Diagram
    s = SVG(940, 480, "AIMS Store (20232) — Class Diagram (Unverified Reference)")
    s.cls_box(30, 58, 150, "Aims", [], ["+ main(args: String[])"])
    s.cls_box(220, 58, 180, "Order", [], ["+ addItem(mc)"])
    s.cls_box(450, 48, 190, "Media", ["- title, category", "- cost: float"], ["+ getCost()", "+ getTitle()"], stereotype="«abstract»", head_fill="#dcfce7", stroke="#0f766e")
    s.cls_box(735, 58, 165, "Playable", [], ["+ play()"], stereotype="«interface»", head_fill="#fef3c7", stroke="#b45309")

    s.cls_box(300, 210, 175, "Book", ["- authors: List<String>"], ["+ getAuthors()"])
    s.cls_box(55, 215, 165, "Chapter", ["- title, pages"], [])
    s.cls_box(540, 210, 165, "Disc", ["- length: int"], [])

    s.cls_box(390, 350, 175, "DigitalVideoDisc", ["- director: String[]"], ["+ search(title)", "+ play()"])
    s.cls_box(615, 350, 165, "CompactDisc", ["- artist: String"], ["+ addTrack(t)", "+ play()"])
    s.cls_box(815, 355, 110, "Track", ["- title, len"], ["+ play()"])

    s.line(180, 92, 220, 92, m_end="arrow-open")
    s.line(400, 92, 450, 92, m_start="diamond-hollow")
    s.text(425, 84, "0..*", size=9.6, fill="#475569")

    s.poly([(387, 210), (387, 178), (545, 178), (545, 152)], m_end="tri-hollow")
    s.poly([(622, 210), (622, 178), (545, 178)], stroke="#0f172a")
    s.line(300, 250, 220, 250, m_start="diamond-solid")
    s.text(242, 240, "1..*", size=9.5, fill="#475569")

    s.poly([(477, 350), (477, 322), (622, 322), (622, 276)], m_end="tri-hollow")
    s.poly([(697, 350), (697, 322), (622, 322)], stroke="#0f172a")

    s.line(780, 392, 815, 392, m_start="diamond-hollow")
    s.text(797, 382, "0..10", size=9.2, fill="#475569")

    # Realization dashed lines to <<interface>> Playable
    s.poly([(772, 350), (772, 126)], dash="6,4", m_end="tri-hollow", stroke="#b45309")
    s.poly([(550, 350), (550, 336), (817, 336), (817, 126)], dash="6,4", m_end="tri-hollow", stroke="#b45309")
    s.save("aims_20232_class.svg")


def main():
    gen_smart_library()
    gen_vcb_banking()
    gen_news_20251()
    gen_hanoi_metro()
    gen_payroll()
    gen_aims_20232()
    svgs = sorted(OUT_DIR.glob("*.svg"))
    print(f"Generated {len(svgs)} standalone UML2 SVGs in {OUT_DIR}")


if __name__ == "__main__":
    main()
