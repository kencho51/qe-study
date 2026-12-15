import './style.css';
import { examInfo } from './data/exam.js';
import { samplePapers, remainingStudyPath, getSamplePaper, listSamplePaperLinks } from './data/samplePapers.js';
import { schedule, todayISO, getDayByISO } from './data/schedule.js';
import { lessons as baseLessons } from './data/lessons.js';
import { quizzes as topicQuizzes } from './data/quizzes.js';
import { dailyQuizzes } from './data/dailyQuizzes.js';
import { visualsForLesson } from './data/visuals.js';
import { gapLessons, examAnalogues, coverageMatrix, coverageSummary } from './data/gapContent.js';
import { lessonExtras, extraModelAnswers, getModelAnswer, getQuizWorking } from './data/beginnerPack.js';
import { cs5489ClearBlock } from './data/cs5489ClearBlock.js';
import { cs5489Primer } from './data/cs5489Primer.js';
import { cs5222Primer } from './data/cs5222Primer.js';
import { termsForLesson, formulaChipsForLesson } from './data/lessonTerms.js';
import { archWalkthrough256Html, archWalkthrough128ShortHtml } from './data/archWalkthrough.js';
import { loadState, markLessonComplete, markDayComplete, recordQuiz, resetProgress } from './lib/storage.js';
import { renderDiagram } from './lib/diagrams.js';
import { mountChart, destroyCharts, interactives, remountChart } from './lib/charts.js';
import { isAuthenticated, tryLogin, logout, authConfigStatus } from './lib/auth.js';
import { renderMathNotation } from './lib/mathNotation.js';

const lessons = { ...baseLessons, ...gapLessons };
const quizzes = { ...topicQuizzes, ...dailyQuizzes };

let state = loadState();
let route = { name: 'today', dayId: null, lessonId: null, quizId: null };

const app = document.getElementById('app');


function modelForLesson(lessonId) {
  const map = {
    'm-primer': 'cs5489-full-block',
    'n-primer': 'n-e2e-numeric',
    'm-cnn': 'm-5489-exam-pattern',
    'n-http': 'n-http-tx',
    'n-calc-bootcamp': 'n-e2e-numeric',
    'n-routing': 'n-prefix-arp',
    'n-subnetting': 'n-prefix-arp',
    'practice-csn': 'voice-aggregate',
    'practice-mnc': 'cs5489-full-block',
    'n-overview': 'n-e2e-numeric',
    'mock-exam': 'cs5489-full-block',
    'eve-review': 'n-transport',
    'remediation': 'bolt-design',
    'review-w1': 'n-packet-switch',
    'review-w2': 'n-congestion',
  };
  return (
    lessonExtras[lessonId] ||
    getModelAnswer(map[lessonId]) ||
    null
  );
}

const ARCH_WALKTHROUGH_256_LESSONS = new Set(['m-cnn', 'm-5489-exam-pattern']);
const ARCH_WALKTHROUGH_128_LESSONS = new Set(['practice-mnc']);

function archWalkthroughForLesson(lessonId) {
  if (ARCH_WALKTHROUGH_256_LESSONS.has(lessonId)) {
    return archWalkthrough256Html
      .replace(
        '__DIAGRAMS_SIZE__',
        renderDiagram('spatialSizeCalc') + renderDiagram('maxpoolDownsample') + renderDiagram('flattenProduct')
      )
      .replace('__DIAGRAMS_RF__', renderDiagram('receptiveFieldGrow'));
  }
  if (ARCH_WALKTHROUGH_128_LESSONS.has(lessonId)) return archWalkthrough128ShortHtml;
  return '';
}

