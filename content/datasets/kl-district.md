---
title: "Kerala District Boundaries"
weight: 300
updated: "2021-06-27"
updatedLabel: "Updated Jun 2021"
description: "Boundaries of Kerala’s 14 districts, retrieved from OpenStreetMap and maintained as a snapshot by Open Data Kerala volunteers."
categories:
  - "Boundaries"
  - "Maps"
formats:
  - "GeoJSON"
  - "JSON"
downloads:
  - title: "Kerala_districts.geojson"
    description: "Overpass GeoJSON export of Kerala's 14 district boundary relations and constituent geometries"
    format: "GeoJSON"
    label: "View"
    url: "https://github.com/opendatakerala/kl_district/blob/main/Kerala_districts.geojson"
  - title: "Kerala_districts.json"
    description: "TopoJSON topology of Kerala district boundaries stored in JSON format"
    format: "JSON"
    label: "View"
    url: "https://github.com/opendatakerala/kl_district/blob/main/Kerala_districts.json"
  - title: "kl_district repository"
    description: "Source snapshot, v1.0 pre-release, documentation, and issue tracker on GitHub"
    label: "GitHub"
    url: "https://github.com/opendatakerala/kl_district"
metadata:
  publisher: "OpenDataKerala Community"
  contributors: "Naveen Francis, Manoj Karingamadathil, Ark Arjun"
  source: "OpenStreetMap (OSM)"
  license: "ODbL"
  licenseUrl: "https://opendatacommons.org/licenses/odbl/"
  formats: "GeoJSON, JSON (TopoJSON)"
  lastUpdated: "Jun 2021"
  coverage: "14 districts of Kerala"
  version: "v1.0"
  repository: "GitHub"
  repositoryUrl: "https://github.com/opendatakerala/kl_district"
usage: |
  import geopandas as gpd
  gdf = gpd.read_file("https://raw.githubusercontent.com/opendatakerala/kl_district/main/Kerala_districts.geojson")
  districts = gdf[gdf["@id"].str.startswith("relation/", na=False)]
  districts.plot()
citation: |
  OpenDataKerala Community. “Kerala District Boundaries” (v1.0). https://github.com/opendatakerala/kl_district. Licensed under ODbL.
---

Administrative boundary data for all 14 districts of Kerala, extracted from OpenStreetMap (June 2021) via Overpass and published as a `v1.0` pre-release snapshot by OpenDataKerala volunteers.

`Kerala_districts.geojson` provides `admin_level=5` boundary polygons for the 14 districts along with constituent OSM ways, Wikidata QIDs, Wikipedia links, and multilingual names, while `Kerala_districts.json` provides the boundary topology in TopoJSON format. If you spot mapping or boundary discrepancies, you can contribute fixes directly on [OpenStreetMap](https://www.openstreetmap.org) or report them in the GitHub repository.
