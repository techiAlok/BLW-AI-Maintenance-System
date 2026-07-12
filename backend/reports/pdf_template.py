import os
from datetime import datetime
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.platypus import Paragraph
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.pdfbase.pdfmetrics import stringWidth

# ==========================================================
# 1. BRAND & PALETTE COLORS (SAP / Power BI Inspired)
# ==========================================================
BLW_NAVY = HexColor("#082B54")
BLW_BLUE = HexColor("#0B4F8C")
BLW_GOLD = HexColor("#FFC107")

WHITE = HexColor("#FFFFFF")
LIGHT_BG = HexColor("#F5F7FA")
SECTION_BG = HexColor("#F3F5F7")
CARD_BG = HexColor("#FAFBFC")

TEXT_PRIMARY = HexColor("#1B1F23")
TEXT_SECONDARY = HexColor("#5F6368")
TEXT_LIGHT = HexColor("#FFFFFF")

BORDER = HexColor("#DADCE0")
DIVIDER = HexColor("#E8EAED")

# KPI Card Styling Colors
TOTAL_BORDER = HexColor("#1565C0")
TOTAL_FILL = HexColor("#E3F2FD")
OPEN_BORDER = HexColor("#EF6C00")
OPEN_FILL = HexColor("#FFF3E0")
HIGH_BORDER = HexColor("#D32F2F")
HIGH_FILL = HexColor("#FFEBEE")
RESOLVED_BORDER = HexColor("#2E7D32")
RESOLVED_FILL = HexColor("#E8F5E9")

# Ticket State Styling Colors
HIGH_PRIORITY = HexColor("#D32F2F")
MEDIUM_PRIORITY = HexColor("#FB8C00")
LOW_PRIORITY = HexColor("#43A047")

STATUS_OPEN = HexColor("#EF6C00")
STATUS_PROGRESS = HexColor("#1976D2")
STATUS_RESOLVED = HexColor("#2E7D32")
STATUS_CLOSED = HexColor("#616161")

TABLE_HEADER = BLW_NAVY
TABLE_HEADER_TEXT = WHITE
TABLE_ROW_1 = WHITE
TABLE_ROW_2 = HexColor("#F8F9FA")
FOOTER_TEXT = HexColor("#757575")

# ==========================================================
# 2. TYPOGRAPHY STYLES
# ==========================================================
styles = getSampleStyleSheet()

TITLE = ParagraphStyle(
    "TITLE",
    parent=styles["Heading1"],
    fontName="Helvetica-Bold",
    fontSize=22,
    leading=26,
    textColor=TEXT_LIGHT,
    alignment=TA_LEFT,
)

SUBTITLE = ParagraphStyle(
    "SUBTITLE",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=11,
    leading=14,
    textColor=BLW_GOLD,
    alignment=TA_LEFT,
)

SECTION = ParagraphStyle(
    "SECTION",
    parent=styles["Heading2"],
    fontName="Helvetica-Bold",
    fontSize=14,
    leading=18,
    textColor=BLW_NAVY,
    spaceBefore=15,
    spaceAfter=12,
)

BODY = ParagraphStyle(
    "BODY",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=10,
    leading=14,
    textColor=TEXT_PRIMARY,
)

TABLE_HEADER_STYLE = ParagraphStyle(
    "TABLE_HEADER_STYLE",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=9,
    leading=12,
    alignment=TA_CENTER,
    textColor=TEXT_LIGHT,
)

TABLE_CELL = ParagraphStyle(
    "TABLE_CELL",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8,
    leading=10,
    textColor=TEXT_PRIMARY,
)

# ==========================================================
# 3. CORE MANAGEMENT CLASS (BLWReport)
# ==========================================================
PAGE_WIDTH = 595
PAGE_HEIGHT = 842

LEFT = 40
RIGHT = PAGE_WIDTH - 40
TOP = PAGE_HEIGHT - 40
BOTTOM = 40

