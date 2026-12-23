---
layout: page
title: MultiCover
description: Music cover generation across cultures and instruments, with two public datasets.
img: assets/img/projects/multicover.svg
importance: 1
category: research
related_publications: true
---

MultiCover generates instrumental covers of songs directly from audio. It started as my thesis at the National Technical University of Athens and became a paper {% cite markantonatos2026multicover %}.

It builds on Pop2Piano, a model for piano cover generation, and extends it in three directions:

- **Greek2Piano**: fine-tuned on a new dataset of Greek music.
- **Pop2Guitar**: adapted from piano to guitar covers.
- **Evaluation**: pre-trained cover identification and music understanding models are used to score the generated covers objectively.

## Datasets

| Dataset                                                                 | Pairs | Audio      | Content                                                                                              |
| ----------------------------------------------------------------------- | ----- | ---------- | ---------------------------------------------------------------------------------------------------- |
| [GreekSong2Piano](https://github.com/gerasmark/GreekSong2Piano-Dataset) | 659   | 41 hours   | Greek songs with piano covers, in audio and MIDI, labelled across 8 genres from Rembetiko to Hip Hop |
| [Pop2Guitar](https://github.com/gerasmark/Pop2Guitar-Dataset)           | 40    | 2.52 hours | Mostly Western pop songs with guitar covers, split for 5-fold cross-validation                       |
