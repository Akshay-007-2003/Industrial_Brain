import os
import json
import csv
import shutil
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = r"e:\Hackathon\industrial-brain\test-materials"
PUBLIC_DIR = r"e:\Hackathon\industrial-brain\public\test-materials"

subdirs = [
    "engineering_drawings",
    "ocr_test_samples",
    "photo_ids_and_certificates",
    "manuals_and_reports",
    "datasets"
]

for d in subdirs:
    os.makedirs(os.path.join(BASE_DIR, d), exist_ok=True)
    os.makedirs(os.path.join(PUBLIC_DIR, d), exist_ok=True)

# Helper function to create valid PDF file from structured text lines
def create_simple_pdf(filepath, title, subtitle, sections):
    lines = []
    lines.append(f"BT /F1 15 Tf 50 740 Td ({title}) Tj ET")
    lines.append(f"BT /F1 10 Tf 50 720 Td ({subtitle}) Tj ET")
    lines.append("BT /F1 9 Tf 50 710 Td (--------------------------------------------------------------------------------) Tj ET")
    
    y = 690
    for sec_title, content in sections:
        if y < 80:
            break
        lines.append(f"BT /F1 11 Tf 50 {y} Td ({sec_title}) Tj ET")
        y -= 18
        for line in content.split('\n'):
            line = line.replace('(', '\\(').replace(')', '\\)')
            if len(line) > 85:
                line = line[:85]
            lines.append(f"BT /F1 9 Tf 60 {y} Td ({line}) Tj ET")
            y -= 13
            if y < 80:
                break
        y -= 6

    stream_content = "\n".join(lines)
    # Sanitize non-latin1 characters
    stream_content = stream_content.replace('—', '-').replace('–', '-').replace('…', '...').replace('“', '"').replace('”', '"').replace('’', "'")
    stream_len = len(stream_content.encode('latin-1', errors='replace'))

    pdf_body = f"""%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length {stream_len} >>
stream
{stream_content}
endstream
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000244 00000 n 
0000000312 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
{312 + stream_len + 40}
%%EOF"""

    with open(filepath, 'wb') as f:
        f.write(pdf_body.encode('latin-1', errors='replace'))