class BLWReport:
    def __init__(self, filename):
        self.canvas = canvas.Canvas(filename)
        self.width = PAGE_WIDTH
        self.height = PAGE_HEIGHT
        self.y = TOP

    def line(self, y):
        self.canvas.setStrokeColor(DIVIDER)
        self.canvas.setLineWidth(.5)
        self.canvas.line(LEFT, y, RIGHT, y)

    def paragraph(self, text, style, x, y, w):
        p = Paragraph(text, style)
        _, h = p.wrap(w, 500)
        p.drawOn(self.canvas, x, y - h)
        return h

    def draw_header(self):
        c = self.canvas
        c.setFillColor(BLW_NAVY)
        c.rect(0, PAGE_HEIGHT - 105, PAGE_WIDTH, 105, stroke=0, fill=1)

        c.setFillColor(BLW_GOLD)
        c.rect(0, PAGE_HEIGHT - 110, PAGE_WIDTH, 5, stroke=0, fill=1)

        # Fallback vector branding placeholders if images are unresolvable
        logo = os.path.join(os.path.dirname(__file__), "assets", "blw_logo.png")
        if os.path.exists(logo):
            c.drawImage(logo, 35, PAGE_HEIGHT - 88, width=52, height=52, preserveAspectRatio=True, mask='auto')
        else:
            c.setFillColor(BLW_GOLD)
            c.roundRect(35, PAGE_HEIGHT - 88, 52, 52, 4, stroke=0, fill=1)
            c.setFillColor(BLW_NAVY)
            c.setFont("Helvetica-Bold", 14)
            c.drawCentredString(61, PAGE_HEIGHT - 66, "BLW")

        railway = os.path.join(os.path.dirname(__file__), "assets", "indian_railways_logo.png")
        if os.path.exists(railway):
            c.drawImage(railway, PAGE_WIDTH - 85, PAGE_HEIGHT - 88, width=50, height=50, preserveAspectRatio=True, mask='auto')
        else:
            c.setFillColor(BLW_BLUE)
            c.roundRect(PAGE_WIDTH - 85, PAGE_HEIGHT - 88, 50, 50, 4, stroke=0, fill=1)
            c.setFillColor(WHITE)
            c.setFont("Helvetica-Bold", 16)
            c.drawCentredString(PAGE_WIDTH - 60, PAGE_HEIGHT - 66, "IR")

        self.paragraph("BANARAS LOCOMOTIVE WORKS", TITLE, 105, PAGE_HEIGHT - 28, 360)
        self.paragraph("AI MAINTENANCE TICKET MANAGEMENT SYSTEM", SUBTITLE, 105, PAGE_HEIGHT - 56, 360)
        self.paragraph("<font color='white'><b>Plant Diagnostic Executive Report</b></font>", BODY, 105, PAGE_HEIGHT - 80, 320)

        self.y = PAGE_HEIGHT - 130

    def draw_report_information(self):
        c = self.canvas
        box_height = 85

        c.setFillColor(LIGHT_BG)
        c.roundRect(LEFT, self.y - box_height, RIGHT - LEFT, box_height, 6, stroke=0, fill=1)
        c.setStrokeColor(BORDER)
        c.roundRect(LEFT, self.y - box_height, RIGHT - LEFT, box_height, 6, stroke=1, fill=0)

        left_x = LEFT + 18
        right_x = 305
        row1 = self.y - 22
        row2 = self.y - 46
        row3 = self.y - 70

        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(TEXT_SECONDARY)
        c.drawString(left_x, row1, "Report Scope")
        c.drawString(left_x, row2, "Compiled On")
        c.drawString(left_x, row3, "Generated By")
        c.drawString(right_x, row1, "Facility")
        c.drawString(right_x, row2, "Security")
        c.drawString(right_x, row3, "Version")

        c.setFillColor(TEXT_PRIMARY)
        c.setFont("Helvetica", 10)
        c.drawString(left_x + 95, row1, "Plant Performance Ledger")
        c.drawString(left_x + 95, row2, datetime.now().strftime("%d %B %Y"))
        c.drawString(left_x + 95, row3, "BLW AI Platform")
        c.drawString(right_x + 75, row1, "BLW Varanasi")
        c.drawString(right_x + 75, row2, "Internal")
        c.drawString(right_x + 75, row3, "v1.0")

        self.y -= (box_height + 25)

    def section(self, title):
        self.paragraph(title, SECTION, LEFT, self.y, 400)
        self.y -= 22
        self.canvas.setStrokeColor(BLW_GOLD)
        self.canvas.setLineWidth(2)
        self.canvas.line(LEFT, self.y, LEFT + 210, self.y)
        self.y -= 15

    def metric_card(self, x, y, width, height, title, value, border, fill):
        c = self.canvas
        c.setFillColor(fill)
        c.roundRect(x, y, width, height, 8, stroke=0, fill=1)
        c.setStrokeColor(border)
        c.setLineWidth(1.5)
        c.roundRect(x, y, width, height, 8, stroke=1, fill=0)

        c.setFont("Helvetica-Bold", 22)
        c.setFillColor(border)
        number = str(value)
        num_width = stringWidth(number, "Helvetica-Bold", 22)
        c.drawString(x + (width - num_width) / 2, y + 40, number)

        c.setFont("Helvetica-Bold", 8)
        c.setFillColor(TEXT_SECONDARY)
        title_width = stringWidth(title, "Helvetica-Bold", 8)
        c.drawString(x + (width - title_width) / 2, y + 16, title)

    def draw_metric_dashboard(self, total, open_tickets, high_priority, resolved):
        self.section("Operational Performance Metrics")
        start_x = LEFT
        card_w = 117
        card_h = 70
        gap = 15
        y = self.y - card_h

        self.metric_card(start_x, y, card_w, card_h, "TOTAL TICKETS", total, TOTAL_BORDER, TOTAL_FILL)
        self.metric_card(start_x + card_w + gap, y, card_w, card_h, "OPEN STATUS", open_tickets, OPEN_BORDER, OPEN_FILL)
        self.metric_card(start_x + (card_w + gap) * 2, y, card_w, card_h, "HIGH PRIORITY", high_priority, HIGH_BORDER, HIGH_FILL)
        self.metric_card(start_x + (card_w + gap) * 3, y, card_w, card_h, "RESOLVED / CLOSED", resolved, RESOLVED_BORDER, RESOLVED_FILL)

        self.y = y - 25

    def draw_summary(self, text):
        self.section("Executive Summary")
        box_height = 80
        c = self.canvas

        c.setFillColor(CARD_BG)
        c.roundRect(LEFT, self.y - box_height, RIGHT - LEFT, box_height, 6, stroke=0, fill=1)
        c.setStrokeColor(BORDER)
        c.roundRect(LEFT, self.y - box_height, RIGHT - LEFT, box_height, 6, stroke=1, fill=0)

        self.paragraph(text, BODY, LEFT + 15, self.y - 10, RIGHT - LEFT - 30)
        self.y -= (box_height + 25)

    def status_color(self, status):
        status = str(status).lower()
        if "open" in status: return STATUS_OPEN
        if "progress" in status or "wip" in status: return STATUS_PROGRESS
        if "resolved" in status: return STATUS_RESOLVED
        return STATUS_CLOSED

    def priority_color(self, priority):
        priority = str(priority).lower()
        if "high" in priority or "critical" in priority: return HIGH_PRIORITY
        if "medium" in priority: return MEDIUM_PRIORITY
        return LOW_PRIORITY

    def draw_table_header(self):
        c = self.canvas
        x = LEFT
        y = self.y

        columns = [
            ("Ticket ID", 75),
            ("Machine", 110),
            ("Department", 135),
            ("Priority", 70),
            ("Status", 70),
            ("Category", 95)
        ]

        # FIX: Changed from TABLE_HEADER_STYLE (ParagraphStyle) to TABLE_HEADER (HexColor)
        c.setFillColor(TABLE_HEADER)
        c.roundRect(x, y - 24, RIGHT - LEFT, 24, 4, stroke=0, fill=1)

        current = x
        c.setFont("Helvetica-Bold", 9)
        c.setFillColor(TABLE_HEADER_TEXT)

        for title, width in columns:
            c.drawCentredString(current + width / 2, y - 16, title)
            current += width

        self.y -= 24

    def draw_ticket_row(self, ticket, index):
        c = self.canvas
        row_height = 28
        x = LEFT
        y = self.y

        bg = TABLE_ROW_1 if index % 2 == 0 else TABLE_ROW_2
        c.setFillColor(bg)
        c.rect(x, y - row_height, RIGHT - LEFT, row_height, stroke=0, fill=1)

        c.setStrokeColor(BORDER)
        c.setLineWidth(.3)
        c.line(LEFT, y - row_height, RIGHT, y - row_height)

        values = [
            str(ticket.get("ticketId", ticket.get("id", "-"))),
            str(ticket.get("machineName", ticket.get("title", ticket.get("description", "-"))))[:20],
            str(ticket.get("department", "-"))[:22],
            str(ticket.get("priority", "-")),
            str(ticket.get("status", "-")),
            str(ticket.get("category", "General"))
        ]

        widths = [75, 110, 135, 70, 70, 95]
        current = LEFT

        for i, value in enumerate(values):
            width = widths[i]
            if i == 3:
                c.setFillColor(self.priority_color(value))
                c.setFont("Helvetica-Bold", 8)
            elif i == 4:
                c.setFillColor(self.status_color(value))
                c.setFont("Helvetica-Bold", 8)
            else:
                c.setFillColor(TEXT_PRIMARY)
                c.setFont("Helvetica", 8)

            c.drawCentredString(current + width / 2, y - 18, value)
            current += width

        self.y -= row_height

    def check_page(self):
        if self.y < 90:
            self.draw_footer()
            self.canvas.showPage()
            self.y = TOP
            self.draw_header()
            self.draw_table_header()

    def draw_ticket_table(self, tickets):
        self.section("Critical Equipment Exception Manifest")
        self.draw_table_header()

        if len(tickets) == 0:
            self.canvas.setFont("Helvetica", 10)
            self.canvas.drawString(LEFT, self.y - 20, "No maintenance tickets available.")
            self.y -= 40
            return

        for index, ticket in enumerate(tickets):
            self.check_page()
            self.draw_ticket_row(ticket, index)
        self.y -= 20

    def draw_footer(self):
        c = self.canvas
        c.setStrokeColor(DIVIDER)
        c.setLineWidth(.5)
        c.line(LEFT, 45, RIGHT, 45)

        c.setFont("Helvetica-Oblique", 8)
        c.setFillColor(FOOTER_TEXT)
        c.drawString(LEFT, 30, "Generated Automatically by BLW AI Maintenance Ticket Management System")

        page = c.getPageNumber()
        c.drawRightString(RIGHT, 30, f"Page {page}")

    def save(self):
        self.draw_footer()
        self.canvas.save()

    def build(self, tickets, metrics, generated_by="BLW AI Platform"):
        self.draw_header()
        self.draw_report_information()

        # Handle both standard and camelCase mappings passed from backend script variations safely
        total = metrics.get("total", metrics.get("totalTickets", len(tickets)))
        open_tkts = metrics.get("open", metrics.get("openTickets", 0))
        high_prio = metrics.get("highPriority", 0)
        resolved = metrics.get("resolved", metrics.get("resolvedTickets", 0)) + metrics.get("closed", 0)

        self.draw_metric_dashboard(total, open_tkts, high_prio, resolved)

        summary = f"""This executive report summarizes maintenance activities across
        Banaras Locomotive Works. A total of <b>{total}</b> maintenance tickets are currently
        registered in the centralized maintenance platform. High-priority issues requiring immediate 
        engineering intervention: <b>{high_prio}</b>. Open maintenance requests awaiting action: 
        <b>{open_tkts}</b>.<br/><br/>Report generated automatically by the BLW AI Maintenance Ticket Management System."""

        self.draw_summary(summary)
        self.draw_ticket_table(tickets)
        self.save()