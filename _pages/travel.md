---
layout: page
title: travel
permalink: /travel/
description: Places I have been and notes from the road.
nav: true
nav_order: 4
---

{% assign trips = site.travels | sort: "date" | reverse %}

<div class="projects">
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in trips %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
