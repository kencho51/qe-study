/**
 * Clear CS5489 part (b) block for absolute beginners.
 * Plain words before exam wording. Fresh analogue only.
 */

export const cs5489ClearBlock = {
  id: 'cs5489-full-block',
  title: 'CS5489 part (b): clear full written block',
  blurb:
    'Prefer the CS5489 words lesson (m-primer) on the schedule for vocabulary. Then open one written part below at a time. Each part teaches in plain words, then gives a copyable answer-book script with everyday glosses.',
  scenario:
    'Fresh practice story (not a past paper): a recycling-belt camera. Each photo is 128×128 colour dots. Choose one label: metal can, plastic bottle, or neither. About 300 labelled training photos.',
  howToUse: [
    'Finish the CS5489 words lesson (m-primer) on the schedule before this block (softmax, ReLU, MaxPool, and friends).',
    'Open (b.1). Read the plain teaching. Then copy only the black answer-book text.',
    'Do the same for (b.2), (b.3), and one (b.4) option.',
    'Next day: change the object name and sizes, rewrite from memory.',
    'When ready: timed closed-book write of all four parts in about 45–50 minutes.',
  ],
  parts: [
    {
      id: 'b1',
      title: '(b.1) Build the picture recipe table',
      asking:
        'Design a picture recipe (CNN) that looks at one photo and chooses one class. Markers want a table of stages with sizes, plus short reasons.',
      writeFirst:
        'Write one sentence: image size, colour or gray, number of classes. Then draw the table before long paragraphs.',
      teach: [
        'Everyday goal: photo numbers in → class guess out.',
        'CNN: picture recipe that scans local patches (see primer card 4–6).',
        'ReLU: negatives → 0, positives stay (primer card 7).',
        'MaxPool: in a small window, keep the largest number; grid gets smaller (primer card 8).',
        'Flatten: turn the last grids into one long list (primer card 9).',
        'Dense / fully connected stage: mix the list into 3 raw class scores (primer cards 10–11). MLP is only a nickname for stacked dense stages. Prefer “dense layers.”',
        'Softmax: turn raw scores into shares that add to 1 (primer card 12).',
        'Predicted class: choose the class with the highest share (primer card 13). Argmax is only a short name for “pick the largest”.',
        'Cross-entropy: training penalty comparing those shares to the true label (primer card 14).',
        'Size formula: out = floor((in + 2p − k)/s) + 1. in=input size, p=padding, k=filter size, s=stride, floor=round down.',
      ],
      answerBook: `Write this in the answer book: Part (b.1)

Task sentence:
I classify 128×128 RGB images into 3 classes: metal, plastic, neither.

I use a CNN (a picture model that scans local patches) with ReLU (set negatives to 0) and a final softmax (turn raw class scores into probabilities that add to 1).

Architecture table:

Layer | Settings | Output size | RF | Why (short)
Input | RGB photo | 128×128×3 | 1 | Raw colour image.
Conv1 + ReLU | 3×3 filters, 32 types, stride 1, pad 1 | 128×128×32 | 3 | Find edges/colour. Pad keeps width/height 128.
MaxPool1 | 2×2, stride 2 | 64×64×32 | 4 | Keep strongest local values; shrink grid.
Conv2 + ReLU | 3×3, 64 types, stride 1, pad 1 | 64×64×64 | 8 | Richer local patterns.
MaxPool2 | 2×2, stride 2 | 32×32×64 | 10 | Shrink again.
Conv3 + ReLU | 3×3, 128 types, stride 1, pad 1 | 32×32×128 | 18 | Larger view of object parts.
MaxPool3 | 2×2, stride 2 | 16×16×128 | 22 | Final shrink before classify.
Flatten | list all values | 32768 | 22 | 16×16×128 = 32768.
Dense + ReLU | 256 units | 256 | full | Mix features (fully connected stage).
Output + Softmax | 3 units | 3 probs | full | Class shares that sum to 1.

Size working (Conv1):
out = floor((128 + 2×1 − 3)/1) + 1
    = floor(127) + 1
    = 128.

Size working (Pool1):
out = floor((128 − 2)/2) + 1 = 64.

Flatten working:
16 × 16 = 256
256 × 128 = 32768.

Loss (everyday words: penalty for wrong confident guesses):
Cross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better.
Worked: if the true class got 0.70, loss = −log(0.70) ≈ 0.36 (good). If it got 0.20, loss = −log(0.20) ≈ 1.61 (bad).
Why no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives.
(Exam symbol you may see: L = − Σ_c y_c log p_c.)
Predicted class = the class with the largest softmax probability (argmax is only a short name).

Why RGB: colour/reflections help metal vs plastic.
Why MaxPool: less compute; small shifts hurt less.
Why RF grows: deeper stages should see object parts, not only tiny edges.`,
      mistakes: [
        'Using softmax/ReLU/MaxPool with no plain meaning nearby in your study notes.',
        'Table without output sizes.',
        'No size arithmetic at all.',
      ],
    },
    {
      id: 'b2',
      title: '(b.2) Make more training photos safely',
      asking:
        'You only have about 300 photos. Explain safe extra copies (augmentation) and the effect.',
      writeFirst: 'List concrete changes. Say what you avoid. End with the effect.',
      teach: [
        'Augmentation = make extra training photos by small safe edits.',
        'Safe means the label stays true.',
        'Unsafe means the edit could change the meaning of the label.',
      ],
      answerBook: `Write this in the answer book: Part (b.2)

I will use data augmentation (extra safe training views):
1) Small shifts (~10% of width/height), because items are not always centred.
2) Small rotations (±15°), because items may tilt.
3) Brightness/contrast changes, because lighting changes.
4) Mild noise or slight blur, because cameras can be soft.

I will avoid:
- Hard crops that remove the whole object.
- Colour edits that invent impossible materials if colour is a real cue.
- Flips only when orientation is a required label rule. Here mild flips are OK if both orientations happen in real life.

Effect:
More variety from the same 300 photos. Less memorising of exact pictures. Usually better accuracy on new photos.`,
      mistakes: [
        'Only writing the word “augmentation.”',
        'No “avoid” sentence.',
      ],
    },
    {
      id: 'b3',
      title: '(b.3) Reading train vs validation curves',
      asking:
        'Training looks great, validation gets worse. Name the problem and give at least three fixes.',
      writeFirst: 'Name the problem. Then numbered fixes with why.',
      teach: [
        'Training photos: used to adjust the recipe.',
        'Validation photos: held out to check new performance.',
        'Overfitting: remembers training photos, fails on new ones.',
        'Underfitting: weak on both (only if both curves are bad).',
      ],
      answerBook: `Write this in the answer book: Part (b.3)

Problem: overfitting
(everyday words: memorised training photos; weaker on new photos).

Evidence: training accuracy rises toward ~100% while validation accuracy peaks then falls.

Fixes:
1) More augmentation / more labelled photos. Why: more variety.
2) Dropout on the dense stage and/or weight decay. Why: less brittle memorisation.
3) Early stopping at best validation epoch. Why: keep the recipe before it overfits.
4) Smaller dense layer / fewer filter types if data stays tiny. Why: fewer knobs to overfit with.`,
      mistakes: [
        'Only writing “overfitting.”',
        'Fixes with no why.',
      ],
    },
    {
      id: 'b4',
      title: '(b.4) One systems twist (only what the paper asks)',
      asking:
        'The paper adds one twist: scan a big image, shrink for a weak chip, many IDs, or an extra output like angle.',
      writeFirst: 'Copy the matching option title. Then disadvantage→fix pairs, or heads+loss for multi-task.',
      teach: [
        'Sliding window: classify many overlapping patches (can repeat work).',
        'Small GPU: shrink the recipe.',
        'Closed list of IDs: a fixed softmax list cannot name a brand-new ID.',
        'Multi-task: shared picture recipe + more than one output head.',
      ],
      answerBook: `Write this in the answer book: Part (b.4)
Answer ONLY the option the paper asks.

OPTION A: Sliding window
Disadvantage 1: overlapping patches repeat work.
Fix 1: shared feature map (compute once; fully convolutional use).
Disadvantage 2: one patch size misses big/small objects.
Fix 2: image pyramid / multi-scale features.
Disadvantage 3: overlapping hits need cleanup.
Fix 3: non-maximum suppression (NMS).

OPTION B: Weaker embedded GPU
Method 1: fewer filter types / fewer stages.
Method 2: replace Flatten+big dense with global average pooling + small head.
  Example old dense weights: 32768 × 256 = 8,388,608.
  GAP keeps one number per channel (128), then 128→3 is tiny.
Method 3: optional pruning / separable conv / quantisation.
Re-check validation accuracy after shrinking.

OPTION C: Many individuals (example 50 names)
Disadvantage: closed-set softmax cannot name someone outside the 50.
Fix: learn an embedding (fingerprint list of numbers) and match nearest neighbour; reject far unknowns.

OPTION D: Multi-task (class + angle)
Shared CNN backbone.
Head 1: softmax + cross-entropy for class
  (everyday: class shares vs true label).
Head 2: angle number with smooth-L1 / squared error.
L = λ1 L_cls + λ2 L_angle
Start λ1=λ2=1, then tune on validation.`,
      mistakes: [
        'Answering all four options.',
        'Disadvantages with no fixes.',
      ],
    },
  ],
  checklist: [
    'Primer finished (softmax / ReLU / MaxPool / flatten understood)',
    'Input size and class count stated',
    'Table with output sizes and RF',
    'At least one size calculation shown',
    'Loss named in words and formula',
    'Augmentation: use + avoid + effect',
    'Curve problem named + at least 3 fixes',
    'Only the requested (b.4) twist answered',
  ],
  commonMistakesOverall: [
    'Copying “softmax/ReLU/argmax” with no idea what they do.',
    'Prose without a size table.',
    'No arithmetic for feature-map size.',
    'Augmentation that breaks the label.',
  ],
};

export function cs5489ClearAsModelAnswer() {
  const b = cs5489ClearBlock;
  return {
    title: b.title,
    asking: b.blurb,
    teachSteps: [b.scenario, ...b.howToUse, ...b.parts.flatMap((p) => [p.asking, ...p.teach])],
    answerBook: [b.scenario, ...b.parts.map((p) => p.answerBook)].join('\n\n'),
    mistakes: b.commonMistakesOverall,
  };
}
