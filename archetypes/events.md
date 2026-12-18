---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ (time.AsTime .Date).Format "2006-01-02" }}
# end_date: "{{ (time.AsTime .Date).Format "2006-01-02" }}"
# dateText: "19 Dec 2026 · 9:00 AM – 5:00 PM IST"
# short_date: "19 Dec 2026"
location: ""
# featured: true
# short_location: ""
description: ""
image: ""
imageAlt: ""
# poster: true
types:
  - "Meetup"
actions:
  - label: "Event Page"
    url: ""
    variant: "primary"
---
