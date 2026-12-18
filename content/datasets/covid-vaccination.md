---
title: "COVID-19 vaccination data, Kerala"
weight: 200
updated: "2024-10-21"
updatedLabel: "Updated Oct 2024"
description: "Daily state and district-level COVID-19 vaccination data for Kerala from the CoWIN dashboard, published as CSV time series and versioned snapshots."
categories:
  - "Health"
formats:
  - "CSV"
downloads:
  - title: "Kerala & district CSVs (vaccine_data/)"
    description: "Daily state and 14-district COVID-19 vaccination time series (Mar 2021 – Oct 2024) in CSV format"
    format: "CSV"
    label: "View"
    url: "https://github.com/opendatakerala/Covid-Vaccination/tree/main/vaccine_data"
  - title: "CoWIN Kerala vaccination release (v1.3)"
    description: "Tagged snapshot covering March 8, 2021 to November 17, 2022 across Kerala and all 14 districts"
    format: "CSV"
    label: "GitHub"
    url: "https://github.com/opendatakerala/Covid-Vaccination/releases/tag/1.3"
  - title: "Covid-Vaccination repository"
    description: "CoWIN harvesting scripts, archived CSVs, and versioned releases (1.0–1.3) on GitHub"
    label: "GitHub"
    url: "https://github.com/opendatakerala/Covid-Vaccination"
metadata:
  publisher: "OpenDataKerala Community"
  contributors: "Jinoy Tom Jacob, Athul R T, and OpenDataKerala volunteers"
  source: "CoWIN Dashboard (dashboard.cowin.gov.in) / CoWIN API"
  license: "ODbL"
  licenseUrl: "https://opendatacommons.org/licenses/odbl/"
  formats: "CSV"
  lastUpdated: "Oct 2024"
  coverage: "Kerala state and 14 districts (Mar 2021 – Oct 2024)"
  version: "1.3"
  repository: "GitHub"
  repositoryUrl: "https://github.com/opendatakerala/Covid-Vaccination"
usage: |
  git clone https://github.com/opendatakerala/Covid-Vaccination.git
  # Daily state & district CSVs: vaccine_data/kerala.csv (and <District>.csv)
  # Release v1.3 (through Nov 17, 2022): https://github.com/opendatakerala/Covid-Vaccination/releases/tag/1.3
citation: |
  OpenDataKerala Community. “COVID-19 vaccination data, Kerala” (Release 1.3). https://github.com/opendatakerala/Covid-Vaccination. Licensed under ODbL.
---

Open COVID-19 vaccination dataset for Kerala state and its 14 districts, compiled from the official CoWIN dashboard and API (`dashboard.cowin.gov.in`) by OpenDataKerala volunteers.

The `vaccine_data/` directory provides daily CSV time series from March 8, 2021 to October 20, 2024 (last updated October 21, 2024; last non-zero daily vaccination increment recorded on June 28, 2024), while tagged GitHub releases (`1.0` through `1.3`) preserve milestone snapshots through November 17, 2022.

Records track daily vaccinations, recipient gender breakdowns (`male`, `female`, `others`), cumulative dose totals (`Total dose 1`, `Total dose 2`, `Total Precuation dose`, `total`), and vaccine types (`covishield`, `covaxin`, `sputnik`, `zycov`, `corbevax`, `covovax`, `gemcovacc`, `gemcovacc_om`), supporting public-health research, journalism, and Wikimedia Commons tabular charts.
