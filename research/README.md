# Research record

## Question
Can a supplied third relation label let a conditional model predict unseen key–relation pairs?

## Method
64 evenly spaced points on a unit circle are encoded as cosine and sine coordinates. Three supplied relation labels identify rotations of +5, −9, and +32 positions. One relation per input key is assigned to training; the remaining two are held out. Least squares learns either a key-only model, an additive key-and-relation model, or an outer-product conditional model. Exact recall abstains on unseen pairs.

The feature map is the Kronecker product of a one-hot relation vector and the 2D key. Its three blocks each learn a linear transform. The hidden targets are decoded by maximum dot product against unit-circle candidates.

## Results
| Model | Average exact accuracy |
| --- | ---: |
| Exact recall (abstains) | 0.00% |
| Key only | 2.08% |
| Additive | 1.91% |
| Relational | 100.00% |
| Shuffled-target control (one split) | 2.34% |

Run `python research/reproduce.py` from the root. Results for seeds 0–99 and the shuffled control are printed by the program.

The JavaScript model uses its own seeded random generator and a small ridge term, so exact sampled splits differ from NumPy's. The full study uses synthetic relations chosen to match a family of linear transformations, and is not a blind generalization benchmark.

## Next research questions
- Discover relation labels rather than supplying them.
- Hold out relation types, not merely combinations.
- Compare parameter-matched alternatives and nonlinear representations.
- Test sequential association, interference, and multi-directional recall.

## Prior work
- P. Smolensky (1990), Tensor product variable binding and the representation of symbolic structures in connectionist systems. [DOI](https://doi.org/10.1016/0004-3702(90)90007-M).
- A. Vaswani et al. (2017), Attention Is All You Need. [arXiv](https://arxiv.org/abs/1706.03762).
