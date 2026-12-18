---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ (time.AsTime .Date).Format "2006-01-02" }}
author: "odk"
description: ""
image: ""
imageAlt: ""
# featured: true
tags:
  - "#OpenData"
  - "#OpenDataKerala"
---

![Alt text](/assets/your-image.jpg "Optional caption")

Write your post in Markdown here.
