---
layout: page
title: travel
permalink: /travel/
description: Places I have been and notes from the road.
nav: true
nav_order: 4
_styles: >
  .term {
    --bg: #0b1016;
    --dim: #5d7282;
    --code: #3fb37f;
    --place: #ffb454;
    --text: #d5dee6;
    background: var(--bg);
    border: 1px solid #26323d;
    border-radius: 8px;
    color: var(--text);
    font: 13px/1.5 Menlo, Consolas, "Roboto Mono", monospace;
    overflow: hidden;
  }
  /* the theme colours these elements itself, which is unreadable on the dark window */
  .term :where(div, span, p, strong, em, li) { color: inherit; }
  .term a { color: #7fd1e0; }
  .term-bar, .term-prompt { padding: 0.6rem 0.9rem; }
  .term-bar { border-bottom: 1px solid #26323d; color: var(--dim); }
  .term-screen { position: relative; height: 62vh; min-height: 400px; }
  .term-screen canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .term button {
    padding: 0;
    background: none;
    border: 0;
    color: inherit;
    cursor: pointer;
    font: inherit;
  }
  .term button:focus-visible { outline: 2px solid var(--place); outline-offset: 3px; }
  .term strong { font-weight: bold; }
  .term .term-pin {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 5px;
    background: var(--bg);
    color: var(--place);
    transform: translate(-10px, -50%);
    white-space: nowrap;
  }
  .term .term-pin::before {
    content: "";
    flex: none;
    width: 9px;
    height: 16px;
    background: var(--place);
    animation: term-blink 1.1s steps(1) infinite;
  }
  .term .term-pin.left { flex-direction: row-reverse; transform: translate(calc(-100% + 10px), -50%); }
  .term.world .term-pin:not(:hover, :focus-visible, .open) { gap: 0; font-size: 0; background: none; }
  .term .term-pin:hover, .term .term-pin.open { z-index: 2; }
  .term .term-pin:hover, .term .term-pin.open { background: var(--place); color: var(--bg); }
  .term .term-pin:hover::before, .term .term-pin.open::before { background: var(--bg); }
  @keyframes term-blink { 50% { opacity: 0.35; } }
  .term-file {
    position: absolute;
    right: 14px;
    bottom: 14px;
    width: 300px;
    max-width: calc(100% - 28px);
    background: var(--bg);
    border: 1px solid var(--place);
    z-index: 3;
  }
  .term-file[hidden] { display: none; }
  .term-file-bar {
    display: flex;
    justify-content: space-between;
    padding: 0.3rem 0.7rem;
    background: var(--place);
    color: var(--bg);
  }
  .term .term-file-bar, .term .term-file-bar * { color: #0b1016; }
  .term-file figure { margin: 0; }
  .term-file img { display: block; width: 100%; height: 170px; object-fit: cover; }
  .term-file .travel-text { padding: 0.7rem; }
  .term-file h3 { margin: 0; color: var(--place); font: inherit; font-weight: bold; }
  .term-file h3::before { content: "# "; }
  .term-file p { margin: 0.4rem 0 0; }
  .term-file .travel-date { color: var(--dim); }
  .term-prompt { border-top: 1px solid #26323d; }
  .term-prompt .path { color: var(--code); }
  .term-prompt button { margin-right: 1.2rem; color: var(--place); }
  .term-prompt button[aria-pressed="true"] { text-decoration: underline; text-underline-offset: 4px; }
  @media (prefers-reduced-motion: reduce) { .term .term-pin::before { animation: none; } }
---

{% assign trips = site.travels | sort: "date" | reverse %}

<div class="term" id="travel-map" data-land="{{ '/assets/json/land.json' | relative_url }}" data-source="{{ '/assets/js/travel-map.js' | relative_url }}">
  <div class="term-bar">gerasimos@athens: ~/travel</div>
  <div class="term-screen">
    <canvas aria-hidden="true"></canvas>
    <div class="term-file" hidden>
      <div class="term-file-bar"><span></span><button type="button" aria-label="Close">[x]</button></div>
      <div class="term-file-body"></div>
    </div>
  </div>
  <div class="term-prompt">
    <span class="path">~/travel $</span> map
    {% if trips.size > 0 %}
    <button type="button" data-view="trips" aria-pressed="true">--my-trips</button><button type="button" data-view="world" aria-pressed="false">--world</button>
    {% else %}
      --world <span class="path"># first places coming soon</span>
    {% endif %}
  </div>
</div>

{% for trip in trips %}

<template class="travel-place" data-lat="{{ trip.lat }}" data-lng="{{ trip.lng }}" data-title="{{ trip.title | escape }}">
  {% if trip.img %}
    {% include figure.liquid path=trip.img sizes="300px" loading="eager" alt=trip.title %}
  {% endif %}
  <div class="travel-text">
    <h3>{{ trip.title }}</h3>
    <div class="travel-date">{{ trip.date | date: "%B %Y" }}</div>
    {{ trip.content }}
  </div>
</template>
{% endfor %}

<script defer src="{{ '/assets/js/travel-map.js' | relative_url | bust_file_cache }}"></script>
