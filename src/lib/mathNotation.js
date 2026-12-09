/**
 * Turns plain-text math notation such as "Σ_c y_c log p_c", "2^{32−ℓ}" or "10^6"
 * into real subscript / superscript elements, so lessons show rendered formulas
 * instead of underscore and caret source. Runs on the rendered DOM, so every
 * lesson, quiz explanation, word card and diagram label is covered.
 */

// Letters, Greek, accented Latin (ŷ). Excludes × (U+00D7) and ÷ (U+00F7).
const GREEK = '\u0370-\u03FF\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u024F';
const LETTER = `A-Za-z${GREEK}`;
// Multi-letter operator names that legitimately carry a subscript / superscript.
const OPERATORS = new Set(['argmax', 'argmin', 'min', 'max', 'lim', 'log', 'exp', 'tx']);

const isLetter = (ch) => ch !== undefined && new RegExp(`[${LETTER}]`).test(ch);
const isDigit = (ch) => ch !== undefined && /[0-9]/.test(ch);
const isWordChar = (ch) => ch !== undefined && new RegExp(`[${LETTER}0-9_]`).test(ch);

/** Read a balanced group starting at open index. Returns end index (exclusive) or -1. */
function readGroup(text, start, open, close) {
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === open) depth++;
    else if (text[i] === close) {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

/** Decide whether the "_" or "^" at idx is math attached to a symbol (not snake_case code). */
function attachedToSymbol(text, idx) {
  const prev = text[idx - 1];
  if (prev === undefined) return false;
  // '}' = a closed subscript group, so Σ_{i=0}^{N−1} gets its upper limit too.
  if (prev === ')' || prev === ']' || prev === '}') return true;
  if (isDigit(prev)) {
    // number like 10^6: fine unless it is part of a word
    let k = idx - 1;
    while (k >= 0 && isDigit(text[k])) k--;
    return !isLetter(text[k]) && text[k] !== '_';
  }
  if (!isLetter(prev)) return false;
  // read the word ending at idx-1
  let k = idx - 1;
  while (k >= 0 && isLetter(text[k])) k--;
  const word = text.slice(k + 1, idx);
  if (text[k] === '_' || isDigit(text[k])) return false; // e.g. LESSONS_SIZE, v2_x
  if (word.length === 1) return true;
  return OPERATORS.has(word.toLowerCase());
}

/** Parse the script content after "_" or "^". Returns {content, end, grouped} or null. */
function readScript(text, start, kind) {
  const ch = text[start];
  if (ch === '{') {
    const end = readGroup(text, start, '{', '}');
    if (end < 0) return null;
    return { content: text.slice(start + 1, end - 1), end, grouped: true };
  }
  if (ch === '(' && kind === 'sup') {
    const end = readGroup(text, start, '(', ')');
    if (end < 0) return null;
    return { content: text.slice(start + 1, end - 1), end, grouped: true };
  }
  if (ch === undefined) return null;
  if (kind === 'sub') {
    // letters / digits, e.g. _c, _trans, _avg, _1
    let i = start;
    while (i < text.length && (isLetter(text[i]) || isDigit(text[i]))) i++;
    if (i === start) return null;
    // snake_case continuation like upload_time -> remote? handled by base check; if the
    // subscript is followed by "_" plus letters it is an identifier, skip.
    if (text[i] === '_' && isWordChar(text[i + 1])) return null;
    return { content: text.slice(start, i), end: i, grouped: false };
  }
  // superscript: optional sign, then digits (with decimal) or letters
  let i = start;
  if (text[i] === '-' || text[i] === '−' || text[i] === '+') i++;
  const numStart = i;
  while (i < text.length && isDigit(text[i])) i++;
  if (i > numStart) {
    if (text[i] === '.' && isDigit(text[i + 1])) {
      i++;
      while (i < text.length && isDigit(text[i])) i++;
    }
    return { content: text.slice(start, i), end: i, grouped: false };
  }
  i = start;
  while (i < text.length && isLetter(text[i])) i++;
  if (i === start) return null;
  return { content: text.slice(start, i), end: i, grouped: false };
}

/** Split a text string into plain strings and {type:'sub'|'sup', content} nodes. */
export function parseMathNotation(text) {
  const out = [];
  let plain = '';
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if ((ch === '_' || ch === '^') && text[i + 1] !== '_' && attachedToSymbol(text, i)) {
      const kind = ch === '_' ? 'sub' : 'sup';
      const script = readScript(text, i + 1, kind);
      if (script && script.content.trim() !== '') {
        if (plain) out.push(plain);
        plain = '';
        out.push({ type: kind, content: script.content });
        i = script.end;
        continue;
      }
    }
    plain += ch;
    i++;
  }
  if (plain) out.push(plain);
  return out;
}

function buildNodes(parts, doc, inSvg) {
  const frag = doc.createDocumentFragment();
  for (const p of parts) {
    if (typeof p === 'string') {
      frag.appendChild(doc.createTextNode(p));
      continue;
    }
    const el = inSvg
      ? doc.createElementNS('http://www.w3.org/2000/svg', 'tspan')
      : doc.createElement(p.type);
    if (inSvg) {
      el.setAttribute('baseline-shift', p.type === 'sub' ? 'sub' : 'super');
      el.setAttribute('font-size', '75%');
    }
    // nested scripts, e.g. μ_{z_i} or (1−p)^{N−1}
    for (const n of Array.from(buildNodes(parseMathNotation(p.content), doc, inSvg).childNodes)) {
      el.appendChild(n);
    }
    frag.appendChild(el);
  }
  return frag;
}

const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'CODE', 'PRE', 'SUB', 'SUP', 'OPTION']);

/** Convert notation in all text nodes under root. */
export function renderMathNotation(root) {
  if (!root || typeof document === 'undefined') return 0;
  const doc = root.ownerDocument || document;
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const targets = [];
  let node;
  while ((node = walker.nextNode())) {
    const t = node.nodeValue;
    if (!t || (t.indexOf('_') < 0 && t.indexOf('^') < 0)) continue;
    let skip = false;
    let inSvgText = false;
    for (let a = node.parentNode; a && a !== root.parentNode; a = a.parentNode) {
      const name = a.nodeName.toUpperCase();
      if (SKIP.has(name)) { skip = true; break; }
      if (name === 'TEXT' && a.namespaceURI === 'http://www.w3.org/2000/svg') inSvgText = true;
      if (a.getAttribute && a.getAttribute('baseline-shift')) { skip = true; break; }
    }
    if (!skip) targets.push({ node, inSvgText });
  }
  let changed = 0;
  for (const { node: n, inSvgText } of targets) {
    const parts = parseMathNotation(n.nodeValue);
    if (!parts.some((p) => typeof p !== 'string')) continue;
    n.parentNode.replaceChild(buildNodes(parts, doc, inSvgText), n);
    changed++;
  }
  return changed;
}
