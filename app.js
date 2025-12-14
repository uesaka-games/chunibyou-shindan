// app.js
// =====================================
// 分離構成対応：
//  - data.js        => window.SHINDAN_DATA（ルール・結果）
//  - questions.js   => window.QUESTION_POOLS（light/fate/dark）
//  - elite.js       => window.ELITE_POOL（最上位専用）
// =====================================

(() => {
  const data = window.SHINDAN_DATA;
  const pools = window.QUESTION_POOLS;
  const elitePool = window.ELITE_POOL || [];

  const titleEl = document.getElementById("title");
  const introEl = document.getElementById("intro");
  const quizEl = document.getElementById("quiz");
  const toResultBtn = document.getElementById("toResult");

  titleEl.textContent = data.title;
  introEl.textContent = data.intro;

  const answers = new Map();

  function shuffle(array) {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickN(pool, n) {
    const safe = Array.isArray(pool) ? pool : [];
    return shuffle(safe).slice(0, Math.max(0, n));
  }

  function uniqById(list) {
    const seen = new Set();
    const out = [];
    for (const q of list) {
      if (!q || !q.id) continue;
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      out.push(q);
    }
    return out;
  }

  function sumAnswered(selected) {
    let s = 0;
    for (const q of selected) {
      if (answers.has(q.id)) s += answers.get(q.id);
    }
    return s;
  }

  function countAnswered(selected) {
    let c = 0;
    for (const q of selected) if (answers.has(q.id)) c++;
    return c;
  }

  const rule = data.selectionRule;
  const TOTAL = rule?.total ?? 10;
  const per = rule?.perCategory ?? { light: 3, fate: 3, dark: 4 };
  const ELITE_MIX = rule?.eliteMix?.count ?? 2;

  function selectBaseQuestions() {
    const selected = [
      ...pickN(pools.light, per.light),
      ...pickN(pools.fate, per.fate),
      ...pickN(pools.dark, per.dark)
    ];

    const uniq = uniqById(selected);
    let filled = [...uniq];

    const need = TOTAL - filled.length;
    if (need > 0) {
      const fallbackPool = [
        ...(pools.dark || []),
        ...(pools.fate || []),
        ...(pools.light || [])
      ];
      const add = pickN(fallbackPool.filter(q => !filled.some(x => x.id === q.id)), need);
      filled = uniqById([...filled, ...add]);
    }

    return shuffle(filled).slice(0, TOTAL);
  }

  function shouldMixElite(selected) {
    const answered = countAnswered(selected);
    if (answered < 6) return false;

    const current = sumAnswered(selected);
    const remaining = selected.length - answered;
    const maxPossible = current + remaining * 2;
    return maxPossible >= 16;
  }

  function hasEliteAlready(selected) {
    return selected.some(q => String(q.id).startsWith("e"));
  }

  function mixEliteIntoTail(selected) {
    if (!elitePool.length) return selected;
    if (hasEliteAlready(selected)) return selected;

    const elite = pickN(elitePool, ELITE_MIX);
    if (!elite.length) return selected;

    const keepCount = Math.max(0, selected.length - elite.length);
    const keep = selected.slice(0, keepCount);

    const eliteNoDup = elite.filter(e => !keep.some(q => q.id === e.id));
    const combined = [...keep, ...eliteNoDup];

    if (combined.length < TOTAL) {
      const all = [
        ...(pools.dark || []),
        ...(pools.fate || []),
        ...(pools.light || [])
      ];
      const add = pickN(all.filter(q => !combined.some(x => x.id === q.id)), TOTAL - combined.length);
      return [...combined, ...add].slice(0, TOTAL);
    }

    return combined.slice(0, TOTAL);
  }

  let selectedQuestions = selectBaseQuestions();

  function render() {
    if (shouldMixElite(selectedQuestions)) {
      selectedQuestions = mixEliteIntoTail(selectedQuestions);
      introEl.textContent =
        "……感じます。あなたの内側に“深淵”の気配が。特別な問いを、いくつか加えましょう。";
    }

    quizEl.innerHTML = "";

    selectedQuestions.forEach((q, idx) => {
      const block = document.createElement("div");
      block.className = "qblock";

      const h = document.createElement("h2");
      h.className = "qtitle";
      h.textContent = `Q${idx + 1}. ${q.text}`;
      block.appendChild(h);

      const opts = document.createElement("div");
      opts.className = "options";

      q.options.forEach((opt) => {
        const label = document.createElement("label");
        label.className = "opt";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = q.id;
        input.value = String(opt.point);

        if (answers.get(q.id) === opt.point) input.checked = true;

        input.addEventListener("change", () => {
          answers.set(q.id, opt.point);
          updateButtonState();
          render();
          updateButtonState();
        });

        const span = document.createElement("span");
        span.textContent = `${opt.key}. ${opt.text}`;

        label.appendChild(input);
        label.appendChild(span);
        opts.appendChild(label);
      });

      block.appendChild(opts);
      quizEl.appendChild(block);
    });
  }

  function allAnswered() {
    return selectedQuestions.every((q) => answers.has(q.id));
  }

  function getScore() {
    let s = 0;
    for (const p of answers.values()) s += p;
    return s;
  }

  function updateButtonState() {
    const done = allAnswered();
    toResultBtn.disabled = !done;

    if (done) {
      const score = getScore();
      toResultBtn.textContent = `結果を見る（合計 ${score}）`;
    } else {
      toResultBtn.textContent = "結果を見る";
    }
  }

  toResultBtn.addEventListener("click", () => {
    const score = getScore();
    location.href = `./result.html?s=${encodeURIComponent(score)}`;
  });

  render();
  updateButtonState();
})();