function renderModelAnswer(model) {
  if (!model) return '';
  return `
    <div class="teach-box">
      <h3>What this is asking</h3>
      <p>${model.asking}</p>
      <h3>Hand-by-hand teaching steps</h3>
      <ol>${model.teachSteps.map((s) => `<li>${s}</li>`).join('')}</ol>
    </div>
    <div class="answer-book"><div class="answer-book-label">Write this in the answer book</div>${escapeHtml(model.answerBook)}</div>
    ${
      model.mistakes?.length
        ? `<div class="mistakes"><strong>Common mistakes</strong><ul>${model.mistakes
            .map((x) => `<li>${x}</li>`)
            .join('')}</ul></div>`
        : ''
    }`;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function beginnerHowCard() {
  return `<section class="beginner-how">
    <h2 style="margin-top:0">How to study if you are new to math/CS</h2>
    <ol>
      <li>Read <strong>What this is asking</strong> and the hand-by-hand steps until the words make sense.</li>
      <li>Copy the black <strong>Write this in the answer book</strong> block onto paper once, slowly.</li>
      <li>Cover the numbers, change them, and redo the same scaffold from memory.</li>
      <li>Take the daily MC quiz. After each check, read the full working, not only the letter.</li>
      <li>Finish the schedule lessons <strong>CS5489 words</strong> (m-primer) and <strong>CS5222 words</strong> (n-primer) first. Use <strong>Past-paper studio</strong> for answer-book scaffolds and timed writes, not for vocabulary hopping.</li>
    </ol>
    <p><strong>Study priority (keeps both sections):</strong> Front-load CS5489 part (b) until you can write the clear studio block closed-book. Keep CS5222 calculation days in the schedule every few days. The pass mark is 54.5/100 and each question is 50 marks, so one strong section alone cannot pass.</p>
  </section>`;
}


function courseChip(course) {
  const label =
    course === 'cs5222' ? 'CS5222' : course === 'cs5489' ? 'CS5489' : course === 'exam' ? 'Exam day' : 'Both';
  return `<span class="chip ${course}">${label}</span>`;
}

function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 4, 0, 0));
  return new Intl.DateTimeFormat('en-HK', {
    timeZone: 'Asia/Hong_Kong',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(dt);
}

function dayQuizIds(day) {
  const ids = [...(day.checkpointIds || [])];
  if (day.dailyQuizId) ids.push(day.dailyQuizId);
  return ids;
}

function dayProgress(day) {
  const lessonDone = day.lessonIds.filter((id) => state.completedLessons[id]).length;
  const qids = dayQuizIds(day);
  const quizPassed = qids.filter((id) => state.quizAttempts[id]?.passed).length;
  const dailyPassed = day.dailyQuizId ? !!state.quizAttempts[day.dailyQuizId]?.passed : true;
  const total = day.lessonIds.length + qids.length;
  const done = lessonDone + quizPassed;
  return { lessonDone, quizPassed, dailyPassed, total, done, pct: total ? done / total : 0 };
}

function overallStats() {
  const studyDays = schedule.filter((d) => d.course !== 'exam');
  let dayDone = 0;
  let lessonDone = 0;
  let lessonTotal = 0;
  let quizPass = 0;
  let quizTotal = 0;
  let scoreSum = 0;
  let scoreN = 0;
  const byCourse = {
    cs5222: { lessons: 0, lessonsDone: 0, quizzes: 0, quizzesPassed: 0 },
    cs5489: { lessons: 0, lessonsDone: 0, quizzes: 0, quizzesPassed: 0 },
  };

  for (const day of studyDays) {
    const p = dayProgress(day);
    if ((p.pct >= 1 && p.dailyPassed) || state.completedDays[day.id]) dayDone += 1;
    for (const lid of day.lessonIds) {
      const les = lessons[lid];
      if (!les) continue;
      lessonTotal += 1;
      if (state.completedLessons[lid]) lessonDone += 1;
      if (les.course === 'cs5222' || les.course === 'cs5489') {
        byCourse[les.course].lessons += 1;
        if (state.completedLessons[lid]) byCourse[les.course].lessonsDone += 1;
      }
    }
    for (const qid of dayQuizIds(day)) {
      const q = quizzes[qid];
      if (!q) continue;
      quizTotal += 1;
      const att = state.quizAttempts[qid];
      if (att?.passed) quizPass += 1;
      if (att) {
        scoreSum += att.bestScore;
        scoreN += 1;
      }
      const courseKey = q.course === 'cs5222' || q.course === 'cs5489' ? q.course : null;
      if (courseKey) {
        byCourse[courseKey].quizzes += 1;
        if (att?.passed) byCourse[courseKey].quizzesPassed += 1;
      }
    }
  }

  const readiness = Math.round(
    100 *
      (0.35 * (dayDone / studyDays.length) +
        0.35 * (lessonTotal ? lessonDone / lessonTotal : 0) +
        0.3 * (quizTotal ? quizPass / quizTotal : 0))
  );

  return {
    dayDone,
    dayTotal: studyDays.length,
    lessonDone,
    lessonTotal,
    quizPass,
    quizTotal,
    avgBest: scoreN ? scoreSum / scoreN : 0,
    readiness,
    byCourse,
  };
}

function navigate(next) {
  route = { name: 'today', dayId: null, lessonId: null, quizId: null, ...next };
  render();
}

function shell(content, { wide = false } = {}) {
  const stats = overallStats();
  return `
  <div class="app">
    <aside class="sidebar">
      <div class="brand">QE Study Desk
        <small>CS5222 · CS5489 · 30 Dec 2026</small>
      </div>
      <nav class="nav">
        <button data-nav="today" class="${route.name === 'today' ? 'active' : ''}">Today</button>
        <button data-nav="schedule" class="${route.name === 'schedule' ? 'active' : ''}">Schedule</button>
        <button data-nav="course" data-course="cs5222" class="${route.name === 'course' && route.course === 'cs5222' ? 'active' : ''}">CS5222 Networks</button>
        <button data-nav="course" data-course="cs5489" class="${route.name === 'course' && route.course === 'cs5489' ? 'active' : ''}">CS5489 ML</button>
        <button data-nav="studio" class="${route.name === 'studio' ? 'active' : ''}">Past-paper studio</button>
        <button data-nav="samples" class="${route.name === 'samples' || route.name === 'sample-paper' ? 'active' : ''}">Sample papers</button>
        <button data-nav="coverage" class="${route.name === 'coverage' ? 'active' : ''}">Coverage audit</button>
        <button data-nav="progress" class="${route.name === 'progress' ? 'active' : ''}">Progress</button>
        <button data-nav="exam" class="${route.name === 'exam' ? 'active' : ''}">Exam rules</button>
      </nav>
      <div class="side-meta">
        <strong>Readiness ${stats.readiness}%</strong>
        <div class="progress-bar" style="margin:8px 0 12px"><span style="width:${stats.readiness}%"></span></div>
        Days ${stats.dayDone}/${stats.dayTotal}<br/>
        Lessons ${stats.lessonDone}/${stats.lessonTotal}<br/>
        Quizzes ${stats.quizPass}/${stats.quizTotal}<br/>
        <span style="opacity:.7">Progress saved in this browser (localStorage).</span>
        <button type="button" data-logout class="side-logout">Log out</button>
      </div>
    </aside>
    <main class="main ${wide ? 'main--focus' : ''}">${content}</main>
  </div>`;
}

function quizChip(id) {
  const att = state.quizAttempts[id];
  if (att?.passed) return `<span class="chip ok">Passed ${(att.bestScore * 100).toFixed(0)}%</span>`;
  if (att) return `<span class="chip warn">Best ${(att.bestScore * 100).toFixed(0)}% · retry</span>`;
  return `<span class="chip">Start</span>`;
}

function renderDayPanels(day, { showBack = false } = {}) {
  const p = dayProgress(day);
  const daily = day.dailyQuizId ? quizzes[day.dailyQuizId] : null;
  return `
    <div class="grid two">
      <section class="card">
        <div class="step-label">Step 1 · Learn</div>
        <h2>Today’s lessons</h2>
        <p class="muted">${day.tips || ''}</p>
        <div style="margin-top:12px" class="day-list">
          ${day.lessonIds
            .map((id) => {
              const les = lessons[id];
              const done = !!state.completedLessons[id];
              const vis = les ? visualsForLesson(les) : { diagrams: [], charts: [], interactives: [] };
              const visCount = vis.diagrams.length + vis.charts.length + vis.interactives.length;
              return `<button class="day-item ${done ? 'done' : ''}" data-open-lesson="${id}">
                <div class="date">${les?.minutes || '?'} min</div>
                <div>
                  <strong>${les?.title || id}</strong>
                  <div class="muted">${visCount} visuals · ${les?.course || ''}</div>
                </div>
                <span class="chip ${done ? 'ok' : ''}">${done ? 'Done' : 'Open'}</span>
              </button>`;
            })
            .join('')}
        </div>
      </section>
      <section class="card">
        <div class="step-label">Optional topic checks</div>
        <h2>Topic checkpoints</h2>
        <div class="day-list">
          ${
            day.checkpointIds?.length
              ? day.checkpointIds
                  .map((id) => {
                    const q = quizzes[id];
                    return `<button class="day-item" data-open-quiz="${id}">
                      <div class="date">Topic</div>
                      <div><strong>${q?.title || id}</strong></div>
                      ${quizChip(id)}
                    </button>`;
                  })
                  .join('')
              : `<p class="muted">No separate topic checkpoint today.</p>`
          }
        </div>
      </section>
    </div>
    <section class="card daily-quiz-banner" style="margin-top:16px">
      <div class="step-label">Step 2 · End-of-day knowledge check</div>
      <h2>${daily?.title || 'Daily quiz'}</h2>
      <p class="muted">Short multiple-choice quiz on today’s ideas, calculations, and figures. Required for the day to count as complete.</p>
      <div class="row" style="margin-top:12px">
        <button class="btn primary" data-open-quiz="${day.dailyQuizId}">${state.quizAttempts[day.dailyQuizId]?.passed ? 'Retry daily quiz' : 'Take daily quiz'}</button>
        ${quizChip(day.dailyQuizId)}
        <span class="chip">${daily?.questions?.length || 0} MC questions</span>
        ${showBack ? '<button class="btn" data-nav="schedule">All days</button>' : ''}
        <button class="btn" data-complete-day="${day.id}">Mark day complete</button>
      </div>
      <div class="progress-bar" style="margin-top:14px"><span style="width:${Math.round(p.pct * 100)}%"></span></div>
      <p class="muted" style="margin:8px 0 0">Day progress ${Math.round(p.pct * 100)}% · daily quiz ${p.dailyPassed ? 'passed' : 'not passed yet'}</p>
    </section>`;
}

function renderToday() {
  const iso = todayISO();
  let day = getDayByISO(iso);
  let banner = '';
  if (!day) {
    if (iso < '2026-12-08') {
      day = schedule[0];
      banner = `<p class="muted">Serious study plan starts 8 Dec. Showing the first day so you can preview.</p>`;
    } else if (iso > '2026-12-30') {
      day = schedule[schedule.length - 1];
      banner = `<p class="muted">Exam date has passed. Showing the exam-day card.</p>`;
    }
  }
  const p = dayProgress(day);
  return `
    <div class="topbar">
      <div>
        <h1>${fmtDate(day.dateISO)} · ${day.title}</h1>
        <p>${banner || day.focus}</p>
      </div>
      <div class="row">
        ${courseChip(day.course)}
        <span class="chip">${day.minutes} min target</span>
        <span class="chip ${p.pct >= 1 ? 'ok' : p.pct > 0 ? 'warn' : ''}">${Math.round(p.pct * 100)}% day</span>
      </div>
    </div>
    ${beginnerHowCard()}<section class="card remaining-path-banner"><h2>Remaining path to exam (from 15 Dec)</h2><p>Use <strong>Sample papers</strong> for real CS5222 Q1 and CS5489 Q3(b) drills. Pass 54.5/100. Exam Wed 30 Dec 2026, 14:00–16:00 HKT, LT-5.</p><p><button class="btn primary" data-nav="samples">Open sample papers</button></p></section>${renderDayPanels(day)}`;
}

function renderSchedule() {
  const iso = todayISO();
  return `
    <div class="topbar">
      <div>
        <h1>Daily schedule</h1>
        <p>8 Dec 2026 through 30 Dec 2026 · CS5489 written block first, CS5222 calcs kept · daily MC quiz</p>
      </div>
    </div>
    <section class="card">
      <div class="day-list">
        ${schedule
          .map((day) => {
            const p = dayProgress(day);
            const isToday = day.dateISO === iso;
            return `<button class="day-item ${isToday ? 'active' : ''} ${p.pct >= 1 ? 'done' : ''}" data-jump-day="${day.id}">
              <div class="date">${fmtDate(day.dateISO)}</div>
              <div>
                <strong>${day.title}</strong>
                <div class="muted">${day.focus}</div>
              </div>
              <div class="row">
                ${courseChip(day.course)}
                <span class="chip ${p.dailyPassed ? 'ok' : 'warn'}">Quiz ${p.dailyPassed ? '✓' : '·'}</span>
                <span class="chip">${Math.round(p.pct * 100)}%</span>
              </div>
            </button>`;
          })
          .join('')}
      </div>
    </section>`;
}

function renderCourse(course) {
  const area = examInfo.yourSections.find((s) => (course === 'cs5222' ? s.id === 'csn' : s.id === 'mnc'));
  const title = course === 'cs5222' ? 'CS5222 Computer Networks' : 'CS5489 Machine Learning (applications focus)';
  return `
    <div class="topbar">
      <div>
        <h1>${title}</h1>
        <p>${area?.area || ''}</p>
      </div>
      ${courseChip(course)}
    </div>
    <section class="card">
      <h2>Syllabus scope (official)</h2>
      <ul>${(area?.chapters || area?.topics || []).map((t) => `<li>${t}</li>`).join('')}</ul>
      ${area?.note ? `<p class="muted">${area.note}</p>` : ''}
      ${area?.book ? `<p><strong>Reference:</strong> ${area.book}</p>` : ''}
    </section>
    <section class="card" style="margin-top:16px">
      <h2>Lessons in this app</h2>
      <div class="day-list">
        ${Object.values(lessons)
          .filter((l) => l.course === course)
          .map((les) => {
            const done = !!state.completedLessons[les.id];
            const vis = visualsForLesson(les);
            const n = vis.diagrams.length + vis.charts.length + vis.interactives.length;
            return `<button class="day-item ${done ? 'done' : ''}" data-open-lesson="${les.id}">
              <div class="date">${les.minutes} min</div>
              <div><strong>${les.title}</strong><div class="muted">${n} visuals</div></div>
              <span class="chip ${done ? 'ok' : ''}">${done ? 'Done' : 'Open'}</span>
            </button>`;
          })
          .join('')}
      </div>
    </section>`;
}

function renderVisuals(les) {
  const vis = visualsForLesson(les);
  const parts = [];
  for (const d of vis.diagrams) parts.push(renderDiagram(d));
  for (const c of vis.charts) {
    parts.push(`<div class="visual-block chart-wrap"><canvas data-chart="${c.name}" height="220"></canvas>${
      c.caption ? `<p class="caption">${c.caption}</p>` : ''
    }</div>`);
  }
  for (const key of vis.interactives) {
    const spec = interactives[key];
    if (!spec) continue;
    const controls = spec.controls
      .map(
        (ctl) => `<div class="control-row">
          <label>${ctl.label}</label>
          <input type="range" data-ikey="${key}" data-param="${ctl.key}" min="${ctl.min}" max="${ctl.max}" step="${ctl.step}" value="${ctl.value}" />
          <span class="val" data-val-for="${key}-${ctl.key}">${ctl.value}</span>
        </div>`
      )
      .join('');
    parts.push(`<div class="interactive" data-interactive="${key}">
      <h4>${spec.title}</h4>
      <div class="controls">${controls}</div>
      <div class="chart-wrap"><canvas data-chart="${spec.chart}" data-interactive-chart="${key}" height="220"></canvas></div>
      ${spec.extraChart ? `<div class="chart-wrap"><canvas data-chart="${spec.extraChart}" data-interactive-extra="${key}" height="180"></canvas></div>` : ''}
    </div>`);
  }
  if (!parts.length) return '';
  return `<h3>Visuals</h3>${parts.join('')}`;
}


function renderTermRail(termSource, formulas, miniCheckHtml) {
  const list = Array.isArray(termSource) ? termSource : termSource?.cards || [];
  const cards = list
    .map((c) => {
      const title = c.title || c.examWord;
      const example = c.example
        ? `<div class="tiny-ex">${escapeHtml(c.example)}</div>`
        : '';
      return `<details class="term-card">
      <summary>${escapeHtml(title)}<span class="exam-word">${escapeHtml(c.examWord)}</span></summary>
      <p class="plain">${c.plain}</p>
      ${example}
    </details>`;
    })
    .join('');
  const chips = (formulas || [])
    .map((f) => `<span class="formula-chip">${escapeHtml(f)}</span>`)
    .join('');
  return `<aside class="term-rail">
    <h3>Words on this page</h3>
    <p class="rail-blurb">Tap a word while you scroll. Everyday meaning first, exam word second. Stay on this lesson.</p>
    <div class="formula-chip-row">${chips}</div>
    ${miniCheckHtml || ''}
    ${cards}
  </aside>`;
}

function renderFocusTopbar(les) {
  const done = !!state.completedLessons[les.id];
  return `<div class="topbar">
      <div>
        <h1>${les.title}</h1>
        <p>About ${les.minutes} minutes · one focused desk: visuals first, words on the right, no hopping</p>
      </div>
      <div class="row">
        ${courseChip(les.course)}
        <button class="btn" data-nav="today">Back to day</button>
        <button class="btn primary" data-complete-lesson="${les.id}">${done ? 'Completed ✓' : 'Mark lesson complete'}</button>
      </div>
    </div>`;
}

function renderCs5489FocusDesk(les) {
  const day = schedule.find((d) => d.lessonIds.includes(les.id));
  const mini = `<div class="mini-check"><strong>Softmax mini-check:</strong> raw scores 2.0, 1.0, 0.1 become about 0.66, 0.24, 0.10. They add to 1. Predicted class = the first one (tallest share).</div>`;
  const main = `
    <div class="focus-intro">
      <h2>Stay on this page today</h2>
      <p>You do not need Past-paper studio for vocabulary. Everything below teaches the CS5489 picture-recipe words with flowcharts, tables, and tiny numbers. Studio is only for timed answer-book writing later.</p>
    </div>

    <h3>1. The whole pipeline (picture → class)</h3>
    <p class="muted">Read the boxes left to right. The right rail has the matching exam words.</p>
    ${renderDiagram('imageToClassFlow')}
    ${renderDiagram('cnnStack')}

    <h3>2. Architecture table you can copy into an answer book</h3>
    <p>Fresh practice story (not a past paper): a recycling-belt camera. Each photo is 128×128 colour dots. Choose one label: metal can, plastic bottle, or neither.</p>
    <div class="focus-table-wrap">
      <table class="focus-table">
        <thead>
          <tr><th>Stage</th><th>Settings (plain)</th><th>Output size</th><th>Why (short)</th></tr>
        </thead>
        <tbody>
          <tr><td>Input</td><td>RGB photo</td><td>128×128×3</td><td>Raw colour numbers</td></tr>
          <tr><td>Conv1 + ReLU</td><td>3×3 filters, 32 types, stride 1, pad 1</td><td>128×128×32</td><td>Find edges/colour; pad keeps size</td></tr>
          <tr><td>MaxPool1</td><td>2×2, stride 2</td><td>64×64×32</td><td>Keep strongest local values; shrink</td></tr>
          <tr><td>Conv2 + ReLU</td><td>3×3, 64 types, pad 1</td><td>64×64×64</td><td>Richer local patterns</td></tr>
          <tr><td>MaxPool2</td><td>2×2, stride 2</td><td>32×32×64</td><td>Shrink again</td></tr>
          <tr><td>Conv3 + ReLU</td><td>3×3, 128 types, pad 1</td><td>32×32×128</td><td>Object parts</td></tr>
          <tr><td>MaxPool3</td><td>2×2, stride 2</td><td>16×16×128</td><td>Final shrink</td></tr>
          <tr><td>Flatten</td><td>list all values</td><td>32768</td><td>16×16×128 = 32768</td></tr>
          <tr><td>Dense + ReLU</td><td>256 units</td><td>256</td><td>Mix features</td></tr>
          <tr><td>Output + Softmax</td><td>3 units</td><td>3 shares</td><td>Shares that add to 1</td></tr>
        </tbody>
      </table>
    </div>

    ${archWalkthrough128ShortHtml}

    <h3>3. Tiny number examples (tables)</h3>
    ${renderDiagram('reluBeforeAfter')}
    <div class="focus-table-wrap">
      <table class="focus-table">
        <thead><tr><th>Before ReLU</th><th>After ReLU</th></tr></thead>
        <tbody>
          <tr><td>-2.5</td><td>0</td></tr>
          <tr><td>0.0</td><td>0.0</td></tr>
          <tr><td>3.1</td><td>3.1</td></tr>
        </tbody>
      </table>
    </div>
    ${renderDiagram('maxpoolWindow')}
    <div class="focus-table-wrap">
      <table class="focus-table">
        <thead><tr><th>2×2 window</th><th>MaxPool output</th></tr></thead>
        <tbody>
          <tr><td>1, 6 / 3, 2</td><td>6 (the largest)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="chart-wrap"><canvas data-chart="softmaxBars" height="220"></canvas><p class="caption">Softmax turns raw class scores into three shares that add to about 1. Pick the tallest bar.</p></div>
    <div class="focus-table-wrap">
      <table class="focus-table">
        <thead><tr><th>Class</th><th>Raw score (logit)</th><th>After softmax (share)</th></tr></thead>
        <tbody>
          <tr><td>metal</td><td>2.0</td><td>≈ 0.66</td></tr>
          <tr><td>plastic</td><td>1.0</td><td>≈ 0.24</td></tr>
          <tr><td>neither</td><td>0.1</td><td>≈ 0.10</td></tr>
          <tr><td colspan="2"><strong>Check</strong></td><td><strong>adds to 1 → predict metal</strong></td></tr>
        </tbody>
      </table>
    </div>
    <div class="chart-wrap"><canvas data-chart="featureMapSize" height="220"></canvas><p class="caption">As the recipe goes deeper, the grid usually gets smaller while feature types grow.</p></div>
    ${renderDiagram('mlp')}

    <h3>4. Teaching steps (short chunks)</h3>
    <div class="concept"><h4>A. What the machine is asked to do</h4><p>You are given a photo. You must choose one label from a short list. That choice task is called <strong>classification</strong>. Each possible label is a <strong>class</strong>. Check the right rail card “classification / class.”</p></div>
    <div class="concept"><h4>B. What a computer sees</h4><p>A colour photo is a grid of dots. Each dot has three brightness numbers (red, green, blue). Bigger number means brighter. Exam words: image as an array / RGB channels.</p></div>
    <div class="concept"><h4>C. Picture-friendly recipe (CNN)</h4><p>A <strong>CNN</strong> scans small neighbourhoods of dots with a <strong>filter</strong> (also called a kernel). The grid of answers is a <strong>feature map</strong>. <strong>Padding</strong> adds a zero border. <strong>Stride</strong> is how far the filter jumps.</p></div>
    <div class="concept"><h4>D. ReLU and MaxPool</h4><p><strong>ReLU</strong>: negatives become 0, positives stay. <strong>MaxPool</strong>: in a small window, keep only the largest number so the grid shrinks.</p></div>
    <div class="concept"><h4>E. Flatten → dense → logits → softmax → pick</h4><p><strong>Flatten</strong> turns the last grids into one long list. A <strong>dense</strong> (fully connected) stage mixes the list into raw class scores called <strong>logits</strong>. <strong>Softmax</strong> turns those into shares that add to 1. The predicted class is the largest share (short name: <strong>argmax</strong>).</p></div>
    <div class="concept"><h4>F. Training penalty and later twists</h4><p><strong>Cross-entropy</strong> is a penalty that is large when the model is confident about the wrong class. <strong>Overfitting</strong> means memorising training photos. <strong>Augmentation</strong> makes safe extra training views. Later exam twists (sliding window, small GPU, many IDs, multi-task) are on the last rail card.</p></div>

    <div class="worked">
      <h3>Size formula (one side of the grid)</h3>
      <ol>
        <li>out = floor((in + 2p − k) / s) + 1</li>
        <li>Example Conv1: in=128, p=1, k=3, s=1 → floor((128+2−3)/1)+1 = 128</li>
        <li>Flatten length = height × width × channels = 16×16×128 = 32768</li>
      </ol>
    </div>

    <div class="focus-cta">
      <h3 style="margin-top:0">Next (optional, still focused)</h3>
      <p>When these words feel clear, open Past-paper studio only for the clear written block Part (b.1) and copy the table once. Vocabulary stays on this page.</p>
      <div class="row">
        <button class="btn primary" data-nav="studio">Open studio for (b.1) write</button>
        <button class="btn" data-open-lesson="m-nn">Continue to neural-net review</button>
      </div>
    </div>
  `;

  return `
    ${renderFocusTopbar(les)}
    <div class="lesson-focus">
      <section class="card lesson-focus__main">${main}</section>
      ${renderTermRail(termsForLesson(les.id), formulaChipsForLesson(les.id, les.formulas), mini)}
    </div>
    ${
      day?.dailyQuizId
        ? `<section class="card daily-quiz-banner" style="margin-top:16px">
            <div class="step-label">After this lesson</div>
            <h2>Finish the day with the daily MC quiz</h2>
            <div class="row">
              <button class="btn primary" data-open-quiz="${day.dailyQuizId}">Open end-of-day quiz</button>
              ${quizChip(day.dailyQuizId)}
            </div>
          </section>`
        : ''
    }`;
}

function renderCs5222FocusDesk(les) {
  const day = schedule.find((d) => d.lessonIds.includes(les.id));
  const mini = `<div class="mini-check"><strong>Units mini-check:</strong> write bits and seconds before multiplying. 1 byte = 8 bits. 1 Mbps = 10^6 bits/s. Cable speed in many exam problems is 2×10^8 m/s.</div>`;
  const main = `
    <div class="focus-intro">
      <h2>Stay on this page today</h2>
      <p>You do not need Past-paper studio for vocabulary. This desk teaches the CS5222 words with delay, packet, TCP, and routing visuals. Studio is for calculation scaffolds and timed drills later.</p>
    </div>

    <h3>1. Big picture: packets on a path</h3>
    ${renderDiagram('layers')}
    ${renderDiagram('circuitPacket')}
    ${renderDiagram('delayFourParts')}
    ${renderDiagram('delayTimeline')}
    ${renderDiagram('storeForward')}
    ${renderDiagram('mux')}

    <h3>2. Delay components table (copy into an answer book)</h3>
    <div class="focus-table-wrap">
      <table class="focus-table">
        <thead>
          <tr><th>Name</th><th>Everyday meaning</th><th>Formula / note</th></tr>
        </thead>
        <tbody>
          <tr><td>Processing</td><td>Look at the header</td><td>Often a small given number</td></tr>
          <tr><td>Queuing</td><td>Wait behind other packets</td><td>Grows when the link is busy</td></tr>
          <tr><td>Transmission</td><td>Time to push bits onto the wire</td><td>L / R</td></tr>
          <tr><td>Propagation</td><td>Travel time across distance</td><td>d / s</td></tr>
          <tr><td>Nodal delay</td><td>Sum on one hop</td><td>proc + queue + trans + prop</td></tr>
        </tbody>
      </table>
    </div>
    <div class="chart-wrap"><canvas data-chart="delayStack" height="220"></canvas><p class="caption">Example stack of the four delay pieces in milliseconds.</p></div>

    <h3>3. Tiny worked numeric example</h3>
    <div class="focus-table-wrap">
      <table class="focus-table">
        <thead><tr><th>Given</th><th>Working</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td>L = 8,000 bits, R = 2 Mbps</td><td>L/R = 8000 / 2×10^6</td><td>0.004 s = 4 ms transmission</td></tr>
          <tr><td>d = 400 km, s = 2×10^8 m/s</td><td>d/s = 4×10^5 / 2×10^8</td><td>0.002 s = 2 ms propagation</td></tr>
          <tr><td>proc = 1 ms, queue = 5 ms</td><td>1 + 5 + 4 + 2</td><td>12 ms nodal delay</td></tr>
          <tr><td>/26 subnet</td><td>host bits = 6 → 2^6 − 2</td><td>62 usable hosts</td></tr>
        </tbody>
      </table>
    </div>

    <h3>4. TCP, routing, subnet, MAC visuals</h3>
    ${renderDiagram('tcpHandshake')}
    ${renderDiagram('renoFlow')}
    <div class="chart-wrap"><canvas data-chart="cwndPlot" height="220"></canvas><p class="caption">Illustrative Reno congestion window: slow start grows fast, then congestion avoidance, then a cut after loss.</p></div>
    ${renderDiagram('dijkstraStep')}
    ${renderDiagram('subnetBits')}
    ${renderDiagram('natFlow')}
    ${renderDiagram('slottedAloha')}
    ${renderDiagram('gbnVsSr')}

    <h3>5. Teaching steps (short chunks)</h3>
    <div class="concept"><h4>A. Packet and bandwidth</h4><p>A <strong>packet</strong> is a labelled chunk of data. <strong>Bandwidth</strong> (link rate R) is how many bits the wire can push per second. Push time for L bits is L/R. Check the right rail.</p></div>
    <div class="concept"><h4>B. Store-and-forward and sharing</h4><p><strong>Store-and-forward</strong>: a router usually receives the whole packet before sending it onward. <strong>Circuit switching</strong> reserves a private slice. <strong>Packet switching</strong> shares the link when users are bursty.</p></div>
    <div class="concept"><h4>C. RTT, UDP, TCP, cwnd</h4><p><strong>RTT</strong> is go-and-return time. <strong>UDP</strong> is lightweight with no delivery promise. <strong>TCP</strong> uses ACKs and retransmissions. <strong>cwnd</strong> limits how many unacknowledged bytes can be in flight.</p></div>
    <div class="concept"><h4>D. IP, longest prefix, NAT</h4><p>A prefix like /26 keeps the first 26 bits as the network. Usable hosts = 2^(host bits) − 2. Routers use <strong>longest prefix match</strong>. <strong>NAT</strong> lets many private devices share one public IP.</p></div>
    <div class="concept"><h4>E. Dijkstra vs distance vector; ALOHA; GBN vs SR</h4><p><strong>Link-state / Dijkstra</strong> learns the map then computes shortest paths. <strong>Distance vector</strong> shares best costs with neighbours. <strong>Slotted ALOHA</strong> efficiency peaks near 1/e. <strong>GBN</strong> resends a lost packet and everything after it; <strong>SR</strong> resends only the missing ones.</p></div>

    <div class="worked">
      <h3>Formulas to keep on one card</h3>
      <ol>
        <li>d_trans = L/R</li>
        <li>d_prop = d/s</li>
        <li>Usable hosts = 2^(host bits) − 2</li>
        <li>Multi-packet multi-link (ignore prop): T ≈ (N + P − 1)·(L/R)</li>
      </ol>
    </div>

    <div class="focus-cta">
      <h3 style="margin-top:0">Next (optional)</h3>
      <p>When these words feel clear, continue to the overview and mux lessons on the schedule. Open Past-paper studio only when you want an exam-book calculation scaffold.</p>
      <div class="row">
        <button class="btn primary" data-open-lesson="n-overview">Continue to network overview</button>
        <button class="btn" data-nav="studio">Studio calculation scaffolds</button>
      </div>
    </div>
  `;

  return `
    ${renderFocusTopbar(les)}
    <div class="lesson-focus">
      <section class="card lesson-focus__main">${main}</section>
      ${renderTermRail(termsForLesson(les.id), formulaChipsForLesson(les.id, les.formulas), mini)}
    </div>
    ${
      day?.dailyQuizId
        ? `<section class="card daily-quiz-banner" style="margin-top:16px">
            <div class="step-label">After this lesson</div>
            <h2>Finish the day with the daily MC quiz</h2>
            <div class="row">
              <button class="btn primary" data-open-quiz="${day.dailyQuizId}">Open end-of-day quiz</button>
              ${quizChip(day.dailyQuizId)}
            </div>
          </section>`
        : ''
    }`;
}

function renderLesson(id) {
  const les = lessons[id];
  if (!les) return `<p>Lesson not found.</p>`;
  if (id === 'm-primer') return renderCs5489FocusDesk(les);
  if (id === 'n-primer') return renderCs5222FocusDesk(les);
  const day = schedule.find((d) => d.lessonIds.includes(id));
  const main = `
      ${les.concepts.map((c) => `<div class="concept"><h4>${c.heading}</h4><p>${c.body}</p></div>`).join('')}
      ${
        les.formulas?.length
          ? `<h3>Formulas to memorise</h3>${les.formulas.map((f) => `<div class="formula">${f}</div>`).join('')}`
          : ''
      }
      ${
        les.worked
          ? `<div class="worked"><h3>${les.worked.title}</h3><ol>${les.worked.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>`
          : ''
      }
      ${renderModelAnswer(modelForLesson(les.id))}
      ${archWalkthroughForLesson(les.id)}
      ${renderVisuals(les)}
  `;
  return `
    ${renderFocusTopbar(les)}
    <div class="lesson-focus">
      <section class="card lesson-focus__main">${main}</section>
      ${renderTermRail(termsForLesson(id), formulaChipsForLesson(id, les.formulas))}
    </div>
    ${
      day?.dailyQuizId
        ? `<section class="card daily-quiz-banner" style="margin-top:16px">
            <div class="step-label">After this lesson</div>
            <h2>Finish the day with the daily MC quiz</h2>
            <div class="row">
              <button class="btn primary" data-open-quiz="${day.dailyQuizId}">Open end-of-day quiz</button>
              ${quizChip(day.dailyQuizId)}
            </div>
          </section>`
        : ''
    }`;
}

function scoreQuestion(q, response) {
  if (q.type === 'mc') {
    const ok = Number(response) === q.answer;
    return { ok, partial: ok ? 1 : 0 };
  }
  const text = String(response || '').trim().toLowerCase();
  if (q.acceptAnyNonEmpty) return { ok: text.length > 0, partial: text.length > 0 ? 1 : 0 };
  if (!text) return { ok: false, partial: 0 };
  if (!q.rubrics || q.rubrics.length === 0) return { ok: text.length > 3, partial: text.length > 3 ? 1 : 0 };
  const hits = q.rubrics.filter((r) => text.includes(String(r).toLowerCase())).length;
  const need = Math.ceil(q.rubrics.length * 0.5);
  return { ok: hits >= need, partial: hits / q.rubrics.length };
}

function renderQuiz(id) {
  const quiz = quizzes[id];
  if (!quiz) return `<p>Quiz not found.</p>`;
  const att = state.quizAttempts[id];
  const isDaily = !!quiz.endOfDay;
  return `
    <div class="topbar">
      <div>
        <h1>${quiz.title}</h1>
        <p>${isDaily ? 'End-of-day MC check. ' : ''}Pass threshold ${(quiz.passScore * 100).toFixed(0)}%. Check any question for a plain-words walkthrough with steps and a small picture; retry anytime.</p>
      </div>
      <div class="row">
        ${courseChip(quiz.course)}
        ${att ? `<span class="chip ${att.passed ? 'ok' : 'warn'}">Best ${(att.bestScore * 100).toFixed(0)}%</span>` : ''}
        <button class="btn" data-nav="today">Back</button>
      </div>
    </div>
    <section class="card ${isDaily ? 'daily-quiz-banner' : ''}">
      <form class="quiz" id="quiz-form" data-quiz="${quiz.id}">
        ${quiz.questions
          .map((q, idx) => {
            if (q.type === 'mc') {
              return `<div class="q-card" data-qid="${q.id}">
                <div class="prompt">${idx + 1}. ${q.prompt}</div>
                <div class="choices">
                  ${q.choices
                    .map((c, i) => `<label data-choice="${i}"><input type="radio" name="${q.id}" value="${i}"/> <span>${c}</span></label>`)
                    .join('')}
                </div>
                <div class="row" style="margin-top:8px">
                  <button type="button" class="btn" data-check-one="${q.id}">Check this question</button>
                </div>
                <div class="explain" hidden></div>
              </div>`;
            }
            return `<div class="q-card" data-qid="${q.id}">
              <div class="prompt">${idx + 1}. ${q.prompt}</div>
              <textarea class="short-input" name="${q.id}" placeholder="Type a short answer"></textarea>
              <div class="row" style="margin-top:8px">
                <button type="button" class="btn" data-check-one="${q.id}">Check this question</button>
              </div>
              <div class="explain" hidden></div>
            </div>`;
          })
          .join('')}
        <div class="row">
          <button class="btn primary" type="submit">Submit full quiz</button>
          <button class="btn" type="button" id="quiz-retry">Clear &amp; retry</button>
        </div>
        <div id="quiz-result" class="muted"></div>
      </form>
    </section>`;
}

function renderProgress() {
  const stats = overallStats();
  const weak = Object.values(quizzes)
    .map((q) => ({ q, att: state.quizAttempts[q.id] }))
    .filter((x) => !x.att || !x.att.passed || x.att.bestScore < 0.85)
    .slice(0, 16);
  return `
    <div class="topbar">
      <div>
        <h1>Progress</h1>
        <p>Lessons, topic checkpoints, and end-of-day MC quizzes all update readiness.</p>
      </div>
      <button class="btn" id="reset-progress">Reset all progress</button>
    </div>
    <div class="grid three">
      <div class="card"><div class="kpi">${stats.readiness}%<small>Readiness index</small></div></div>
      <div class="card"><div class="kpi">${stats.quizPass}/${stats.quizTotal}<small>Quizzes passed</small></div></div>
      <div class="card"><div class="kpi">${(stats.avgBest * 100).toFixed(0)}%<small>Average best quiz score</small></div></div>
    </div>
    <div class="grid two" style="margin-top:16px">
      <section class="card">
        <h2>Per course</h2>
        <table class="stats">
          <tr><th>Course</th><th>Lessons</th><th>Quizzes</th></tr>
          <tr><td>CS5222</td><td>${stats.byCourse.cs5222.lessonsDone}/${stats.byCourse.cs5222.lessons}</td><td>${stats.byCourse.cs5222.quizzesPassed}/${stats.byCourse.cs5222.quizzes}</td></tr>
          <tr><td>CS5489</td><td>${stats.byCourse.cs5489.lessonsDone}/${stats.byCourse.cs5489.lessons}</td><td>${stats.byCourse.cs5489.quizzesPassed}/${stats.byCourse.cs5489.quizzes}</td></tr>
        </table>
      </section>
      <section class="card">
        <h2>Needs attention</h2>
        <div class="day-list">
          ${
            weak.length
              ? weak
                  .map(({ q, att }) => {
                    const label = !att ? 'Not started' : att.passed ? `Thin margin ${(att.bestScore * 100).toFixed(0)}%` : `Failed / ${(att.bestScore * 100).toFixed(0)}%`;
                    return `<button class="day-item" data-open-quiz="${q.id}">
                      <div class="date">${q.endOfDay ? 'Daily' : q.course}</div>
                      <div><strong>${q.title}</strong></div>
                      <span class="chip ${att?.passed ? 'warn' : 'bad'}">${label}</span>
                    </button>`;
                  })
                  .join('')
              : `<p class="muted">All tracked quizzes look solid.</p>`
          }
        </div>
      </section>
    </div>
    <section class="card" style="margin-top:16px">
      <h2>Day completion</h2>
      <table class="stats">
        <tr><th>Date</th><th>Focus</th><th>Daily quiz</th><th>Status</th></tr>
        ${schedule
          .map((d) => {
            const p = dayProgress(d);
            const att = d.dailyQuizId ? state.quizAttempts[d.dailyQuizId] : null;
            return `<tr><td>${fmtDate(d.dateISO)}</td><td>${d.title}</td><td>${
              att?.passed ? `Pass ${(att.bestScore * 100).toFixed(0)}%` : att ? `Best ${(att.bestScore * 100).toFixed(0)}%` : '—'
            }</td><td>${Math.round(p.pct * 100)}%</td></tr>`;
          })
          .join('')}
      </table>
    </section>`;
}

function renderExam() {
  return `
    <div class="topbar">
      <div>
        <h1>Exam rules</h1>
        <p>Ground truth from Information for students_20260917.pdf</p>
      </div>
    </div>
    <section class="card">
      <h2>${examInfo.title}</h2>
      <p><strong>When:</strong> ${examInfo.dateLabel}, ${examInfo.time}</p>
      <p><strong>Where:</strong> ${examInfo.venue}</p>
      <ul>${examInfo.rulesSummary.map((r) => `<li>${r}</li>`).join('')}</ul>
      <p><strong>Pass mark:</strong> ${examInfo.passMark} / ${examInfo.totalMarks}</p>
      <p><strong>Your planned sections:</strong> CS5222 (CSN) and CS5489 via MNC part (b).</p>
    </section>
    <div class="grid two" style="margin-top:16px">
      ${examInfo.yourSections
        .map(
          (s) => `<section class="card">
          <h3>${s.code} · ${s.area}</h3>
          <p>${s.course}</p>
          ${s.note ? `<p class="muted">${s.note}</p>` : ''}
          <ul>${(s.chapters || s.topics || []).map((t) => `<li>${t}</li>`).join('')}</ul>
          ${s.book ? `<p class="muted">${s.book}</p>` : ''}
        </section>`
        )
        .join('')}
    </div>`;
}

function renderDayJump(dayId) {
  const day = schedule.find((d) => d.id === dayId);
  if (!day) return renderSchedule();
  const p = dayProgress(day);
  return `
    <div class="topbar">
      <div>
        <h1>${fmtDate(day.dateISO)} · ${day.title}</h1>
        <p>${day.focus}</p>
      </div>
      <div class="row">
        ${courseChip(day.course)}
        <span class="chip">${Math.round(p.pct * 100)}%</span>
      </div>
    </div>
    ${renderDayPanels(day, { showBack: true })}`;
}


function renderCs5489Primer() {
  const p = cs5489Primer;
  return `<section class="card beginner-how" style="margin-bottom:16px">
    <div class="step-label">Optional review (same words as Day 1 lesson)</div>
    <h2>${p.title}</h2>
    <p><strong>Stay focused:</strong> the schedule lesson <em>CS5489 words you will need</em> already has these cards, a pipeline flowchart, and the architecture table. Use this studio copy only if you opened studio first. For vocabulary, you do not need to hop back and forth.</p>
    <p>${p.blurb}</p>
    ${p.cards
      .map(
        (c) => `<details class="studio-part" style="margin:10px 0; padding:12px; border:1px solid var(--line); border-radius:12px; background:#fff">
      <summary style="cursor:pointer"><strong>${c.title}</strong></summary>
      <div style="margin-top:10px">
        <p><strong>Everyday meaning:</strong> ${c.plain}</p>
        <p><strong>Exam word:</strong> ${c.examWord}</p>
        <div class="answer-book" style="background:#1b2b40"><div class="answer-book-label">Tiny example</div>${escapeHtml(c.example)}</div>
      </div>
    </details>`
      )
      .join('')}
  </section>`;
}


function renderCs5222Primer() {
  const p = cs5222Primer;
  return `<section class="card beginner-how" style="margin-bottom:16px">
    <div class="step-label">Optional review (same words as CS5222 primer lesson)</div>
    <h2>${p.title}</h2>
    <p><strong>Stay focused:</strong> the schedule lesson <em>CS5222 words you will need</em> already has these cards plus delay and packet visuals. Use this studio copy only if you opened studio first. Vocabulary does not require a hop.</p>
    <p>${p.blurb}</p>
    ${p.cards
      .map(
        (c) => `<details class="studio-part" style="margin:10px 0; padding:12px; border:1px solid var(--line); border-radius:12px; background:#fff">
      <summary style="cursor:pointer"><strong>${c.title}</strong></summary>
      <div style="margin-top:10px">
        <p><strong>Everyday meaning:</strong> ${c.plain}</p>
        <p><strong>Exam word:</strong> ${c.examWord}</p>
        <div class="answer-book" style="background:#1b2b40"><div class="answer-book-label">Tiny example</div>${escapeHtml(c.example)}</div>
      </div>
    </details>`
      )
      .join('')}
  </section>`;
}

function renderCs5489ClearBlock() {
  const b = cs5489ClearBlock;
  return `${renderCs5489Primer()}
  <section class="card daily-quiz-banner" style="margin-bottom:16px">
    <div class="step-label">Written answer scaffolds (after vocabulary)</div>
    <h2>${b.title}</h2>
    <p>${b.blurb}</p>
    <p><strong>Scenario:</strong> ${b.scenario}</p>
    <div class="teach-box">
      <h3>How to use this block</h3>
      <ol>${b.howToUse.map((s) => `<li>${s}</li>`).join('')}</ol>
    </div>
    ${b.parts
      .map(
        (p) => `<details class="studio-part" style="margin:12px 0; padding:12px; border:1px solid var(--line); border-radius:12px; background:#fff">
      <summary style="cursor:pointer"><strong>${p.title}</strong> <span class="muted">· click to open</span></summary>
      <div style="margin-top:12px">
        <div class="teach-box">
          <h3>What this part is asking</h3>
          <p>${p.asking}</p>
          <p><strong>What to write first:</strong> ${p.writeFirst}</p>
          <h3>Plain-language teaching (read before copying)</h3>
          <ol>${p.teach.map((s) => `<li>${s}</li>`).join('')}</ol>
        </div>
        <div class="answer-book"><div class="answer-book-label">Write this in the answer book</div>${escapeHtml(p.answerBook)}</div>
        ${p.id === 'b1' ? archWalkthrough128ShortHtml : ''}
        <div class="mistakes"><strong>Common mistakes</strong><ul>${p.mistakes.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      </div>
    </details>`
      )
      .join('')}
    <div class="teach-box">
      <h3>Checklist before you stop</h3>
      <ul>${b.checklist.map((c) => `<li>${c}</li>`).join('')}</ul>
      <h3>Overall common mistakes</h3>
      <ul>${b.commonMistakesOverall.map((c) => `<li>${c}</li>`).join('')}</ul>
    </div>
  </section>`;
}


function renderStudio() {
  const bankKeys = [
    'm-5489-exam-pattern','m-cnn-train','m-sliding-multitask',
    'n-packet-switch','n-cache-access','n-segmentation','n-http-tx','n-e2e-numeric','n-transport','n-gbn-sr','n-congestion','n-aloha-mac','n-prefix-arp','n-network','n-routing','n-subnetting',
    'batch-queue','cut-through','voice-aggregate','dns-loadbalance','bolt-design','offload-design',
  ];
  return `
    <div class="topbar">
      <div>
        <h1>Past-paper studio</h1>
        <p>CS5489 clear written block first. Then CS5222 exam-book workings. Original analogues only.</p>
      </div>
    </div>
    ${beginnerHowCard()}
    ${renderCs5489ClearBlock()}
    ${renderCs5222Primer()}
    <section class="card" style="margin-bottom:16px">
      <h2>Other exam-book model answers</h2>
      <p class="muted">Open a topic when the daily schedule points here. Prefer CS5489 block above until it is fluent.</p>
      ${bankKeys
        .map((key) => {
          const model = getModelAnswer(key);
          if (!model) return '';
          return `<details style="margin:12px 0; padding:10px; border:1px solid var(--line); border-radius:12px">
            <summary><strong>${model.title}</strong></summary>
            ${renderModelAnswer(model)}
            ${key === 'm-5489-exam-pattern' ? archWalkthroughForLesson('m-5489-exam-pattern') : ''}
          </details>`;
        })
        .join('')}
    </section>
    ${examAnalogues
      .map((block) => {
        return `<section class="card" style="margin-bottom:16px">
          <div class="row">${courseChip(block.course)}<span class="chip">${block.year}</span><span class="chip">style: ${block.styleOf}</span></div>
          <h2>${block.title}</h2>
          <p class="muted">Try on paper first. Then open the matching model answer.</p>
          ${block.parts
            .map(
              (p) => `<div class="concept">
              <h4>Part ${p.id} · ${p.skill}</h4>
              <p>${p.prompt}</p>
              <details style="margin-top:8px"><summary>Short method reminder</summary><p class="muted">${p.method}</p></details>
            </div>`
            )
            .join('')}
        </section>`;
      })
      .join('')}
    <section class="card daily-quiz-banner">
      <h2>Schedule reminder</h2>
      <p>The daily plan now front-loads CS5489 part (b) writing, then keeps CS5222 calculation days so you can clear the 54.5 pass line with both sections.</p>
    </section>`;
}


function renderCoverage() {
  const sum = coverageSummary();
  const byYear = {};
  coverageMatrix.forEach((r) => {
    if (r.course === 'cs5487') return;
    byYear[r.year] = byYear[r.year] || [];
    byYear[r.year].push(r);
  });
  return `
    <div class="topbar">
      <div>
        <h1>Coverage audit vs 往年QE</h1>
        <p>CS5222 + CS5489 items only. Status after the gap update that also used the CN-7th solutions PDF.</p>
      </div>
      <div class="row">
        <span class="chip ok">covered ${sum.covered}</span>
        <span class="chip warn">partial ${sum.partial}</span>
        <span class="chip bad">missing ${sum.missing}</span>
      </div>
    </div>
    ${Object.keys(byYear)
      .map((year) => {
        const rows = byYear[year];
        return `<section class="card" style="margin-bottom:16px">
          <h2>${year}</h2>
          <table class="stats">
            <tr><th>Item</th><th>Topic</th><th>Skill</th><th>Status</th><th>Notes</th></tr>
            ${rows
              .map(
                (r) => `<tr>
                <td>${r.q}</td><td>${r.topic}</td><td>${r.skill}</td>
                <td><span class="chip ${r.status === 'covered' ? 'ok' : r.status === 'partial' ? 'warn' : 'bad'}">${r.status}</span></td>
                <td class="muted">${r.notes || ''}</td>
              </tr>`
              )
              .join('')}
          </table>
        </section>`;
      })
      .join('')}
    <section class="card">
      <h2>Honest reading tip</h2>
      <p>“Covered” means the app teaches the method and gives practice in a similar skill. It does not guarantee a pass by itself. You still need timed handwritten answers, especially for CS5489 architecture tables.</p>
    </section>`;
}


function renderSamplePart(part) {
  const fig = part.figureHtml ? `<div class="sample-figure">${part.figureHtml}</div>` : '';
  return `<details class="sample-part studio-part">
    <summary><strong>${part.label}</strong> <span class="muted">[${part.marks} marks] · try first, then reveal</span></summary>
    <div class="sample-prompt">${part.promptHtml}</div>
    ${fig}
    <details class="sample-reveal">
      <summary class="btn" style="display:inline-block;margin:10px 0">Show answer and explanation</summary>
      <div class="sample-answer-grid">
        <div>
          <h4>Exam-book answer (copy this shape)</h4>
          ${part.examAnswerHtml}
        </div>
        <div>
          <h4>Plain explanation</h4>
          <div class="explain-teach">${part.explainHtml}</div>
          ${part.keyResult ? `<p class="sample-key"><strong>Key check:</strong> ${part.keyResult}</p>` : ''}
        </div>
      </div>
    </details>
  </details>`;
}

function renderSampleBlock(block) {
  return `<section class="card sample-block">
    <h2>${block.title} <span class="muted">[${block.marks} marks]</span></h2>
    ${block.parts.map(renderSamplePart).join('')}
  </section>`;
}

function renderSamplesIndex() {
  const cards = samplePapers.map((p) => `
    <button class="sample-card" data-open-sample="${p.id}">
      <strong>${p.title}</strong>
      <span class="muted">${p.dateLabel}</span>
      <span>CS5222 Q1 · ${p.cs5222.parts.length} parts</span>
      <span>CS5489 Q3(b) · ${p.cs5489.parts.length} parts</span>
    </button>`).join('');
  const path = remainingStudyPath.map((d) => `
    <tr>
      <td>${d.dateISO.slice(5)}</td>
      <td>${d.title}</td>
      <td>${d.do}</td>
      <td>${d.paperId ? `<button class="btn" data-open-sample="${d.paperId}">Open</button>` : '—'}</td>
    </tr>`).join('');
  return `
    <section class="card">
      <h1>Sample papers</h1>
      <p>Four real past papers. Each page extracts <strong>CS5222 Question 1</strong> and <strong>CS5489 Question 3 part (b)</strong> only. Try each subquestion before revealing the answer.</p>
      <div class="sample-warn"><strong>Grading rule:</strong> Do not attempt Question 3 part (a) CS5487. If both parts are written, only part (a) is graded.</div>
      <div class="sample-grid">${cards}</div>
    </section>
    <section class="card" style="margin-top:16px">
      <h2>Remaining path (15 Dec – 30 Dec 2026 HKT)</h2>
      <p class="muted">Keeps your existing day ids. Points daily work at these sample papers.</p>
      <table class="sample-figure-table">
        <thead><tr><th>Date</th><th>Focus</th><th>Do this</th><th>Paper</th></tr></thead>
        <tbody>${path}</tbody>
      </table>
    </section>`;
}

function renderSamplePaper(id) {
  const paper = getSamplePaper(id);
  if (!paper) return `<section class="card"><p>Unknown sample paper.</p><button class="btn" data-nav="samples">Back</button></section>`;
  return `
    <section class="card">
      <button class="btn" data-nav="samples">All sample papers</button>
      <h1 style="margin-top:12px">${paper.title}</h1>
      <p class="muted">${paper.dateLabel}</p>
      ${paper.introHtml}
    </section>
    ${renderSampleBlock(paper.cs5222)}
    ${renderSampleBlock(paper.cs5489)}`;
}

function bodyForRoute() {
  switch (route.name) {
    case 'today':
      return renderToday();
    case 'schedule':
      return renderSchedule();
    case 'course':
      return renderCourse(route.course || 'cs5222');
    case 'lesson':
      return renderLesson(route.lessonId);
    case 'quiz':
      return renderQuiz(route.quizId);
    case 'studio':
      return renderStudio();
    case 'samples':
      return renderSamplesIndex();
    case 'sample-paper':
      return renderSamplePaper(route.paperId);
    case 'coverage':
      return renderCoverage();
    case 'progress':
      return renderProgress();
    case 'exam':
      return renderExam();
    case 'day':
      return renderDayJump(route.dayId);
    default:
      return renderToday();
  }
}

function readInteractiveParams(key) {
  const spec = interactives[key];
  const params = {};
  spec.controls.forEach((ctl) => {
    const input = app.querySelector(`input[data-ikey="${key}"][data-param="${ctl.key}"]`);
    params[ctl.key] = input ? Number(input.value) : ctl.value;
  });
  return params;
}

function refreshInteractive(key) {
  const spec = interactives[key];
  if (!spec) return;
  const params = readInteractiveParams(key);
  spec.controls.forEach((ctl) => {
    const label = app.querySelector(`[data-val-for="${key}-${ctl.key}"]`);
    if (label) label.textContent = params[ctl.key];
  });
  const canvas = app.querySelector(`canvas[data-interactive-chart="${key}"]`);
  if (canvas) remountChart(canvas, spec.chart, params);
  const extra = app.querySelector(`canvas[data-interactive-extra="${key}"]`);
  if (extra && spec.extraChart) remountChart(extra, spec.extraChart, params);
}

function escapeExplainHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Build freshman-tutor teach-back HTML from rich quiz fields. */
function renderRichExplain(q) {
  const parts = [];
  if (q.explain) {
    parts.push(`<div class="explain-teach">${escapeExplainHtml(q.explain)}</div>`);
  }
  if (q.explainDiagram) {
    parts.push(`<div class="explain-diagram">${renderDiagram(q.explainDiagram)}</div>`);
  }
  if (q.explainTable && Array.isArray(q.explainTable.headers) && Array.isArray(q.explainTable.rows)) {
    const th = q.explainTable.headers.map((h) => `<th>${escapeExplainHtml(h)}</th>`).join('');
    const rows = q.explainTable.rows
      .map((row) => `<tr>${row.map((c) => `<td>${escapeExplainHtml(c)}</td>`).join('')}</tr>`)
      .join('');
    parts.push(`<table class="explain-table"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table>`);
  }
  if (Array.isArray(q.explainSteps) && q.explainSteps.length) {
    parts.push(
      `<ol class="explain-steps">${q.explainSteps.map((s) => `<li>${escapeExplainHtml(s)}</li>`).join('')}</ol>`
    );
  }
  let whyItems = [];
  if (Array.isArray(q.whyWrong)) {
    whyItems = q.whyWrong
      .map((txt, i) => {
        if (!txt) return '';
        const letter = String.fromCharCode(65 + i);
        return `<li><strong>Choice ${letter}:</strong> ${escapeExplainHtml(txt)}</li>`;
      })
      .filter(Boolean);
  } else if (q.whyWrong && typeof q.whyWrong === 'object') {
    whyItems = Object.entries(q.whyWrong).map(([k, txt]) => {
      const letter = String.fromCharCode(65 + Number(k));
      return `<li><strong>Choice ${letter}:</strong> ${escapeExplainHtml(txt)}</li>`;
    });
  }
  if (whyItems.length) {
    parts.push(
      `<div class="explain-why-wrong"><div class="explain-why-title">Why the other choices fail</div><ul>${whyItems.join('')}</ul></div>`
    );
  }
  if (q.type === 'short' && q.answerText) {
    parts.push(`<div class="muted">Target idea: ${escapeExplainHtml(q.answerText)}</div>`);
  }
  return parts.join('');
}

function revealQuestion(card, q, response, { recordLabel = true } = {}) {
  const { ok } = scoreQuestion(q, response);
  const explain = card.querySelector('.explain');
  explain.hidden = false;
  const working = getQuizWorking(q.id);
  const workingHtml = working
    ? `<details style="margin-top:10px" open><summary><strong>Full exam-style working</strong></summary>${renderModelAnswer(working)}</details>`
    : '';
  explain.innerHTML = `<div class="${ok ? 'result-ok' : 'result-bad'}">${ok ? 'Correct' : 'Not yet'}</div>${renderRichExplain(q)}${workingHtml}`;
  renderMathNotation(explain);
  card.classList.add('revealed', ok ? 'correct' : 'wrong');
  if (q.type === 'mc') {
    card.querySelectorAll('label[data-choice]').forEach((lab) => {
      lab.classList.remove('choice-correct', 'choice-wrong', 'selected');
      const i = Number(lab.getAttribute('data-choice'));
      if (i === q.answer) lab.classList.add('choice-correct');
      if (response !== null && response !== '' && Number(response) === i && i !== q.answer) lab.classList.add('choice-wrong');
      if (response !== null && response !== '' && Number(response) === i) lab.classList.add('selected');
    });
  }
  return ok;
}

function bind() {
    app.querySelectorAll('[data-logout]').forEach((el) => {
    el.addEventListener('click', () => {
      logout();
      render();
    });
  });

  app.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const name = el.getAttribute('data-nav');
      if (name === 'course') navigate({ name: 'course', course: el.getAttribute('data-course') });
      else navigate({ name });
    });
  });

  app.querySelectorAll('[data-open-sample]').forEach((el) => {
    el.addEventListener('click', () => navigate({ name: 'sample-paper', paperId: el.getAttribute('data-open-sample') }));
  });

  app.querySelectorAll('[data-open-lesson]').forEach((el) => {
    el.addEventListener('click', () => navigate({ name: 'lesson', lessonId: el.getAttribute('data-open-lesson') }));
  });
  app.querySelectorAll('[data-open-quiz]').forEach((el) => {
    el.addEventListener('click', () => navigate({ name: 'quiz', quizId: el.getAttribute('data-open-quiz') }));
  });
  app.querySelectorAll('[data-jump-day]').forEach((el) => {
    el.addEventListener('click', () => navigate({ name: 'day', dayId: el.getAttribute('data-jump-day') }));
  });
  app.querySelectorAll('[data-complete-lesson]').forEach((el) => {
    el.addEventListener('click', () => {
      state = markLessonComplete(state, el.getAttribute('data-complete-lesson'));
      render();
    });
  });
  app.querySelectorAll('[data-complete-day]').forEach((el) => {
    el.addEventListener('click', () => {
      state = markDayComplete(state, el.getAttribute('data-complete-day'));
      render();
    });
  });
  const resetBtn = app.querySelector('#reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset all local progress on this browser?')) {
        state = resetProgress();
        render();
      }
    });
  }

  app.querySelectorAll('input[data-ikey]').forEach((input) => {
    input.addEventListener('input', () => refreshInteractive(input.getAttribute('data-ikey')));
  });

  app.querySelectorAll('canvas[data-chart]').forEach((canvas) => {
    const key = canvas.getAttribute('data-interactive-chart') || canvas.getAttribute('data-interactive-extra');
    if (key) {
      const spec = interactives[key];
      const params = readInteractiveParams(key);
      const name = canvas.getAttribute('data-chart');
      mountChart(canvas, name, params);
      if (spec) {
        spec.controls.forEach((ctl) => {
          const label = app.querySelector(`[data-val-for="${key}-${ctl.key}"]`);
          if (label) label.textContent = params[ctl.key];
        });
      }
    } else {
      mountChart(canvas, canvas.getAttribute('data-chart'));
    }
  });

  const form = app.querySelector('#quiz-form');
  if (form) {
    form.querySelectorAll('[data-check-one]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-check-one');
        const quiz = quizzes[form.getAttribute('data-quiz')];
        const q = quiz.questions.find((x) => x.id === qid);
        const card = form.querySelector(`[data-qid="${qid}"]`);
        const fd = new FormData(form);
        const response = fd.get(qid);
        if (response === null || response === '') {
          const explain = card.querySelector('.explain');
          explain.hidden = false;
          explain.innerHTML = `<div class="result-bad">Pick an answer first</div>`;
          return;
        }
        revealQuestion(card, q, response);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const quiz = quizzes[form.getAttribute('data-quiz')];
      const fd = new FormData(form);
      let sum = 0;
      const detail = [];
      quiz.questions.forEach((q) => {
        const response = fd.get(q.id);
        const { ok, partial } = scoreQuestion(q, response);
        sum += partial;
        detail.push({ id: q.id, ok, response });
        const card = form.querySelector(`[data-qid="${q.id}"]`);
        revealQuestion(card, q, response);
      });
      const score = sum / quiz.questions.length;
      const passed = score >= quiz.passScore;
      state = recordQuiz(state, quiz.id, score, passed, detail);
      const result = app.querySelector('#quiz-result');
      result.innerHTML = `<strong>Score ${(score * 100).toFixed(0)}%.</strong> ${
        passed
          ? 'Checkpoint passed. Use Clear & retry if you want a higher best score.'
          : 'Below pass threshold. Review the lesson visuals, then Clear & retry.'
      }`;
      const side = overallStats();
      const bar = document.querySelector('.side-meta .progress-bar > span');
      if (bar) bar.style.width = `${side.readiness}%`;
    });

    const retry = app.querySelector('#quiz-retry');
    if (retry) {
      retry.addEventListener('click', () => {
        form.reset();
        form.querySelectorAll('.q-card').forEach((card) => {
          card.classList.remove('revealed', 'correct', 'wrong');
          card.querySelectorAll('label').forEach((l) => l.classList.remove('choice-correct', 'choice-wrong', 'selected'));
          const explain = card.querySelector('.explain');
          explain.hidden = true;
          explain.innerHTML = '';
        });
        const result = app.querySelector('#quiz-result');
        if (result) result.innerHTML = '';
      });
    }
  }
}


