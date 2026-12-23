---
layout: page
title: Greek Jobs
description: An interactive map of the Greek labour market, built on official statistics.
img: assets/img/projects/greek-jobs-treemap.png
importance: 2
category: applications
github: https://github.com/gerasmark/greek-jobs
---

A labour-market explorer for Greece, inspired by Andrej Karpathy's [jobs](https://github.com/karpathy/jobs) project but built on Greek official sources. A treemap sizes each occupation group by employment and colours it by either employment change or estimated exposure to AI.

{% include figure.liquid path="assets/img/projects/greek-jobs-treemap.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Treemap of Greek occupation groups with a detail panel" %}

## Data sources

- **ELSTAT** Labour Force Survey, for employment totals and occupation history
- **ELSTAT** job vacancies, for demand by sector
- **DYPA**, for registered unemployment
- **ERGANI**, for the latest employment-flow reports

Python scripts download and normalise the data, then build a static site.

[Code on GitHub](https://github.com/gerasmark/greek-jobs)