# ==============================================================================
# 1. ENGINEERING DRAWINGS (P&ID SVGs & PNGs)
# ==============================================================================
pid_cooling_tower_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" style="background:#0f172a; font-family:monospace;">
  <rect width="1000" height="700" fill="#0f172a"/>
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1000" height="700" fill="url(#grid)"/>
  <rect x="650" y="560" width="320" height="110" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <text x="660" y="585" fill="#f8fafc" font-size="16" font-weight="bold">INDUSTRIAL BRAIN — P&amp;ID DRAWING</text>
  <text x="660" y="610" fill="#94a3b8" font-size="12">SYSTEM: COOLING TOWER LOOP C</text>
  <text x="660" y="630" fill="#38bdf8" font-size="12">DWG NO: DWG-PID-2025-003C | REV: 4</text>
  <text x="660" y="650" fill="#cbd5e1" font-size="11">PLANT LOCATION: UNIT 1 | SCALE: N.T.S.</text>
  <rect x="100" y="100" width="160" height="250" fill="#1e293b" stroke="#38bdf8" stroke-width="3" rx="8"/>
  <text x="125" y="140" fill="#38bdf8" font-size="16" font-weight="bold">COOLING TOWER</text>
  <text x="150" y="165" fill="#f8fafc" font-size="14">CT-101</text>
  <circle cx="180" cy="80" r="25" fill="#334155" stroke="#38bdf8" stroke-width="2"/>
  <path d="M 180 55 L 180 105 M 155 80 L 205 80" stroke="#0ea5e9" stroke-width="3"/>
  <path d="M 260 300 L 400 300 L 400 380" fill="none" stroke="#0284c7" stroke-width="4"/>
  <text x="280" y="290" fill="#38bdf8" font-size="12">8"-CW-SUCTION-001</text>
  <circle cx="400" cy="420" r="40" fill="#1e293b" stroke="#ef4444" stroke-width="4"/>
  <path d="M 360 420 L 440 420 M 400 380 L 440 450 L 360 450 Z" fill="#ef4444" opacity="0.3"/>
  <text x="365" y="425" fill="#ffffff" font-size="14" font-weight="bold">P-2041</text>
  <text x="330" y="480" fill="#f87171" font-size="12">MAIN PUMP P-2041</text>
  <rect x="470" y="390" width="60" height="60" fill="#334155" stroke="#f59e0b" stroke-width="2" rx="4"/>
  <text x="478" y="425" fill="#fef08a" font-size="12" font-weight="bold">MV-4421</text>
  <path d="M 440 420 L 470 420" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4,4"/>
  <path d="M 400 460 L 400 550 L 680 550 L 680 350" fill="none" stroke="#0284c7" stroke-width="4"/>
  <text x="430" y="540" fill="#38bdf8" font-size="12">6"-CW-DISCHARGE-002</text>
  <polygon points="480,540 500,550 480,560" fill="#eab308"/>
  <polygon points="520,540 500,550 520,560" fill="#eab308"/>
  <circle cx="500" cy="530" r="10" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
  <text x="475" y="580" fill="#fde047" font-size="11">VG-2201 (ISOLATION)</text>
  <rect x="620" y="180" width="120" height="170" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="40"/>
  <text x="645" y="250" fill="#10b981" font-size="16" font-weight="bold">HX-305</text>
  <text x="635" y="270" fill="#f8fafc" font-size="11">HEAT EXCHANGER</text>
</svg>"""

with open(os.path.join(BASE_DIR, "engineering_drawings", "PID_Cooling_Tower_Loop_C.svg"), "w", encoding='utf-8') as f:
    f.write(pid_cooling_tower_svg)

pid_boiler_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" style="background:#0f172a; font-family:monospace;">
  <rect width="1000" height="700" fill="#0f172a"/>
  <rect x="650" y="560" width="320" height="110" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
  <text x="660" y="585" fill="#f8fafc" font-size="16" font-weight="bold">BOILER SAFETY LOOP P&amp;ID</text>
  <text x="660" y="610" fill="#f87171" font-size="12">ASSET: BOILER B-112</text>
  <text x="660" y="630" fill="#ef4444" font-size="12">DWG NO: DWG-PID-2025-B112 | REV: 2</text>
  <rect x="150" y="150" width="220" height="380" fill="#1e293b" stroke="#ef4444" stroke-width="4" rx="50"/>
  <text x="210" y="330" fill="#ef4444" font-size="20" font-weight="bold">BOILER B-112</text>
</svg>"""

with open(os.path.join(BASE_DIR, "engineering_drawings", "PID_Boiler_B112_Safety_Loop.svg"), "w", encoding='utf-8') as f:
    f.write(pid_boiler_svg)

img_pid = Image.new('RGB', (800, 500), color='#0f172a')
d_pid = ImageDraw.Draw(img_pid)
d_pid.rectangle([20, 20, 780, 480], outline='#38bdf8', width=2)
d_pid.text((40, 40), "P&ID SCHEMATIC: PUMP P-2041 & COOLING TOWER LOOP C", fill='#38bdf8')
d_pid.rectangle([100, 120, 260, 350], outline='#38bdf8', width=3)
d_pid.text((120, 220), "COOLING TOWER CT-101", fill='#ffffff')
d_pid.ellipse([400, 200, 480, 280], outline='#ef4444', width=4)
d_pid.text((415, 235), "P-2041", fill='#ef4444')
d_pid.line([260, 240, 400, 240], fill='#0284c7', width=4)
d_pid.text((280, 220), "8-INCH CW SUCTION", fill='#38bdf8')
img_pid.save(os.path.join(BASE_DIR, "engineering_drawings", "PID_Cooling_Tower_Loop_C.png"))
img_pid.save(os.path.join(BASE_DIR, "engineering_drawings", "PID_Boiler_B112_Safety_Loop.png"))


# ==============================================================================
# 2. OCR TEST SAMPLE IMAGES (PNG)
# ==============================================================================
img_ocr_proc = Image.new('RGB', (800, 1000), color='#fafafa')
d_proc = ImageDraw.Draw(img_ocr_proc)
d_proc.rectangle([30, 30, 770, 970], outline='#333333', width=2)
d_proc.rectangle([40, 40, 760, 120], outline='#0055a5', fill='#e6f0fa', width=2)
d_proc.text((60, 50), "STANDARD OPERATING PROCEDURE: VALVE ISOLATION", fill='#003366')
d_proc.text((60, 75), "DOC ID: SOP-VALVE-2025-B  |  PLANT: UNIT 2  |  REV: 3.1", fill='#555555')
d_proc.text((60, 95), "APPLICABLE ASSET: VALVE VG-2201 / AREA B HIGH PRESSURE LOOP", fill='#555555')
d_proc.text((60, 150), "1. PURPOSE & SCOPE:", fill='#003366')
d_proc.text((80, 175), "This procedure outlines safety protocols for line depressurization and gate valve", fill='#222222')
d_proc.text((80, 195), "isolation prior to maintenance work on Cooling Loop C and Pump P-2041.", fill='#222222')
d_proc.text((60, 230), "2. MANDATORY SAFETY STEPS (OCR VERIFICATION TABLE):", fill='#003366')
d_proc.rectangle([60, 260, 740, 460], outline='#333333', width=1)
d_proc.line([60, 290, 740, 290], fill='#333333', width=2)
d_proc.line([120, 260, 120, 460], fill='#333333', width=1)
d_proc.line([400, 260, 400, 460], fill='#333333', width=1)
d_proc.line([600, 260, 600, 460], fill='#333333', width=1)
d_proc.text((70, 270), "STEP", fill='#003366')
d_proc.text((140, 270), "ACTION DESCRIPTION", fill='#003366')
d_proc.text((420, 270), "RESPONSIBLE", fill='#003366')
d_proc.text((610, 270), "VERIFICATION", fill='#003366')
steps_data = [
    ("1.1", "Verify PTW permitWO-2025-0084 is active", "R. Sharma", "APPROVED"),
    ("1.2", "Rotate handwheel VG-2201 clockwise to stop", "M. Patel", "CHECKED"),
    ("1.3", "Apply LOTO Lock ID: LOTO-9921", "S. Kumar", "LOCKED"),
    ("1.4", "Drain residual fluid via drain valve DV-04", "A. Singh", "VERIFIED"),
    ("1.5", "Confirm zero pressure reading on PT-112 gauge", "R. Sharma", "PASSED")
]
y_t = 305
for st, desc, resp, ver in steps_data:
    d_proc.text((70, y_t), st, fill='#222222')
    d_proc.text((140, y_t), desc, fill='#222222')
    d_proc.text((420, y_t), resp, fill='#222222')
    d_proc.text((610, y_t), ver, fill='#008000')
    y_t += 30
d_proc.rectangle([60, 500, 740, 580], outline='#cc0000', fill='#fff0f0', width=2)
d_proc.text((80, 515), "WARNING / HAZARD NOTE:", fill='#cc0000')
d_proc.text((80, 540), "CRITICAL: Never loosen flange bolts before zero pressure status is verified.", fill='#990000')
d_proc.text((80, 560), "Failure to isolate valve VG-2201 may result in high temperature slurry discharge.", fill='#990000')
d_proc.rectangle([500, 650, 720, 750], outline='#008000', width=4)
d_proc.text((520, 680), "CONFIDENTIAL", fill='#008000')
d_proc.text((520, 700), "OCR TEST STAMP", fill='#008000')
d_proc.text((520, 720), "VERIFIED 2025", fill='#008000')
img_ocr_proc.save(os.path.join(BASE_DIR, "ocr_test_samples", "OCR_Test_Valve_Isolation_Procedure.png"))

img_nameplate = Image.new('RGB', (700, 450), color='#2b2d30')
d_np = ImageDraw.Draw(img_nameplate)
d_np.rectangle([10, 10, 690, 440], outline='#888888', fill='#c0c0c0', width=6)
d_np.rectangle([25, 25, 675, 425], outline='#444444', fill='#dcdcdc', width=3)
for cx, cy in [(40, 40), (660, 40), (40, 410), (660, 410)]:
    d_np.ellipse([cx-10, cy-10, cx+10, cy+10], fill='#777777', outline='#333333')
d_np.text((120, 45), "KIRLOSKAR BROTHERS INDUSTRIAL PUMPS", fill='#000000')
d_np.text((170, 70), "HEAVY INDUSTRIAL PROCESS PUMP", fill='#111111')
d_np.line([40, 100, 660, 100], fill='#000000', width=2)
d_np.text((50, 120), "EQUIPMENT MODEL : CENTRIFUGAL PUMP P-2041", fill='#000000')
d_np.text((50, 150), "SERIAL NUMBER   : KBL-2021-8841-B", fill='#000000')
d_np.text((50, 180), "MANUFACTURING YR: 2021 | RATING: HEAVY DUTY", fill='#000000')
d_np.text((50, 210), "FLOW RATE (Q)   : 450 M3/HR", fill='#000000')
d_np.text((50, 240), "HEAD (H)        : 65 METERS", fill='#000000')
d_np.text((50, 270), "MOTOR SPEED     : 1480 RPM  |  POWER: 75 KW", fill='#000000')
d_np.text((50, 300), "BEARING TYPE    : SKF 6314 C3", fill='#000000')
d_np.text((50, 330), "PESO CERT NO    : PESO/AP/CERT/2024/9912", fill='#000000')
d_np.rectangle([520, 130, 650, 260], fill='#000000')
d_np.rectangle([540, 150, 630, 240], fill='#ffffff')
d_np.rectangle([560, 170, 610, 220], fill='#000000')
d_np.text((535, 270), "SCAN ASSET QR", fill='#000000')
img_nameplate.save(os.path.join(BASE_DIR, "ocr_test_samples", "OCR_Test_Equipment_Nameplate_P2041.png"))

img_field_log = Image.new('RGB', (700, 600), color='#fffef0')
d_fl = ImageDraw.Draw(img_field_log)
d_fl.rectangle([20, 20, 680, 580], outline='#8b5a2b', width=2)
d_fl.text((40, 40), "DAILY FIELD INSPECTION LOG — SHIFT B", fill='#4a2c11')
d_fl.text((40, 70), "DATE: 2025-01-14 | INSPECTOR: R. SHARMA", fill='#4a2c11')
d_fl.line([40, 95, 660, 95], fill='#8b5a2b', width=1)
d_fl.text((40, 120), "ASSET ID: PUMP P-2041", fill='#000080')
d_fl.text((60, 150), "[X] Visual check leak: Mechanical seal area slight oil weep detected", fill='#000080')
d_fl.text((60, 180), "[ ] Noise anomaly: Normal baseline operational sound", fill='#000080')
d_fl.text((60, 210), "[X] Temp reading: Bearing house 68 deg C (Normal limit 75 deg C)", fill='#000080')
d_fl.text((40, 260), "ASSET ID: COMPRESSOR C-1102", fill='#800000')
d_fl.text((60, 290), "[X] High vibration felt at DE bearing housing - Urgent check needed", fill='#800000')
d_fl.text((60, 320), "[X] Raised WO-2025-0088 for vibration spectrum analysis", fill='#800000')
d_fl.text((40, 380), "ASSET ID: BOILER B-112", fill='#006000')
d_fl.text((60, 410), "[X] Safety valve PSV-112A annual tag verified", fill='#006000')
d_fl.text((60, 440), "[!] Note: Statutory pressure vessel recertification due in 8 days!", fill='#b00000')
img_field_log.save(os.path.join(BASE_DIR, "ocr_test_samples", "OCR_Test_Handwritten_Inspection_Log.png"))


# ==============================================================================
# 3. PHOTO IDS & CERTIFICATES (PNG & SVG)
# ==============================================================================
badge_r_sharma_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" style="background:#0f172a; font-family:sans-serif;">
  <rect width="400" height="600" fill="#0f172a" rx="16"/>
  <rect x="15" y="15" width="370" height="570" fill="#1e293b" stroke="#38bdf8" stroke-width="3" rx="12"/>
  <rect x="15" y="15" width="370" height="80" fill="#0284c7" rx="12"/>
  <text x="200" y="50" fill="#ffffff" font-size="20" font-weight="bold" text-anchor="middle">INDUSTRIAL BRAIN</text>
  <text x="200" y="75" fill="#e0f2fe" font-size="12" text-anchor="middle">PLANT AUTHORIZED INSPECTOR BADGE</text>
  <rect x="130" y="120" width="140" height="160" fill="#334155" stroke="#38bdf8" stroke-width="2" rx="8"/>
  <circle cx="200" cy="170" r="35" fill="#0284c7"/>
  <path d="M 150 260 C 150 220, 250 220, 250 260 Z" fill="#0284c7"/>
  <text x="200" y="315" fill="#f8fafc" font-size="22" font-weight="bold" text-anchor="middle">RAJESH SHARMA</text>
  <text x="200" y="340" fill="#38bdf8" font-size="14" font-weight="bold" text-anchor="middle">SR. MAINTENANCE INSPECTOR</text>
  <rect x="40" y="365" width="320" height="120" fill="#0f172a" stroke="#334155" rx="6"/>
  <text x="55" y="390" fill="#94a3b8" font-size="12">EMPLOYEE ID: <tspan fill="#f8fafc">EMP-8842</tspan></text>
  <text x="55" y="415" fill="#94a3b8" font-size="12">PLANT UNIT: <tspan fill="#f8fafc">UNIT 3 (BOILERS &amp; PUMPS)</tspan></text>
  <text x="55" y="440" fill="#94a3b8" font-size="12">CERTIFICATION: <tspan fill="#10b981">PESO LEVEL 2 INSPECTOR</tspan></text>
  <text x="55" y="465" fill="#94a3b8" font-size="12">VALID UNTIL: <tspan fill="#f8fafc">31-DEC-2027</tspan></text>
</svg>"""

with open(os.path.join(BASE_DIR, "photo_ids_and_certificates", "PhotoID_Inspector_R_Sharma.svg"), "w", encoding='utf-8') as f:
    f.write(badge_r_sharma_svg)

img_badge_r = Image.new('RGB', (400, 600), color='#1e293b')
d_br = ImageDraw.Draw(img_badge_r)
d_br.rectangle([10, 10, 390, 590], outline='#38bdf8', width=3)
d_br.rectangle([10, 10, 390, 90], fill='#0284c7')
d_br.text((90, 30), "INDUSTRIAL BRAIN", fill='#ffffff')
d_br.text((60, 55), "PLANT AUTHORIZED INSPECTOR BADGE", fill='#e0f2fe')
d_br.rectangle([130, 110, 270, 270], outline='#38bdf8', fill='#334155', width=2)
d_br.ellipse([170, 140, 230, 200], fill='#0284c7')
d_br.text((120, 290), "RAJESH SHARMA", fill='#ffffff')
d_br.text((80, 320), "SR. MAINTENANCE INSPECTOR", fill='#38bdf8')
d_br.text((40, 360), "EMPLOYEE ID: EMP-8842", fill='#cbd5e1')
d_br.text((40, 390), "PLANT UNIT: UNIT 3 (BOILERS & PUMPS)", fill='#cbd5e1')
d_br.text((40, 420), "CERTIFICATION: PESO LEVEL 2 AUDITOR", fill='#10b981')
d_br.text((40, 450), "VALID UNTIL: 31-DEC-2027", fill='#cbd5e1')
img_badge_r.save(os.path.join(BASE_DIR, "photo_ids_and_certificates", "PhotoID_Inspector_R_Sharma.png"))

badge_m_patel_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" style="background:#0f172a; font-family:sans-serif;">
  <rect width="400" height="600" fill="#0f172a" rx="16"/>
  <rect x="15" y="15" width="370" height="570" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
  <rect x="15" y="15" width="370" height="80" fill="#d97706" rx="12"/>
  <text x="200" y="50" fill="#ffffff" font-size="20" font-weight="bold" text-anchor="middle">INDUSTRIAL BRAIN</text>
  <text x="200" y="75" fill="#fef3c7" font-size="12" text-anchor="middle">VIBRATION SPECIALIST BADGE</text>
  <text x="200" y="315" fill="#f8fafc" font-size="22" font-weight="bold" text-anchor="middle">MUKESH PATEL</text>
  <text x="200" y="340" fill="#f59e0b" font-size="14" font-weight="bold" text-anchor="middle">VIBRATION &amp; PREDICTIVE ENG</text>
  <rect x="40" y="365" width="320" height="120" fill="#0f172a" stroke="#334155" rx="6"/>
  <text x="55" y="390" fill="#94a3b8" font-size="12">EMPLOYEE ID: <tspan fill="#f8fafc">EMP-9103</tspan></text>
  <text x="55" y="415" fill="#94a3b8" font-size="12">CERTIFICATION: <tspan fill="#f59e0b">ISO-18436 CAT III</tspan></text>
</svg>"""

with open(os.path.join(BASE_DIR, "photo_ids_and_certificates", "PhotoID_Inspector_M_Patel.svg"), "w", encoding='utf-8') as f:
    f.write(badge_m_patel_svg)

img_badge_m = Image.new('RGB', (400, 600), color='#1e293b')
d_bm = ImageDraw.Draw(img_badge_m)
d_bm.rectangle([10, 10, 390, 590], outline='#f59e0b', width=3)
d_bm.rectangle([10, 10, 390, 90], fill='#d97706')
d_bm.text((90, 30), "INDUSTRIAL BRAIN", fill='#ffffff')
d_bm.text((60, 55), "VIBRATION SPECIALIST BADGE", fill='#fef3c7')
d_bm.text((120, 290), "MUKESH PATEL", fill='#ffffff')
d_bm.text((70, 320), "VIBRATION & PREDICTIVE ENG", fill='#f59e0b')
d_bm.text((40, 360), "EMPLOYEE ID: EMP-9103", fill='#cbd5e1')
d_bm.text((40, 390), "CERTIFICATION: ISO-18436 CAT III", fill='#f59e0b')
img_badge_m.save(os.path.join(BASE_DIR, "photo_ids_and_certificates", "PhotoID_Inspector_M_Patel.png"))

peso_sections = [
    ("1. STATUTORY AUTHORITY", "Issued by the Petroleum and Explosives Safety Organization (PESO), Govt of India."),
    ("2. CERTIFICATE DETAILS", "Certificate No: PESO/HQ/2024/CERT-T401\nTarget Asset: Storage Tank T-401 & T-402\nApproved Storage: Class A Petroleum Products"),
    ("3. AUDIT SUMMARY", "Audit Date: 31-DEC-2024\nInspector: Statutory PESO Auditor R. Sharma (EMP-8842)\nStatus: APPROVED - COMPLIANT WITH OISD-STD-116"),
    ("4. RENEWAL REQUIREMENT", "Annual renewal required before 01-JAN-2026. Failure to renew renders installation uncertified.")
]
create_simple_pdf(os.path.join(BASE_DIR, "photo_ids_and_certificates", "PESO_Certificate_Storage_Tanks.pdf"),
                  "PETROLEUM & EXPLOSIVES SAFETY ORGANIZATION",
                  "PESO STATUTORY CERTIFICATE OF COMPLIANCE — 2024",
                  peso_sections)

img_peso = Image.new('RGB', (700, 900), color='#ffffff')
d_ps = ImageDraw.Draw(img_peso)
d_ps.rectangle([20, 20, 680, 880], outline='#003366', width=4)
d_ps.text((140, 40), "GOVERNMENT STATUTORY CERTIFICATE", fill='#003366')
d_ps.text((120, 70), "PETROLEUM & EXPLOSIVES SAFETY ORGANIZATION", fill='#003366')
d_ps.line([40, 100, 660, 100], fill='#003366', width=2)
d_ps.text((50, 130), "CERTIFICATE NUMBER : PESO/HQ/2024/CERT-T401", fill='#000000')
d_ps.text((50, 160), "LICENSED PREMISES  : INDUSTRIAL BRAIN UNIT 3 REFINERY", fill='#000000')
d_ps.text((50, 190), "APPROVED EQUIPMENT : STORAGE TANK T-401 & T-402", fill='#000000')
d_ps.text((50, 220), "CAPACITY RATING    : 50,000 KILOLITERS", fill='#000000')
d_ps.text((50, 250), "STATUS             : COMPLIANT & CERTIFIED", fill='#008000')
d_ps.text((50, 280), "EXPIRY DATE        : 01-JAN-2026", fill='#cc0000')
d_ps.rectangle([450, 650, 650, 800], outline='#003366', width=2)
d_ps.text((470, 720), "OFFICIAL PESO STAMP", fill='#003366')
img_peso.save(os.path.join(BASE_DIR, "photo_ids_and_certificates", "PESO_Certificate_Storage_Tanks.png"))


# ==============================================================================
# 4. MANUALS & REPORTS (PDF & MD)
# ==============================================================================
p2041_sections = [
    ("SECTION 1: OVERVIEW & SPECIFICATIONS", "Model: KBL Centrifugal Heavy Duty P-2041\nFlow Rate: 450 m3/h | Head: 65m | Power: 75 kW\nMechanical Seal: John Crane Type 58B Double Seal with API Plan 53A Flush"),
    ("SECTION 2: MECHANICAL SEAL STARTUP PROCEDURE", "1. Ensure seal buffer fluid level in reservoir is between 75% and 90%.\n2. Open cooling water flush isolation valve VG-2201 completely.\n3. Verify seal flush flow indicator reads at least 15 L/min before motor startup.\n4. WARNING: Starting pump without seal flush will destroy mechanical seal faces within 3 minutes!"),
    ("SECTION 3: PREDICTIVE MAINTENANCE & VIBRATION", "Baseline overall vibration level: < 2.2 mm/s RMS (ISO 10816 Class II).\nAlert threshold: 4.5 mm/s RMS | Danger threshold: 7.1 mm/s RMS."),
    ("SECTION 4: TROUBLESHOOTING MATRIX", "Problem: Seal Leakage -> Check flush pressure, verify seal face alignment, replace seal ring LLR-2023-014.\nProblem: High Bearing Temp -> Verify SKF 6314 C3 grease, inspect alignment.")
]
create_simple_pdf(os.path.join(BASE_DIR, "manuals_and_reports", "Pump_P2041_Maintenance_Manual.pdf"),
                  "KIRLOSKAR PUMP DIVISION — OEM MANUAL",
                  "PUMP P-2041 OPERATING & MAINTENANCE MANUAL (DOC-001)",
                  p2041_sections)

p2041_md = """# Pump P-2041 Maintenance & Operating Manual
**Document ID:** doc-001  
**Category:** OEM Manual  
**Plant Unit:** Unit 3  

## 1. Equipment Specifications
- **Model:** Kirloskar Centrifugal Heavy Duty P-2041
- **Flow Capacity:** 450 m³/hr
- **Rated Head:** 65 meters
- **Motor Rating:** 75 kW @ 1480 RPM
- **Mechanical Seal:** John Crane Type 58B Double Seal with API Plan 53A Flush System

## 2. Mandatory Startup Checklist
1. Inspect seal cooling buffer fluid reservoir (Maintain 75%–90% level).
2. Open cooling water flush valve **VG-2201** completely.
3. Confirm minimum flush flow rate of **15 L/min** on indicator **FT-204**.
4. **CRITICAL:** Do NOT start motor MV-4421 dry without active seal flush flow!

## 3. Maintenance History & Known Lessons (LLR-2023-014)
- **Incident Pattern:** Historical seal failures in 2019, 2021, and 2023 were caused by premature seal dry runs during startup.
- **Preventive Action:** Always cross-verify SOP-P2041-v4 prior to restart following overhaul work order **WO-2025-0089**.
"""
with open(os.path.join(BASE_DIR, "manuals_and_reports", "Pump_P2041_Maintenance_Manual.md"), "w", encoding='utf-8') as f:
    f.write(p2041_md)

boiler_sections = [
    ("1. AUDIT OVERVIEW", "Asset: Boiler B-112 | Plant Unit: Unit 3 | Audit Date: 12-JAN-2025\nInspector: Statutory Auditor R. Sharma (EMP-8842)\nGoverning Standard: Factory Act 1948 Section 37"),
    ("2. NON-DESTRUCTIVE TESTING (NDT) RESULTS", "Shell Thickness: 24.8 mm (Min required: 22.0 mm) -> PASS\nSafety Valve PSV-112A Lift Test: Set pressure 42.0 Bar (Popped at 42.1 Bar) -> PASS\nHydrostatic Pressure Test: Tested at 67.5 Bar for 30 minutes -> PASS"),
    ("3. STATUTORY COMPLIANCE STATUS", "Factory Act 1948 Pressure Vessel Certificate CERT-2024-B112 valid until 23-JAN-2025.\nACTION REQUIRED: Re-certification mandatory within 8 days!")
]
create_simple_pdf(os.path.join(BASE_DIR, "manuals_and_reports", "Boiler_Safety_Inspection_Report_Q4_2024.pdf"),
                  "SAFETY & STATUTORY INSPECTION REPORT",
                  "BOILER B-112 SAFETY AUDIT REPORT Q4-2024 (DOC-002)",
                  boiler_sections)

boiler_md = """# Boiler B-112 Safety Inspection Report Q4-2024
**Document ID:** doc-002  
**Asset ID:** Boiler B-112  
**Statutory Ref:** Factory Act 1948 — Section 37  

## Executive Summary
Boiler B-112 was subjected to statutory pressure vessel inspection on **12 January 2025** by Certified Inspector R. Sharma.

### Inspection Highlights
- **Shell Wall Thickness:** 24.8 mm (Nominal: 25.0 mm, Min Allowable: 22.0 mm) — **COMPLIANT**
- **Safety Relief Valve PSV-112A:** Pop test passed at 42.1 Bar.
- **Hydrostatic Test:** Successfully held 67.5 Bar for 30 mins with zero drop.

### ⚠️ Critical Expiry Alert
Current statutory certificate **CERT-2024-B112** expires on **23 January 2025** (due in 8 days). Schedule licensed Inspector of Factories immediately.
"""
with open(os.path.join(BASE_DIR, "manuals_and_reports", "Boiler_Safety_Inspection_Report_Q4_2024.md"), "w", encoding='utf-8') as f:
    f.write(boiler_md)

oisd_sections = [
    ("1. REGULATORY FRAMEWORK", "OISD-STD-116: Fire Protection Facilities for Petroleum Refineries and Oil Processing Plants."),
    ("2. MANDATORY ESD TESTING CLAUSE 7.4", "Emergency Shutdown (ESD) valves ESD-201, ESD-202, ESD-203 must undergo full stroke testing every 6 months."),
    ("3. FIRE DETECTION & ALARM SYSTEMS", "Annual heat and flame detector loop testing mandatory across Plant Areas A, B, and C.")
]
create_simple_pdf(os.path.join(BASE_DIR, "manuals_and_reports", "OISD_STD_116_Operating_Procedures.pdf"),
                  "OIL INDUSTRY SAFETY DIRECTORATE",
                  "OISD-STD-116 OPERATING PROCEDURES & COMPLIANCE (DOC-006)",
                  oisd_sections)

with open(os.path.join(BASE_DIR, "manuals_and_reports", "OISD_STD_116_Operating_Procedures.md"), "w", encoding='utf-8') as f:
    f.write("# OISD-STD-116 Fire Protection Operating Procedures\n**Document ID:** doc-006\nRefers to statutory fire safety and ESD valve testing protocol.\n")

rca_sections = [
    ("1. INCIDENT OVERVIEW", "Asset: Steam Turbine T-880 | Event Date: 2023-11-15\nFailure Mode: High 1X vibration anomaly and efficiency drop of 12%."),
    ("2. ROOT CAUSE ANALYSIS FINDINGS", "1. Solid particle erosion on Stage 3 rotor blades due to boiler carryover.\n2. Bearing #2 journal clearance expanded to 0.28 mm (Max limit 0.18 mm).\n3. LLR Reference: LLR-2022-031."),
    ("3. CORRECTIVE ACTIONS TAKEN", "Replaced Stage 3 blade assembly, re-aligned rotor shaft, updated vibration alert threshold to 3.8 mm/s.")
]
create_simple_pdf(os.path.join(BASE_DIR, "manuals_and_reports", "Turbine_T880_Root_Cause_Analysis.pdf"),
                  "ROOT CAUSE ANALYSIS REPORT — T-880",
                  "STEAM TURBINE T-880 OVERHAUL & RCA REPORT 2023 (DOC-012)",
                  rca_sections)

with open(os.path.join(BASE_DIR, "manuals_and_reports", "Turbine_T880_Root_Cause_Analysis.md"), "w", encoding='utf-8') as f:
    f.write("# Turbine T-880 Root Cause Analysis 2023\n**Document ID:** doc-012\nAnalysis of stage 3 rotor blade erosion and vibration anomaly.\n")

erp_sections = [
    ("1. PURPOSE", "Provides immediate response protocol for gas leaks, fires, and equipment structural failures."),
    ("2. EMERGENCY CONTACTS", "Control Room Hotline: Ext 4444\nPlant Safety Head: R. Sharma (EMP-8842)\nRefinery Fire Station: Ext 101"),
    ("3. EVACUATION ROUTE", "Area A/B -> Assembly Point 1 (West Gate)\nArea C -> Assembly Point 2 (North Gate)")
]
create_simple_pdf(os.path.join(BASE_DIR, "manuals_and_reports", "Emergency_Response_Plan_v3.2.pdf"),
                  "PLANT SAFETY & HAZARD MANAGEMENT",
                  "EMERGENCY RESPONSE PLAN V3.2 (DOC-008)",
                  erp_sections)

with open(os.path.join(BASE_DIR, "manuals_and_reports", "Emergency_Response_Plan_v3.2.md"), "w", encoding='utf-8') as f:
    f.write("# Emergency Response Plan v3.2\n**Document ID:** doc-008\nComprehensive safety and evacuation guide for plant personnel.\n")


# ==============================================================================
# 5. DATASETS (CSV & JSON)
# ==============================================================================
# CSV 1: Compressor Work Order History
wo_csv_path = os.path.join(BASE_DIR, "datasets", "Compressor_C1102_Work_Order_History.csv")
with open(wo_csv_path, 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(["WorkOrderID", "AssetID", "Description", "Priority", "Status", "Assignee", "FailureMode", "DowntimeHours", "CostINR", "OpenedAt", "DueDate", "RCA_Summary"])
    writer.writerow(["WO-2025-0088", "C-1102", "Vibration anomaly investigation", "critical", "in-progress", "M. Patel", "High Vibration", 14.5, 85000, "2025-01-13T14:30:00Z", "2025-01-16", "Rotor imbalance confirmed - bearing wear"])
    writer.writerow(["WO-2024-0412", "C-1102", "Annual overhaul & valve replacement", "high", "completed", "R. Sharma", "Preventive", 48.0, 320000, "2024-08-10T08:00:00Z", "2024-08-15", "Routine overhaul completed per manual"])
    writer.writerow(["WO-2024-0198", "C-1102", "Intercooler pressure drop investigation", "medium", "completed", "S. Kumar", "Fouling", 8.0, 24000, "2024-04-05T09:00:00Z", "2024-04-07", "Cooling fin scale buildup cleaned"])
    writer.writerow(["WO-2023-0902", "C-1102", "Lube oil pressure switch trip check", "high", "completed", "A. Singh", "Instrument Drift", 3.0, 12000, "2023-11-20T11:15:00Z", "2023-11-21", "Pressure switch PS-1102 recalibrated"])
    writer.writerow(["WO-2022-0754", "C-1102", "Drive motor coupling alignment", "critical", "completed", "M. Patel", "Misalignment", 18.0, 145000, "2022-11-18T10:00:00Z", "2022-11-20", "Rotor imbalance signature matches LLR-2022-031"])

# CSV 2: Factory Act Compliance Checklist 2024
comp_csv_path = os.path.join(BASE_DIR, "datasets", "Factory_Act_Compliance_Checklist_2024.csv")
with open(comp_csv_path, 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(["ItemNo", "Regulation", "RequirementDescription", "TargetAsset", "Status", "RiskLevel", "LastAuditedDate", "DueDate", "EvidenceID", "Inspector"])
    writer.writerow(["COMP-001", "Factory Act 1948 - Sec 37", "Pressure vessel annual inspection", "Boiler B-112", "at-risk", "high", "2025-01-14", "2025-01-23", "CERT-2024-B112", "R. Sharma"])
    writer.writerow(["COMP-002", "OISD-STD-116 - Cl 7.4", "Emergency shutdown test every 6 months", "Compressor C-1102", "compliant", "medium", "2025-01-10", "2025-07-10", "TEST-2024-C1102", "M. Patel"])
    writer.writerow(["COMP-003", "PESO Storage Certificate", "Petroleum storage tank annual renewal", "Storage Tank T-401", "overdue", "critical", "2024-12-31", "2025-01-01", "CERT-2024-T401", "R. Sharma"])
    writer.writerow(["COMP-004", "Environmental NOC Norms", "Quarterly stack emission monitoring", "Boiler B-112", "compliant", "low", "2025-01-05", "2025-04-05", "ENV-2025-001", "S. Kumar"])
    writer.writerow(["COMP-005", "Factory Act - Sec 21", "Guarding of machinery annual audit", "All rotating equipment", "compliant", "low", "2024-12-15", "2025-12-15", "AUD-2024-001", "A. Singh"])
    writer.writerow(["COMP-006", "OISD-STD-149 - Cl 5", "Fire detection system annual test", "Plant Area A, B, C", "at-risk", "medium", "2025-01-02", "2025-01-25", "AUD-FIRE-2025", "R. Sharma"])

# JSON 1: Motor Vibration Trend Dataset
vib_data = {
    "asset_id": "MV-4421",
    "associated_pump": "P-2041",
    "sampling_frequency_hz": 1000,
    "metrics": {
        "overall_rms_velocity_mms": [1.2, 1.4, 1.5, 1.8, 2.1, 2.8, 3.4, 4.9, 6.2],
        "timestamps": [
            "2025-01-07T00:00:00Z", "2025-01-08T00:00:00Z", "2025-01-09T00:00:00Z",
            "2025-01-10T00:00:00Z", "2025-01-11T00:00:00Z", "2025-01-12T00:00:00Z",
            "2025-01-13T00:00:00Z", "2025-01-14T00:00:00Z", "2025-01-15T00:00:00Z"
        ],
        "fft_peak_frequencies_hz": [24.6, 49.2, 147.8],
        "bearing_fault_signature": {
            "bpfo_hz": 89.4,
            "bpfi_hz": 124.6,
            "detected": True,
            "severity": "high"
        }
    }
}
with open(os.path.join(BASE_DIR, "datasets", "Motor_MV4421_Vibration_Trend.json"), "w", encoding='utf-8') as f:
    json.dump(vib_data, f, indent=2)

# JSON 2: Equipment Master Registry
registry_data = {
    "plant_name": "Industrial Brain Refinery Unit 1-3",
    "total_assets": 12,
    "assets": [
        {"id": "P-2041", "name": "Cooling Water Pump P-2041", "type": "Centrifugal Pump", "unit": "Unit 3", "criticality": "High"},
        {"id": "C-1102", "name": "Process Air Compressor C-1102", "type": "Reciprocating Compressor", "unit": "Unit 2", "criticality": "Critical"},
        {"id": "B-112", "name": "High Pressure Steam Boiler B-112", "type": "Boiler Vessel", "unit": "Unit 3", "criticality": "Critical"},
        {"id": "HX-305", "name": "Shell & Tube Heat Exchanger HX-305", "type": "Heat Exchanger", "unit": "Unit 3", "criticality": "Medium"},
        {"id": "VG-2201", "name": "Gate Isolation Valve VG-2201", "type": "Valve", "unit": "Unit 2", "criticality": "Medium"},
        {"id": "MV-4421", "name": "Pump Drive Motor MV-4421", "type": "Electric Motor", "unit": "Unit 1", "criticality": "Medium"},
        {"id": "T-401", "name": "Petroleum Storage Tank T-401", "type": "Storage Vessel", "unit": "Unit 3", "criticality": "High"},
        {"id": "T-880", "name": "Power Generation Steam Turbine T-880", "type": "Turbine", "unit": "Unit 1", "criticality": "Critical"}
    ]
}
with open(os.path.join(BASE_DIR, "datasets", "Equipment_Master_Registry.json"), "w", encoding='utf-8') as f:
    json.dump(registry_data, f, indent=2)


# ==============================================================================
# 6. TEST MANIFEST & README
# ==============================================================================
manifest = {
    "test_suite": "Industrial Brain Comprehensive Test Materials",
    "version": "1.0.0",
    "created_at": "2025-01-15T00:00:00Z",
    "categories": {
        "engineering_drawings": [
            {"file": "PID_Cooling_Tower_Loop_C.svg", "type": "SVG", "description": "Vector P&ID diagram of Cooling Tower Loop C & Pump P-2041"},
            {"file": "PID_Cooling_Tower_Loop_C.png", "type": "PNG", "description": "Raster render of P&ID drawing"},
            {"file": "PID_Boiler_B112_Safety_Loop.svg", "type": "SVG", "description": "P&ID diagram of Boiler B-112 safety relief loop"}
        ],
        "ocr_test_samples": [
            {"file": "OCR_Test_Valve_Isolation_Procedure.png", "type": "PNG", "description": "Scanned SOP document with headers, table, and stamp for OCR testing"},
            {"file": "OCR_Test_Equipment_Nameplate_P2041.png", "type": "PNG", "description": "Metallic asset nameplate image with specs & QR code"},
            {"file": "OCR_Test_Handwritten_Inspection_Log.png", "type": "PNG", "description": "Field inspection sheet with printed & handwritten notes"}
        ],
        "photo_ids_and_certificates": [
            {"file": "PhotoID_Inspector_R_Sharma.png", "type": "PNG", "description": "Security & PESO Level 2 Inspector Badge for R. Sharma"},
            {"file": "PhotoID_Inspector_R_Sharma.svg", "type": "SVG", "description": "Vector version of Inspector R. Sharma badge"},
            {"file": "PhotoID_Inspector_M_Patel.png", "type": "PNG", "description": "ISO-18436 Vibration Specialist Badge for M. Patel"},
            {"file": "PESO_Certificate_Storage_Tanks.pdf", "type": "PDF", "description": "Statutory PESO Storage Tank Compliance Certificate"}
        ],
        "manuals_and_reports": [
            {"file": "Pump_P2041_Maintenance_Manual.pdf", "type": "PDF", "description": "OEM Operating & Maintenance Manual for Pump P-2041"},
            {"file": "Pump_P2041_Maintenance_Manual.md", "type": "MD", "description": "Markdown version of Pump P-2041 manual"},
            {"file": "Boiler_Safety_Inspection_Report_Q4_2024.pdf", "type": "PDF", "description": "Factory Act Section 37 Boiler Inspection Report"},
            {"file": "OISD_STD_116_Operating_Procedures.pdf", "type": "PDF", "description": "OISD Statutory Fire Safety & ESD Valve Standard"}
        ],
        "datasets": [
            {"file": "Compressor_C1102_Work_Order_History.csv", "type": "CSV", "description": "Historical work orders for Compressor C-1102"},
            {"file": "Factory_Act_Compliance_Checklist_2024.csv", "type": "CSV", "description": "Regulatory compliance audit records"},
            {"file": "Motor_MV4421_Vibration_Trend.json", "type": "JSON", "description": "High-frequency tri-axial vibration sensor dataset"}
        ]
    }
}

with open(os.path.join(BASE_DIR, "test_manifest.json"), "w", encoding='utf-8') as f:
    json.dump(manifest, f, indent=2)

readme_md = """# Industrial Brain — Test Materials & Synthetic Verification Assets

Welcome to the **Test Materials** repository for the **Industrial Brain** project!

This subfolder contains all synthetic test files, P&ID engineering schematics, high-resolution OCR test images, Photo IDs, statutory certificates, OEM manuals (PDF & Markdown), and CSV/JSON datasets needed to thoroughly test the application features (Document AI, Copilot RAG, Compliance Auditing, and Predictive Maintenance).

---

## 📁 Subfolder Directory Structure

```
test-materials/
├── engineering_drawings/             # P&ID schematics & engineering drawings
│   ├── PID_Cooling_Tower_Loop_C.svg  # Vector P&ID of Cooling Tower Loop C & Pump P-2041
│   ├── PID_Cooling_Tower_Loop_C.png  # PNG render of P&ID schematic
│   ├── PID_Boiler_B112_Safety_Loop.svg # Boiler B-112 safety loop schematic
│   └── PID_Boiler_B112_Safety_Loop.png
│
├── ocr_test_samples/                 # Scanned documents & nameplates for OCR testing
│   ├── OCR_Test_Valve_Isolation_Procedure.png # Scanned SOP with table, headers & stamp
│   ├── OCR_Test_Equipment_Nameplate_P2041.png # Metallic pump nameplate with specs & QR code
│   └── OCR_Test_Handwritten_Inspection_Log.png# Field technician handwritten log sheet
│
├── photo_ids_and_certificates/       # Plant badges, inspector IDs & PESO certificates
│   ├── PhotoID_Inspector_R_Sharma.png# Sr. Maintenance Inspector Badge (EMP-8842)
│   ├── PhotoID_Inspector_R_Sharma.svg
│   ├── PhotoID_Inspector_M_Patel.png # Vibration Specialist Badge (EMP-9103)
│   ├── PhotoID_Inspector_M_Patel.svg
│   ├── PESO_Certificate_Storage_Tanks.pdf # PESO statutory compliance PDF
│   └── PESO_Certificate_Storage_Tanks.png
│
├── manuals_and_reports/              # OEM manuals, RCA reports & safety procedures
│   ├── Pump_P2041_Maintenance_Manual.pdf # OEM manual for Pump P-2041
│   ├── Pump_P2041_Maintenance_Manual.md  # Markdown text version
│   ├── Boiler_Safety_Inspection_Report_Q4_2024.pdf # Factory Act Section 37 report
│   ├── Boiler_Safety_Inspection_Report_Q4_2024.md
│   ├── OISD_STD_116_Operating_Procedures.pdf # Fire safety statutory standard
│   ├── Turbine_T880_Root_Cause_Analysis.pdf # Root cause analysis report
│   └── Emergency_Response_Plan_v3.2.pdf # Emergency response protocol
│
├── datasets/                         # Structured datasets for automated testing
│   ├── Compressor_C1102_Work_Order_History.csv # Work order history CSV
│   ├── Factory_Act_Compliance_Checklist_2024.csv # Compliance audit checklist CSV
│   ├── Motor_MV4421_Vibration_Trend.json      # Tri-axial vibration sensor JSON
│   └── Equipment_Master_Registry.json          # Master asset registry database
│
├── test_manifest.json                # Complete dataset manifest & target testcases
└── README.md                         # Detailed guide and usage instructions
```

---

## 🧪 How to Use for Testing

### 1. Testing OCR & Vision Processing
- Use files in `ocr_test_samples/`:
  - Test OCR engine with `OCR_Test_Valve_Isolation_Procedure.png` to verify table parsing, SOP step extraction, and stamp noise resilience.
  - Test physical asset scanning using `OCR_Test_Equipment_Nameplate_P2041.png` to extract serial number `KBL-2021-8841-B` and model `P-2041`.

### 2. Testing Photo IDs & Personnel Credentials
- Use badges in `photo_ids_and_certificates/`:
  - Verify inspector identity parsing for `R. Sharma` (`EMP-8842`, PESO Level 2 Inspector) and `M. Patel` (`EMP-9103`, ISO 18436 Cat III).

### 3. Testing Engineering Drawings (P&ID)
- Load `engineering_drawings/PID_Cooling_Tower_Loop_C.svg` to test SVG parsing, instrument tag extraction (`FT-204`, `TT-305`, `VG-2201`), and asset node linking.

### 4. Testing Document AI & Copilot RAG Ingestion
- Upload PDFs in `manuals_and_reports/` into the Industrial Brain Document Ingestion pipeline to test chunking, entity extraction, and multi-turn QA.

### 5. Testing Datasets & Compliance Scoring
- Query CSV/JSON files in `datasets/` to benchmark compliance alert rules (e.g. Factory Act Section 37 pressure vessel expiry on Boiler B-112).
"""

with open(os.path.join(BASE_DIR, "README.md"), "w", encoding='utf-8') as f:
    f.write(readme_md)


# ==============================================================================
# 7. COPY ALL FILES TO PUBLIC SUBFOLDER SO CLIENT APP CAN ACCESS THEM
# ==============================================================================
for root, dirs, files in os.walk(BASE_DIR):
    rel_path = os.path.relpath(root, BASE_DIR)
    target_dir = os.path.join(PUBLIC_DIR, rel_path) if rel_path != "." else PUBLIC_DIR
    os.makedirs(target_dir, exist_ok=True)
    for file in files:
        src_file = os.path.join(root, file)
        dst_file = os.path.join(target_dir, file)
        shutil.copy2(src_file, dst_file)

print("SUCCESS: All test materials generated and synced to public/test-materials.")
