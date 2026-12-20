<!DOCTYPE html>  
<html lang="ja">  
<head>  
  <meta charset="UTF-8" />  
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />  
  <title>親のココロ子シラズ</title>  
  <style>  
    :root {  
      --bg: #f6f1e7;  
      --surface: #fffdf9;  
      --ink: #231f1c;  
      --muted: #665e56;  
      --line: #dfd4c3;  
      --accent: #b83b2a;  
      --accent-dark: #8e2b1e;  
      --sub: #2f5d46;  
      --radius: 18px;  
    }  
  
    * {  
      box-sizing: border-box;  
    }  
  
    html, body {  
      margin: 0;  
      padding: 0;  
      background: var(--bg);  
      color: var(--ink);  
      font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Noto Sans JP", sans-serif;  
      line-height: 1.65;  
      -webkit-text-size-adjust: 100%;  
    }  
  
    .app {  
      max-width: 560px;  
      margin: 0 auto;  
      min-height: 100dvh;  
      padding: 20px 16px 40px;  
    }  
  
    .screen {  
      display: none;  
    }  
  
    .screen.is-active {  
      display: block;  
    }  
  
    .panel {  
      background: var(--surface);  
      border: 1px solid var(--line);  
      border-radius: var(--radius);  
      padding: 20px;  
      margin-bottom: 14px;  
    }  
  
    .eyebrow {  
      font-size: 12px;  
      color: var(--muted);  
      letter-spacing: 0.04em;  
      margin: 0 0 6px;  
    }  
  
    h1, h2, h3 {  
      margin: 0 0 10px;  
      line-height: 1.35;  
    }  
  
    h1 {  
      font-size: 26px;  
    }  
  
    h2 {  
      font-size: 21px;  
    }  
  
    p {  
      margin: 0 0 12px;  
    }  
  
    .progress-wrap {  
      display: flex;  
      justify-content: space-between;  
      align-items: center;  
      font-size: 13px;  
      color: var(--muted);  
      margin-bottom: 10px;  
    }  
  
    .progress-bar {  
      height: 6px;  
      background: var(--line);  
      border-radius: 999px;  
      overflow: hidden;  
      margin-bottom: 16px;  
    }  
  
    .progress-fill {  
      height: 100%;  
      width: 0%;  
      background: var(--accent);  
      transition: width 0.2s ease;  
    }  
  
    .choices {  
      display: grid;  
      gap: 10px;  
      margin-top: 12px;  
    }  
  
    .choice-btn {  
      width: 100%;  
      text-align: left;  
      padding: 14px 16px;  
      border-radius: 14px;  
      border: 1px solid var(--line);  
      background: var(--surface);  
      color: var(--ink);  
      font-size: 15px;  
      cursor: pointer;  
      touch-action: manipulation;  
    }  
  
    .choice-btn.is-selected {  
      border-color: var(--accent);  
      background: #fdf2ef;  
      font-weight: 600;  
    }  
  
    .btn-row {  
      display: grid;  
      gap: 10px;  
      margin-top: 14px;  
    }  
  
    button, a.btn {  
      display: inline-flex;  
      justify-content: center;  
      align-items: center;  
      width: 100%;  
      min-height: 48px;  
      padding: 12px 16px;  
      border-radius: 14px;  
      border: none;  
      font-size: 15px;  
      font-weight: 600;  
      text-decoration: none;  
      cursor: pointer;  
      touch-action: manipulation;  
    }  
  
    .btn-primary {  
      background: var(--accent);  
      color: #fff;  
    }  
  
    .btn-secondary {  
      background: var(--sub);  
      color: #fff;  
    }  
  
    .btn-ghost {  
      background: transparent;  
      color: var(--ink);  
      border: 1px solid var(--line);  
    }  
  
    .tabs {  
      display: grid;  
      grid-template-columns: 1fr 1fr;  
      gap: 8px;  
      margin-bottom: 14px;  
    }  
  
    .tab-btn {  
      background: var(--surface);  
      color: var(--muted);  
      border: 1px solid var(--line);  
      min-height: 42px;  
      font-size: 14px;  
    }  
  
    .tab-btn.is-active {  
      background: var(--ink);  
      color: #fff;  
      border-color: var(--ink);  
    }  
  
    .share-card {  
      background: #fbf6ec;  
      border: 1px solid #d8c7ae;  
      border-radius: 18px;  
      padding: 20px;  
      user-select: none;  
      -webkit-user-select: none;  
      -webkit-touch-callout: none;  
      word-break: normal;  
      line-break: strict;  
      overflow-wrap: break-word;  
    }  
  
    .card-core {  
      font-size: 13px;  
      color: var(--muted);  
      margin-bottom: 4px;  
    }  
  
    .card-type {  
      font-size: 24px;  
      font-weight: 700;  
      margin: 0 0 6px;  
    }  
  
    .card-quote {  
      font-size: 14px;  
      color: var(--muted);  
      margin: 0 0 14px;  
    }  
  
    .memo-box {  
      background: var(--surface);  
      border: 1px solid var(--line);  
      border-radius: 12px;  
      padding: 14px;  
      font-size: 14px;  
    }  
  
    .memo-row {  
      margin-bottom: 8px;  
    }  
  
    .memo-row:last-child {  
      margin-bottom: 0;  
    }  
  
    .memo-label {  
      font-weight: 700;  
      color: var(--accent-dark);  
      margin-right: 4px;  
    }  
  
    .card-footer {  
      margin-top: 14px;  
      font-size: 12px;  
      color: var(--muted);  
      display: flex;  
      justify-content: space-between;  
      gap: 8px;  
    }  
  
    .brand-nowrap {  
      white-space: nowrap;  
      font-weight: 600;  
    }  
  
    textarea.copy-preview {  
      width: 100%;  
      border: 1px solid var(--line);  
      border-radius: 12px;  
      padding: 12px;  
      font-size: 13px;  
      line-height: 1.6;  
      background: var(--surface);  
      color: var(--ink);  
      resize: vertical;  
    }  
  
    .disclaimer {  
      font-size: 12px;  
      color: var(--muted);  
      margin-top: 14px;  
    }  
  
    .toast {  
      position: fixed;  
      left: 50%;  
      bottom: 20px;  
      transform: translateX(-50%) translateY(20px);  
      background: var(--ink);  
      color: #fff;  
      padding: 10px 16px;  
      border-radius: 999px;  
      font-size: 13px;  
      opacity: 0;  
      pointer-events: none;  
      transition: opacity 0.2s ease, transform 0.2s ease;  
      z-index: 999;  
    }  
  
    .toast.is-show {  
      opacity: 1;  
      transform: translateX(-50%) translateY(0);  
    }  
  </style>  
