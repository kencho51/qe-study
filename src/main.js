import './style.css';
import { examInfo } from './data/exam.js';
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
import { loadState, markLessonComplete, markDayComplete, recordQuiz, resetProgress } from './lib/storage.js';
import { renderDiagram } from './lib/diagrams.js';
import { mountChart, destroyCharts, interactives, remountChart } from './lib/charts.js';
import { isAuthenticated, tryLogin, logout, authConfigStatus } from './lib/auth.js';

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
      <li>In <strong>Past-paper studio</strong>, finish <strong>CS5489 words you will need</strong> before ML scaffolds, and <strong>CS5222 words you will need</strong> before network calculation scaffolds. Then write a full answer under 25–40 minutes with books closed.</li>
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

function shell(content) {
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
    <main class="main">${content}</main>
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
    ${beginnerHowCard()}${renderDayPanels(day)}`;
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

function renderLesson(id) {
  const les = lessons[id];
  if (!les) return `<p>Lesson not found.</p>`;
  const done = !!state.completedLessons[id];
  const day = schedule.find((d) => d.lessonIds.includes(id));
  return `
    <div class="topbar">
      <div>
        <h1>${les.title}</h1>
        <p>About ${les.minutes} minutes · concepts with diagrams, plots, and interactives</p>
      </div>
      <div class="row">
        ${courseChip(les.course)}
        <button class="btn" data-nav="today">Back to day</button>
        <button class="btn primary" data-complete-lesson="${les.id}">${done ? 'Completed ✓' : 'Mark lesson complete'}</button>
      </div>
    </div>
    <section class="card lesson">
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
      ${renderVisuals(les)}
    </section>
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
        <p>${isDaily ? 'End-of-day MC check. ' : ''}Pass threshold ${(quiz.passScore * 100).toFixed(0)}%. Immediate feedback on submit; retry anytime.</p>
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
    <div class="step-label">Do this before any answer scaffold</div>
    <h2>${p.title}</h2>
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
    <div class="step-label">CS5222 · do this before calculation scaffolds</div>
    <h2>${p.title}</h2>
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
    <div class="step-label">Only after the primer</div>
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

function revealQuestion(card, q, response, { recordLabel = true } = {}) {
  const { ok } = scoreQuestion(q, response);
  const explain = card.querySelector('.explain');
  explain.hidden = false;
  const working = getQuizWorking(q.id);
  const workingHtml = working
    ? `<details style="margin-top:10px" open><summary><strong>Full exam-style working</strong></summary>${renderModelAnswer(working)}</details>`
    : '';
  explain.innerHTML = `<div class="${ok ? 'result-ok' : 'result-bad'}">${ok ? 'Correct' : 'Not yet'}</div>${q.explain || ''}${
    q.type === 'short' && q.answerText ? `<div class="muted">Target idea: ${q.answerText}</div>` : ''
  }${workingHtml}`;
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
  app.innerHTML = shell(bodyForRoute());
  bind();
}

render();
