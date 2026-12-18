---
title: "Covid19Kerala.info-Data"
weight: 400
updated: "2020-09-05"
updatedLabel: "Updated Sep 2020"
description: "A consolidated, multi-source open dataset of the COVID-19 outbreak in Kerala, maintained by CODD-K volunteers."
categories:
  - "Health"
formats:
  - "CSV"
  - "JSON"
downloads:
  - title: "Covid19Kerala.info-Data archive (v4.4.0)"
    description: "Versioned v4.4.0 outbreak dataset archive (CSV tables and Frictionless Data Package schemas) preserved on Zenodo"
    label: "Zenodo"
    url: "https://doi.org/10.5281/zenodo.3818096"
  - title: "CSV outbreak tables (data/csv/)"
    description: "Five tabular CSV resources (patient_data, district_data, sum_by_day, hotspots, and age) with JSON Table Schemas"
    format: "CSV"
    label: "View"
    url: "https://github.com/CODD-K/covid19kerala.info-data/tree/master/data/csv"
  - title: "datapackage.json"
    description: "Frictionless Data Package schema descriptor and resource index"
    format: "JSON"
    label: "View"
    url: "https://codd-k.github.io/covid19kerala.info-data/datapackage.json"
  - title: "covid19kerala.info-data repository"
    description: "Snapshot releases, changelog, schemas, and documentation on GitHub"
    label: "GitHub"
    url: "https://github.com/CODD-K/covid19kerala.info-data"
metadata:
  publisher: "CODD-K (Collective for Open Data Distribution-Keralam)"
  contributors: "Jijo Ulahannan, Nikhil Narayanan, Sooraj P Suresh, Nishad Thalhath, Sreekanth Chaliyeduth and CODD-K volunteers"
  source: "Directorate of Health Services (DHS) Kerala daily bulletins, COVID-19 Kerala Tracker (covid19kerala.info), public curation sheets"
  license: "ODC-BY 1.0"
  licenseUrl: "https://opendatacommons.org/licenses/by/1-0/"
  formats: "CSV, JSON"
  lastUpdated: "Sep 2020"
  coverage: "Kerala state, 14 districts, and LSGs (Jan–Aug 2020)"
  version: "4.4.0"
  identifier: "doi:10.5281/zenodo.3818096"
  identifierUrl: "https://doi.org/10.5281/zenodo.3818096"
  repository: "GitHub"
  repositoryUrl: "https://github.com/CODD-K/covid19kerala.info-data"
usage: |
  git clone https://github.com/CODD-K/covid19kerala.info-data.git
  # Frictionless Data Package: https://codd-k.github.io/covid19kerala.info-data/datapackage.json
  # CSV tables: data/csv/ (patient_data.csv, district_data.csv, sum_by_day.csv, hotspots.csv, age.csv)
citation: |
  Collective for Open Data Distribution-Keralam (CODD-K). “Covid19Kerala.info-Data: A collective open dataset of COVID-19 outbreak in the south Indian state of Kerala” (Version 4.4.0). https://doi.org/10.5281/zenodo.3818096. Licensed under ODC-BY 1.0.
---

A consolidated, multi-source open dataset documenting the COVID-19 outbreak in Kerala, created and maintained by volunteers of the Collective for Open Data Distribution-Keralam (CODD-K).

Structured following the Frictionless Tabular Data Package specification (`datapackage.json` and per-table `*-schema.json` descriptors), release `v4.4.0` (published September 5, 2020; snapshot dated August 20, 2020, with time-series records from January 30 through August 25, 2020) contains five CSV tables in `data/csv/`:

- `patient_data.csv` — individual patient case records
- `district_data.csv` — district-level case, recovery, death, and zone summaries across all 14 districts
- `sum_by_day.csv` — daily cumulative and summary metrics (confirmed, recovered, deceased, active, tested, imported vs. contact cases, and observation/hospitalisation counts)
- `hotspots.csv` — 1,543 hotspot and containment-zone entries mapped to Local Self-Governing (LSG) bodies (Panchayats, Municipalities, and Corporations)
- `age.csv` — age-group and gender breakdown of positive cases

Static snapshot releases were produced from publicly accessible Google Sheets compiled from daily Directorate of Health Services (DHS) Kerala bulletins, with concept DOI `10.5281/zenodo.3818096` (resolving to `v4.4.0` at `10.5281/zenodo.4015953`).
