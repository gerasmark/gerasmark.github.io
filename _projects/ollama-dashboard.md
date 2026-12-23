---
layout: page
title: Ollama Dashboard
description: Self-hosted monitoring for local LLM deployments with Prometheus and Grafana.
img: assets/img/projects/ollama-dashboard.svg
importance: 3
category: applications
github: https://github.com/gerasmark/ollama-dashboard
---

A monitoring stack for local [Ollama](https://ollama.com) deployments. A gateway sits in front of Ollama, passes requests through and exports metrics for each one to Prometheus. A ready-made Grafana dashboard displays them.

## What it tracks

- **Requests:** counts, latency, status codes and aborted streams, by endpoint and model
- **Generation:** prompt and completion tokens, and tokens per second
- **Models:** what is installed, what is loaded and how much VRAM it uses
- **Host:** CPU and memory, plus optional NVIDIA GPU metrics

It also includes alert rules and runs with Docker Compose.

**Built with:** Python, Prometheus, Grafana, Docker

[Code on GitHub](https://github.com/gerasmark/ollama-dashboard)
