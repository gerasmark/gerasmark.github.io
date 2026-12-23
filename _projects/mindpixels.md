---
layout: page
title: MindPixels
description: EEG signals turned into images, with deep learning baselines for classification.
img: assets/img/projects/mindpixels.png
importance: 2
category: research
github: https://github.com/gerasmark/MindPixels-An-EEG-Image-Database
---

EEG signals are often converted to images before analysis, but few ready-made datasets of such images exist. MindPixels is a preprocessed database of EEG recordings encoded as images with Gramian Angular Fields, so the slow preprocessing work is already done.

To show how it can be used, the project includes deep learning baselines that classify focal and non-focal EEG signals from the images.

{% include figure.liquid path="assets/img/projects/mindpixels.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Gramian Angular Field images of a focal and a non-focal EEG signal" caption="A focal (left) and a non-focal (right) EEG signal as Gramian Angular Summation Field images." %}

[Code and data on GitHub](https://github.com/gerasmark/MindPixels-An-EEG-Image-Database)
