---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
weight: 50
updated: "{{ (time.AsTime .Date).Format "2006-01-02" }}"
updatedLabel: "Updated {{ (time.AsTime .Date).Format "Jan 2006" }}"
description: ""
categories:
  - "Maps"
formats:
  - "CSV"
downloads:
  - title: ""
    description: ""
    format: "CSV"
    label: "View"
    url: ""
metadata:
  publisher: "OpenDataKerala Community"
  contributors: "OpenDataKerala volunteers"
  source: ""
  license: "ODbL"
  licenseUrl: "https://opendatacommons.org/licenses/odbl/"
  formats: "CSV"
  lastUpdated: "{{ (time.AsTime .Date).Format "Jan 2006" }}"
  coverage: "Kerala"
  version: ""
  identifier: ""
  identifierUrl: ""
  repository: "GitHub"
  repositoryUrl: ""
usage: ""
citation: ""
---

Write a detailed overview of the dataset, how it was compiled, and who it is intended for.
