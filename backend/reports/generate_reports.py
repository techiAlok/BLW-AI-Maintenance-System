import os
from pymongo import MongoClient
from dotenv import load_dotenv
from openpyxl import Workbook

from pdf_template import BLWReport

# ---------------------------------------------------
# Load Environment
# ---------------------------------------------------

load_dotenv()

client = MongoClient(os.getenv("MONGODB_URI"))

db = client["blw_maintenance"]

tickets = list(db.tickets.find())

# ---------------------------------------------------
# Output Folder
# ---------------------------------------------------

project_root = os.path.dirname(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)

output_dir = os.path.join(project_root, "output")

os.makedirs(output_dir, exist_ok=True)

# ===================================================
# EXCEL REPORT
# ===================================================

workbook = Workbook()

sheet = workbook.active
sheet.title = "Maintenance Report"

sheet.append([
    "Ticket ID",
    "Title",
    "Machine",
    "Department",
    "Priority",
    "Status",
])

for ticket in tickets:

    sheet.append([

        ticket.get("ticketId", ""),

        ticket.get("title", ""),

        ticket.get("machineName", ""),

        ticket.get("department", ""),

        ticket.get("priority", ""),

        ticket.get("status", "")

    ])

excel_path = os.path.join(
    output_dir,
    "blw_maintenance_report.xlsx"
)

workbook.save(excel_path)

# ===================================================
# PDF REPORT
# ===================================================

metrics = {

    "totalTickets": len(tickets),

    "openTickets": len(
        [t for t in tickets if t.get("status") == "Open"]
    ),

    "highPriority": len(
        [t for t in tickets if t.get("priority") == "High"]
    ),

    "resolvedTickets": len(
        [
            t
            for t in tickets
            if t.get("status") in ["Resolved", "Closed"]
        ]
    )

}

pdf_path = os.path.join(
    output_dir,
    "blw_maintenance_report.pdf"
)

report = BLWReport(pdf_path)

report.build(

    tickets=tickets,

    metrics=metrics

)

print()

print("=" * 60)

print("Professional Reports Generated Successfully")

print()

print("PDF  :", pdf_path)

print("Excel:", excel_path)

print("=" * 60)