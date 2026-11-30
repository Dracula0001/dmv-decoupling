# dmv-decoupling
# DMV project, Part 1: data processing

Two CSO tables (EAA17 emissions and NA033 value added) are cleaned, matched by sector and year, and turned into the data for the chart.

## Files and what they contain

01_explore.ipynb: first look at both raw tables (shape, columns, units, years, sectors, missing values). Also builds sector_mapping.csv and data_diary.csv.
02_clean_integrate.ipynb: cleaning, sector matching, merge, index, status, share, highlight, validation and export.
03_exploratory.ipynb: two exploratory figures (emissions of the five largest sectors, and the two indices of Energy supply).
EAA17_raw.csv and NA033_raw.csv: the raw CSO downloads, never edited.
sector_mapping.csv: links every EAA17 sector code to one of 19 sections (A to S), or marks it as excluded.
data_diary.csv: rows, columns, size, years, units and missing values of each raw file.
clean_integrated.csv: the final table, one row per sector and year, with both indices.
unmatched.csv: rows that did not match in the merge (empty).
decoupling.json and data.js: the same data for the chart. data.js lets the chart work offline.

## Results

- 19 sectors, 2012 to 2024, 247 rows, no missing values, base year 2012 = 100.
- All validation checks passed (no gaps, totals match the CSO total, one sector recomputed from the raw file).
- Decoupling in 2024: 4 sectors absolute, 7 relative, 8 none.

## Changes made to the raw data

- Kept only total greenhouse gases (emissions) and constant price value added (output).
- Kept only 2012 to 2024, the years both tables share.
- Added emissions up from detailed codes to sections. Used the section rows of value added, because the detailed rows have blanks.
- Removed total rows, households, and sections T and U (no value added or zero emissions).

## How to run

Use Python 3.11 or newer with pandas, numpy, matplotlib and jupyter. Open the notebooks and use Run All in this order: 01_explore, 02_clean_integrate, 03_exploratory.