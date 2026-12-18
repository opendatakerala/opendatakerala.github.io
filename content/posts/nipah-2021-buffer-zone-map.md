---
title: "Nipah 2021 Epicentre - 3 Kilometers Buffer Zone Map"
date: 2021-09-07
author: "jaisen"
description: "How open ward boundary data on OpenStreetMap and QGIS enabled rapid creation of an actionable 3 km containment buffer zone map during the 2021 Kozhikode Nipah outbreak."
image: "assets/blog-nipah-map.jpg"
imageAlt: "3 kilometers buffer zone map around the 2021 Nipah outbreak epicentre in Kozhikode"
tags:
  - "#Nipah"
  - "#OSMKerala"
  - "#OpenStreetMap"
aliases:
  - "/posts/nipah-2021-buffer-zone-map.html"
---
*Blog post by [Jaisen Nedumpala](https://wiki.openstreetmap.org/wiki/User:Jaisuvyas)*

I too came to know about the [Nipah epidemic 2021 outbreak](https://en.wikipedia.org/wiki/2021_Nipah_virus_outbreak_in_Kerala) at Chathamangalam for the first time from the news media, like everyone else. I was on quarantine and medication at home, being a panchayat secretary without any official charges at the time after testing positive for COVID-19 along with my family.

I saw the first proceedings issued by the [District Collector](https://kozhikode.nic.in/collectorate/) in the local authority secretaries' WhatsApp group on 05/09/2021. The order declared containment zones in Chathamangalam Grama Panchayat and adjacent wards of Mukkam Municipality and Kodiyathur Grama Panchayat within a 3-kilometer proximity—but the exact ward boundaries where restrictions applied were not yet clearly delineated.

## Rapid mapping with QGIS and OpenStreetMap

On the afternoon of 05/09/2021, Sri. Abdul Latheef, Panchayat Deputy Director, Kozhikode, called and asked whether I could prepare a map showing the wards falling within a 3-kilometer radius of the epicentre. Remembering the [panchayat boundaries](/posts/releasing-lsgi-kerala-map-data/) and the ward boundary data mapped by Heinz_V and OSM Kerala contributors on OpenStreetMap, I opened QGIS and used QuickOSM to pull ward data within 4 kilometers of the epicentre.

After marking the epicentre and generating a 3-kilometer buffer zone using Geoprocessing Tools, I composed the map and sent it along with a spreadsheet of affected wards to the Panchayat Deputy Director by evening.

![Nipah outbreak 2021 Kozhikode 3 kilometers buffer zone map around the epicentre](/assets/blog-nipah-map.jpg "Nipah outbreak 2021 Kozhikode — 3 kilometers buffer zone map around the epicentre by Jaisen Nedumpala (CC BY-SA 4.0, via Wikimedia Commons)")

The next day on 06/09/2021, the District Collector issued revised proceedings that clearly specified the wards, enabling local bodies to plan coordinated containment actions immediately.

> "Even if maps aren't the only solution for everything, the ability of maps is remarkable in bringing clarity to important administrative processes. Special thanks to Heinz and fellow OpenStreetMap contributors for tirelessly integrating the ward-level data of Kerala into OpenStreetMap."

### References

1. [Proceedings of District Collector dated 05/09/2021 (Internet Archive)](https://archive.org/details/nipha-kozhikkode-dc-05-sep-2021)
2. [Proceedings of District Collector dated 06/09/2021 (Internet Archive)](https://archive.org/details/nipha-kozhikkode-dc-06-sep-2021)
3. [Buffer Zone Map on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nipah_outbreak_2021_Kozhikode_-_3_kilometers_buffer_zone_map_around_the_epicentre.pdf)
