---
layout: page
title: Reproducing Unseen Modality Interaction
description: A reproduction of a NeurIPS 2023 paper on the MSR-VTT video retrieval task.
img: assets/img/projects/unseen-modality-interaction.svg
importance: 3
category: research
github: https://github.com/gerasmark/Reproducing-Unseen-Modality-Interaction
---

A reproducibility study of [Learning Unseen Modality Interaction](https://arxiv.org/abs/2306.12795) (Zhang, Doughty and Snoek, NeurIPS 2023), focused on multimedia retrieval with the MSR-VTT dataset. The paper proposes a way to learn from data where some modalities, such as sound or speech, are missing, and to handle combinations of modalities that the model never saw in training.

Our results came close to the paper's: an average mean rank of 69.5, against 66.2 in the paper and 72.2 for the next best method. We concluded that its claims about retrieval are most likely valid, but that the paper is not readily reproducible from the released code.

Written in March 2024 with Odyssefs Drys-Pentzakis, Konstantinos Katsigiannis and Odyssefs Georgios Konias.

[Read the report (PDF)](https://github.com/gerasmark/Reproducing-Unseen-Modality-Interaction/blob/main/Paper.pdf) · [Code on GitHub](https://github.com/gerasmark/Reproducing-Unseen-Modality-Interaction)

## Scope

The original paper covers three datasets: EPIC-KITCHENS, a robotics dataset and MSR-VTT. The first alone needed three NVIDIA RTX A6000 GPUs, so we chose MSR-VTT, which has the lowest computing needs. Our conclusions apply only to the retrieval part of the paper.

## The dataset

MSR-VTT is a collection of 10,000 YouTube videos with 200,000 text descriptions. It has seven modalities: RGB video, audio, object, scene, face, OCR and speech. As in the paper, we used the ready-made features for each modality from Liu et al.

| Split      | Videos | Modalities                  |
| :--------- | -----: | :-------------------------- |
| Training 1 |  1,702 | RGB, audio, OCR and speech  |
| Training 2 |  4,811 | RGB, object, scene and face |
| Validation |    127 | all                         |
| Test       |    765 | all                         |

RGB is in both training sets because some of the other modalities are missing or noisy.

## How the model works

1. **Encoding.** Each modality has its own encoder. Here, the ready-made features take that role.
2. **Projection.** The features have different shapes, so a projection module of six transformer layers, each with 8 heads and a hidden dimension of 256, brings them into a common space.
3. **Alignment.** An alignment loss pulls the features of all modalities together. The aligned features of the available modalities are then added up.
4. **Two branches.** One branch learns from the true labels and the other from pseudo-labels, which reduces overfitting to particular combinations of modalities. The final prediction is the average of the two.

The training objective adds up three losses:

$$
L = \lambda L_{\text{align}} + L_{\text{supervised}} + \alpha L_{\text{pseudo}}
$$

**Alignment loss.** The model learns 128 tokens of dimension 256. The average feature $$\bar{f}_m$$ of each modality is pushed towards the closest token $$u_{n_m}$$:

$$
L_{\text{align}} = \sum_{m \in M_1} \lVert \bar{f}_m - u_{n_m} \rVert_2^2
$$

**Pseudo-labels.** Some modalities say more than others, and training on the true labels alone overfits the less informative ones. The authors make pseudo-labels by training on one modality at a time and averaging the last 20 epochs. Neither the labels nor the code for them was available, so we used a simpler version: train on one modality for 50 epochs and keep the final output. For each sample, we then pick the pseudo-label closest to the true label by cosine similarity.

## What we had to build

The released code covered only EPIC-KITCHENS and did not run. For MSR-VTT, we:

- wrote the data loaders, including custom loading of the feature files;
- extended the input from two modalities to seven, each with its own shape, and changed the alignment loss to cover them all;
- added a fully connected layer that the paper describes but the code was missing;
- added a fully connected layer per modality to get the right output shapes;
- replaced the triplet loss with a max margin ranking loss over the whole batch, inspired by Miech et al.;
- wrote the evaluation metrics and the pseudo-label step.

**Training setup.** 50 epochs, batch size 128 and a learning rate of 0.01, as in the paper, with $$\alpha = 1$$, $$\lambda = 0.001$$ and feature tokens of length 16. We trained on an NVIDIA P100 through Kaggle, which took less than half an hour. The authors used an RTX 2080 Ti.

## Results

**R@k** is the share of cases where a correct match is in the top k results, so higher is better. **MdR** and **MnR** are the median and mean rank of the first correct match, so lower is better.

<div class="table-responsive">
<table class="table table-sm">
<thead>
<tr><th rowspan="2">Method</th><th colspan="5" class="text-center">Text to video</th><th colspan="5" class="text-center">Video to text</th></tr>
<tr><th scope="col" class="text-right">R@1 ↑</th><th scope="col" class="text-right">R@5 ↑</th><th scope="col" class="text-right">R@10 ↑</th><th scope="col" class="text-right">MdR ↓</th><th scope="col" class="text-right">MnR ↓</th><th scope="col" class="text-right">R@1 ↑</th><th scope="col" class="text-right">R@5 ↑</th><th scope="col" class="text-right">R@10 ↑</th><th scope="col" class="text-right">MdR ↓</th><th scope="col" class="text-right">MnR ↓</th></tr>
</thead>
<tbody>
<tr><td>Late fusion</td><td class="text-right">5.2</td><td class="text-right">16.9</td><td class="text-right">27.7</td><td class="text-right">32.0</td><td class="text-right">72.1</td><td class="text-right">5.4</td><td class="text-right">17.6</td><td class="text-right">26.5</td><td class="text-right">31.0</td><td class="text-right">72.4</td></tr>
<tr><th colspan="11">Modality-complete methods</th></tr>
<tr><td>Gabeur et al.</td><td class="text-right">3.5</td><td class="text-right">15.8</td><td class="text-right">26.1</td><td class="text-right">35.0</td><td class="text-right">76.5</td><td class="text-right">2.5</td><td class="text-right">11.2</td><td class="text-right">18.6</td><td class="text-right">47.0</td><td class="text-right">101.1</td></tr>
<tr><td>Nagrani et al.</td><td class="text-right">3.8</td><td class="text-right">16.1</td><td class="text-right">25.6</td><td class="text-right">35.0</td><td class="text-right">75.2</td><td class="text-right">2.8</td><td class="text-right">12.1</td><td class="text-right">18.6</td><td class="text-right">46.0</td><td class="text-right">97.2</td></tr>
<tr><td>Wang et al.</td><td class="text-right">3.5</td><td class="text-right">16.1</td><td class="text-right">25.9</td><td class="text-right">35.0</td><td class="text-right">76.6</td><td class="text-right">3.1</td><td class="text-right">11.6</td><td class="text-right">19.0</td><td class="text-right">46.0</td><td class="text-right">98.9</td></tr>
<tr><th colspan="11">Modality-incomplete methods</th></tr>
<tr><td>Shvetsova et al.</td><td class="text-right">5.1</td><td class="text-right">16.9</td><td class="text-right">27.5</td><td class="text-right">33.0</td><td class="text-right">72.5</td><td class="text-right">5.6</td><td class="text-right">17.2</td><td class="text-right">25.9</td><td class="text-right">31.0</td><td class="text-right">72.0</td></tr>
<tr><td>Recasens et al.</td><td class="text-right">5.0</td><td class="text-right">17.1</td><td class="text-right">28.2</td><td class="text-right">33.0</td><td class="text-right">73.2</td><td class="text-right">5.2</td><td class="text-right">17.4</td><td class="text-right">26.5</td><td class="text-right">30.0</td><td class="text-right">71.2</td></tr>
<tr><th colspan="11">Unseen modality interaction</th></tr>
<tr><td>Original paper</td><td class="text-right">6.0</td><td class="text-right">19.2</td><td class="text-right">30.5</td><td class="text-right">28.0</td><td class="text-right">66.4</td><td class="text-right">6.3</td><td class="text-right">18.9</td><td class="text-right">29.0</td><td class="text-right">27.0</td><td class="text-right">65.9</td></tr>
<tr><td><strong>Our reproduction</strong></td><td class="text-right"><strong>3.9</strong></td><td class="text-right"><strong>14.4</strong></td><td class="text-right"><strong>25.1</strong></td><td class="text-right"><strong>37.0</strong></td><td class="text-right"><strong>77.8</strong></td><td class="text-right"><strong>7.2</strong></td><td class="text-right"><strong>21.2</strong></td><td class="text-right"><strong>30.7</strong></td><td class="text-right"><strong>25.0</strong></td><td class="text-right"><strong>61.2</strong></td></tr>
</tbody>
</table>
</div>

From video to text, our reproduction did better than the original paper on every metric. From text to video it did worse on every metric, most clearly on the two rank metrics. Averaged over both directions, our mean rank was 69.5, between the paper's 66.2 and the 72.2 of Recasens et al.

### What each loss adds

| Losses                      | Average MnR ↓ |
| :-------------------------- | ------------: |
| Supervised                  |         69.55 |
| Supervised + align          |         69.50 |
| Supervised + align + pseudo |         69.50 |

In our final setup, the two extra losses changed the average mean rank very little.

### Testing with missing modalities

Here the test set is limited to some of the modalities. The values are average mean ranks, so lower is better.

<div class="table-responsive">
<table class="table table-sm">
<thead>
<tr><th>Modalities at test time</th><th scope="col" class="text-right">Gabeur et al.</th><th scope="col" class="text-right">Nagrani et al.</th><th scope="col" class="text-right">Wang et al.</th><th scope="col" class="text-right">Shvetsova et al.</th><th scope="col" class="text-right">Recasens et al.</th><th scope="col" class="text-right">Original paper</th><th scope="col" class="text-right">Ours</th></tr>
</thead>
<tbody>
<tr><td>RGB, audio, OCR, speech</td><td class="text-right">90.6</td><td class="text-right">89.7</td><td class="text-right">90.0</td><td class="text-right">90.6</td><td class="text-right">90.5</td><td class="text-right">79.4</td><td class="text-right"><strong>79.9</strong></td></tr>
<tr><td>RGB, object, scene, face</td><td class="text-right">89.1</td><td class="text-right">88.8</td><td class="text-right">88.9</td><td class="text-right">89.3</td><td class="text-right">89.4</td><td class="text-right">80.3</td><td class="text-right"><strong>74.3</strong></td></tr>
<tr><td>RGB, object, speech, OCR</td><td class="text-right">92.4</td><td class="text-right">90.2</td><td class="text-right">91.5</td><td class="text-right">78.1</td><td class="text-right">77.4</td><td class="text-right">70.2</td><td class="text-right"><strong>72.9</strong></td></tr>
<tr><td>RGB, scene, audio, OCR</td><td class="text-right">91.0</td><td class="text-right">89.9</td><td class="text-right">90.7</td><td class="text-right">75.3</td><td class="text-right">74.2</td><td class="text-right">70.3</td><td class="text-right"><strong>86.9</strong></td></tr>
<tr><td>RGB, scene, speech</td><td class="text-right">95.6</td><td class="text-right">94.5</td><td class="text-right">95.1</td><td class="text-right">80.2</td><td class="text-right">79.3</td><td class="text-right">74.3</td><td class="text-right"><strong>90.9</strong></td></tr>
<tr><td>RGB, object, audio</td><td class="text-right">96.1</td><td class="text-right">96.0</td><td class="text-right">96.3</td><td class="text-right">82.1</td><td class="text-right">80.3</td><td class="text-right">76.9</td><td class="text-right"><strong>73.2</strong></td></tr>
<tr><td>RGB, speech</td><td class="text-right">98.3</td><td class="text-right">98.0</td><td class="text-right">98.8</td><td class="text-right">84.6</td><td class="text-right">83.0</td><td class="text-right">81.4</td><td class="text-right"><strong>89.4</strong></td></tr>
<tr><td>RGB, audio</td><td class="text-right">98.0</td><td class="text-right">97.3</td><td class="text-right">98.4</td><td class="text-right">85.3</td><td class="text-right">84.5</td><td class="text-right">79.8</td><td class="text-right"><strong>88.5</strong></td></tr>
</tbody>
</table>
</div>

Some combinations work far better than others, and none matches testing with all modalities. We did better than the paper on two combinations, came within three ranks on two more, and fell clearly behind on the other four. This hints at which modalities are poorly represented or need more training.

## How we got there

We improved the model step by step, with four main changes:

- **Better text embeddings.** We moved from Word2Vec to OpenAI embeddings of the captions. On its own this gave mixed results; the gains came together with the next changes.
- **Random captions.** At first we trained on the first caption of each video only. Later we picked one at random each time.
- **A smaller margin.** Lowering the margin of the ranking loss from 1 to about 0.094 gave the largest gain.
- **All modalities.** Adding the object modality improved the results again.

<div class="table-responsive">
<table class="table table-sm">
<thead>
<tr><th rowspan="2">Training setup</th><th colspan="5" class="text-center">Text to video</th><th colspan="5" class="text-center">Video to text</th><th rowspan="2" class="text-right">Best validation loss</th></tr>
<tr><th scope="col" class="text-right">R@1 ↑</th><th scope="col" class="text-right">R@5 ↑</th><th scope="col" class="text-right">R@10 ↑</th><th scope="col" class="text-right">MdR ↓</th><th scope="col" class="text-right">MnR ↓</th><th scope="col" class="text-right">R@1 ↑</th><th scope="col" class="text-right">R@5 ↑</th><th scope="col" class="text-right">R@10 ↑</th><th scope="col" class="text-right">MdR ↓</th><th scope="col" class="text-right">MnR ↓</th></tr>
</thead>
<tbody>
<tr><th colspan="12">Word2Vec embeddings, no object modality</th></tr>
<tr><td>Supervised</td><td class="text-right">2.7</td><td class="text-right">10.6</td><td class="text-right">19.0</td><td class="text-right">44.0</td><td class="text-right">97.1</td><td class="text-right">3.0</td><td class="text-right">11.9</td><td class="text-right">20.4</td><td class="text-right">51.0</td><td class="text-right">111.6</td><td class="text-right">0.81635</td></tr>
<tr><td>Supervised + align</td><td class="text-right">2.5</td><td class="text-right">8.8</td><td class="text-right">15.6</td><td class="text-right">69.0</td><td class="text-right">141.0</td><td class="text-right">3.4</td><td class="text-right">11.6</td><td class="text-right">18.0</td><td class="text-right">52.0</td><td class="text-right">122.7</td><td class="text-right">0.85370</td></tr>
<tr><td>Supervised + pseudo</td><td class="text-right">3.4</td><td class="text-right">11.0</td><td class="text-right">20.5</td><td class="text-right">44.0</td><td class="text-right">96.7</td><td class="text-right">2.2</td><td class="text-right">12.0</td><td class="text-right">19.9</td><td class="text-right">50.0</td><td class="text-right">111.4</td><td class="text-right">0.81740</td></tr>
<tr><td>Supervised, random captions</td><td class="text-right">2.6</td><td class="text-right">9.9</td><td class="text-right">18.7</td><td class="text-right">46.0</td><td class="text-right">99.6</td><td class="text-right">3.9</td><td class="text-right">12.7</td><td class="text-right">20.4</td><td class="text-right">41.0</td><td class="text-right">99.3</td><td class="text-right">0.81582</td></tr>
<tr><th colspan="12">OpenAI embeddings, no object modality</th></tr>
<tr><td>Supervised</td><td class="text-right">3.4</td><td class="text-right">10.3</td><td class="text-right">17.8</td><td class="text-right">53.0</td><td class="text-right">112.0</td><td class="text-right">4.1</td><td class="text-right">13.7</td><td class="text-right">21.8</td><td class="text-right">46.0</td><td class="text-right">105.7</td><td class="text-right">0.86306</td></tr>
<tr><th colspan="12">OpenAI embeddings, margin of 0.094, no object modality</th></tr>
<tr><td>Supervised</td><td class="text-right">3.7</td><td class="text-right">11.9</td><td class="text-right">20.7</td><td class="text-right">42.0</td><td class="text-right">91.9</td><td class="text-right">5.5</td><td class="text-right">18.3</td><td class="text-right">28.1</td><td class="text-right">30.0</td><td class="text-right">71.3</td><td class="text-right">0.03814</td></tr>
<tr><td>Supervised + align</td><td class="text-right">3.7</td><td class="text-right">11.9</td><td class="text-right">20.7</td><td class="text-right">43.0</td><td class="text-right">91.7</td><td class="text-right">5.5</td><td class="text-right">17.9</td><td class="text-right">28.4</td><td class="text-right">30.0</td><td class="text-right">71.2</td><td class="text-right">0.03528</td></tr>
<tr><td>Supervised + align + pseudo</td><td class="text-right">4.1</td><td class="text-right">13.5</td><td class="text-right">20.7</td><td class="text-right">36.0</td><td class="text-right">84.7</td><td class="text-right">5.6</td><td class="text-right">19.5</td><td class="text-right">28.2</td><td class="text-right">31.0</td><td class="text-right">70.8</td><td class="text-right">0.03372</td></tr>
<tr><th colspan="12">OpenAI embeddings, margin of 0.094, all modalities</th></tr>
<tr><td>Supervised</td><td class="text-right">3.8</td><td class="text-right">14.4</td><td class="text-right">24.8</td><td class="text-right">37.0</td><td class="text-right">78.0</td><td class="text-right">7.2</td><td class="text-right">21.2</td><td class="text-right">30.8</td><td class="text-right">25.0</td><td class="text-right">61.1</td><td class="text-right">0.03111</td></tr>
<tr><td>Supervised + align</td><td class="text-right">3.9</td><td class="text-right">14.4</td><td class="text-right">25.1</td><td class="text-right">37.0</td><td class="text-right">77.8</td><td class="text-right">7.2</td><td class="text-right">21.2</td><td class="text-right">30.7</td><td class="text-right">25.0</td><td class="text-right">61.2</td><td class="text-right">0.03108</td></tr>
<tr><td><strong>Supervised + align + pseudo</strong></td><td class="text-right"><strong>3.9</strong></td><td class="text-right"><strong>14.4</strong></td><td class="text-right"><strong>25.1</strong></td><td class="text-right"><strong>37.0</strong></td><td class="text-right"><strong>77.8</strong></td><td class="text-right"><strong>7.2</strong></td><td class="text-right"><strong>21.2</strong></td><td class="text-right"><strong>30.7</strong></td><td class="text-right"><strong>25.0</strong></td><td class="text-right"><strong>61.2</strong></td><td class="text-right"><strong>0.03108</strong></td></tr>
</tbody>
</table>
</div>

The runs did not all use the same number of epochs and settings, so this table shows a trend rather than an exact comparison. The validation losses also depend on the margin, so they can only be compared between runs with the same margin.

## What was easy and what was difficult

**Easy.** The paper's main claims and the reasoning behind the model were clear. The released code gave us a good idea of the approach, and its reorganisation and alignment modules needed no substantial changes.

**Difficult.** There were no setup steps and no complete list of dependencies, and finding the right versions took most of our time, along with finding open-source versions of similar work to build on. Errors in the code, above all the missing layer, also took a lot of effort to fix.

**Contact with the authors.** No code was public at first, so we wrote to the authors, who sent us their EPIC-KITCHENS code. They expected that only the data loaders would need to change for MSR-VTT, but in practice most of the parts for that dataset were missing. We received no further replies after that.

<details markdown="1">
<summary>References</summary>

1. Y. Zhang, H. Doughty and C. G. M. Snoek, “Learning unseen modality interaction,” [arXiv:2306.12795](https://arxiv.org/abs/2306.12795), 2023.
2. J. Xu et al., “MSR-VTT: A large video description dataset for bridging video and language,” _CVPR_, 2016.
3. D. Damen et al., “EPIC-KITCHENS-100,” 2020.
4. M. A. Lee et al., “Making sense of vision and touch: Learning multimodal representations for contact-rich tasks,” 2019.
5. Y. Liu et al., “Use what you have: Video retrieval using representations from collaborative experts,” 2020.
6. A. Dosovitskiy et al., “An image is worth 16x16 words: Transformers for image recognition at scale,” [arXiv:2010.11929](https://arxiv.org/abs/2010.11929), 2020.
7. A. Miech, I. Laptev and J. Sivic, “Learning a text-video embedding from incomplete and heterogeneous data,” [arXiv:1804.02516](https://arxiv.org/abs/1804.02516), 2018.
8. V. Gabeur et al., “Multi-modal transformer for video retrieval,” 2020.
9. A. Nagrani et al., “Attention bottlenecks for multimodal fusion,” 2022.
10. Y. Wang et al., “Multimodal token fusion for vision transformers,” _CVPR_, 2022.
11. N. Shvetsova et al., “Everything at once: Multi-modal fusion transformer for video retrieval,” 2022.
12. A. Recasens et al., “Zorro: the masked multimodal transformer,” 2023.

</details>
