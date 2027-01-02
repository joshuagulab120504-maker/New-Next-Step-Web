#!/usr/bin/env python3
"""Build data/questions.js (the answers shown in "Has your question been asked before?")
from tools/question-bank.csv, a copy of the "Next Step question bank" Sheet.

To update the answers:
  1. Edit the Sheet. Set Status to "Not for the site" to hide a row.
  2. Save it as tools/question-bank.csv (same columns: ID, Topic, Question, Answer,
     Area, Status, Needs mentor check, Sources). Sources: one per line, "Title | https://...".
  3. Run: python3 tools/build-questions.py   then   node tools/check-site.js
"""
import csv, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "question-bank.csv")
OUT = os.path.join(ROOT, "data", "questions.js")

TOPICS = {
    "CSEC/CAPE subjects & exams": "subjects", "Subjects & exams": "subjects",
    "University in Guyana": "ug",
    "Studying abroad & scholarships": "abroad",
    "Choosing a career": "career",
    "Jobs, CVs & internships": "jobs",
    "Youth programmes & leadership": "youth",
}
AREAS = {
    "Any": "", "": "", "Medicine & science": "medicine", "Medicine & health": "medicine", "Science": "medicine", "Engineering & tech": "engineering",
    "Business": "business", "Law": "law", "Arts & media": "arts", "Trades & TVET": "trades",
    "CSEC (5th form)": "csec", "CAPE (6th form)": "cape", "CSEC": "csec", "CAPE": "cape",
    "USA": "usa", "Canada": "canada", "UK": "uk", "Caribbean (UWI & more)": "caribbean",
}
HIDDEN = {"not for the site"}

def main():
    out, problems = [], []
    with open(SRC, newline="", encoding="utf-8") as f:
        for n, row in enumerate(csv.DictReader(f), start=2):
            if not (row.get("Question") or "").strip():
                continue
            if (row.get("Status") or "").strip().lower() in HIDDEN:
                continue
            topic, area = (row.get("Topic") or "").strip(), (row.get("Area") or "").strip()
            if topic not in TOPICS: problems.append("row %d: unknown topic %r" % (n, topic)); continue
            if area not in AREAS: problems.append("row %d: unknown area %r" % (n, area)); continue
            src = []
            for line in (row.get("Sources") or "").splitlines():
                if "|" in line:
                    t, u = [x.strip() for x in line.rsplit("|", 1)]
                    if not u.startswith("https://"): problems.append("row %d: source is not https: %r" % (n, u)); continue
                    src.append({"t": t, "u": u})
            out.append({"id": row["ID"].strip(), "help": TOPICS[topic], "area": AREAS[area],
                        "q": row["Question"].strip(), "a": row["Answer"].strip(), "src": src})
    if problems:
        print("\n".join(problems)); sys.exit(1)
    js = ("/* Answered questions, built by tools/build-questions.py from the question bank Sheet. Do not edit by hand. */\n"
          "window.QUESTIONS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
    open(OUT, "w", encoding="utf-8").write(js)
    print("Wrote %d answers to data/questions.js" % len(out))

if __name__ == "__main__":
    main()
