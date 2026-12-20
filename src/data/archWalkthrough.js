/**
 * "Where every number in the architecture table comes from"
 * Step-by-step walkthrough for the 256×256 answer-book table (m-5489-exam-pattern),
 * plus a short pointer + every-row check for the 128×128 recycling-belt table
 * (m-primer focus desk and the clear studio block).
 * Freshman level: plain words first, full arithmetic, no em-dashes.
 */

export const archWalkthrough256Html = `
<section class="walkthrough" id="arch-walkthrough">
  <h3>Where every number in the architecture table comes from</h3>
  <p>Look at the answer-book table above. Every number in it belongs to one of two kinds: a <strong>CHOICE</strong> the designer picked, or a <strong>RESULT</strong> that you must calculate. Once you know which is which, the table stops looking random.</p>

  <h4>Step 1. Two kinds of numbers: CHOICES and RESULTS</h4>
  <div class="focus-table-wrap">
    <table class="focus-table">
      <thead><tr><th>Kind</th><th>Which numbers</th><th>Where they come from</th></tr></thead>
      <tbody>
        <tr><td><strong>CHOICE</strong> (free to pick)</td><td>Filter size (5×5 or 3×3), number of filters = channels (16, 32, 64), stride (1 or 2), padding (valid or same), dense units (256, 64)</td><td>The designer picks them. Common habit: small odd filters (3×3, 5×5) and channels that double (16 → 32 → 64). You could pick others; the marker wants a sensible design with reasons.</td></tr>
        <tr><td><strong>RESULT</strong> (forced)</td><td>The “Output size” column (252×252×16, 126×126×16, 124×124×32, ...) and the “RF” column (1, 5, 6, 10, 12, 20, 24)</td><td>Calculated from the previous row’s output and this row’s settings. You cannot pick them.</td></tr>
      </tbody>
    </table>
  </div>
  <p><strong>Why not 123×456?</strong> Because the output size is not a choice. It is forced by the size formula in Step 3. The image is square, so height and width always come out equal (126×126, never 123×456). Any other pair would mean an arithmetic mistake.</p>

  <h4>Step 2. What each settings word means (plain words)</h4>
  <ul class="walk-list">
    <li><strong>Filter (also called kernel), e.g. 5×5:</strong> a small window that looks at a 5 by 5 patch of the grid at a time and turns that patch into one number. A 3×3 filter looks at a 3 by 3 patch.</li>
    <li><strong>“16 ch” (16 channels):</strong> this layer has 16 different filters. Each filter produces one output grid, so the output has 16 grids stacked, which we call 16 channels. That is why the last number in 252×252×16 is 16.</li>
    <li><strong>Stride:</strong> how many pixels the window jumps each step. Stride 1 = move one pixel at a time. Stride 2 = jump 2 pixels, so roughly half as many stops, and the grid gets about half as wide.</li>
    <li><strong>Padding p:</strong> a border of zeros added around the input before the filter slides over it. p = 1 means one ring of zeros.</li>
    <li><strong>Valid (p = 0):</strong> no border. The window must stay fully inside the grid, so it has fewer places to sit and the grid shrinks.</li>
    <li><strong>Same (p = 1 for a 3×3 filter with stride 1):</strong> the border is chosen so the height and width stay the same as the input.</li>
    <li><strong>ReLU:</strong> a simple step after a convolution that turns every negative number into 0. It does not change any size.</li>
    <li><strong>MaxPool 2×2, stride 2:</strong> look at each 2 by 2 block, keep only the largest number, then jump 2 so the blocks do not overlap. The grid becomes about half as tall and wide, and the channel count stays the same.</li>
    <li><strong>Flatten:</strong> line up every number of the last grids into one long list, so a dense layer can use them.</li>
    <li><strong>Dense (FC, fully connected) units:</strong> how many outputs that fully connected layer has. 256 and 64 are chosen numbers.</li>
  </ul>

  <h4>Step 3. The one size formula, in words</h4>
  <div class="worked">
    <p><strong>Output side length = floor( (input side length + 2 × padding − filter side length) ÷ stride ) + 1</strong></p>
    <p>Symbol form you may see: out = floor((in + 2p − k) / s) + 1.</p>
    <ul class="walk-list">
      <li><strong>floor</strong> = round down to a whole number (floor(3.7) = 3).</li>
      <li>Height and width are computed the same way, because the image is square.</li>
      <li><strong>Output channels = number of filters in this layer.</strong> Pooling and ReLU do not change the channel count.</li>
      <li>For a pooling layer, use the pool window size as the “filter side length”.</li>
    </ul>
  </div>

  <h4>Step 4. Output size, row by row (full working)</h4>
  <div class="focus-table-wrap">
    <table class="focus-table">
      <thead><tr><th>Row</th><th>Input to this row (previous output)</th><th>Settings used</th><th>Working with the formula</th><th>Output size</th></tr></thead>
      <tbody>
        <tr><td>Input</td><td>given in the task</td><td>RGB image</td><td>Given: 256 by 256 pixels, 3 colour channels</td><td>256×256×3</td></tr>
        <tr><td>Conv1</td><td>256×256×3</td><td>5×5 filter, 16 filters, stride 1, valid p = 0</td><td>floor((256 + 2×0 − 5) / 1) + 1 = floor(251 / 1) + 1 = 251 + 1 = <strong>252</strong>. Channels = 16 filters.</td><td>252×252×16</td></tr>
        <tr><td>Pool1</td><td>252×252×16</td><td>2×2 window, stride 2, no padding</td><td>floor((252 + 0 − 2) / 2) + 1 = floor(250 / 2) + 1 = 125 + 1 = <strong>126</strong>. Channels stay 16 (pooling never changes channels).</td><td>126×126×16</td></tr>
        <tr><td>Conv2</td><td>126×126×16</td><td>3×3 filter, 32 filters, stride 1, valid p = 0</td><td>floor((126 + 0 − 3) / 1) + 1 = 123 + 1 = <strong>124</strong>. Channels = 32 filters.</td><td>124×124×32</td></tr>
        <tr><td>Pool2</td><td>124×124×32</td><td>2×2 window, stride 2</td><td>floor((124 + 0 − 2) / 2) + 1 = floor(122 / 2) + 1 = 61 + 1 = <strong>62</strong>. Channels stay 32.</td><td>62×62×32</td></tr>
        <tr><td>Conv3</td><td>62×62×32</td><td>3×3 filter, 64 filters, stride 1, same p = 1</td><td>floor((62 + 2×1 − 3) / 1) + 1 = floor(61 / 1) + 1 = 61 + 1 = <strong>62</strong>. Channels = 64 filters.</td><td>62×62×64</td></tr>
        <tr><td>Pool3</td><td>62×62×64</td><td>2×2 window, stride 2</td><td>floor((62 + 0 − 2) / 2) + 1 = floor(60 / 2) + 1 = 30 + 1 = <strong>31</strong>. Channels stay 64.</td><td>31×31×64</td></tr>
        <tr><td>Flatten</td><td>31×31×64</td><td>list all values</td><td>31 × 31 = 961. 961 × 64 = 961 × 60 + 961 × 4 = 57660 + 3844 = <strong>61504</strong>.</td><td>61504</td></tr>
        <tr><td>Dense1</td><td>61504</td><td>256 units (a choice)</td><td>One output per unit, so 256 outputs.</td><td>256</td></tr>
        <tr><td>Dense2</td><td>256</td><td>64 units (a choice)</td><td>One output per unit, so 64 outputs.</td><td>64</td></tr>
        <tr><td>Output</td><td>64</td><td>softmax, one score per class</td><td>The task has 3 classes, so 3 scores, turned into 3 probabilities.</td><td>3 class probs</td></tr>
      </tbody>
    </table>
  </div>
  <div class="worked">
    <h4 style="margin-top:0">Quick intuition (why the grid shrinks)</h4>
    <ul class="walk-list">
      <li><strong>Valid padding:</strong> a k×k filter shrinks each side by k − 1 in total, which is (k − 1)/2 on each side. A 5×5 filter loses 4 in total: 256 → 252. A 3×3 filter loses 2 in total: 126 → 124.</li>
      <li><strong>Same padding:</strong> the size stays the same. Conv3: 62 → 62.</li>
      <li><strong>2×2 pool with stride 2</strong> the side becomes about half: 252 → 126, 124 → 62, 62 → 31.</li>
    </ul>
  </div>
  __DIAGRAMS_SIZE__

  <h4>Step 5. The RF column, row by row</h4>
  <p><strong>Receptive field (RF)</strong> = how many pixels of the <em>original</em> photo one cell of the current grid can “see”. It starts at 1 (one input pixel sees itself).</p>
  <p><strong>Jump</strong> = how far apart, measured in original-image pixels, two neighbouring cells of the current grid are. It also starts at 1. Pooling with stride 2 doubles the jump.</p>
  <div class="worked">
    <p><strong>New RF = old RF + (filter side length − 1) × old jump</strong></p>
    <p><strong>New jump = old jump × stride</strong></p>
  </div>
  <div class="focus-table-wrap">
    <table class="focus-table">
      <thead><tr><th>Row</th><th>Filter side</th><th>Stride</th><th>RF working</th><th>RF</th><th>Jump after this row</th></tr></thead>
      <tbody>
        <tr><td>Input</td><td>none</td><td>none</td><td>Start: RF = 1, jump = 1</td><td>1</td><td>1</td></tr>
        <tr><td>Conv1</td><td>5</td><td>1</td><td>1 + (5 − 1) × 1 = 1 + 4 = 5. Jump: 1 × 1 = 1</td><td>5</td><td>1</td></tr>
        <tr><td>Pool1</td><td>2</td><td>2</td><td>5 + (2 − 1) × 1 = 5 + 1 = 6. Jump: 1 × 2 = 2</td><td>6</td><td>2</td></tr>
        <tr><td>Conv2</td><td>3</td><td>1</td><td>6 + (3 − 1) × 2 = 6 + 4 = 10. Jump: 2 × 1 = 2</td><td>10</td><td>2</td></tr>
        <tr><td>Pool2</td><td>2</td><td>2</td><td>10 + (2 − 1) × 2 = 10 + 2 = 12. Jump: 2 × 2 = 4</td><td>12</td><td>4</td></tr>
        <tr><td>Conv3</td><td>3</td><td>1</td><td>12 + (3 − 1) × 4 = 12 + 8 = 20. Jump: 4 × 1 = 4</td><td>20</td><td>4</td></tr>
        <tr><td>Pool3</td><td>2</td><td>2</td><td>20 + (2 − 1) × 4 = 20 + 4 = 24. Jump: 4 × 2 = 8</td><td>24</td><td>8</td></tr>
        <tr><td>Flatten, Dense, Output</td><td>none</td><td>none</td><td>These mix the whole grid, so every unit can use the whole image.</td><td>full image</td><td>not used</td></tr>
      </tbody>
    </table>
  </div>
  <p>This matches the table’s RF column exactly: 1, 5, 6, 10, 12, 20, 24.</p>
  __DIAGRAMS_RF__

  <h4>Step 6. Exam-style copy (short version to write under the table)</h4>
  <div class="answer-book"><div class="answer-book-label">Size and RF working to copy</div>
Size formula: out = floor((in + 2p − k)/s) + 1
Conv1: floor((256 + 0 − 5)/1) + 1 = 252 → 252×252×16
Pool1: floor((252 + 0 − 2)/2) + 1 = 126 → 126×126×16
Conv2: floor((126 + 0 − 3)/1) + 1 = 124 → 124×124×32
Pool2: floor((124 + 0 − 2)/2) + 1 = 62  → 62×62×32
Conv3 (same, p = 1): floor((62 + 2 − 3)/1) + 1 = 62 → 62×62×64
Pool3: floor((62 + 0 − 2)/2) + 1 = 31  → 31×31×64
Flatten: 31 × 31 × 64 = 61504
Channels = number of filters in that layer (pooling keeps channels).

RF rule: new RF = old RF + (k − 1) × old jump; new jump = old jump × stride
Input 1 → Conv1 5 → Pool1 6 → Conv2 10 → Pool2 12 → Conv3 20 → Pool3 24.</div>
</section>
`;

