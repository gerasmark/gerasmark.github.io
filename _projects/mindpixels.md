---
layout: page
title: MindPixels
description: EEG signals turned into images, with deep learning baselines for classification.
img: assets/img/projects/mindpixels-card.svg
importance: 2
category: research
github: https://github.com/gerasmark/MindPixels-An-EEG-Image-Database
---

EEG signals are often converted to images before analysis, but few ready-made datasets of such images exist. MindPixels is a preprocessed database of EEG recordings encoded as images with Gramian Angular Fields, so the slow preprocessing work is already done.

To show how it can be used, the project includes deep learning baselines that classify focal and non-focal EEG signals from the images, a task that matters for detecting epilepsy. The best of them, a fine-tuned VGG16, reached an F1-score of 0.76.

[Read the paper (PDF)](https://github.com/gerasmark/MindPixels-An-EEG-Image-Database/blob/main/MindPixels_Paper.pdf) · [Code on GitHub](https://github.com/gerasmark/MindPixels-An-EEG-Image-Database)

{% include figure.liquid path="assets/img/projects/mindpixels.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Gramian Angular Field images of a focal and a non-focal EEG signal" caption="A focal (left) and a non-focal (right) EEG signal as Gramian Angular Summation Field images." %}

## Why turn EEG into images

Electroencephalography (EEG) measures the electrical fields produced by the active brain, as differences of tens of microvolts on the scalp. It captures events at the millisecond scale, but its spatial resolution is low: tissue such as the skull smears the signal, neighbouring channels are highly correlated, and the recordings are noisy. How to feed such data to a model is an open question.

Deep networks for EEG have been trained on calculated features (41% of studies), raw signal values (39%) and images (20%). Three kinds of image are common:

- **Spectrograms** show how the frequency content changes over time. They have been used for sleep stage scoring, emotion classification and telling cognitive states apart.
- **Gramian Angular Fields** show how the points of a signal relate to each other over time. They have been used for epilepsy and schizophrenia diagnosis and for motor imagery recognition.
- **Recurrence plots** show when a signal returns to an earlier state. They have been used for schizophrenia diagnosis, drowsiness detection and epileptic seizure detection.

In that work the conversion is a preprocessing step that each study repeats. MindPixels makes the images themselves the dataset.

## From signal to image

MindPixels uses the Gramian Angular Summation Field (GASF), introduced by Wang and Oates. A signal $$T = \{t_1, t_2, \dots, t_n\}$$ is first rescaled to the interval $$[-1, 1]$$:

$$
\tilde{t}_i = 2 \, \frac{t_i - \min(T)}{\max(T) - \min(T)} - 1
$$

Each value then becomes an angle in polar coordinates, which keeps the order in time:

$$
\phi_i = \arccos(\tilde{t}_i)
$$

Finally, every point is compared with every other point through the cosine of the summed angles, which gives an $$n \times n$$ image:

$$
\mathrm{GASF} = \left[ \cos(\phi_i + \phi_j) \right]
$$

{% include figure.liquid path="assets/img/projects/mindpixels-gasf-encoding.png" class="img-fluid rounded z-depth-1" zoomable=true alt="A time series, the same series in polar coordinates, and the resulting GASF image" caption="The encoding: time series, polar coordinates, GASF image." %}

Spectrograms and recurrence plots are possible alternatives. A recurrence plot marks the pairs of moments at which the signal is in nearly the same state, within a threshold $$\epsilon$$, where $$\theta$$ is the Heaviside function and $$K$$ the number of states:

$$
R_{i,j} = \theta(\epsilon - \lVert s_i - s_j \rVert), \quad s(\cdot) \in \mathbb{R}^m, \quad i, j = 1, \dots, K
$$

## The dataset

The source is the public Bern-Barcelona EEG database, which holds 3750 single-channel signals labelled focal or non-focal. MindPixels is built from a balanced subset of it:

| Step              | Focal | Non-focal |
| :---------------- | ----: | --------: |
| Recordings        |    50 |        50 |
| Images per signal |    40 |        40 |
| GASF images       |  2000 |      2000 |
| Training images   |  1600 |      1600 |
| Validation images |   400 |       400 |

Each recording has 10,240 samples at 512 Hz. It is cut into segments of 256 samples, and each segment becomes one 256×256 pixel image. The approach follows Thanaraj et al. The training and validation split is stratified, so both parts keep the same balance of classes.

## Models

The GASF images have a single channel, so a pseudocolouring step converts them to RGB, the format that pretrained networks expect. Two approaches were compared:

- **Transfer learning.** AlexNet, VGG16 and ResNet18 start from ImageNet weights. The last layer is replaced with one for the two classes, and the networks are fine-tuned for 6 epochs. Short training is enough for pretrained networks and helps against overfitting.
- **A custom CNN**, following Thanaraj et al. It has three convolutional layers with ReLU, batch normalisation, max pooling, dense layers with sigmoid activations and a softmax output. It is trained from scratch for 50 epochs.

All models use cross-entropy loss, the Adam optimiser, a learning rate of 0.0001 and a batch size of 16, on a single NVIDIA Tesla P100 GPU.

## Results

| Model      |  Precision |     Recall |   F1-score |        AUC |
| :--------- | ---------: | ---------: | ---------: | ---------: |
| AlexNet    |     0.7638 |     0.7275 |     0.7452 |     0.7512 |
| VGG16      |     0.7382 | **0.7825** | **0.7597** | **0.7525** |
| ResNet18   | **0.7683** |     0.6300 |     0.6923 |     0.7200 |
| Custom CNN |     0.7179 |     0.7000 |     0.7089 |     0.7125 |

Precision is the share of predicted positives that are correct, and recall is the share of actual positives that are found. F1 is the harmonic mean of the two. AUC measures how well a model separates the classes: 0.5 is no better than chance and 1 is perfect.

VGG16 performed best overall, with AlexNet close behind. The custom CNN overfitted: its training AUC climbed to about 0.95 while its validation AUC stayed below 0.71, as the curves show.

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/mindpixels-loss.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Training loss falls to about 0.37 while validation loss stays near 0.62" caption="Training and validation loss of the custom CNN." %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/mindpixels-auc.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Training AUC rises to about 0.95 while validation AUC stays near 0.68" caption="Training and validation AUC of the custom CNN." %}
  </div>
