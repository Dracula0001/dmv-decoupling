"""Generate the two chart exports from the CSO CSVs on Part 1's branch."""

import csv
import io
import json
import subprocess
from datetime import date
from decimal import Decimal
from pathlib import Path


VIZ = Path(__file__).resolve().parents[1]
SOURCE_COMMIT = "2a4b2e13007bf5e1d98be8dfac5e37d8dfc3cadf"
BASE_YEAR = 2012

# EAA17 division codes grouped into the NACE Rev. 2 section used by NA033.
SECTIONS = {
    "A": ("Agriculture", "01 02 03"),
    "B": ("Mining", "0509"),
    "C": ("Manufacturing", "1012 1315 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 3132 33"),
    "D": ("Electricity and gas", "35"),
    "E": ("Water and waste", "36 3739"),
    "F": ("Construction", "4143"),
    "G": ("Wholesale and retail", "45 46 47"),
    "H": ("Transport", "49 50 51 52 53"),
    "I": ("Hospitality", "5556"),
    "J": ("Information and communication", "58 5960 61 6263"),
    "K": ("Finance and insurance", "64 65 66"),
    "L": ("Real estate", "68 68a"),
    "M": ("Professional and technical", "6970 71 72 73 7475"),
    "N": ("Administrative and support", "77 78 79 8082"),
    "O": ("Public administration", "84"),
    "P": ("Education", "85"),
    "Q": ("Health and social work", "86 8788"),
    "R": ("Arts and recreation", "9092 93"),
    "S": ("Other services", "94 95 96"),
}


def read_series(table, statistic, code_column, codes, unit):
    source = f"{SOURCE_COMMIT}:processing/data/raw/{table}_raw.csv"
    raw = subprocess.check_output(["git", "show", source], cwd=VIZ)
    rows = csv.DictReader(io.StringIO(raw.decode("utf-8-sig")))
    values = {}
    labels = {}
    for row in rows:
        code = row[code_column]
        if row["STATISTIC"] != statistic or code not in codes:
            continue
        key = (code, int(row["Year"]))
        if key in values or row["UNIT"] != unit or not row["VALUE"].strip():
            raise ValueError(f"Invalid or duplicate {table} observation for {key}")
        values[key] = Decimal(row["VALUE"])
        if table == "NA033":
            labels[code] = row["Economic Activity"].removesuffix(f" ({code})")
    return values, labels


def status(point):
    gva, ghg = point["gva_index"], point["ghg_index"]
    if gva > 100 and ghg < 100:
        return "absolute"
    if 100 < ghg < gva:
        return "relative"
    return "none"


def main():
    mapped_divisions = [code for _, divisions in SECTIONS.values() for code in divisions.split()]
    division_codes = set(mapped_divisions)
    if len(division_codes) != len(mapped_divisions):
        raise ValueError("A division is mapped to multiple NACE sections")
    ghg, _ = read_series("EAA17", "EAA17C10", "C04273V05050",
                         division_codes | {"A100", "9798", "99"}, "Thousand Tonnes")
    gva, names = read_series("NA033", "NA033C02", "C02660V03219", SECTIONS, "Euro Million")
    last_year = min(max(year for _, year in ghg), max(year for _, year in gva))
    years = range(BASE_YEAR, last_year + 1)

    for year in years:
        included = sum(ghg[code, year] for code in division_codes)
        if ghg["9798", year] or ghg["99", year]:
            raise ValueError(f"Review the section T and U exclusions for {year}")
        if abs(included - ghg["A100", year]) > Decimal("0.01"):
            raise ValueError(f"Section emissions do not reconcile to the EAA17 total for {year}")

    sectors = []
    for section, (short, divisions) in SECTIONS.items():
        emissions = {year: sum(ghg[code, year] for code in divisions.split()) for year in years}
        if gva[section, BASE_YEAR] <= 0 or emissions[BASE_YEAR] <= 0:
            raise ValueError(f"Non-positive base value for NACE section {section}")
        series = [
            {"year": year,
             "gva_index": float(round(100 * gva[section, year] / gva[section, BASE_YEAR], 2)),
             "ghg_index": float(round(100 * emissions[year] / emissions[BASE_YEAR], 2)),
             "gva_value": float(gva[section, year] * 1_000_000),
             "ghg_value": float(emissions[year] * 1_000)}
            for year in years
        ]
        sectors.append({
            "id": section.lower(), "name": names[section], "short": short,
            "highlight": False, "status": status(series[-1]),
            "ghg_share_last_year": float(round(emissions[last_year] / ghg["A100", last_year], 6)),
            "series": series,
        })

    largest = sorted(sectors, key=lambda sector: sector["ghg_share_last_year"], reverse=True)
    for sector in largest[:4]:
        sector["highlight"] = True

    data = {"meta": {
        "version": "v1", "base_year": BASE_YEAR, "last_year": last_year,
        "ghg_measure": "Total greenhouse gases, tonnes CO2 equivalent",
        "gva_measure": "Gross value added at constant basic prices, euro",
        "sources": ["CSO EAA17", "CSO NA033"], "generated": date.today().isoformat(),
        "source_commit": SOURCE_COMMIT, "sector_level": "NACE Rev. 2 sections A–S",
    }, "sectors": sectors}
    payload = json.dumps(data, indent=2, ensure_ascii=False, allow_nan=False)
    (VIZ / "data" / "decoupling.json").write_text(payload + "\n", encoding="utf-8")
    (VIZ / "js" / "data.js").write_text("window.DECOUPLING = " + payload + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
