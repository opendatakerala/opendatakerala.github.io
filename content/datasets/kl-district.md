---
title: "Local body boundaries"
weight: 300
updated: "2021-06-01"
updatedLabel: "Updated Jun 2021"
description: "Boundaries of Kerala’s districts, retrieved from OpenStreetMap and maintained as a snapshot by Open Data Kerala volunteers."
categories:
  - "Boundaries"
  - "Maps"
formats:
  - "GeoJSON"
  - "JSON"
downloads:
  - title: "Kerala_districts.geojson"
    description: "District boundary polygons of Kerala in GeoJSON format"
    format: "GeoJSON"
    label: "View"
    url: "https://github.com/opendatakerala/kl_district/blob/main/Kerala_districts.geojson"
  - title: "Kerala_districts.json"
    description: "District boundary geometry and attributes in JSON format"
    format: "JSON"
    label: "View"
    url: "https://github.com/opendatakerala/kl_district/blob/main/Kerala_districts.json"
  - title: "kl_district repository"
    description: "Source snapshot, documentation, and issue tracker on GitHub"
    label: "GitHub"
    url: "https://github.com/opendatakerala/kl_district"
metadata:
  publisher: "OpenDataKerala Community"
  contributors: "Naveen Francis, Manoj Karingamadathil, Ark Arjun"
  source: "OpenStreetMap (OSM)"
  license: "ODbL"
  licenseUrl: "https://opendatacommons.org/licenses/odbl/"
  formats: "GeoJSON, JSON"
  lastUpdated: "Jun 2021"
  coverage: "14 districts of Kerala"
  repository: "GitHub"
  repositoryUrl: "https://github.com/opendatakerala/kl_district"
usage: |
  import geopandas as gpd
  gdf = gpd.read_file("https://raw.githubusercontent.com/opendatakerala/kl_district/main/Kerala_districts.geojson")
  gdf.plot()
citation: |
  OpenDataKerala Community. “Kerala district boundaries.” https://github.com/opendatakerala/kl_district. Licensed under ODbL.
---

Administrative boundary data for all 14 districts of Kerala, retrieved from OpenStreetMap and published as a clean geospatial snapshot by OpenDataKerala volunteers.

The dataset is maintained as an open reference for civic mapping, GIS analysis, and web visualizations. If you spot mapping or boundary discrepancies, you can contribute fixes directly on [OpenStreetMap](https://www.openstreetmap.org) or report them in the GitHub repository.
