"""
===========================================================
BLW AI Maintenance Ticket Management System
Professional PDF Report Styles
===========================================================
"""

from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT

from colors import *

styles = getSampleStyleSheet()

# ==========================================================
# MAIN TITLE
# ==========================================================

TITLE = ParagraphStyle(
    "TITLE",
    parent=styles["Heading1"],
    fontName="Helvetica-Bold",
    fontSize=24,
    leading=28,
    textColor=TEXT_LIGHT,
    alignment=TA_LEFT,
    spaceAfter=0,
)

# ==========================================================
# SUBTITLE
# ==========================================================

SUBTITLE = ParagraphStyle(
    "SUBTITLE",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=11,
    leading=14,
    textColor=BLW_GOLD,
    alignment=TA_LEFT,
)

# ==========================================================
# SECTION HEADING
# ==========================================================

SECTION = ParagraphStyle(
    "SECTION",
    parent=styles["Heading2"],
    fontName="Helvetica-Bold",
    fontSize=16,
    leading=20,
    textColor=BLW_NAVY,
    spaceBefore=15,
    spaceAfter=12,
)

# ==========================================================
# LABEL
# ==========================================================

LABEL = ParagraphStyle(
    "LABEL",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=9,
    leading=11,
    textColor=TEXT_SECONDARY,
)

# ==========================================================
# VALUE
# ==========================================================

VALUE = ParagraphStyle(
    "VALUE",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=10,
    leading=13,
    textColor=TEXT_PRIMARY,
)

# ==========================================================
# NORMAL TEXT
# ==========================================================

BODY = ParagraphStyle(
    "BODY",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=10,
    leading=14,
    textColor=TEXT_PRIMARY,
)

# ==========================================================
# KPI NUMBER
# ==========================================================

KPI_NUMBER = ParagraphStyle(
    "KPI_NUMBER",
    parent=styles["Heading1"],
    fontName="Helvetica-Bold",
    fontSize=22,
    leading=24,
    alignment=TA_CENTER,
    textColor=BLW_NAVY,
)

# ==========================================================
# KPI LABEL
# ==========================================================

KPI_LABEL = ParagraphStyle(
    "KPI_LABEL",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=8,
    leading=10,
    alignment=TA_CENTER,
    textColor=TEXT_SECONDARY,
)

# ==========================================================
# TABLE HEADER
# ==========================================================

TABLE_HEADER_STYLE = ParagraphStyle(
    "TABLE_HEADER",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=9,
    leading=12,
    alignment=TA_CENTER,
    textColor=TEXT_LIGHT,
)

# ==========================================================
# TABLE CELL
# ==========================================================

TABLE_CELL = ParagraphStyle(
    "TABLE_CELL",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8,
    leading=10,
    textColor=TEXT_PRIMARY,
)

# ==========================================================
# TABLE CELL CENTER
# ==========================================================

TABLE_CENTER = ParagraphStyle(
    "TABLE_CENTER",
    parent=TABLE_CELL,
    alignment=TA_CENTER,
)

# ==========================================================
# TABLE CELL BOLD
# ==========================================================

TABLE_BOLD = ParagraphStyle(
    "TABLE_BOLD",
    parent=TABLE_CELL,
    fontName="Helvetica-Bold",
)

# ==========================================================
# STATUS
# ==========================================================

STATUS = ParagraphStyle(
    "STATUS",
    parent=TABLE_CENTER,
    fontName="Helvetica-Bold",
    fontSize=8,
)

# ==========================================================
# FOOTER
# ==========================================================

FOOTER = ParagraphStyle(
    "FOOTER",
    parent=styles["Normal"],
    fontName="Helvetica-Oblique",
    fontSize=8,
    alignment=TA_CENTER,
    textColor=FOOTER_TEXT,
)

# ==========================================================
# PAGE NUMBER
# ==========================================================

PAGE_NUMBER = ParagraphStyle(
    "PAGE_NUMBER",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8,
    alignment=TA_RIGHT,
    textColor=TEXT_SECONDARY,
)

# ==========================================================
# SMALL TEXT
# ==========================================================

SMALL = ParagraphStyle(
    "SMALL",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8,
    leading=10,
    textColor=TEXT_SECONDARY,
)

# ==========================================================
# EXECUTIVE INFO
# ==========================================================

INFO_TITLE = ParagraphStyle(
    "INFO_TITLE",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=10,
    textColor=BLW_NAVY,
)

INFO_VALUE = ParagraphStyle(
    "INFO_VALUE",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=10,
    textColor=TEXT_PRIMARY,
)