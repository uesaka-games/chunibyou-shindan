// result.js
(() => {
  const data = window.SHINDAN_DATA;

  const params = new URLSearchParams(location.search);
  const sRaw = params.get("s");
  const baseScore = Number(sRaw);

  const subtitle = document.getElementById("subtitle");
  const rankName = document.getElementById("rankName");
  const scoreEl = document.getElementById("score");
  const headlineEl = document.getElementById("headline");
  const bodyEl = document.getElementById("body");
  const guidanceEl = document.getElementById("guidance");

  const ritualCard = document.getElementById("ritualCard");
  const ritualTitle = document.getElementById("ritualTitle");
  const ritualNote = document.getElementById("ritualNote");
  const ritualWrap = document.getElementById("ritual");
  const judgeRitualBtn = document.getElementById("judgeRitual");

  const shareText = document.getElementById("shareText");
  const copyBtn = document.getElementById("copyBtn");

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function getRankByScore(score) {
    const s = clamp(score, 0, 20);
    return data.ranks5.find(r => s >= r.min && s <= r.max) || data.ranks5[0];
  }

  if (!Number.isFinite(baseScore)) {
    subtitle.textContent = "点数が見つかりませんでした。もう一度診断してください。";
    rankName.textContent = "—";
    scoreEl.textContent = "";
    headlineEl.textContent = "";
    bodyEl.textContent = "";
    guidanceEl.textContent = "";
    shareText.value = `【中二病覚醒診断】\n診断してみて👇\n${location.origin}${location.pathname.replace("result.html","")}index.html`;
    return;
  }

  const rank = getRankByScore(baseScore);

  subtitle.textContent = "ルヴィナが、あなたの“闇の資質”を映し出しました。";
  rankName.textContent = rank.name;
  scoreEl.textContent = `合計：${baseScore} / 20`;
  headlineEl.textContent = rank.headline;
  bodyEl.textContent = rank.body;
  guidanceEl.textContent = `ルヴィナ：${rank.guidance}`;

  const baseUrl = `${location.origin}${location.pathname}?s=${encodeURIComponent(baseScore)}`;
  shareText.value =
`【中二病覚醒診断】
結果：${rank.name}（${baseScore}/20）
${rank.headline}

▼あなたも診断
${baseUrl}
#中二覚醒診断 #ルヴィナの心識`;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shareText.value);
      copyBtn.textContent = "コピーしました";
      setTimeout(() => (copyBtn.textContent = "共有文をコピー"), 1200);
    } catch {
      alert("コピーに失敗しました。手動で選択してコピーしてください。");
    }
  });

  if (baseScore >= 16 && data.abyssRitual?.questions?.length) {
    ritualCard.style.display = "";
    ritualTitle.textContent = data.abyssRitual.title;
    ritualNote.textContent = data.abyssRitual.note;

    const ritualAnswers = new Map();

    ritualWrap.innerHTML = "";
    data.abyssRitual.questions.forEach((q, idx) => {
      const block = document.createElement("div");
      block.className = "qblock";

      const h = document.createElement("h3");
      h.className = "qtitle";
      h.textContent = `覚醒確認 ${idx + 1}. ${q.text}`;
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

        input.addEventListener("change", () => {
          ritualAnswers.set(q.id, opt.point);
          judgeRitualBtn.disabled = !data.abyssRitual.questions.every(qq => ritualAnswers.has(qq.id));
        });

        const span = document.createElement("span");
        span.textContent = `${opt.key}. ${opt.text}`;

        label.appendChild(input);
        label.appendChild(span);
        opts.appendChild(label);
      });

      block.appendChild(opts);
      ritualWrap.appendChild(block);
    });

    judgeRitualBtn.addEventListener("click", () => {
      let ritualScore = 0;
      for (const p of ritualAnswers.values()) ritualScore += p;

      const isTrue = ritualScore >= (data.abyssRitual.threshold ?? 4);

      if (isTrue) {
        rankName.textContent = data.trueAbyss.name;
        headlineEl.textContent = data.trueAbyss.headline;
        bodyEl.textContent = data.trueAbyss.body;
        guidanceEl.textContent = `ルヴィナ：${data.trueAbyss.guidance}`;

        shareText.value =
`【中二病覚醒診断】
結果：${data.trueAbyss.name}（基礎${baseScore}/20 + 儀式${ritualScore}/6）
${data.trueAbyss.headline}

▼あなたも診断（基礎結果URL）
${baseUrl}
#中二覚醒診断 #深淵判定 #ルヴィナの心識`;
      } else {
        const fallback = data.ranks5.find(r => r.key === "chosen") || rank;
        rankName.textContent = fallback.name;
        headlineEl.textContent = fallback.headline;
        bodyEl.textContent = fallback.body;
        guidanceEl.textContent = `ルヴィナ：${fallback.guidance}`;

        shareText.value =
`【中二病覚醒診断】
結果：${fallback.name}（基礎${baseScore}/20 + 儀式${ritualScore}/6）
門の前に立つ者…（未踏の深淵）

▼あなたも診断
${baseUrl}
#中二覚醒診断 #ルヴィナの心識`;
      }

      ritualCard.style.display = "none";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
