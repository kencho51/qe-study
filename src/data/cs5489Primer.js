/**
 * Absolute-beginner primer for CS5489 part (b).
 * Plain words first. Jargon name second. Tiny numeric examples.
 */

export const cs5489Primer = {
  id: 'cs5489-primer',
  title: 'CS5489 words you will need (start here)',
  blurb:
    'Read these cards in order before the exam answer scaffolds. Each card explains one idea in everyday language, then tells you the exam word for it.',
  cards: [
    {
      id: 'class-task',
      title: '1. What the exam is asking the machine to do',
      plain:
        'You are given a photo. You must choose one label from a short list. Example list: metal can, plastic bottle, neither. That choice task is called classification. Each possible label is called a class.',
      examWord: 'classification / class',
      example:
        'Photo of a coke can → correct class = metal can.\nPhoto of a water bottle → correct class = plastic bottle.\nPhoto of a shoe → correct class = neither.',
    },
    {
      id: 'image-numbers',
      title: '2. What a computer sees in an image',
      plain:
        'A colour photo is stored as a grid of tiny dots. Each dot has three numbers for red, green, and blue brightness. A gray photo has one number per dot. Bigger numbers mean brighter colour.',
      examWord: 'image as an array / RGB channels',
      example:
        'A tiny gray image of size 2×2 might be:\n  10  20\n  30  40\nThat is four brightness numbers. A 128×128 colour image has 128×128 dots, and each dot has 3 numbers, so 128×128×3 numbers in total.',
    },
    {
      id: 'model',
      title: '3. What a model / network is',
      plain:
        'A model is a fixed recipe that takes the image numbers and produces a guess for the class. People also call this recipe a network. Training means adjusting the recipe’s knobs so guesses get better on known photos.',
      examWord: 'model / neural network / training',
      example:
        'Input: image numbers → Recipe → Output: “I think plastic bottle.”\nThe knobs inside the recipe are called parameters or weights. You do not need to compute gradients by hand in this exam part.',
    },
    {
      id: 'cnn',
      title: '4. CNN: a recipe built for pictures',
      plain:
        'A CNN is a picture-friendly recipe. It looks at small neighbourhoods of dots (local patches) instead of mixing the whole image in one step at the start. That helps it find edges, textures, and object parts.',
      examWord: 'CNN = Convolutional Neural Network',
      example:
        'Think of sliding a small window over the photo and asking, at each place, “Is there an edge here? A shiny metal patch? A plastic highlight?”',
    },
    {
      id: 'conv',
      title: '5. Convolution / filter / feature map (tiny hand example)',
      plain:
        'A filter (also called a kernel) is a small grid of knobs, often 3×3. You place it on the image, multiply overlapping numbers, add them up, and write one output number. Then you slide the filter to the next place. The grid of all those output numbers is a feature map. “Channels” means how many different filters you run (how many feature types).',
      examWord: 'convolution, kernel/filter, feature map, channels',
      example:
        'Image patch:\n  1  2  0\n  0  1  2\n  1  0  1\n\nFilter:\n  1  0 -1\n  1  0 -1\n  1  0 -1\n\nOne output value =\n1·1 + 2·0 + 0·(-1)\n+ 0·1 + 1·0 + 2·(-1)\n+ 1·1 + 0·0 + 1·(-1)\n= 1 + 0 + 0 + 0 + 0 + (-2) + 1 + 0 + (-1)\n= -1.\n\nRepeat at every position to build the feature map.',
    },
    {
      id: 'pad-stride',
      title: '6. Padding and stride (how the grid size changes)',
      plain:
        'Padding means adding a border of zeros around the image so the filter can sit on the edges. Stride means how many steps you jump when you slide the filter. Stride 1 = move one step. Stride 2 = skip every other place, so the output grid is smaller.',
      examWord: 'padding p, stride s',
      example:
        'Exam size formula for one side of the grid:\nout = floor((in + 2p − k) / s) + 1\n\nMeaning:\n- in = input width (or height)\n- p = padding width on each side\n- k = filter size (3 for 3×3)\n- s = stride\n- floor = round down to a whole number\n\nExample: in=5, p=0, k=3, s=1\nout = floor((5+0−3)/1)+1 = floor(2)+1 = 3.',
    },
    {
      id: 'relu',
      title: '7. ReLU: turn on positive numbers only',
      plain:
        'After many filter steps, some numbers are negative. ReLU means: if the number is negative, replace it with 0. If it is positive, keep it. It is a simple on/off style rule.',
      examWord: 'ReLU activation',
      example:
        'Inputs:  -2.5 ,  0.0 ,  3.1\nAfter ReLU: 0   ,  0.0 ,  3.1\n\nSentence you can memorise:\n“I use ReLU after convolutions: negatives become 0, positives stay.”',
    },
    {
      id: 'maxpool',
      title: '8. MaxPool: keep the largest number in a window',
      plain:
        'Max pooling looks at a small window (often 2×2) and keeps only the biggest number. That shrinks the grid and keeps the strongest response.',
      examWord: 'MaxPool / max pooling',
      example:
        'Window:\n  1  6\n  3  2\nMaxPool output = 6.\n\nIf the whole map is 4×4 and you use non-overlapping 2×2 windows, the result is 2×2.',
    },
    {
      id: 'flatten',
      title: '9. Flatten: turn the grid into one list',
      plain:
        'Near the end, the network has a stack of small grids. Flatten means write all those numbers into one long list, one after another.',
      examWord: 'flatten',
      example:
        'A 2×2×3 block has 2×2×3 = 12 numbers.\nFlatten length = height × width × channels.\nExample later in the scaffold: 16×16×128 = 32768.',
    },
    {
      id: 'mlp',
      title: '10. Dense / fully connected stage (sometimes called MLP)',
      plain:
        'After flattening, a dense layer mixes the whole list to produce a few scores, one score per class. “Fully connected” means every number in the list can affect every class score. MLP is only a short name for a stack of these dense stages. Prefer saying “dense layers” or “fully connected layers” in your answer unless you also define MLP.',
      examWord: 'dense / fully connected layer; MLP = stack of dense layers',
      example:
        'List of 32768 numbers → dense layer → 256 numbers → dense layer → 3 class scores.\nThose final 3 scores are not percentages yet.',
    },
    {
      id: 'logits',
      title: '11. Logits: raw class scores',
      plain:
        'The three numbers coming out of the last dense layer, before converting to shares that add to 1, are raw scores. Exam word: logits. Bigger usually means “more preferred,” but they are not yet percentages.',
      examWord: 'logits',
      example:
        'Example raw scores for (metal, plastic, neither):\n  2.0 ,  1.0 ,  0.1\nMetal is currently preferred, but we still convert these to shares that sum to 1.',
    },
    {
      id: 'softmax',
      title: '12. Softmax: turn raw scores into shares that add to 1',
      plain:
        'Softmax turns raw scores into positive shares that add up to 1 (like percentages). It uses e^x, which means “e to the power x.” Here e is a fixed math constant about 2.718. You mainly need the idea: larger raw score → larger share.',
      examWord: 'softmax',
      example:
        'Raw scores z = [2.0, 1.0, 0.1]\n\nStep A: compute e^z for each\ne^2.0 ≈ 7.389\ne^1.0 ≈ 2.718\ne^0.1 ≈ 1.105\n\nStep B: add them\nS = 7.389 + 2.718 + 1.105 = 11.212\n\nStep C: divide each by S\np_metal = 7.389/11.212 ≈ 0.659 (65.9%)\np_plastic = 2.718/11.212 ≈ 0.242 (24.2%)\np_neither = 1.105/11.212 ≈ 0.099 (9.9%)\n\nCheck: 0.659+0.242+0.099 = 1.000.\n\nMemorisable sentence:\n“Softmax turns the three raw class scores into three probabilities that add to 1.”',
    },
    {
      id: 'argmax',
      title: '13. Predicted class: pick the largest share',
      plain:
        'After softmax, choose the class with the highest probability. That is the model’s prediction. The short math name is argmax. You can always write the plain sentence instead of symbols.',
      examWord: 'predicted class; argmax means “index of the maximum”',
      example:
        'Probabilities: metal 0.659, plastic 0.242, neither 0.099.\nPredicted class = metal.\n\nEveryday words: Predicted class = the class with the largest softmax probability.\n(Exam symbol you may see: predicted class = argmax_c p_c.)',
    },
    {
      id: 'ce',
      title: '14. Cross-entropy loss: penalty for a confident wrong answer',
      plain:
        'During training we need a number that says how bad a guess is. Cross-entropy loss is large when the model is confident about the wrong class. Lower loss is better. You will usually write the formula and say you minimise it.',
      examWord: 'categorical cross-entropy loss',
      example:
        'Suppose the true class is metal, so the true one-hot label is [1, 0, 0].\n\nCase A: model says p_metal = 0.70\nLoss contribution ≈ − log(0.70) ≈ 0.357 (better).\n\nCase B: model says p_metal = 0.20\nLoss contribution ≈ − log(0.20) ≈ 1.609 (worse).\n\nFormula to copy (everyday words):\nCross-entropy loss = minus the logarithm of the probability the model gave to the TRUE class. Lower is better.\nWhy no sum over classes: the one-hot label is 1 for the true class and 0 for every other class, so only the true-class term survives.\n(Exam symbol you may see: L = − Σ_c y_c log p_c.)\n\nMemorisable sentence:\n“I train with cross-entropy between the softmax probabilities and the one-hot label.”',
    },
    {
      id: 'overfit-aug',
      title: '15. Overfitting and augmentation (plain version)',
      plain:
        'Overfitting: the recipe memorises the training photos and fails on new photos. Augmentation: make extra training photos by small safe changes (shift, small rotate, brightness) so the recipe cannot rely on one exact picture.',
      examWord: 'overfitting; data augmentation',
      example:
        'If training accuracy is ~99% but validation accuracy falls, say “overfitting.”\nFixes in plain words: more varied images, stop earlier, simplify the last dense stage, randomly drop some dense connections (dropout).',
    },
    {
      id: 'twists',
      title: '16. Later twists in plain words',
      plain:
        'Sliding window: cut a big photo into many small patches and classify each patch (can be slow because work repeats).\nSmall GPU: shrink the recipe so a weak chip can run it.\nMany IDs: comparing embeddings (fingerprint-like number lists) can work better than a fixed closed list of names.\nMulti-task: one shared picture recipe, then two heads (example: class head + angle head).',
      examWord: 'sliding window; model compression; embedding / metric learning; multi-task heads',
      example:
        'You only need the twist the paper asks. Learn the plain story first, then the short exam sentences in the (b.4) card.',
    },
  ],
};
