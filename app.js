(() => {
  const SHARE_URL = "https://shinolab810-arch.github.io/oya-kokoro-shirazu/";
  const NOTE_URL = "https://note.com/shino_lifestyle/n/nae2c4f616819?sub_rt=share_b";
  const STORAGE_KEY = "oya_kokoro_shirazu_v2";

  const TYPES = {
    food: {
      key: "food", rank: "♥ A", suit: "♥", colorClass: "suit-red",
      name: "うまいもん一筋", core: "芯：食欲",
      quote: "「結局、うまいもんがあれば機嫌がいい」",
      closing: "「2027年もまずは、うまいもんを一緒に囲むところから始めようね。」",
      defaultFood: "旬のごちそう", defaultWish: "名店めぐりと温泉旅",
      defaultTrouble: "重い荷運び", defaultCare: "家族と相談して決める"
    },
    castle: {
      key: "castle", rank: "♠ K", suit: "♠", colorClass: "suit-ink",
      name: "自分の城の主", core: "芯：自立心",
      quote: "「余計な手出しはいらん、自分の段取りが一番」",
      closing: "「2027年も自分のペースは守りつつ、みんなで楽しく過ごそうね。」",
      defaultFood: "慣れた味の定食", defaultWish: "住まいや道具を整える",
      defaultTrouble: "高い所の作業", defaultCare: "穏やかにすごすこと"
    },
    travel: {
      key: "travel", rank: "♦ Q", suit: "♦", colorClass: "suit-red",
      name: "あちこち見聞録", core: "芯：好奇心",
      quote: "「まだ知らん景色や話があると動きたくなる」",
      closing: "「2027年は、気になっていたあの場所へ一緒に出かけてみようね。」",
      defaultFood: "旅先の市場めし", defaultWish: "行ったことのない土地へ旅",
      defaultTrouble: "予約や手配", defaultCare: "治療の選択肢がある限りがんばる"
    },
    care: {
      key: "care", rank: "♣ J", suit: "♣", colorClass: "suit-ink",
      name: "みんなのお世話役", core: "芯：気配り・つながり",
      quote: "「みんなの顔が揃って笑っとれば十分」",
      closing: "「いつも回してくれてありがとう。2027年は段取り手伝うから、どんどん言ってね。」",
      defaultFood: "みんなで囲む鍋", defaultWish: "家族全員でゆとりある旅",
      defaultTrouble: "手続きの整理", defaultCare: "口から食べること"
    }
  };

  const QUESTIONS = [
    { slot: "food", theme: "買い物", text: "スーパーでついカゴに入れるものは？", hints: ["旬の魚", "お肉", "甘いもの", "パン"] },
    { slot: "food", theme: "ごちそう", text: "「今日はごちそう！」と浮かぶ料理は？", hints: ["寿司", "カニ", "焼き肉", "すき焼き"] },
    { slot: "wish", theme: "やりたいこと", text: "お金と時間があったらやりたいことは？", hints: ["温泉", "旅行", "ドライブ", "模様替え"] },
    { slot: "trouble", theme: "1人では無理枠", text: "1人では手が出せないことは？", hints: ["名店予約", "高所作業", "スマホ", "手続き"] },
    { slot: "habit", theme: "習慣・自慢", text: "大切な習慣や、若い頃の自慢は？", hints: ["早起き", "散歩", "スポーツ", "料理"] },
    { slot: "wish", theme: "お出かけ", text: "遠出してでも見たい景色や場所は？", hints: ["海", "紅葉", "道の駅", "展望台"] },
    { slot: "wish", theme: "旅の相手", text: "誰とどこへ出かけてみたい？", hints: ["孫", "夫婦", "兄妹", "友人"] },
    { slot: "role", theme: "集まりの役目", text: "みんなで集まるとき担う役目は？", hints: ["料理", "片付け", "段取り", "会計"] },
    { slot: "food", theme: "最後の1食", text: "あと一度しか食事ができないとしたら、何を食べたい？", hints: ["寿司", "白ごはん", "味噌汁", "手料理"] },
    { slot: "chore", theme: "家事の断捨離", text: "家事で1つだけなくせるなら何？", hints: ["掃除", "洗濯", "献立", "買い物"] },
    { slot: "trouble", theme: "困りごと", text: "今いちばん負担になっていることは？", hints: ["荷運び", "雪かき", "草取り", "書類"] },
    { slot: "care_who", theme: "話しやすさ", text: "もしもの話や大事なことを、誰になら話しやすい？", hints: ["配偶者", "上の子", "下の子", "かかりつけ"] },
    { slot: "care", theme: "もしものとき", text: "もし自由が効かなくなったら、何をいちばん大事にしたい？", hints: ["口から食べること", "治療の選択肢がある限りがんばる", "穏やかにすごすこと", "家族と相談して決める"] }
  ];

  const styleEl = document.createElement("style");
  styleEl.textContent = `
    :root {
      --bg: #9e2a22; --bg-deep: #781d17; --surface: #fbf7ee; --card: #f4ecda;
      --ink: #241d18; --muted: #685b4f; --gold: #c89d3c; --line: #dccaa9;
      --accent: #a92d24; --accent-ink: #fffdf8; --pine: #2f5b44; --radius: 22px;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body {
      margin: 0; padding: 0; min-height: 100dvh;
      background: linear-gradient(180deg, var(--bg) 0%, var(--bg-deep) 100%);
      color: var(--ink); font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Yu Gothic", sans-serif;
      line-height: 1.5; -webkit-user-select: none; user-select: none;
    }
    .app { width: 100%; max-width: 520px; margin: 0 auto; min-height: 100dvh; padding: max(8px, env(safe-area-inset-top)) 10px max(10px, env(safe-area-inset-bottom)); display: flex; }
    .screen { display: none; width: 100%; min-height: 100%; }
    .screen.is-active { display: flex; }
    .panel { width: 100%; min-height: calc(100dvh - 18px); background: var(--surface); border: 3px solid var(--gold); border-radius: var(--radius); padding: 15px 14px; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22); display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }
    .panel-body { display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .center-head { text-align: center; }
    .eyebrow { margin: 0; font-size: 12px; font-weight: 700; color: var(--accent); letter-spacing: 0.08em; }
    h1 { margin: 4px 0 0; font-size: 27px; line-height: 1.25; color: var(--ink); }
    h2 { margin: 0; font-size: 19px; line-height: 1.36; }
    .q-title { min-height: 2.6em; display: flex; align-items: flex-start; }
    p { margin: 0; overflow-wrap: anywhere; }
    .lead-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 16px; padding: 13px; display: grid; gap: 8px; font-size: 14.5px; }
    .lead-step { display: flex; gap: 8px; align-items: baseline; }
    .lead-num { font-weight: 800; color: var(--accent); flex-shrink: 0; min-width: 3.5em; }
    .rule-note { font-size: 12.5px; color: var(--muted); padding-top: 8px; border-top: 1px dashed var(--line); line-height: 1.55; }
    .progress-wrap { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
    .progress-bar { height: 7px; background: var(--line); border-radius: 999px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--accent); transition: width 0.2s ease; }
    .thumb-zone { display: flex; flex-direction: column; gap: 8px; margin-top: auto; }
    .memo-input { width: 100%; min-height: 126px; max-height: 210px; border-radius: 16px; border: 1.5px solid var(--line); background: var(--card); color: var(--ink); padding: 12px 13px; font-size: 16px; line-height: 1.5; resize: none; -webkit-user-select: text; user-select: text; }
    .surprise-toggle { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 42px; padding: 8px 13px; border-radius: 14px; border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); font-size: 13.5px; font-weight: 700; cursor: pointer; }
    .surprise-toggle.is-on { background: #fff2e8; border-color: var(--accent); color: var(--accent); }
    .hint-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 14px; padding: 9px 11px; }
    .hint-label { display: block; font-size: 12px; font-weight: 700; color: var(--pine); margin-bottom: 6px; }
    .hint-grid { display: flex; flex-wrap: wrap; gap: 6px; }
    .hint-chip { width: auto; min-height: 36px; padding: 6px 12px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer; }
    .btn-row { display: grid; gap: 7px; }
    .btn-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
    button, a.btn { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 48px; padding: 10px 14px; border-radius: 999px; font-size: 14.5px; font-weight: 700; text-decoration: none; cursor: pointer; border: 1px solid transparent; }
    .btn-primary { background: var(--accent); color: var(--accent-ink); }
    .btn-secondary { background: var(--pine); color: #fffdf8; }
    .btn-ghost { background: var(--surface); color: var(--ink); border-color: var(--line); }
    button:disabled { opacity: 0.4; cursor: not-allowed; }
    .result-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 700; color: var(--muted); }
    .meta-badge { background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 3px 10px; color: var(--ink); }
    .title-picker { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .title-btn { flex-direction: column; gap: 1px; min-height: 48px; border-radius: 12px; background: var(--card); color: var(--ink); border-color: var(--line); font-size: 13px; }
    .title-btn.is-active { background: var(--bg); color: #fffdf8; border-color: var(--gold); }
    .title-sub { font-size: 10px; opacity: 0.85; font-weight: 600; }
    .trump-card { width: 100%; flex: 1; background: var(--card); border: 2px solid var(--gold); border-radius: 16px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 9px; }
    .trump-corner { display: flex; justify-content: space-between; font-weight: 800; font-size: 13px; }
    .suit-red { color: var(--accent); } .suit-ink { color: var(--ink); }
    .trump-center { text-align: center; padding-bottom: 8px; border-bottom: 1.5px dashed var(--line); }
    .trump-suit { font-size: 25px; line-height: 1.1; } .trump-name { font-size: 22px; font-weight: 900; margin: 2px 0; } .trump-quote { font-size: 13px; color: var(--muted); }
    .trump-rows { display: grid; gap: 7px; }
    .trump-row { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 8px 11px; }
    .trump-label { display: block; font-size: 11px; font-weight: 800; color: var(--accent); } .trump-val { font-size: 14px; font-weight: 600; overflow-wrap: anywhere; }
    .gap-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 14px; padding: 9px 11px; display: grid; gap: 5px; }
    .gap-label { font-size: 12px; font-weight: 700; color: var(--accent); }
    .gap-input { width: 100%; min-height: 40px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); padding: 8px 10px; font-size: 14px; -webkit-user-select: text; user-select: text; }
    .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .tab-btn { background: var(--card); color: var(--ink); border-color: var(--line); min-height: 40px; }
    .tab-btn.is-active { background: var(--bg); color: #fffdf8; border-color: var(--gold); }
    .disclaimer { font-size: 11px; color: var(--muted); text-align: center; }
    .toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%) translateY(16px); background: var(--ink); color: #fff; padding: 10px 16px; border-radius: 999px; font-size: 12.5px; max-width: calc(100vw - 24px); text-align: center; opacity: 0; pointer-events: none; transition: opacity 0.2s, transform 0.2s; z-index: 99; }
    .toast.is-show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.72); display: none; align-items: center; justify-content: center; padding: 18px; z-index: 120; }
    .modal-backdrop.is-open { display: flex; }
    .modal-box { background: var(--surface); border: 2px solid var(--gold); border-radius: 18px; padding: 16px; max-width: 400px; width: 100%; text-align: center; }
    .modal-box img { width: 100%; border-radius: 12px; display: block; margin-bottom: 10px; }
    @media (max-width: 520px) {
      h1 { font-size: 30px; }
      h2 { font-size: 22px; line-height: 1.42; }
      .eyebrow { font-size: 13.5px; }
      .lead-box { font-size: 16.5px; line-height: 1.6; }
      .rule-note { font-size: 14px; }
      .progress-wrap { font-size: 13.5px; }
      .memo-input { font-size: 17.5px; line-height: 1.6; }
      .surprise-toggle { font-size: 15px; min-height: 48px; }
      .hint-label { font-size: 13.5px; }
      .hint-chip { font-size: 14.5px; min-height: 42px; padding: 8px 14px; }
      button, a.btn { font-size: 16px; min-height: 54px; }
      .title-btn { font-size: 14.5px; min-height: 54px; }
      .trump-name { font-size: 25px; }
      .trump-quote { font-size: 14.5px; }
      .trump-label { font-size: 12.5px; }
      .trump-val { font-size: 16px; line-height: 1.5; }
      .gap-label { font-size: 13.5px; }
      .gap-input { font-size: 16px; min-height: 46px; }
      .disclaimer { font-size: 12px; }
    }
  `;
  document.head.appendChild(styleEl);

  const root = document.getElementById("app") || document.body;
  root.innerHTML = `
    <main class="app">
      <section id="screen-intro" class="screen is-active">
        <div class="panel">
          <div class="panel-body">
            <div class="center-head"><p class="eyebrow">🎍 お正月の食卓・対話ゲーム</p><h1>親のココロ子シラズ</h1></div>
            <div class="lead-box">
              <div class="lead-step"><span class="lead-num">司会</span><span>スマホを持って進行してね</span></div>
              <div class="lead-step"><span class="lead-num">回答者</span><span>お題に対してみんなで予想してね</span></div>
              <div class="lead-step"><span class="lead-num">親</span><span>予想が出たら答えを発表してね</span></div>
              <p class="rule-note">※答えにくければパスしてもOK！<br>最後に親のキャラがわかるカードができるよ🎍</p>
            </div>
          </div>
          <div class="btn-row">
            <button id="btn-resume" class="btn-secondary" type="button" style="display:none;">前回の続きから再開</button>
            <button id="btn-start" class="btn-primary" type="button">はじめる</button>
            <a class="btn btn-ghost" href="${NOTE_URL}" target="_blank" rel="noopener noreferrer">note購入者・台本はこちら</a>
            <p class="disclaimer">※医療・介護・法的な判断を確定するものではありません。</p>
          </div>
        </div>
      </section>
      <section id="screen-quiz" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div><div class="progress-wrap"><span id="q-counter">質問 1 / 13</span><span id="q-theme">テーマ</span></div><div class="progress-bar"><div id="q-progress" class="progress-fill"></div></div></div>
            <h2 id="q-text" class="q-title"></h2>
            <div class="thumb-zone">
              <textarea id="q-input" class="memo-input" placeholder="みんなが話している間にメモ（空欄でもOK）"></textarea>
              <button id="btn-surprise" class="surprise-toggle" type="button" aria-pressed="false"><span>⚡ 予想と違った（意外だった）</span><span id="surprise-state">OFF</span></button>
              <div class="hint-box"><span class="hint-label">回答に困ったときのヒント（タップで入力）</span><div id="q-chips" class="hint-grid"></div></div>
            </div>
          </div>
          <div class="btn-row">
            <div class="btn-row-2"><button id="btn-prev" class="btn-ghost" type="button">前へ</button><button id="btn-next" class="btn-primary" type="button">次へ</button></div>
            <p class="disclaimer">※医療・介護・法的な判断を確定するものではありません。</p>
          </div>
        </div>
      </section>
      <section id="screen-result" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div class="result-meta"><span class="eyebrow">🎍 結果発表ー！司会が称号を選択</span><span id="memo-count" class="meta-badge">メモ済 0/13</span></div>
            <div id="title-picker" class="title-picker"></div>
            <div id="result-card"></div>
          </div>
          <div class="btn-row">
            <button id="btn-to-outro" class="btn-primary" type="button">結びの言葉へ進む</button>
            <button id="btn-restart" class="btn-ghost" type="button">最初からやり直す</button>
            <p class="disclaimer">※医療・介護・法的な判断を確定するものではありません。</p>
          </div>
        </div>
      </section>
      <section id="screen-outro" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div class="center-head"><p class="eyebrow">🎍 結びの言葉</p><h2 id="outro-title">称号に合わせた結び</h2></div>
            <div class="lead-box"><p id="outro-closing" style="font-weight:700;"></p><p style="color:var(--muted);font-size:14px;">詳しい結び方や、親孝行の方法はnoteで確認。<br>親の称号カードをSNSでシェアしよう！</p></div>
          </div>
          <div class="btn-row">
            <a class="btn btn-secondary" href="${NOTE_URL}" target="_blank" rel="noopener noreferrer">noteで詳しい結び・親孝行を見る</a>
            <button id="btn-to-share" class="btn-primary" type="button">称号カードをシェアする</button>
            <button id="btn-back-result" class="btn-ghost" type="button">称号を選び直す</button>
            <p class="disclaimer">※医療・介護・法的な判断を確定するものではありません。</p>
          </div>
        </div>
      </section>
      <section id="screen-share" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div class="tabs"><button id="tab-line" class="tab-btn is-active" type="button">家族LINE用</button><button id="tab-sns" class="tab-btn" type="button">SNS公開用</button></div>
            <div id="share-card-preview"></div>
            <div id="sns-gap-box" class="gap-box" style="display:none;"><label for="sns-gap-input" class="gap-label">SNS用のギャップ一言（任意・非公開枠は入りません）</label><input id="sns-gap-input" class="gap-input" type="text" maxlength="60" placeholder="例：好物は当てられたけど最後の1食が意外すぎた" /></div>
          </div>
          <div class="btn-row">
            <div id="share-actions-line" class="btn-row"><button id="btn-share-line" class="btn-secondary" type="button">LINEで送る（テキスト入力済）</button></div>
            <div id="share-actions-sns" class="btn-row-2" style="display:none;"><button id="btn-share-x" class="btn-ghost" type="button">Xで投稿を開く</button><button id="btn-share-threads" class="btn-ghost" type="button">Threadsで投稿を開く</button></div>
            <div class="btn-row-2"><button id="btn-copy-text" class="btn-primary" type="button">テキストをコピー</button><button id="btn-download-png" class="btn-ghost" type="button">カード画像（PNG）保存</button></div>
            <div class="btn-row-2"><button id="btn-back-outro" class="btn-ghost" type="button">結びに戻る</button><button id="btn-finish-intro" class="btn-ghost" type="button">スタートへ戻る</button></div>
            <p class="disclaimer">※SNS公開用では「困っていること」「もしものとき」を非表示にします。</p>
          </div>
        </div>
      </section>
    </main>
    <div id="png-modal" class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-box">
        <p style="font-weight:700;margin-bottom:10px;font-size:14px;">画像を長押しして「写真に追加」<br>または共有アイコンから保存してね</p>
        <img id="png-modal-img" alt="トランプ風カード画像" />
        <button id="btn-close-modal" class="btn-ghost" type="button">閉じる</button>
      </div>
    </div>
    <div id="toast" class="toast" role="status" aria-live="polite"></div>
  `;

  const state = { memos: Array(QUESTIONS.length).fill(""), surprises: Array(QUESTIONS.length).fill(false), index: 0, selectedType: "food", shareMode: "line", snsGap: "" };
  const screens = { intro: document.getElementById("screen-intro"), quiz: document.getElementById("screen-quiz"), result: document.getElementById("screen-result"), outro: document.getElementById("screen-outro"), share: document.getElementById("screen-share") };
  function safeStorageGet() { try { return window.localStorage.getItem(STORAGE_KEY); } catch (_) { return null; } }
  function safeStorageSet(v) { try { window.localStorage.setItem(STORAGE_KEY, v); } catch (_) {} }
  function saveState() { safeStorageSet(JSON.stringify(state)); }
  function loadState() {
    try {
      const raw = safeStorageGet(); if (!raw) return;
      const p = JSON.parse(raw); if (!p || !Array.isArray(p.memos) || p.memos.length !== QUESTIONS.length) return;
      state.memos = p.memos.map((v) => String(v || ""));
      state.surprises = Array.isArray(p.surprises) && p.surprises.length === QUESTIONS.length ? p.surprises.map(Boolean) : Array(QUESTIONS.length).fill(false);
      state.index = Math.min(Math.max(Number(p.index) || 0, 0), QUESTIONS.length - 1);
      state.selectedType = TYPES[p.selectedType] ? p.selectedType : "food";
      state.snsGap = String(p.snsGap || "");
    } catch (_) {}
  }
  function hasSavedProgress() { return state.memos.some((m) => m.trim().length > 0) || state.surprises.some(Boolean); }
  function refreshResumeButton() { const el = document.getElementById("btn-resume"); if (el) el.style.display = hasSavedProgress() ? "inline-flex" : "none"; }
  function showScreen(name) { Object.values(screens).forEach((el) => el && el.classList.remove("is-active")); if (screens[name]) screens[name].classList.add("is-active"); if (name === "intro") refreshResumeButton(); window.scrollTo({ top: 0, behavior: "instant" }); }
  function showToast(msg) { const t = document.getElementById("toast"); if (!t) return; t.textContent = msg; t.classList.add("is-show"); clearTimeout(showToast._t); showToast._t = setTimeout(() => t.classList.remove("is-show"), 2600); }
  function pickMemo(slots, fallback, limit = 2) { const s = new Set(Array.isArray(slots) ? slots : [slots]); const arr = QUESTIONS.map((q, i) => (s.has(q.slot) ? state.memos[i].trim() : "")).filter(Boolean); return arr.length ? arr.slice(0, limit).join(" / ") : fallback; }
  function getNextCheckPoints() {
    const m = []; QUESTIONS.forEach((q, i) => { if (state.surprises[i]) m.push(`Q${i + 1}「${q.theme}」`); });
    if (m.length) return m.slice(0, 2).join("、");
    const f = []; ["trouble", "care_who", "care", "food"].forEach((slot) => { const idx = QUESTIONS.findIndex((q, i) => q.slot === slot && state.memos[i].trim()); if (idx >= 0 && f.length < 2) f.push(`Q${idx + 1}「${QUESTIONS[idx].theme}」`); });
    return f.join("、");
  }
  function getCardData() {
    const t = TYPES[state.selectedType] || TYPES.food;
    const careWho = pickMemo(["care_who"], "", 1);
    const careBase = pickMemo(["care"], t.defaultCare, 1);
    return { ...t, food: pickMemo(["food"], t.defaultFood), wish: pickMemo(["wish"], t.defaultWish), trouble: pickMemo(["trouble", "chore"], t.defaultTrouble), care: careWho ? `${careBase}（話しやすい相手：${careWho}）` : careBase, extra: pickMemo(["habit", "role"], "", 2), nextChecks: getNextCheckPoints() };
  }
  function renderQuestion() {
    const q = QUESTIONS[state.index];
    document.getElementById("q-counter").textContent = `質問 ${state.index + 1} / ${QUESTIONS.length}`;
    document.getElementById("q-theme").textContent = q.theme;
    document.getElementById("q-progress").style.width = `${((state.index + 1) / QUESTIONS.length) * 100}%`;
    document.getElementById("q-text").textContent = q.text;
    const input = document.getElementById("q-input"); input.value = state.memos[state.index];
    const on = Boolean(state.surprises[state.index]);
    const btn = document.getElementById("btn-surprise"); btn.classList.toggle("is-on", on); btn.setAttribute("aria-pressed", String(on));
    document.getElementById("surprise-state").textContent = on ? "ON" : "OFF";
    const chips = document.getElementById("q-chips"); chips.innerHTML = "";
    q.hints.forEach((label) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "hint-chip"; b.textContent = label;
      b.addEventListener("click", () => { if (q.slot === "care" || q.slot === "care_who") input.value = label; else { const cur = input.value.trim(); input.value = cur ? `${cur}、${label}` : label; } state.memos[state.index] = input.value; saveState(); });
      chips.appendChild(b);
    });
    document.getElementById("btn-prev").disabled = state.index === 0;
    document.getElementById("btn-next").textContent = state.index === QUESTIONS.length - 1 ? "称号を選ぶ" : "次へ";
  }
  function renderTitlePicker() {
    const wrap = document.getElementById("title-picker"); wrap.innerHTML = "";
    Object.values(TYPES).forEach((t) => {
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "title-btn" + (state.selectedType === t.key ? " is-active" : "");
      btn.innerHTML = `<span>${t.suit} ${t.name}</span><span class="title-sub">${t.core}</span>`;
      btn.addEventListener("click", () => { state.selectedType = t.key; saveState(); renderResult(); });
      wrap.appendChild(btn);
    });
  }
  function buildTrumpHTML(data, inc, tag) {
    return `<div class="trump-card"><div class="trump-corner ${data.colorClass}"><span>${data.rank}</span><span>${tag}</span></div><div class="trump-center"><div class="trump-suit ${data.colorClass}">${data.suit}</div><h3 class="trump-name">${data.name}</h3><p class="trump-quote">${data.quote}</p></div><div class="trump-rows"><div class="trump-row"><span class="trump-label">食べたいもの</span><span class="trump-val">${data.food}</span></div><div class="trump-row"><span class="trump-label">やりたいこと</span><span class="trump-val">${data.wish}</span></div>${inc ? `<div class="trump-row"><span class="trump-label">困っていること</span><span class="trump-val">${data.trouble}</span></div>` : ""}${inc ? `<div class="trump-row"><span class="trump-label">もしものとき</span><span class="trump-val">${data.care}</span></div>` : ""}</div></div>`;
  }
  function buildShareText(data, mode) {
    const lines = [`【親のココロ子シラズ】${data.suit} ${data.name}（${data.core}）`, `・食べたいもの：${data.food}`, `・やりたいこと：${data.wish}`];
    if (mode === "line") {
      lines.push(`・困っていること：${data.trouble}`, `・もしものとき：${data.care}`);
      if (data.extra) lines.push(`・ひとこと（習慣・役目）：${data.extra}`);
      if (data.nextChecks) lines.push(`・次回の確認ポイント（今の解像度を更新するメモ）：${data.nextChecks}`);
    } else {
      const gap = state.snsGap.trim(); if (gap) lines.push(`・ギャップ：${gap}`);
      lines.push("叶えたら引用・リポストで振り返り");
    }
    return lines.join("\n");
  }
  function renderResult() { document.getElementById("memo-count").textContent = `メモ済 ${state.memos.filter((m) => m.trim().length > 0).length}/${QUESTIONS.length}`; renderTitlePicker(); document.getElementById("result-card").innerHTML = buildTrumpHTML(getCardData(), true, "家族メモ"); }
  function renderOutro() { const t = TYPES[state.selectedType] || TYPES.food; document.getElementById("outro-title").textContent = `${t.suit} ${t.name} の結び`; document.getElementById("outro-closing").textContent = t.closing; }
  function renderShare() {
    const data = getCardData(); const isSns = state.shareMode === "sns";
    document.getElementById("tab-line").classList.toggle("is-active", !isSns); document.getElementById("tab-sns").classList.toggle("is-active", isSns);
    document.getElementById("sns-gap-box").style.display = isSns ? "grid" : "none"; document.getElementById("sns-gap-input").value = state.snsGap;
    document.getElementById("share-actions-line").style.display = isSns ? "none" : "grid"; document.getElementById("share-actions-sns").style.display = isSns ? "grid" : "none";
    document.getElementById("share-card-preview").innerHTML = buildTrumpHTML(data, !isSns, isSns ? "公開カード" : "家族メモ");
  }
  async function copyText(text, suffix = "") {
    try { await navigator.clipboard.writeText(text); showToast(`コピーしました${suffix}`); }
    catch (_) { const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); showToast(`コピーしました${suffix}`); }
  }
  async function openLineShare() { const text = buildShareText(getCardData(), "line"); await copyText(text, "。画像は保存済みならLINEで選択してね"); window.open(`https://line.me/R/msg/text/?${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); }
  async function openXShare() { const text = buildShareText(getCardData(), "sns"); await copyText(text, "。画像は保存済みならXで添付してね"); window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(SHARE_URL)}`, "_blank", "noopener,noreferrer"); }
  async function openThreadsShare() { const text = `${buildShareText(getCardData(), "sns")}\n${SHARE_URL}`; await copyText(text, "。開かない場合はSafariで開き直してね"); window.open(`https://www.threads.net/intent/post?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); }
  function drawWrapped(ctx, text, x, y, maxW, lh) { let line = "", curY = y; for (const ch of [...text]) { const test = line + ch; if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, curY); line = ch; curY += lh; } else line = test; } if (line) ctx.fillText(line, x, curY); return curY + lh; }
  async function savePngCard() {
    const data = getCardData();
    const isLine = state.shareMode === "line";
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = isLine ? 1320 : 1080;
    const ctx = canvas.getContext("2d");
    const suitColor = data.colorClass === "suit-red" ? "#a92d24" : "#241d18";

    ctx.textAlign = "left";
    ctx.fillStyle = "#9e2a22";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fbf7ee";
    ctx.fillRect(48, 48, 984, canvas.height - 96);
    ctx.strokeStyle = "#c89d3c";
    ctx.lineWidth = 10;
    ctx.strokeRect(48, 48, 984, canvas.height - 96);

    ctx.fillStyle = suitColor;
    ctx.font = "800 40px sans-serif";
    ctx.fillText(data.rank, 104, 138);

    ctx.textAlign = "right";
    ctx.fillStyle = "#685b4f";
    ctx.font = "700 28px sans-serif";
    ctx.fillText(isLine ? "🎍 家族メモ" : "🎍 公開カード", 976, 136);

    ctx.textAlign = "center";
    ctx.fillStyle = suitColor;
    ctx.font = "700 82px sans-serif";
    ctx.fillText(data.suit, 540, 240);

    ctx.fillStyle = "#241d18";
    ctx.font = "900 66px sans-serif";
    ctx.fillText(data.name, 540, 330);

    const boxH = isLine ? 710 : 430;
    ctx.fillStyle = "#f4ecda";
    ctx.fillRect(104, 395, 872, boxH);
    ctx.strokeStyle = "#c89d3c";
    ctx.lineWidth = 3;
    ctx.strokeRect(104, 395, 872, boxH);

    if (isLine) {
      ctx.textAlign = "left";
      let y = 456;
      ctx.fillStyle = "#a92d24";
      ctx.font = "700 30px sans-serif";
      ctx.fillText("食べたいもの", 142, y);
      ctx.fillStyle = "#241d18";
      ctx.font = "600 34px sans-serif";
      y = drawWrapped(ctx, data.food, 142, y + 48, 796, 44);

      y += 22;
      ctx.fillStyle = "#a92d24";
      ctx.font = "700 30px sans-serif";
      ctx.fillText("やりたいこと", 142, y);
      ctx.fillStyle = "#241d18";
      ctx.font = "600 34px sans-serif";
      y = drawWrapped(ctx, data.wish, 142, y + 48, 796, 44);

      y += 22;
      ctx.fillStyle = "#a92d24";
      ctx.font = "700 30px sans-serif";
      ctx.fillText("困っていること", 142, y);
      ctx.fillStyle = "#241d18";
      ctx.font = "600 34px sans-serif";
      y = drawWrapped(ctx, data.trouble, 142, y + 48, 796, 44);

      y += 22;
      ctx.fillStyle = "#a92d24";
      ctx.font = "700 30px sans-serif";
      ctx.fillText("もしものとき", 142, y);
      ctx.fillStyle = "#241d18";
      ctx.font = "600 34px sans-serif";
      drawWrapped(ctx, data.care, 142, y + 48, 796, 44);

      ctx.fillStyle = "#685b4f";
      ctx.font = "600 24px sans-serif";
      ctx.fillText("※現時点のメモ（方針を確定するものではありません）", 142, 1082);
    } else {
      ctx.textAlign = "center";
      ctx.fillStyle = "#a92d24";
      ctx.font = "700 38px sans-serif";
      ctx.fillText("食べたいもの", 540, 488);
      ctx.fillStyle = "#241d18";
      ctx.font = "700 46px sans-serif";
      drawWrapped(ctx, data.food, 540, 550, 780, 60);

      ctx.fillStyle = "#a92d24";
      ctx.font = "700 38px sans-serif";
      ctx.fillText("やりたいこと", 540, 698);
      ctx.fillStyle = "#241d18";
      ctx.font = "700 46px sans-serif";
      drawWrapped(ctx, data.wish, 540, 760, 780, 60);
    }

    ctx.textAlign = "left";
    ctx.fillStyle = "#685b4f";
    ctx.font = "700 30px sans-serif";
    ctx.fillText("親のココロ子シラズ", 104, canvas.height - 105);

    const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
    if (!blob) return;
    const filename = isLine ? "oya-kokoro-shirazu-family.png" : "oya-kokoro-shirazu-card.png";
    const file = new File([blob], filename, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "親のココロ子シラズ" });
        showToast("共有シートを開きました");
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    document.getElementById("png-modal-img").src = URL.createObjectURL(blob);
    document.getElementById("png-modal").classList.add("is-open");
  }

  try {
    document.getElementById("q-input").addEventListener("input", (e) => { state.memos[state.index] = e.target.value; saveState(); });
    document.getElementById("btn-surprise").addEventListener("click", () => { state.surprises[state.index] = !state.surprises[state.index]; saveState(); renderQuestion(); });
    document.getElementById("sns-gap-input").addEventListener("input", (e) => { state.snsGap = e.target.value; saveState(); });
    document.getElementById("btn-resume").addEventListener("click", () => { renderQuestion(); showScreen("quiz"); });
    document.getElementById("btn-start").addEventListener("click", () => { state.memos = Array(QUESTIONS.length).fill(""); state.surprises = Array(QUESTIONS.length).fill(false); state.index = 0; state.snsGap = ""; saveState(); renderQuestion(); showScreen("quiz"); });
    document.getElementById("btn-prev").addEventListener("click", () => { if (state.index > 0) { state.index -= 1; saveState(); renderQuestion(); } });
    document.getElementById("btn-next").addEventListener("click", () => { if (state.index < QUESTIONS.length - 1) { state.index += 1; saveState(); renderQuestion(); } else { saveState(); renderResult(); showScreen("result"); } });
    document.getElementById("btn-restart").addEventListener("click", () => showScreen("intro"));
    document.getElementById("btn-to-outro").addEventListener("click", () => { renderOutro(); showScreen("outro"); });
    document.getElementById("btn-back-result").addEventListener("click", () => { renderResult(); showScreen("result"); });
    document.getElementById("btn-to-share").addEventListener("click", () => { state.shareMode = "line"; renderShare(); showScreen("share"); });
    document.getElementById("btn-back-outro").addEventListener("click", () => { renderOutro(); showScreen("outro"); });
    document.getElementById("btn-finish-intro").addEventListener("click", () => showScreen("intro"));
    document.getElementById("tab-line").addEventListener("click", () => { state.shareMode = "line"; renderShare(); });
    document.getElementById("tab-sns").addEventListener("click", () => { state.shareMode = "sns"; renderShare(); });
    document.getElementById("btn-share-line").addEventListener("click", openLineShare);
    document.getElementById("btn-share-x").addEventListener("click", openXShare);
    document.getElementById("btn-share-threads").addEventListener("click", openThreadsShare);
    document.getElementById("btn-copy-text").addEventListener("click", () => copyText(buildShareText(getCardData(), state.shareMode)));
    document.getElementById("btn-download-png").addEventListener("click", savePngCard);
    document.getElementById("btn-close-modal").addEventListener("click", () => document.getElementById("png-modal").classList.remove("is-open"));
  } finally {
    loadState();
    refreshResumeButton();
    showScreen("intro");
  }
})();
