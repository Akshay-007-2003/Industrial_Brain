import os
import json
import csv
from PIL import Image, ImageDraw, ImageFont, ImageFilter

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

print("Base subdirectories ensured.")
