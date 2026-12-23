---
layout: page
title: Reproducing Unseen Modality Interaction
description: A reproduction of a NeurIPS 2023 paper on the MSR-VTT video retrieval task.
importance: 3
category: research
github: https://github.com/gerasmark/Reproducing-Unseen-Modality-Interaction
---

A reproducibility study of [Learning Unseen Modality Interaction](https://arxiv.org/abs/2306.12795) (Zhang, Doughty and Snoek, NeurIPS 2023), focused on multimedia retrieval with the MSR-VTT dataset.

The released code was incomplete and covered a different dataset, so the work involved:

- writing the data loader, evaluation metrics and loss function changes for MSR-VTT, which has five more modalities than the dataset in the released code;
- adding a layer that the paper describes but the code was missing.

The results came close to those in the paper. The conclusion was that the retrieval claims are most likely valid, but the paper is not readily reproducible from the released code.

[Code and full report on GitHub](https://github.com/gerasmark/Reproducing-Unseen-Modality-Interaction)