</head>  
  
<body>  
  <main class="app">  
    <!-- 1. 導入 -->  
    <section id="screen-intro" class="screen is-active">  
      <div class="panel">  
        <p class="eyebrow">帰省の食卓で楽しむ対話ゲーム</p>  
        <h1>親のココロ子シラズ</h1>  
        <p>司会（子・孫）がスマホを操作し、親は口頭で「結果発表ー！」とジャッジするゲームです。12の質問から、変わらない芯と3行メモをまとめます。</p>  
        <div class="btn-row">  
          <button id="btn-start" class="btn-primary" type="button">はじめる</button>  
        </div>  
      </div>  
      <p class="disclaimer">※医療・介護・法的な判断や方針を確定するものではありません。会話のきっかけとしてお使いください。</p>  
    </section>  
  
    <!-- 2. 質問（Q1〜Q12） -->  
    <section id="screen-quiz" class="screen">  
      <div class="panel">  
        <div class="progress-wrap">  
          <span id="q-counter">質問 1 / 12</span>  
          <span id="q-theme">芯のヒント</span>  
        </div>  
        <div class="progress-bar">  
          <div id="q-progress" class="progress-fill"></div>  
        </div>  
        <h2 id="q-text"></h2>  
        <div id="q-choices" class="choices"></div>  
        <div class="btn-row">  
          <button id="btn-prev" class="btn-ghost" type="button">前の質問へ</button>  
          <button id="btn-next" class="btn-primary" type="button">次へ</button>  
        </div>  
      </div>  
      <p class="disclaimer">※医療・介護・法的な判断や方針を確定するものではありません。</p>  
    </section>  
  
    <!-- 3. 結果発表ー！ -->  
    <section id="screen-result" class="screen">  
      <div class="panel">  
        <p class="eyebrow">結果発表ー！</p>  
        <div id="result-card" class="share-card"></div>  
        <div class="btn-row">  
          <button id="btn-to-share" class="btn-primary" type="button">シェア画面へ進む</button>  
          <button id="btn-restart" class="btn-ghost" type="button">最初からやり直す</button>  
        </div>  
      </div>  
      <p class="disclaimer">※医療・介護・法的な判断や方針を確定するものではありません。</p>  
    </section>  
  
    <!-- 4. シェア画面 -->  
    <section id="screen-share" class="screen">  
      <div class="panel">  
        <p class="eyebrow">共有・記録</p>  
        <h2>シェア画面</h2>  
        <div class="tabs" role="tablist">  
          <button id="tab-line" class="tab-btn is-active" type="button">家族LINE用</button>  
          <button id="tab-sns" class="tab-btn" type="button">SNS公開用</button>  
        </div>  
        <div id="share-card-preview" class="share-card"></div>  
        <div class="btn-row">  
          <button id="btn-copy-text" class="btn-primary" type="button">テキストをコピー</button>  
          <button id="btn-download-png" class="btn-secondary" type="button" style="display:none;">カード画像（PNG）を保存</button>  
        </div>  
        <div style="margin-top:12px;">  
          <textarea id="share-text-preview" class="copy-preview" rows="6" readonly></textarea>  
        </div>  
        <div class="btn-row">  
          <button id="btn-to-outro" class="btn-primary" type="button">結び・note導線へ進む</button>  
          <button id="btn-back-result" class="btn-ghost" type="button">結果カードに戻る</button>  
        </div>  
      </div>  
      <p class="disclaimer">※SNS公開用では「困っていること」を非表示にします。個人名や実家名は載せない運用がおすすめです。</p>  
    </section>  
  
    <!-- 5. 結び・導線 -->  
    <section id="screen-outro" class="screen">  
      <div class="panel">  
        <p class="eyebrow">次のステップ</p>  
        <h2>叶えたら、引用・リポストで振り返り</h2>  
        <p>「食べに行った」「連れて行った」「灯油の段取りをした」など、動けた記録を積み重ねていくと、次の帰省の会話も軽くなります。運用のコツや台本はnoteにまとめています。</p>  
        <div class="btn-row">  
          <a class="btn btn-primary" href="https://note.com/shino_lifestyle/n/nae2c4f616819?sub_rt=share_b" target="_blank" rel="noopener noreferrer">noteで運用のコツを読む</a>  
          <button id="btn-back-share" class="btn-ghost" type="button">シェア画面に戻る</button>  
        </div>  
      </div>  
      <p class="disclaimer">※医療・介護・法的な判断や方針を確定するものではありません。会話のきっかけとしてお使いください。</p>  
    </section>  
  </main>  
  
  <div id="toast" class="toast" role="status" aria-live="polite"></div>  
  
  <script>  
    const TYPES = {  
      food: {  
        key: "food",  
        name: "うまいもん一筋",  
        core: "芯：食欲",  
        quote: "「結局、うまいもんがあれば機嫌がいい」",  
        food: "カニ鍋と焼きたてのあんぱん",  
        wish: "温泉宿で昼寝してから海辺を散歩",  
        trouble: "スマホの通知整理と重い灯油運び"  
      },  
      castle: {  
        key: "castle",  
        name: "自分の城の主",  
        core: "芯：自立心",  
        quote: "「余計な手出しはいらん、自分の段取りが一番」",  
        food: "慣れた味の定食と熱いお茶",  
        wish: "誰にも急かされない一人時間の確保",  
        trouble: "高所の電球交換と重たい荷物の移動"  
      },  
      travel: {  
        key: "travel",  
        name: "あちこち見聞録",  
        core: "芯：好奇心",  
        quote: "「まだ知らん景色や話があると動きたくなる」",  
        food: "ご当地の市場めしと季節の果物",  
        wish: "行ったことのない道の駅や展望台めぐり",  
        trouble: "遠出の乗り換え調べと旅先の段取り"  
      },  
      care: {  
        key: "care",  
        name: "みんなのお世話役",  
        core: "芯：気配り・つながり",  
        quote: "「みんなの顔が揃って笑っとれば十分」",  
        food: "家族みんなで囲む大皿料理",  
        wish: "孫と一緒に写真館や公園へお出かけ",  
        trouble: "自分の体調や後回しにした用事の整理"  
      }  
    };  
  
    const QUESTIONS = [  
      { text: "帰省の食卓で、まず一番に気になるのは？", type: "food", theme: "食の起点" },  
      { text: "休日の過ごし方で、いちばん落ち着くのは？", type: "castle", theme: "テリトリー" },  
      { text: "連休があったら、つい調べたくなるのは？", type: "travel", theme: "外向きの動き" },  
      { text: "家族が集まるとき、自然とやってしまう役目は？", type: "care", theme: "場まわし" },  
      { text: "「これさえあれば機嫌が戻る」に近いのは？", type: "food", theme: "食の起点" },  
      { text: "手伝いを出されたとき、心の中で思うのは？", type: "castle", theme: "テリトリー" },  
      { text: "新しい店や道を見ると、どうなる？", type: "travel", theme: "外向きの動き" },  
      { text: "旅行の計画で、一番うれしい瞬間は？", type: "care", theme: "場まわし" },  
      { text: "お土産を選ぶとき、基準になりやすいのは？", type: "food", theme: "食の起点" },  
      { text: "家の中のルールや道具は、どう保ちたい？", type: "castle", theme: "テリトリー" },  
      { text: "最近「ちょっと面白そう」と反応した話題は？", type: "travel", theme: "外向きの動き" },  
      { text: "最後に、親孝行として一番うれしいのは？", type: "care", theme: "場まわし" }  
    ];  
  
    const state = {  
      index: 0,  
      answers: Array(QUESTIONS.length).fill(null),  
      shareMode: "line"  
    };  
  
    const screens = {  
      intro: document.getElementById("screen-intro"),  
      quiz: document.getElementById("screen-quiz"),  
      result: document.getElementById("screen-result"),  
      share: document.getElementById("screen-share"),  
      outro: document.getElementById("screen-outro")  
    };  
  
    function showScreen(name) {  
      Object.values(screens).forEach((el) => el.classList.remove("is-active"));  
      screens[name].classList.add("is-active");  
      window.scrollTo({ top: 0, behavior: "instant" });  
    }  
  
    function showToast(msg) {  
      const toast = document.getElementById("toast");  
      toast.textContent = msg;  
      toast.classList.add("is-show");  
      clearTimeout(showToast._t);  
      showToast._t = setTimeout(() => toast.classList.remove("is-show"), 2000);  
    }  
  
    function calcType() {  
      const tally = { food: 0, castle: 0, travel: 0, care: 0 };  
      state.answers.forEach((t, i) => {  
        const key = t || QUESTIONS[i].type;  
        tally[key] = (tally[key] || 0) + 1;  
      });  
      const order = ["food", "castle", "travel", "care"];  
      let best = order[0];  
      order.forEach((k) => {  
        if (tally[k] > tally[best]) best = k;  
      });  
      return TYPES[best];  
    }  
  
    function renderQuestion() {  
      const q = QUESTIONS[state.index];  
      document.getElementById("q-counter").textContent = `質問 ${state.index + 1} / ${QUESTIONS.length}`;  
      document.getElementById("q-theme").textContent = q.theme;  
      document.getElementById("q-progress").style.width = `${((state.index + 1) / QUESTIONS.length) * 100}%`;  
      document.getElementById("q-text").textContent = q.text;  
  
      const choicesEl = document.getElementById("q-choices");  
      choicesEl.innerHTML = "";  
      const options = [  
        { label: "かなり当てはまる（口頭で即答レベル）", value: q.type },  
        { label: "どちらかといえば当てはまる", value: q.type },  
        { label: "人による・その日の気分次第", value: "care" }  
      ];  
      options.forEach((opt, idx) => {  
        const btn = document.createElement("button");  
        btn.type = "button";  
        btn.className = "choice-btn" + (state.answers[state.index] === idx ? " is-selected" : "");  
        btn.textContent = opt.label;  
        btn.addEventListener("click", () => {  
          state.answers[state.index] = idx;  
          renderQuestion();  
        });  
        choicesEl.appendChild(btn);  
      });  
  
      document.getElementById("btn-prev").disabled = state.index === 0;  
      document.getElementById("btn-next").textContent =  
        state.index === QUESTIONS.length - 1 ? "結果発表ー！" : "次へ";  
    }  
  
    function buildCardHTML(type, includeTrouble) {  
      return `  
        <div class="card-core">${type.core}</div>  
        <div class="card-type">${type.name}</div>  
        <p class="card-quote">${type.quote}</p>  
        <div class="memo-box">  
          <div class="memo-row"><span class="memo-label">食べたいもの：</span>${type.food}</div>  
          <div class="memo-row"><span class="memo-label">やりたいこと：</span>${type.wish}</div>  
          ${includeTrouble ? `<div class="memo-row"><span class="memo-label">困っていること：</span>${type.trouble}</div>` : ""}  
        </div>  
        <div class="card-footer">  
          <span class="brand-nowrap">親のココロ子シラズ</span>  
          <span>${includeTrouble ? "家族メモ" : "公開カード"}</span>  
        </div>  
      `;  
    }  
  
    function buildShareText(type, mode) {  
      const lines = [  
        `【親のココロ子シラズ】${type.name}（${type.core}）`,  
        `・食べたいもの：${type.food}`,  
        `・やりたいこと：${type.wish}`  
      ];  
      if (mode === "line") {  
        lines.push(`・困っていること：${type.trouble}`);  
      } else {  
        lines.push("叶えたら引用・リポストで振り返り");  
      }  
      return lines.join("\n");  
    }  
  
    function renderResult() {  
      const type = calcType();  
      document.getElementById("result-card").innerHTML = buildCardHTML(type, true);  
    }  
  
    function renderShare() {  
      const type = calcType();  
      const isSns = state.shareMode === "sns";  
      document.getElementById("tab-line").classList.toggle("is-active", !isSns);  
      document.getElementById("tab-sns").classList.toggle("is-active", isSns);  
      document.getElementById("share-card-preview").innerHTML = buildCardHTML(type, !isSns);  
      document.getElementById("share-text-preview").value = buildShareText(type, state.shareMode);  
      document.getElementById("btn-download-png").style.display = isSns ? "inline-flex" : "none";  
    }  
  
    async function copyText(text) {  
      try {  
        await navigator.clipboard.writeText(text);  
        showToast("コピーしました");  
      } catch (_) {  
        const ta = document.getElementById("share-text-preview");  
        ta.focus();  
        ta.select();  
        document.execCommand("copy");  
        showToast("選択・コピーしました");  
      }  
    }  
  
    function downloadPng() {  
      const type = calcType();  
      const canvas = document.createElement("canvas");  
      canvas.width = 1080;  
      canvas.height = 1080;  
      const ctx = canvas.getContext("2d");  
  
      ctx.fillStyle = "#fbf6ec";  
      ctx.fillRect(0, 0, canvas.width, canvas.height);  
  
      ctx.strokeStyle = "#d8c7ae";  
      ctx.lineWidth = 8;  
      ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);  
  
      ctx.fillStyle = "#665e56";  
      ctx.font = "600 34px sans-serif";  
      ctx.fillText(type.core, 108, 170);  
  
      ctx.fillStyle = "#231f1c";  
      ctx.font = "700 76px sans-serif";  
      ctx.fillText(type.name, 108, 275);  
  
      ctx.fillStyle = "#665e56";  
      ctx.font = "400 36px sans-serif";  
      ctx.fillText(type.quote, 108, 355);  
  
      ctx.fillStyle = "#fffdf9";  
      ctx.fillRect(108, 430, 864, 360);  
      ctx.strokeStyle = "#dfd4c3";  
      ctx.lineWidth = 3;  
      ctx.strokeRect(108, 430, 864, 360);  
  
      ctx.fillStyle = "#8e2b1e";  
      ctx.font = "700 36px sans-serif";  
      ctx.fillText("食べたいもの：", 148, 530);  
      ctx.fillText("やりたいこと：", 148, 675);  
  
      ctx.fillStyle = "#231f1c";  
      ctx.font = "400 36px sans-serif";  
      ctx.fillText(type.food, 148, 585);  
      ctx.fillText(type.wish, 148, 730);  
  
      ctx.fillStyle = "#665e56";  
      ctx.font = "600 32px sans-serif";  
      ctx.fillText("親のココロ子シラズ", 108, 920);  
  
      const link = document.createElement("a");  
      link.download = "oya-kokoro-shirazu-card.png";  
      link.href = canvas.toDataURL("image/png");  
      link.click();  
      showToast("PNGを保存しました");  
    }  
  
    document.getElementById("btn-start").addEventListener("click", () => {  
      state.index = 0;  
      state.answers = Array(QUESTIONS.length).fill(null);  
      renderQuestion();  
      showScreen("quiz");  
    });  
  
    document.getElementById("btn-prev").addEventListener("click", () => {  
      if (state.index > 0) {  
        state.index -= 1;  
        renderQuestion();  
      }  
    });  
  
    document.getElementById("btn-next").addEventListener("click", () => {  
      if (state.index < QUESTIONS.length - 1) {  
        state.index += 1;  
        renderQuestion();  
      } else {  
        renderResult();  
        showScreen("result");  
      }  
    });  
  
    document.getElementById("btn-restart").addEventListener("click", () => showScreen("intro"));  
    document.getElementById("btn-to-share").addEventListener("click", () => {  
      state.shareMode = "line";  
      renderShare();  
      showScreen("share");  
    });  
    document.getElementById("tab-line").addEventListener("click", () => {  
      state.shareMode = "line";  
      renderShare();  
    });  
    document.getElementById("tab-sns").addEventListener("click", () => {  
      state.shareMode = "sns";  
      renderShare();  
    });  
    document.getElementById("btn-copy-text").addEventListener("click", () => {  
      copyText(document.getElementById("share-text-preview").value);  
    });  
    document.getElementById("btn-download-png").addEventListener("click", downloadPng);  
    document.getElementById("btn-back-result").addEventListener("click", () => showScreen("result"));  
    document.getElementById("btn-to-outro").addEventListener("click", () => showScreen("outro"));  
    document.getElementById("btn-back-share").addEventListener("click", () => showScreen("share"));  
  </script>  
</body>  
</html>  
  
