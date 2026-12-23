---
layout: page
title: Morning Brief
description: A daily Greek news briefing, clustered, ranked and summarised with LLMs.
img: assets/img/projects/morning-brief.svg
importance: 1
category: applications
github: https://github.com/gerasmark/morning-brief
---

Morning Brief collects articles from many Greek news sources and turns them into one short daily briefing.

{% include figure.liquid path="assets/img/projects/morning-brief.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Morning Brief daily overview page" %}

## How it works

1. Fetches articles from RSS, sitemap and JSON feeds, and removes duplicates.
2. Groups articles about the same story, then ranks the groups by coverage, freshness, impact and source weight.
3. Writes summaries of the top stories and of strikes with a configurable LLM provider.
4. Adds weather, name days and a quote of the day.
5. Publishes the briefing on a daily schedule, with optional email delivery.

It can be read in a web app or from the terminal.

**Built with:** FastAPI, React, SQLite, APScheduler

[Code on GitHub](https://github.com/gerasmark/morning-brief)
