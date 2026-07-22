# Industrial Brain — Test Materials & Synthetic Verification Assets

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
