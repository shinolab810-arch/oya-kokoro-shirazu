(() => {
  "use strict";

  const STORAGE_KEY = "acp_life_meeting_state_v1";

  const QUESTIONS = [
    { slot: "food", theme: "買い物", text: "スーパーでついカゴに入れるものは？", hints: ["旬の魚", "惣菜・弁当", "甘いもの", "果物・ヨーグルト"] },
    { slot: "food", theme: "ごちそう", text: "「今日はごちそう！」と浮かぶ料理は？", hints: ["寿司", "すき焼き", "天ぷら・茶碗蒸し", "うなぎ・刺身"] },
    { slot: "wish", theme: "やりたいこと", text: "お金と時間があったらやりたいことは？", hints: ["日帰り温泉", "景色ドライブ", "お寺・神社巡り", "ちょっと贅沢な旅"] },
    { slot: "trouble", theme: "1人では無理枠", text: "1人では手が出せないことは？", hints: ["スマホ", "重い荷運び", "高い所の電球・掃除", "契約・書類"] },
    { slot: "habit", theme: "こだわり・日課", text: "昔から大切にしている習慣や、自分なりのこだわりは？", hints: ["朝のコーヒー", "散歩やストレッチ", "新聞やテレビ、ラジオ", "身の回りの整理整頓"] },
    { slot: "wish", theme: "お出かけ", text: "遠出してでも見たい景色や場所は？", hints: ["海", "紅葉", "子や孫の家", "昔なじみの町"] },
    { slot: "wish", theme: "旅の相手", text: "誰とどこへ出かけてみたい？", hints: ["配偶者", "子", "孫", "友人"] },
    { slot: "role", theme: "集まりの役目", text: "みんなで集まるとき担う役目は？", hints: ["買い出し", "料理・盛り付け", "場をなごませる", "段取り・見守り"] },
    { slot: "food", theme: "最後の1食", text: "あと一度しか食事ができないとしたら、何を食べたい？", hints: ["白いご飯", "味噌汁", "カレーライス", "プリン・和菓子"] },
    { slot: "chore", theme: "家事の断捨離", text: "家事で1つだけなくせるなら何？", hints: ["掃除", "洗濯", "献立", "買い物"] },
    { slot: "trouble", theme: "困りごと", text: "今いちばん負担になっていることは？", hints: ["通院・移動", "ゴミ分別・処分", "家や庭の手入れ", "薬の管理・飲み忘れ"] },
    { slot: "care_who", theme: "話しやすさ", text: "もしもの話や大事なことを、誰になら話しやすい？", hints: ["配偶者", "子", "孫", "かかりつけ医"] },
    { slot: "care", theme: "もしものとき", text: "もしも身体の自由が効かなくなったら、何をいちばん大事にしたい？", hints: ["口から食べること", "治療の選択肢がある限りがんばる", "穏やかにすごすこと", "家族と相談して決める"] }
  ];

  const ARCHETYPES = [
    {
      key: "steady_anchor",
      title: "暮らしの軸を大切にするタイプ",
      closing: "2027年も、無理のないリズムと好きな味を守りながら、家族で小さな安心を積み重ねていきましょう。"
    },
    {
      key: "curious_explorer",
      title: "外へ広がる楽しみを忘れないタイプ",
      closing: "2027年は、行ける範囲の景色や人とのつながりを味わいながら、心地よい一歩を増やしていきましょう。"
    },
    {
      key: "warm_connector",
      title: "まわりの空気をやわらげるタイプ",
      closing: "2027年も、お互いの得意や負担をシェアしながら、気兼ねなく本音を話せる場をつくり続けましょう。"
    },
    {
      key: "thoughtful_planner",
      title: "先回りして安心を整えるタイプ",
      closing: "2027年は、早めのひとことを頼り合いに変えて、自分たちらしい納得の選択を重ねていきましょう。"
    }
  ];

  const state = {
    speakerName: "",
    moderatorName: "",
    currentIndex: 0,
    answers: Array(QUESTIONS.length).fill("")
  };

  const els = {};

  function cacheElements() {
    const ids = [
      "setupScreen", "questionScreen", "resultScreen", "memoScreen",
      "speakerInput", "moderatorInput", "startBtn", "resumeBtn",
      "questionIndex", "questionTheme", "questionText", "hintChips",
      "answerInput", "prevBtn", "nextBtn", "progressFill", "progressText",
      "resultMeta", "archetypeTitle", "archetypeClosing", "resultList",
      "savePngBtn", "copySummaryBtn", "restartBtn",
      "openMemoBtn", "closeMemoBtn", "memoContent", "toast"
    ];
    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.answers)) return false;
      state.speakerName = typeof parsed.speakerName === "string" ? parsed.speakerName : "";
      state.moderatorName = typeof parsed.moderatorName === "string" ? parsed.moderatorName : "";
      state.currentIndex = Number.isInteger(parsed.currentIndex)
        ? Math.max(0, Math.min(QUESTIONS.length - 1, parsed.currentIndex))
        : 0;
      state.answers = QUESTIONS.map((_, idx) =>
        typeof parsed.answers[idx] === "string" ? parsed.answers[idx] : ""
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ストレージ制限時は無視
    }
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
  }

  function showScreen(targetId) {
    ["setupScreen", "questionScreen", "resultScreen"].forEach((id) => {
      const el = els[id];
      if (!el) return;
      el.hidden = id !== targetId;
    });
    if (els.memoScreen && targetId !== "questionScreen" && targetId !== "resultScreen") {
      els.memoScreen.hidden = true;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncCurrentAnswerFromInput() {
    if (!els.answerInput) return;
    state.answers[state.currentIndex] = els.answerInput.value.trim();
    saveState();
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;

    if (els.questionIndex) els.questionIndex.textContent = `Q${state.currentIndex + 1} / ${total}`;
    if (els.questionTheme) els.questionTheme.textContent = q.theme;
    if (els.questionText) els.questionText.textContent = q.text;
    if (els.progressText) els.progressText.textContent = `${state.currentIndex + 1} / ${total}`;
    if (els.progressFill) {
      els.progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;
    }

    if (els.answerInput) {
      els.answerInput.value = state.answers[state.currentIndex] || "";
    }

    if (els.prevBtn) {
      els.prevBtn.disabled = state.currentIndex === 0;
    }
    if (els.nextBtn) {
      els.nextBtn.textContent = state.currentIndex === total - 1 ? "まとめを見る" : "次へ";
    }

    if (els.hintChips) {
      els.hintChips.innerHTML = "";
      const currentVal = state.answers[state.currentIndex] || "";
      q.hints.forEach((hint) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hint-chip";
        if (currentVal === hint) btn.classList.add("is-selected");
        btn.textContent = hint;
        btn.addEventListener("click", () => {
          if (els.answerInput) {
            els.answerInput.value = hint;
            els.answerInput.focus();
          }
          state.answers[state.currentIndex] = hint;
          saveState();
          renderQuestion();
        });
        els.hintChips.appendChild(btn);
      });
    }
  }

  function computeArchetype() {
    const scores = {
      steady_anchor: 0,
      curious_explorer: 0,
      warm_connector: 0,
      thoughtful_planner: 0
    };

    state.answers.forEach((ans, idx) => {
      if (!ans) return;
      const slot = QUESTIONS[idx].slot;
      if (slot === "food" || slot === "habit" || slot === "chore") {
        scores.steady_anchor += 1;
      }
      if (slot === "wish") {
        scores.curious_explorer += 1;
      }
      if (slot === "role") {
        scores.warm_connector += 1;
      }
      if (slot === "trouble" || slot === "care_who" || slot === "care") {
        scores.thoughtful_planner += 1;
      }
    });

    let best = ARCHETYPES[0];
    let bestScore = -1;
    ARCHETYPES.forEach((arch) => {
      const s = scores[arch.key];
      if (s > bestScore) {
        bestScore = s;
        best = arch;
      }
    });
    return best;
  }

  function renderResults() {
    const arch = computeArchetype();
    const speaker = state.speakerName || "ご本人";
    const moderator = state.moderatorName ? ` ／ 進行：${state.moderatorName}` : "";

    if (els.resultMeta) {
      els.resultMeta.textContent = `${speaker}さんの記録${moderator}`;
    }
    if (els.archetypeTitle) {
      els.archetypeTitle.textContent = arch.title;
    }
    if (els.archetypeClosing) {
      els.archetypeClosing.textContent = arch.closing;
    }

    if (els.resultList) {
      els.resultList.innerHTML = "";
      QUESTIONS.forEach((q, idx) => {
        const item = document.createElement("li");
        item.className = "result-item";

        const head = document.createElement("div");
        head.className = "result-item__head";
        head.textContent = `Q${idx + 1} ${q.theme} — ${q.text}`;

        const body = document.createElement("div");
        body.className = "result-item__body";
        body.textContent = state.answers[idx] || "（未記入）";

        item.appendChild(head);
        item.appendChild(body);

        item.addEventListener("click", () => {
          state.currentIndex = idx;
          saveState();
          showScreen("questionScreen");
          renderQuestion();
        });

        els.resultList.appendChild(item);
      });
    }
  }

  function buildSummaryText() {
    const arch = computeArchetype();
    const lines = [];
    lines.push("【家族の人生会議メモ】");
    if (state.speakerName) lines.push(`お話し相手：${state.speakerName}`);
    if (state.moderatorName) lines.push(`進行：${state.moderatorName}`);
    lines.push(`タイプ：${arch.title}`);
    lines.push("");

    QUESTIONS.forEach((q, idx) => {
      const val = state.answers[idx] || "未記入";
      lines.push(`Q${idx + 1} [${q.theme}] ${val}`);
    });

    lines.push("");
    lines.push(arch.closing);
    return lines.join("\n");
  }

  function wrapLines(ctx, text, maxWidth) {
    if (!text) return [""];
    const paragraphs = String(text).split("\n");
    const lines = [];

    paragraphs.forEach((para) => {
      let current = "";
      for (const ch of para) {
        const next = current + ch;
        if (ctx.measureText(next).width > maxWidth && current.length > 0) {
          lines.push(current);
          current = ch;
        } else {
          current = next;
        }
      }
      lines.push(current);
    });

    return lines;
  }

  function savePngCard() {
    syncCurrentAnswerFromInput();
    const arch = computeArchetype();

    const width = 1080;
    const outerPad = 56;
    const innerPad = 40;
    const contentWidth = width - outerPad * 2 - innerPad * 2;

    const measureCanvas = document.createElement("canvas");
    const mctx = measureCanvas.getContext("2d");

    const titleFontSize = 38;
    const metaFontSize = 24;
    const archTitleSize = 30;
    const closingFontSize = 23;
    const qLabelSize = 20;
    const ansFontSize = 25;

    mctx.font = `600 ${closingFontSize}px sans-serif`;
    const closingLines = wrapLines(mctx, arch.closing, contentWidth);

    const rowData = QUESTIONS.map((q, idx) => {
      const ans = state.answers[idx] || "（未記入）";
      mctx.font = `600 ${qLabelSize}px sans-serif`;
      const qLines = wrapLines(mctx, `Q${idx + 1} ${q.theme}：${q.text}`, contentWidth - 28);

      mctx.font = `700 ${ansFontSize}px sans-serif`;
      const ansLines = wrapLines(mctx, ans, contentWidth - 28);

      const qLineH = Math.round(qLabelSize * 1.35);
      const ansLineH = Math.round(ansFontSize * 1.4);
      const rowHeight = 20 + qLines.length * qLineH + 6 + ansLines.length * ansLineH + 20;

      return { idx, q, ans, qLines, ansLines, qLineH, ansLineH, rowHeight };
    });

    const headerHeight = 160;
    const archHeight = 84 + closingLines.length * Math.round(closingFontSize * 1.45);
    const rowGap = 14;
    const listHeight = rowData.reduce((sum, r) => sum + r.rowHeight, 0) + rowGap * Math.max(0, rowData.length - 1);
    const footerHeight = 68;

    const totalHeight =
      outerPad * 2 +
      innerPad * 2 +
      headerHeight +
      24 +
      archHeight +
      28 +
      listHeight +
      24 +
      footerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(totalHeight * dpr);

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    // 背景
    ctx.fillStyle = "#f4f1ea";
    ctx.fillRect(0, 0, width, totalHeight);

    // カード外枠
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(outerPad, outerPad, width - outerPad * 2, totalHeight - outerPad * 2, 28);
    ctx.fill();

    let y = outerPad + innerPad;

    // ヘッダー
    ctx.fillStyle = "#1f2933";
    ctx.font = `700 ${titleFontSize}px sans-serif`;
    ctx.fillText("家族の人生会議カード", outerPad + innerPad, y + titleFontSize);

    const speaker = state.speakerName || "ご本人";
    const moderator = state.moderatorName ? ` ／ 進行：${state.moderatorName}` : "";
    ctx.fillStyle = "#52606d";
    ctx.font = `500 ${metaFontSize}px sans-serif`;
    ctx.fillText(`${speaker}さんの記録${moderator}`, outerPad + innerPad, y + titleFontSize + 44);

    y += headerHeight;

    // タイプ＆2027メッセージ
    ctx.fillStyle = "#eef4f1";
    ctx.beginPath();
    ctx.roundRect(outerPad + innerPad, y, contentWidth, archHeight, 18);
    ctx.fill();

    ctx.fillStyle = "#1d5c46";
    ctx.font = `700 ${archTitleSize}px sans-serif`;
    ctx.fillText(arch.title, outerPad + innerPad + 24, y + 44);

    ctx.fillStyle = "#243b53";
    ctx.font = `500 ${closingFontSize}px sans-serif`;
    const closingLineH = Math.round(closingFontSize * 1.45);
    closingLines.forEach((line, i) => {
      ctx.fillText(line, outerPad + innerPad + 24, y + 84 + i * closingLineH);
    });

    y += archHeight + 28;

    // 質問と回答ブロック
    rowData.forEach((row) => {
      ctx.fillStyle = "#faf9f6";
      ctx.strokeStyle = "#e4e0d8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(outerPad + innerPad, y, contentWidth, row.rowHeight, 16);
      ctx.fill();
      ctx.stroke();

      let ry = y + 20;
      ctx.fillStyle = "#616e7c";
      ctx.font = `600 ${qLabelSize}px sans-serif`;
      row.qLines.forEach((line) => {
        ry += row.qLineH;
        ctx.fillText(line, outerPad + innerPad + 16, ry - 4);
      });

      ry += 6;
      ctx.fillStyle = row.ans === "（未記入）" ? "#9aa5b1" : "#102a43";
      ctx.font = `700 ${ansFontSize}px sans-serif`;
      row.ansLines.forEach((line) => {
        ry += row.ansLineH;
        ctx.fillText(line, outerPad + innerPad + 16, ry - 4);
      });

      y += row.rowHeight + rowGap;
    });

    // フッター
    ctx.fillStyle = "#7b8794";
    ctx.font = `500 20px sans-serif`;
    ctx.fillText("ACP / Life-Meeting Memo", outerPad + innerPad, y + 44);

    const link = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    link.download = `life-meeting_${dateStr}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("PNGカードを保存しました");
  }

  function bindEvents() {
    if (els.startBtn) {
      els.startBtn.addEventListener("click", () => {
        state.speakerName = els.speakerInput ? els.speakerInput.value.trim() : "";
        state.moderatorName = els.moderatorInput ? els.moderatorInput.value.trim() : "";
        state.currentIndex = 0;
        saveState();
        showScreen("questionScreen");
        renderQuestion();
      });
    }

    if (els.resumeBtn) {
      els.resumeBtn.addEventListener("click", () => {
        if (els.speakerInput) els.speakerInput.value = state.speakerName;
        if (els.moderatorInput) els.moderatorInput.value = state.moderatorName;
        showScreen("questionScreen");
        renderQuestion();
      });
    }

    if (els.answerInput) {
      els.answerInput.addEventListener("input", () => {
        state.answers[state.currentIndex] = els.answerInput.value;
        saveState();
      });
    }

    if (els.prevBtn) {
      els.prevBtn.addEventListener("click", () => {
        syncCurrentAnswerFromInput();
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
          saveState();
          renderQuestion();
        }
      });
    }

    if (els.nextBtn) {
      els.nextBtn.addEventListener("click", () => {
        syncCurrentAnswerFromInput();
        if (state.currentIndex < QUESTIONS.length - 1) {
          state.currentIndex += 1;
          saveState();
          renderQuestion();
        } else {
          showScreen("resultScreen");
          renderResults();
        }
      });
    }

    if (els.savePngBtn) {
      els.savePngBtn.addEventListener("click", savePngCard);
    }

    if (els.copySummaryBtn) {
      els.copySummaryBtn.addEventListener("click", async () => {
        syncCurrentAnswerFromInput();
        const text = buildSummaryText();
        try {
          await navigator.clipboard.writeText(text);
          showToast("要約をコピーしました");
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showToast("要約をコピーしました");
        }
      });
    }

    if (els.restartBtn) {
      els.restartBtn.addEventListener("click", () => {
        state.answers = Array(QUESTIONS.length).fill("");
        state.currentIndex = 0;
        saveState();
        showScreen("setupScreen");
      });
    }

    if (els.openMemoBtn) {
      els.openMemoBtn.addEventListener("click", () => {
        syncCurrentAnswerFromInput();
        if (els.memoContent) els.memoContent.textContent = buildSummaryText();
        if (els.memoScreen) els.memoScreen.hidden = false;
      });
    }

    if (els.closeMemoBtn) {
      els.closeMemoBtn.addEventListener("click", () => {
        if (els.memoScreen) els.memoScreen.hidden = true;
      });
    }
  }

  function init() {
    cacheElements();
    const hasSaved = loadState();
    if (els.speakerInput) els.speakerInput.value = state.speakerName;
    if (els.moderatorInput) els.moderatorInput.value = state.moderatorName;
    if (els.resumeBtn) els.resumeBtn.hidden = !hasSaved;
    bindEvents();
    showScreen("setupScreen");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