function renderLoginScreen() {
  const status = authConfigStatus();
  let notice = '';
  let formDisabled = false;

  if (status === 'prod-missing') {
    formDisabled = true;
    notice = `<p class="login-notice warn">This build has no login hash configured. Set the GitHub Actions secret <code>VITE_AUTH_HASH</code> and redeploy. The study desk stays locked on purpose.</p>`;
  } else if (status === 'dev-missing') {
    formDisabled = true;
    notice = `<p class="login-notice warn">Local login hash is not set. Create <code>.env.local</code> with either <code>VITE_AUTH_HASH=&lt;sha256 hex&gt;</code> or the local-only <code>VITE_AUTH_DEV_BYPASS=1</code>, then restart <code>npm run dev</code>. See README.</p>`;
  } else if (status === 'dev-bypass') {
    notice = `<p class="login-notice">Local dev bypass is on. This bypass cannot ship in a production / Pages build.</p>`;
  } else {
    notice = `<p class="login-notice muted">Enter the study password. This gate is only a simple screen. It does not truly hide the built site files.</p>`;
  }

  return `
  <div class="login-page">
    <section class="login-card card">
      <div class="brand" style="color:var(--ink); margin-bottom:8px">QE Study Desk
        <small style="color:var(--muted)">CS5222 · CS5489 · personal study aid</small>
      </div>
      <h1 style="margin:0 0 8px; font-size:1.45rem">Sign in</h1>
      ${notice}
      <form id="login-form" class="login-form" autocomplete="current-password">
        <label class="login-label" for="login-password">Password</label>
        <input id="login-password" name="password" type="password" ${formDisabled ? 'disabled' : ''} required placeholder="Study password" />
        <button type="submit" class="btn primary" ${formDisabled ? 'disabled' : ''}>Continue</button>
        <p id="login-error" class="login-error" hidden></p>
      </form>
    </section>
  </div>`;
}

function bindLogin() {
  const form = app.querySelector('#login-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = app.querySelector('#login-error');
    const input = app.querySelector('#login-password');
    const password = input?.value ?? '';
    const result = await tryLogin(password);
    if (result.ok) {
      render();
      return;
    }
    if (err) {
      err.hidden = false;
      if (result.reason === 'bad-password') {
        err.textContent = 'That password did not match. Try again.';
      } else {
        err.textContent = 'Login is not configured in this build. Check the README.';
      }
    }
    if (input) {
      input.value = '';
      input.focus();
    }
  });
}

function render() {
  destroyCharts();
  if (!isAuthenticated()) {
    app.innerHTML = renderLoginScreen();
    bindLogin();
    return;
  }
  const wide = route.name === 'lesson';
  app.innerHTML = shell(bodyForRoute(), { wide });
  renderMathNotation(app);
  bind();
}

render();
