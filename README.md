<p align="center">
  <img src="assets/udi-cover.png" alt="Universal Developmental Intelligence — Alpha Data Omega Research; monochrome relational field illustration" width="100%">
</p>

# Universal Developmental Intelligence

**What does an experience leave behind?** UDI explores whether co-occurring signals can become memory, and whether a learned relationship can transfer to a situation a system has never experienced.

[Try UDI Lab](https://ado-udi-lab.alphadataomega.chatgpt.site) · [Read the working paper](research/UDI_Research_Paper.pdf) · [Research notes and methodology](research/README.md)

## See it work

Imagine a dot that moves around a circle. Show a machine examples of that move, then ask it where a new dot will land. If it gets the new case right, it has transferred a pattern rather than memorized the original pair.

![Two illustrated signal-space pairs connected by the same relation](assets/relation-transfer.png)

Send-In is the proposed experience-binding interface: a constituent of an experience can cue other associated signals. The experiment below isolates **relation-conditioned generalization**; it does not implement the complete Send-In architecture.

## What we measured

![Chart of exact held-out accuracy for the four baselines and shuffled-target control](assets/experiment-results.png)

The initial NumPy experiment trained on 64 tuples and evaluated 128 unseen combinations. The relation-conditioned predictor achieved 100% across 100 randomized splits. A single shuffled-target control scored 2.34%. The browser engine also passed 400 structured runs (four population sizes, 100 splits each).

The labels and circular representation are supplied; this is a controlled generalization task, not evidence of universal intelligence or autonomous relation discovery.

## Run it yourself

**Without installing anything:** open [lab/index.html](lab/index.html) from a local checkout in a modern browser, or serve the lab:

```sh
python -m http.server 8000 --directory lab
```

Visit `http://localhost:8000`. The guided and technical experiments are browser-local, with exported predictions and learned weights.

**Reproduce the original numerical experiment:**

```sh
python -m pip install -r requirements.txt
python research/reproduce.py
node tests/experiment.test.js
```

## Repository

| Path | Purpose |
| --- | --- |
| `lab/` | Guided visual experiment, technical lab, and browser learning engine |
| `research/` | Working paper, experiment, methodology, and reproducible original results |
| `tests/` | Assertions for held-out evaluation and negative controls |
| `assets/` | Original monochrome illustrations and measured results |
| `LICENSE` | PolyForm Noncommercial License 1.0.0 |

## License

Copyright © 2026 AlphaDataOmega. All rights reserved.

UDI software is available under the [PolyForm Noncommercial License 1.0.0](LICENSE). Noncommercial use, modification and distribution are permitted under its terms. See [NOTICE](NOTICE).

**Commercial licensing is available upon special request through [AlphaDataOmega.com](https://alphadataomega.com/).** UDI is publicly source-available for transparency, research and experimentation; it is not OSI-approved open source.

---

[Alpha Data Omega](https://alphadataomega.com/) · [Sterling Tuttle](https://sterlingtuttle.com/) · UDI Research