export const archWalkthrough128ShortHtml = `
<section class="walkthrough" id="arch-walkthrough-128">
  <h3>Where every number in this architecture table comes from (short version)</h3>
  <p><strong>Choices vs results.</strong> The designer chooses the filter size (3×3), the number of filters = channels (32, 64, 128), the stride, the padding (pad 1 = “same”), and the dense units (256). The “Output size” and “RF” columns are <strong>results</strong>: you calculate them from the previous row, so they cannot be any other numbers.</p>
  <p><strong>Size formula in words:</strong> output side length = floor( (input side + 2 × padding − filter side) ÷ stride ) + 1. Output channels = number of filters in this layer.</p>
  <p><strong>RF rule in words:</strong> new RF = old RF + (filter side − 1) × old jump. New jump = old jump × stride. Jump = how far apart, in original-image pixels, two neighbouring cells of the current grid are.</p>
  <div class="focus-table-wrap">
    <table class="focus-table">
      <thead><tr><th>Row</th><th>Settings</th><th>Size working</th><th>Output size</th><th>RF working</th><th>RF</th></tr></thead>
      <tbody>
        <tr><td>Input</td><td>RGB photo</td><td>Given</td><td>128×128×3</td><td>Start RF 1, jump 1</td><td>1</td></tr>
        <tr><td>Conv1 + ReLU</td><td>3×3, 32 filters, stride 1, pad 1</td><td>floor((128 + 2×1 − 3)/1) + 1 = 128</td><td>128×128×32</td><td>1 + (3 − 1) × 1 = 3; jump 1</td><td>3</td></tr>
        <tr><td>MaxPool1</td><td>2×2, stride 2</td><td>floor((128 + 0 − 2)/2) + 1 = 64</td><td>64×64×32</td><td>3 + (2 − 1) × 1 = 4; jump 1 × 2 = 2</td><td>4</td></tr>
        <tr><td>Conv2 + ReLU</td><td>3×3, 64 filters, stride 1, pad 1</td><td>floor((64 + 2 − 3)/1) + 1 = 64</td><td>64×64×64</td><td>4 + (3 − 1) × 2 = 8; jump 2</td><td>8</td></tr>
        <tr><td>MaxPool2</td><td>2×2, stride 2</td><td>floor((64 − 2)/2) + 1 = 32</td><td>32×32×64</td><td>8 + 1 × 2 = 10; jump 4</td><td>10</td></tr>
        <tr><td>Conv3 + ReLU</td><td>3×3, 128 filters, stride 1, pad 1</td><td>floor((32 + 2 − 3)/1) + 1 = 32</td><td>32×32×128</td><td>10 + 2 × 4 = 18; jump 4</td><td>18</td></tr>
        <tr><td>MaxPool3</td><td>2×2, stride 2</td><td>floor((32 − 2)/2) + 1 = 16</td><td>16×16×128</td><td>18 + 1 × 4 = 22; jump 8</td><td>22</td></tr>
        <tr><td>Flatten</td><td>list all values</td><td>16 × 16 = 256; 256 × 128 = 32768</td><td>32768</td><td>whole grid</td><td>full</td></tr>
      </tbody>
    </table>
  </div>
  <p class="muted">The same full step-by-step explanation for the 256×256 table (choices vs results, every settings word, every row) is in the lesson “CNN design for QE-style questions” and in “CS5489 written exam pattern (architecture table)”, section “Where every number in the architecture table comes from”.</p>
</section>
`;
