"""
===========================================================
BLW AI Maintenance Ticket Management System
Professional Executive Report Theme
Author : Alok Singh
===========================================================
"""

from reportlab.lib.colors import HexColor

# ==========================================================
# BRAND COLORS
# ==========================================================

BLW_NAVY = HexColor("#082B54")
BLW_BLUE = HexColor("#0B4F8C")
BLW_GOLD = HexColor("#FFC107")

# ==========================================================
# BACKGROUND COLORS
# ==========================================================

WHITE = HexColor("#FFFFFF")
LIGHT_BG = HexColor("#F5F7FA")
SECTION_BG = HexColor("#F3F5F7")
CARD_BG = HexColor("#FAFBFC")

# ==========================================================
# TEXT COLORS
# ==========================================================

TEXT_PRIMARY = HexColor("#1B1F23")
TEXT_SECONDARY = HexColor("#5F6368")
TEXT_LIGHT = HexColor("#FFFFFF")

# ==========================================================
# BORDER COLORS
# ==========================================================

BORDER = HexColor("#DADCE0")
DIVIDER = HexColor("#E8EAED")

# ==========================================================
# KPI CARD COLORS
# ==========================================================

TOTAL_BORDER = HexColor("#1565C0")
TOTAL_FILL = HexColor("#E3F2FD")

OPEN_BORDER = HexColor("#EF6C00")
OPEN_FILL = HexColor("#FFF3E0")

HIGH_BORDER = HexColor("#D32F2F")
HIGH_FILL = HexColor("#FFEBEE")

RESOLVED_BORDER = HexColor("#2E7D32")
RESOLVED_FILL = HexColor("#E8F5E9")

# ==========================================================
# PRIORITY COLORS
# ==========================================================

HIGH_PRIORITY = HexColor("#D32F2F")
MEDIUM_PRIORITY = HexColor("#FB8C00")
LOW_PRIORITY = HexColor("#43A047")

# ==========================================================
# STATUS COLORS
# ==========================================================

STATUS_OPEN = HexColor("#EF6C00")
STATUS_PROGRESS = HexColor("#1976D2")
STATUS_RESOLVED = HexColor("#2E7D32")
STATUS_CLOSED = HexColor("#616161")

# ==========================================================
# TABLE COLORS
# ==========================================================

TABLE_HEADER = BLW_NAVY
TABLE_HEADER_TEXT = WHITE

TABLE_ROW_1 = WHITE
TABLE_ROW_2 = HexColor("#F8F9FA")

# ==========================================================
# CHART COLORS
# ==========================================================

CHART_BLUE = HexColor("#1565C0")
CHART_GREEN = HexColor("#2E7D32")
CHART_RED = HexColor("#D32F2F")
CHART_ORANGE = HexColor("#FB8C00")
CHART_PURPLE = HexColor("#6A1B9A")

# ==========================================================
# SHADOW / PANEL
# ==========================================================

SHADOW = HexColor("#E0E0E0")

# ==========================================================
# FOOTER
# ==========================================================

FOOTER_TEXT = HexColor("#757575")

# ==========================================================
# PAGE
# ==========================================================

PAGE_MARGIN = 40
PAGE_TOP = 800
PAGE_BOTTOM = 40

# ==========================================================
# REPORT DIMENSIONS
# ==========================================================

HEADER_HEIGHT = 90
INFO_HEIGHT = 65
CARD_HEIGHT = 60
SECTION_GAP = 22
TABLE_ROW_HEIGHT = 28