/*
 * Einmaleins-Trainer
 * Alle Daten bleiben im Arbeitsspeicher dieser Seite. Es wird nichts gespeichert
 * und nichts übertragen. Keine Cookies, kein localStorage, keine Netzwerkanfragen.
 */
'use strict';

(function () {
  const AUTO_NEXT_MS = 1500;
  const CORE_ROWS = [1, 2, 5, 10];

  // ---------------------------------------------------------------------------
  // Hilfsfunktionen
  // ---------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function seconds(ms) {
    const s = Math.round(ms / 100) / 10;
    return s.toLocaleString('de-DE', { maximumFractionDigits: 1 });
  }

  // Aufgabe: { op: 'mul'|'div', a, b, result }
  // mul: a · b = result      div: a : b = result
  function taskText(t) {
    return t.op === 'mul' ? t.a + ' · ' + t.b : t.a + ' : ' + t.b;
  }

  function taskKey(t) {
    return t.op + ':' + t.a + ':' + t.b;
  }

  // ---------------------------------------------------------------------------
  // Aufgaben erzeugen
  // ---------------------------------------------------------------------------
  function buildPool(rows, op) {
    const pool = [];
    rows.forEach((row) => {
      for (let k = 1; k <= 10; k++) {
        const product = k * row;
        if (op === 'mul' || op === 'mix') {
          // Reihenfolge der Faktoren zufällig (Tauschaufgaben üben)
          if (Math.random() < 0.5) pool.push({ op: 'mul', a: k, b: row, result: product });
          else pool.push({ op: 'mul', a: row, b: k, result: product });
        }
        if (op === 'div' || op === 'mix') {
          pool.push({ op: 'div', a: product, b: row, result: k });
        }
      }
    });
    // doppelte Aufgaben (z. B. 2 · 5 aus der 2er- und der 5er-Reihe) entfernen
    const seen = new Set();
    return pool.filter((t) => {
      const key = t.op === 'mul'
        ? 'mul:' + Math.min(t.a, t.b) + ':' + Math.max(t.a, t.b)
        : taskKey(t);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function pickTasks(pool, count) {
    const out = [];
    while (out.length < count) {
      let batch = shuffle(pool);
      // keine direkte Wiederholung an der Nahtstelle
      if (out.length && batch.length > 1 && taskKey(batch[0]) === taskKey(out[out.length - 1])) {
        batch.push(batch.shift());
      }
      out.push(...batch);
    }
    return out.slice(0, count);
  }

  // ---------------------------------------------------------------------------
  // Rechenwege (Ableiten aus Kernaufgaben)
  // n · m  heißt hier: n-mal die Zahl m
  // ---------------------------------------------------------------------------
  function wayFor(n, m) {
    const r = n * m;
    switch (n) {
      case 1: return '1 · ' + m + ' ist einmal die ' + m + '. Also ' + r + '.';
      case 2: return '2 · ' + m + ' ist das Doppelte von ' + m + ': ' + m + ' + ' + m + ' = ' + r + '.';
      case 3: return '3 · ' + m + ' = 2 · ' + m + ' + 1 · ' + m + ' = ' + (2 * m) + ' + ' + m + ' = ' + r + '.';
      case 4: return '4 · ' + m + ' ist das Doppelte von 2 · ' + m + ': ' + (2 * m) + ' + ' + (2 * m) + ' = ' + r + '.';
      case 5: return '5 · ' + m + ' ist die Hälfte von 10 · ' + m + ': Die Hälfte von ' + (10 * m) + ' ist ' + r + '.';
      case 6: return '6 · ' + m + ' = 5 · ' + m + ' + 1 · ' + m + ' = ' + (5 * m) + ' + ' + m + ' = ' + r + '.';
      case 7: return '7 · ' + m + ' = 5 · ' + m + ' + 2 · ' + m + ' = ' + (5 * m) + ' + ' + (2 * m) + ' = ' + r + '.';
      case 8: return '8 · ' + m + ' = 10 · ' + m + ' − 2 · ' + m + ' = ' + (10 * m) + ' − ' + (2 * m) + ' = ' + r + '.';
      case 9: return '9 · ' + m + ' = 10 · ' + m + ' − 1 · ' + m + ' = ' + (10 * m) + ' − ' + m + ' = ' + r + '.';
      case 10: return '10 · ' + m + ' sind zehn ' + m + 'er: ' + r + '.';
      default: return n + ' · ' + m + ' = ' + r + '.';
    }
  }

  // Liefert für eine Malaufgabe x · y eine Liste von Sätzen.
  function mulHelp(x, y) {
    const easy = (v) => CORE_ROWS.indexOf(v) !== -1;
    const lines = [];
    if (!easy(x) && easy(y)) {
      lines.push('Tauschaufgabe: ' + y + ' · ' + x + ' hat dasselbe Ergebnis.');
      lines.push(wayFor(y, x));
    } else {
      lines.push(wayFor(x, y));
      if (x !== y && !easy(x)) {
        lines.push('Auch die Tauschaufgabe ' + y + ' · ' + x + ' hat dasselbe Ergebnis.');
      }
    }
    return lines;
  }

  function helpFor(t) {
    if (t.op === 'mul') return mulHelp(t.a, t.b);
    // a : b = q   ->   q · b = a
    const q = t.result;
    const lines = ['Denke an die Malaufgabe: Wie oft passt ' + t.b + ' in ' + t.a + '? ' + q + ' · ' + t.b + ' = ' + t.a + '.'];
    return lines.concat(mulHelp(q, t.b).filter((l) => l.indexOf('Auch die') !== 0));
  }

  // Hinweis auf typische Fehler (freundlich formuliert)
  function errorHint(t, given) {
    if (t.op === 'mul') {
      const x = t.a, y = t.b, r = t.result;
      if (given === x + y) return 'Du hast ' + x + ' + ' + y + ' gerechnet. Hier wird malgenommen.';
      if (given === r + y || given === r - y) return 'Fast! Du warst genau einen ' + y + 'er daneben.';
      if (given === r + x || given === r - x) return 'Fast! Du warst genau einen ' + x + 'er daneben.';
      return '';
    }
    const q = t.result;
    if (given === q + 1 || given === q - 1) return 'Fast! Prüfe mit der Malaufgabe: ' + given + ' · ' + t.b + ' = ' + (given * t.b) + '.';
    if (given * t.b !== t.a && given > 0 && given <= 10) {
      return 'Prüfe mit der Malaufgabe: ' + given + ' · ' + t.b + ' = ' + (given * t.b) + ', nicht ' + t.a + '.';
    }
    return '';
  }

  // ---------------------------------------------------------------------------
  // Zustand (nur im Arbeitsspeicher)
  // ---------------------------------------------------------------------------
  const state = {
    settings: null,
    queue: [],          // geplante Aufgaben dieser Runde
    mainCount: 0,       // Anzahl Aufgaben ohne Wiederholungen
    index: 0,
    current: null,
    log: [],            // { task, firstTry: {correct, inTime, ms}, retry: {...}|null }
    repeatAdded: false,
    answered: false,
    timer: null,
    autoNext: null,
    elapsedBefore: 0,
    startedAt: 0,
    expired: false
  };

  const views = ['view-start', 'view-table', 'view-quiz', 'view-result'];

  function showView(id, focusId) {
    views.forEach((v) => { $(v).hidden = (v !== id); });
    window.scrollTo(0, 0);
    const target = $(focusId);
    if (target) target.focus();
  }

  // ---------------------------------------------------------------------------
  // Einstellungen
  // ---------------------------------------------------------------------------
  const form = $('settings-form');
  const rowBoxes = Array.from(document.querySelectorAll('input[name="row"]'));

  function setRows(list) {
    rowBoxes.forEach((b) => { b.checked = list.indexOf(Number(b.value)) !== -1; });
    $('rows-error').hidden = true;
  }

  $('btn-rows-core').addEventListener('click', () => setRows(CORE_ROWS));
  $('btn-rows-all').addEventListener('click', () => setRows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
  $('btn-rows-none').addEventListener('click', () => setRows([]));
  rowBoxes.forEach((b) => b.addEventListener('change', () => { $('rows-error').hidden = true; }));

  function readSettings() {
    const rows = rowBoxes.filter((b) => b.checked).map((b) => Number(b.value));
    return {
      rows: rows,
      op: form.elements.op.value,
      time: Number(form.elements.time.value),
      count: Number(form.elements.count.value),
      auto: $('opt-auto').checked
    };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const s = readSettings();
    if (!s.rows.length) {
      $('rows-error').hidden = false;
      rowBoxes[0].focus();
      return;
    }
    state.settings = s;
    state.roundLabel = '';
    startRound(pickTasks(buildPool(s.rows, s.op), s.count));
  });

  // ---------------------------------------------------------------------------
  // Einmaleins-Tafel
  // ---------------------------------------------------------------------------
  function buildTable() {
    const head = $('times-head');
    const body = $('times-body');
    const hr = el('tr');
    const corner = el('th', '', '·');
    corner.scope = 'col';
    hr.appendChild(corner);
    for (let c = 1; c <= 10; c++) {
      const th = el('th', '', String(c));
      th.scope = 'col';
      hr.appendChild(th);
    }
    head.appendChild(hr);
    for (let r = 1; r <= 10; r++) {
      const tr = el('tr');
      const th = el('th', '', String(r));
      th.scope = 'row';
      tr.appendChild(th);
      for (let c = 1; c <= 10; c++) {
        let cls = '';
        if (CORE_ROWS.indexOf(r) !== -1 || CORE_ROWS.indexOf(c) !== -1) cls = 'core';
        if (r === c) cls += ' square';
        tr.appendChild(el('td', cls.trim(), String(r * c)));
      }
      body.appendChild(tr);
    }
  }
  buildTable();

  $('btn-show-table').addEventListener('click', () => showView('view-table', 'table-title'));
  $('btn-table-back').addEventListener('click', () => showView('view-start', 'start-title'));
  $('btn-table-start').addEventListener('click', () => form.requestSubmit());

  // ---------------------------------------------------------------------------
  // Übung
  // ---------------------------------------------------------------------------
  const input = $('answer');
  const answerForm = $('answer-form');
  const feedback = $('feedback');
  const dots = $('dots');
  const keys = Array.from(document.querySelectorAll('#keypad .key'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function startRound(tasks) {
    state.queue = tasks.slice();
    state.mainCount = tasks.length;
    state.index = 0;
    state.log = [];
    state.repeatAdded = false;
    showView('view-quiz');
    showTask();
  }

  function isRepeatPhase() {
    return state.index >= state.mainCount;
  }

  function showTask() {
    clearTimeout(state.autoNext);
    const t = state.queue[state.index];
    state.current = t;
    state.answered = false;

    const total = state.mainCount;
    if (isRepeatPhase()) {
      const n = state.index - state.mainCount + 1;
      const m = state.queue.length - state.mainCount;
      $('quiz-progress').textContent = 'Wiederholung ' + n + ' von ' + m;
      $('progress-fill').style.width = '100%';
    } else {
      $('quiz-progress').textContent = 'Aufgabe ' + (state.index + 1) + ' von ' + total;
      $('progress-fill').style.width = (state.index / total * 100) + '%';
    }

    $('task-text').textContent = taskText(t);
    const spoken = t.op === 'mul' ? t.a + ' mal ' + t.b : t.a + ' geteilt durch ' + t.b;
    $('task-spoken').textContent = spoken + ' gleich';
    $('quiz-title').textContent = 'Aufgabe: ' + spoken;
    $('btn-check').textContent = 'Prüfen';
    input.value = '';
    input.readOnly = false;
    input.className = 'answer-input';
    keys.forEach((k) => { k.disabled = false; });
    feedback.textContent = '';
    feedback.className = 'feedback';
    dots.hidden = true;
    dots.textContent = '';
    $('btn-next').hidden = true;

    input.focus();
    startTimer();
  }

  // --- Zeitmessung ----------------------------------------------------------
  function elapsed() {
    return state.elapsedBefore + (state.startedAt ? performance.now() - state.startedAt : 0);
  }

  function startTimer() {
    stopTimer();
    state.elapsedBefore = 0;
    state.startedAt = performance.now();
    state.expired = false;
    const limit = state.settings.time;
    $('timer').hidden = !limit;
    if (!limit) return;
    $('timer-fill').style.width = '100%';
    $('timer-text').textContent = 'Zeitziel: ' + limit + ' Sekunden';
    const step = reduceMotion.matches ? 1000 : 100;
    state.timer = setInterval(updateTimer, step);
  }

  function updateTimer() {
    const limitMs = state.settings.time * 1000;
    const left = Math.max(0, limitMs - elapsed());
    $('timer-fill').style.width = (left / limitMs * 100) + '%';
    if (left > 0) {
      const s = Math.ceil(left / 1000);
      $('timer-text').textContent = 'Noch ' + s + (s === 1 ? ' Sekunde' : ' Sekunden');
    } else if (!state.expired) {
      state.expired = true;
      $('timer-text').textContent = 'Die ' + state.settings.time + ' Sekunden sind um. Rechne in Ruhe weiter.';
      clearInterval(state.timer);
      state.timer = null;
    }
  }

  function stopTimer() {
    if (state.timer) clearInterval(state.timer);
    state.timer = null;
  }

  function pauseTimer() {
    if (!state.startedAt) return;
    state.elapsedBefore = elapsed();
    state.startedAt = 0;
  }

  // Wenn das Fenster verdeckt ist (anderer Tab), läuft die Zeit nicht weiter.
  document.addEventListener('visibilitychange', () => {
    if ($('view-quiz').hidden || state.answered) return;
    if (document.hidden) pauseTimer();
    else if (!state.startedAt) state.startedAt = performance.now();
  });

  // --- Eingabe --------------------------------------------------------------
  input.addEventListener('input', () => {
    const clean = input.value.replace(/\D+/g, '').slice(0, 3);
    if (clean !== input.value) input.value = clean;
  });

  keys.forEach((k) => {
    if (k.type === 'submit') return;
    k.addEventListener('click', () => {
      if (state.answered) return;
      const key = k.dataset.key;
      if (key === 'del') input.value = input.value.slice(0, -1);
      else if (input.value.length < 3) input.value += key;
    });
  });

  answerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.answered) {
      goNext();
      return;
    }
    const raw = input.value.trim();
    if (raw === '') {
      feedback.className = 'feedback info';
      feedback.textContent = '';
      feedback.appendChild(el('p', '', 'Bitte gib zuerst eine Zahl ein.'));
      input.focus();
      return;
    }
    evaluate(Number(raw));
  });

  function evaluate(given) {
    const ms = elapsed();
    stopTimer();
    pauseTimer();
    state.answered = true;
    const t = state.current;
    const limit = state.settings.time;
    const correct = given === t.result;
    const inTime = !limit || ms <= limit * 1000;
    const record = { correct: correct, inTime: inTime, ms: ms, given: given };

    // Protokoll (erster Versuch bzw. Wiederholung)
    if (isRepeatPhase()) {
      const entry = state.log.find((l) => taskKey(l.task) === taskKey(t) && !l.retry);
      if (entry) entry.retry = record;
    } else {
      state.log.push({ task: t, firstTry: record, retry: null });
    }

    input.readOnly = true;
    $('btn-check').textContent = 'Weiter';
    keys.forEach((k) => { if (k.type !== 'submit') k.disabled = true; });
    feedback.textContent = '';
    const full = taskText(t) + ' = ' + t.result;
    const willRepeat = !isRepeatPhase() && (!correct || !inTime);

    if (correct && inTime) {
      input.classList.add('is-correct');
      feedback.className = 'feedback ok';
      feedback.appendChild(el('p', 'fb-head', '✓ Richtig! ' + full));
      if (limit) feedback.appendChild(el('p', '', 'Geschafft in ' + seconds(ms) + ' Sekunden.'));
    } else if (correct) {
      input.classList.add('is-correct');
      feedback.className = 'feedback slow';
      feedback.appendChild(el('p', 'fb-head', '✓ Richtig! ' + full));
      feedback.appendChild(el('p', '', '⏱ Das hat ' + seconds(ms) + ' Sekunden gedauert. Das Ziel sind ' + limit + ' Sekunden. Das Ergebnis stimmt, es geht nur noch nicht ganz so schnell.'));
      feedback.appendChild(el('p', '', 'So kannst du es dir merken:'));
      helpFor(t).forEach((line) => feedback.appendChild(el('p', 'fb-way', line)));
      if (willRepeat) feedback.appendChild(el('p', '', 'Diese Aufgabe kommt am Ende noch einmal.'));
    } else {
      input.classList.add('is-wrong');
      feedback.className = 'feedback bad';
      feedback.appendChild(el('p', 'fb-head', '✗ Noch nicht ganz. Du hast ' + given + ' eingegeben.'));
      feedback.appendChild(el('p', 'fb-solution', 'Richtig ist: ' + full));
      const hint = errorHint(t, given);
      if (hint) feedback.appendChild(el('p', '', hint));
      helpFor(t).forEach((line) => feedback.appendChild(el('p', 'fb-way', line)));
      if (willRepeat) feedback.appendChild(el('p', '', 'Diese Aufgabe kommt am Ende noch einmal.'));
      showDots(t);
    }

    const btnNext = $('btn-next');
    btnNext.hidden = false;
    btnNext.textContent = isLast() && !hasRepeats() ? 'Zur Auswertung' : 'Weiter';

    if (correct && inTime && state.settings.auto) {
      // Fokus bleibt im Eingabefeld, Enter springt sofort weiter.
      state.autoNext = setTimeout(goNext, AUTO_NEXT_MS);
    } else {
      btnNext.focus();
    }
  }

  function showDots(t) {
    // Punktefeld: Reihen mal Spalten, in Fünferbündeln gegliedert
    const rowsN = t.op === 'mul' ? t.a : t.result;
    const colsN = t.b;
    dots.textContent = '';
    const label = rowsN + (rowsN === 1 ? ' Reihe' : ' Reihen') + ' mit je ' + colsN + (colsN === 1 ? ' Punkt' : ' Punkten') + ' sind ' + (rowsN * colsN) + ' Punkte.';
    dots.appendChild(el('p', '', 'Punktefeld: ' + label));
    const field = el('div', 'dot-field');
    field.setAttribute('aria-hidden', 'true');
    for (let r = 0; r < rowsN; r++) {
      const row = el('div', 'dot-row' + (r === 4 && rowsN > 5 ? ' gap-after' : ''));
      for (let c = 0; c < colsN; c++) {
        row.appendChild(el('span', 'dot' + (c === 4 && colsN > 5 ? ' gap-after' : '')));
      }
      field.appendChild(row);
    }
    dots.appendChild(field);
    dots.hidden = false;
  }

  function isLast() {
    return state.index >= state.queue.length - 1;
  }

  function hasRepeats() {
    if (state.repeatAdded) return false;
    return state.log.some((l) => !l.firstTry.correct || !l.firstTry.inTime);
  }

  function goNext() {
    clearTimeout(state.autoNext);
    if (!state.answered) return;
    if (state.index === state.mainCount - 1 && !state.repeatAdded) {
      // Ende der Hauptrunde: falsche oder langsame Aufgaben einmal wiederholen
      state.repeatAdded = true;
      const again = state.log.filter((l) => !l.firstTry.correct || !l.firstTry.inTime).map((l) => l.task);
      state.queue = state.queue.slice(0, state.mainCount).concat(shuffle(again));
    }
    state.index++;
    if (state.index >= state.queue.length) {
      showResult();
    } else {
      showTask();
    }
  }

  $('btn-next').addEventListener('click', goNext);
  $('btn-quit').addEventListener('click', () => {
    clearTimeout(state.autoNext);
    stopTimer();
    if (state.log.length) showResult();
    else showView('view-start', 'start-title');
  });

  // ---------------------------------------------------------------------------
  // Auswertung
  // ---------------------------------------------------------------------------
  function showResult() {
    stopTimer();
    const log = state.log;
    const limit = state.settings.time;
    const correct = log.filter((l) => l.firstTry.correct).length;
    const fast = log.filter((l) => l.firstTry.correct && l.firstTry.inTime).length;

    $('result-summary').textContent = 'Beim ersten Versuch richtig: ' + correct + ' von ' + log.length + ' Aufgaben.';
    const rt = $('result-time');
    if (limit) {
      rt.hidden = false;
      rt.textContent = '⏱ Davon innerhalb von ' + limit + ' Sekunden: ' + fast + '.';
    } else {
      rt.hidden = true;
    }
    $('result-title').textContent = log.length === state.mainCount ? 'Geschafft!' : 'Übung beendet';

    const toPractice = log.filter((l) => !l.firstTry.correct || !l.firstTry.inTime);
    buildReport(toPractice, correct, fast);
    $('btn-repeat-errors').hidden = !toPractice.length;
    state.practice = toPractice.map((l) => l.task);

    showView('view-result', 'result-title');
  }

  // ---------------------------------------------------------------------------
  // Ergebnisbericht (nur Anzeige und Druck; nichts wird gespeichert oder gesendet)
  // ---------------------------------------------------------------------------
  const OP_TEXT = { mul: 'Malaufgaben', div: 'Geteiltaufgaben', mix: 'Mal- und Geteiltaufgaben' };

  function addMeta(dl, term, value) {
    dl.appendChild(el('dt', '', term));
    dl.appendChild(el('dd', '', value));
  }

  function attemptText(rec, limit) {
    let s = rec.given + (rec.correct ? ' ✓' : ' ✗');
    if (limit) s += ' (' + seconds(rec.ms) + ' s)';
    return s;
  }

  function buildReport(toPractice, correct, fast) {
    const s = state.settings;
    const log = state.log;
    const limit = s.time;
    const now = new Date();
    const meta = $('report-meta');
    meta.textContent = '';
    addMeta(meta, 'Datum', now.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) +
      ', ' + now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr');
    const rows = s.rows.slice().sort((a, b) => a - b).map((r) => r + 'er').join(', ');
    addMeta(meta, 'Übung', state.roundLabel || (OP_TEXT[s.op] + ', Reihen: ' + rows));
    addMeta(meta, 'Zeitziel', limit ? limit + ' Sekunden pro Aufgabe' : 'ohne Zeit');
    addMeta(meta, 'Aufgaben', log.length < state.mainCount
      ? log.length + ' bearbeitet (Übung nach ' + log.length + ' von ' + state.mainCount + ' Aufgaben beendet)'
      : String(log.length));
    addMeta(meta, 'Beim ersten Versuch richtig', correct + ' von ' + log.length);
    if (limit) addMeta(meta, 'Davon im Zeitziel', String(fast));

    const body = $('report-body');
    body.textContent = '';
    toPractice.forEach((l) => {
      const t = l.task;
      const tr = el('tr');
      tr.appendChild(el('td', 'strong', taskText(t)));
      const tdAns = el('td', '', attemptText(l.firstTry, limit));
      if (l.firstTry.correct) tdAns.appendChild(el('span', 'muted block', 'richtig, Zeitziel noch nicht erreicht'));
      tr.appendChild(tdAns);
      const tdOk = el('td');
      tdOk.appendChild(el('span', 'strong', taskText(t) + ' = ' + t.result));
      const way = helpFor(t);
      const wayText = t.op === 'div' ? way[0] : way.filter((w) => w.indexOf('Auch die') !== 0).join(' ');
      tdOk.appendChild(el('span', 'muted block', wayText));
      tr.appendChild(tdOk);
      tr.appendChild(el('td', '', l.retry ? attemptText(l.retry, limit) : '– (nicht wiederholt)'));
      body.appendChild(tr);
    });
    // Spaltennamen für die gestapelte Ansicht auf schmalen Bildschirmen
    const heads = Array.from(document.querySelectorAll('.report-table thead th')).map((th) => th.textContent);
    body.querySelectorAll('tr').forEach((tr) => {
      Array.from(tr.children).forEach((td, i) => { td.dataset.label = heads[i] || ''; });
    });
    $('report-errors').hidden = !toPractice.length;
    const none = $('report-none');
    none.hidden = !!toPractice.length || !log.length;
    none.textContent = limit
      ? 'Alle Aufgaben wurden beim ersten Versuch richtig und im Zeitziel gelöst.'
      : 'Alle Aufgaben wurden beim ersten Versuch richtig gelöst.';
  }

  $('btn-repeat-errors').addEventListener('click', () => {
    const n = state.practice.length;
    state.roundLabel = 'Wiederholung von ' + n + (n === 1 ? ' Aufgabe' : ' Aufgaben') + ' aus der letzten Runde';
    startRound(shuffle(state.practice));
  });
  $('btn-print').addEventListener('click', () => window.print());
  $('btn-again').addEventListener('click', () => form.requestSubmit());
  $('btn-home').addEventListener('click', () => showView('view-start', 'start-title'));
})();