</div>

<details markdown="1">
<summary>References</summary>

1. Y. Roy et al., “Deep learning-based electroencephalography analysis: a systematic review,” _Journal of Neural Engineering_, 2019.
2. A. Craik, Y. He and J. L. Contreras-Vidal, “Deep learning for electroencephalogram (EEG) classification tasks: a review,” _Journal of Neural Engineering_, 2019.
3. Z. Wang and T. Oates, “Imaging time-series to improve classification and imputation,” [arXiv:1506.00327](https://arxiv.org/abs/1506.00327), 2015.
4. J.-P. Eckmann, S. O. Kamphorst and D. Ruelle, “Recurrence plots of dynamical systems,” _World Scientific Series on Nonlinear Science Series A_, 1995.
5. A. Vilamala, K. H. Madsen and L. K. Hansen, “Deep convolutional neural networks for interpretable analysis of EEG sleep stage scoring,” _MLSP_, 2017.
6. L. Battisti et al., “Deep learning based emotion classification through EEG spectrogram images,” _SOCIALIZE_, 2023.
7. P. Bashivan et al., “Learning representations from EEG with deep recurrent-convolutional neural networks,” [arXiv:1511.06448](https://arxiv.org/abs/1511.06448), 2015.
8. K. P. Thanaraj et al., “Implementation of deep neural networks to classify EEG signals using gramian angular summation field for epilepsy diagnosis,” [arXiv:2003.04534](https://arxiv.org/abs/2003.04534), 2020.
9. D.-W. Ko and J.-J. Yang, “EEG-based schizophrenia diagnosis through time series image conversion and deep learning,” _Electronics_, 2022.
10. A. D. Bragin and V. G. Spitsyn, “Electroencephalogram analysis based on gramian angular field transformation,” _CEUR Workshop Proceedings_, 2019.
11. N. Hatami, Y. Gavet and J. Debayle, “Classification of time-series images using deep convolutional neural networks,” _ICMV 2017_, 2018.
12. J. R. Paulo, G. Pires and U. J. Nunes, “Cross-subject zero calibration driver’s drowsiness detection,” _IEEE Transactions on Neural Systems and Rehabilitation Engineering_, 2021.
13. S. Ravi et al., “Epileptic seizure detection using convolutional neural networks and recurrence plots of EEG signals,” _Multimedia Tools and Applications_, 2022.
14. R. G. Andrzejak, K. Schindler and C. Rummel, “Nonrandomness, nonlinear dependence, and nonstationarity of electroencephalographic recordings from epilepsy patients,” _Physical Review E_, 2012.
15. A. Krizhevsky, I. Sutskever and G. E. Hinton, “ImageNet classification with deep convolutional neural networks,” _NeurIPS_, 2012.
16. K. Simonyan and A. Zisserman, “Very deep convolutional networks for large-scale image recognition,” [arXiv:1409.1556](https://arxiv.org/abs/1409.1556), 2014.
17. K. He et al., “Deep residual learning for image recognition,” _CVPR_, 2016.

</details>
