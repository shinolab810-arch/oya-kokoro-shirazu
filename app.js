(() => {
  const SHARE_URL = "https://shinolab810-arch.github.io/oya-kokoro-shirazu/";
  const NOTE_URL = "https://note.com/shino_lifestyle/n/nae2c4f616819?sub_rt=share_b";
  const STORAGE_KEY = "oya_kokoro_shirazu_v3";

  const TYPES = {
    food: {
      key: "food", rank: "♥ A", suit: "♥", colorClass: "suit-red",
      name: "うまいもん一筋", core: "芯：食欲",
      quote: "「結局、うまいもんがあれば機嫌がいい」",
      closing: "「2027年もまずは、うまいもんを一緒に囲むところから始めよう。」",
      defaultFood: "旬のごちそう", defaultWish: "名店めぐりと温泉旅",
      defaultPlace: "気になっている店や宿",
      defaultTrouble: "重い荷運び", defaultChore: "献立や買い出し",
      defaultCare: "食べられるうちは味わう"
    },
    castle: {
      key: "castle", rank: "♠ K", suit: "♠", colorClass: "suit-ink",
      name: "自分の城の主", core: "芯：自立心",
      quote: "「余計な手出しはいらん、自分の段取りが一番」",
      closing: "「2027年も自分のペースは守りつつ、いつでも手伝うから教えてね。」",
      defaultFood: "慣れた味の定食", defaultWish: "住まいや道具を整える",
      defaultPlace: "落ち着く近場のスポット",
      defaultTrouble: "高い所の作業", defaultChore: "力仕事や片付け",
      defaultCare: "穏やかにすごすこと"
    },
    travel: {
      key: "travel", rank: "♦ Q", suit: "♦", colorClass: "suit-red",
      name: "あちこち見聞録", core: "芯：好奇心",
      quote: "「まだ知らん景色や話があると動きたくなる」",
      closing: "「2027年は、気になっていたあの場所へ行く段取りを一緒に立てよう。」",
      defaultFood: "旅先の市場めし", defaultWish: "行ったことのない土地へ旅",
      defaultPlace: "海や紅葉の名所",
      defaultTrouble: "予約や手配", defaultChore: "留守中の管理",
      defaultCare: "治療の選択肢がある限りがんばる"
    },
    care: {
      key: "care", rank: "♣ J", suit: "♣", colorClass: "suit-ink",
      name: "みんなのお世話役", core: "芯：気配り・つながり",
      quote: "「みんなの顔が揃って笑っとれば十分」",
      closing: "「2027年も笑って過ごせるように、こっちも動くから気兼ねなく頼ってね。」",
      defaultFood: "みんなで囲む鍋", defaultWish: "家族全員でゆとりある旅",
      defaultPlace: "気になっている場所",
      defaultTrouble: "手続きの整理", defaultChore: "毎日の後片付け",
      defaultCare: "みんなと穏やかにすごすこと"
    }
  };

  const QUESTIONS = [
    { slot: "food", theme: "買い物", text: "スーパーでついカゴに入れるものは？", hints: ["旬の魚", "惣菜・弁当", "甘いもの", "果物・ヨーグルト"] },
    { slot: "food", theme: "ごちそう", text: "「今日はごちそう！」と浮かぶ料理は？", hints: ["寿司", "すき焼き", "天ぷら・茶碗蒸し", "うなぎ・刺身"] },
    { slot: "wish", theme: "やりたいこと", text: "お金と時間があったらやりたいことは？", hints: ["日帰り温泉", "景色ドライブ", "お寺・神社巡り", "ちょっと贅沢な旅"] },
    { slot: "trouble", theme: "1人では無理枠", text: "1人では手が出せないことは？", hints: ["スマホ", "重い荷運び", "高い所の電球・掃除", "契約・書類"] },
    { slot: "habit", theme: "こだわり・日課", text: "昔から大切にしている習慣や、自分なりのこだわりは？", hints: ["朝のコーヒー", "散歩やストレッチ", "新聞やテレビ・ラジオ", "身の回りの整理整頓"] },
    { slot: "place", theme: "いきたいところ", text: "遠出してでも見たい景色や場所は？", hints: ["海", "紅葉", "気になっている場所", "昔なじみの町"] },
    { slot: "companion", theme: "旅の相手", text: "誰とどこへ出かけてみたい？", hints: ["配偶者", "家族", "友人", "ひとり旅"] },
    { slot: "role", theme: "集まりの役目", text: "みんなで集まるとき担う役目は？", hints: ["買い出し", "料理・盛り付け", "場をなごませる", "段取り・見守り"] },
    { slot: "food", theme: "最後の1食", text: "あと一度しか食事ができないとしたら、何を食べたい？", hints: ["白いご飯", "味噌汁", "カレーライス", "プリン・和菓子"] },
    { slot: "chore", theme: "家事の断捨離", text: "家事で1つだけなくせるなら何？", hints: ["掃除", "洗濯", "献立", "買い物"] },
    { slot: "trouble", theme: "困りごと", text: "今いちばん負担になっていることは？", hints: ["通院・移動", "ゴミ分別・処分", "家や庭の手入れ", "薬の管理・飲み忘れ"] },
    { slot: "care_who", theme: "話しやすさ", text: "もしもの話や大事なことを、誰になら話しやすい？", hints: ["配偶者", "家族", "友人", "かかりつけ医"] },
    { slot: "care", theme: "もしものとき", text: "もしも身体の自由が効かなくなったら、何をいちばん大事にしたい？", hints: ["食べられるうちは味わう", "治療の選択肢がある限りがんばる", "苦痛を減らして穏やかに", "家族と相談して決める"] }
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
    h2 { margin: 0; font-size: 20px; line-height: 1.35; }
    .q-title { height: 78px; overflow: hidden; display: flex; align-items: flex-start; }
    p { margin: 0; overflow-wrap: anywhere; }
    .lead-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 16px; padding: 13px; display: grid; gap: 8px; font-size: 14.5px; }
    .lead-step { display: flex; gap: 8px; align-items: baseline; }
    .lead-num { font-weight: 800; color: var(--accent); flex-shrink: 0; min-width: 3.5em; }
    .rule-note { font-size: 12.5px; color: var(--muted); padding-top: 8px; border-top: 1px dashed var(--line); line-height: 1.55; }
    .field-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 14px; padding: 10px 12px; display: grid; gap: 6px; }
    .field-label { font-size: 12.5px; font-weight: 700; color: var(--ink); }
    .text-input { width: 100%; min-height: 44px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); padding: 8px 11px; font-size: 16px; -webkit-user-select: text; user-select: text; }
    .progress-wrap { display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
    .progress-bar { height: 7px; background: var(--line); border-radius: 999px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--accent); transition: width 0.2s ease; }
    .thumb-zone { display: flex; flex-direction: column; gap: 8px; }
    .memo-input {
      width: 100%; height: 152px; min-height: 152px; max-height: 152px; flex: none;
      border-radius: 16px; border: 1.5px solid var(--line); background: var(--card); color: var(--ink);
      padding: 12px 13px; font-size: 17.5px; line-height: 1.5; resize: none;
      -webkit-user-select: text; user-select: text;
    }
    .surprise-toggle { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 44px; padding: 8px 13px; border-radius: 14px; border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); font-size: 14px; font-weight: 700; cursor: pointer; }
    .surprise-toggle.is-on { background: #fff2e8; border-color: var(--accent); color: var(--accent); }
    .hint-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 14px; padding: 9px 11px; }
    .hint-label { display: block; font-size: 12.5px; font-weight: 700; color: var(--pine); margin-bottom: 6px; }
    .hint-grid { display: grid; grid-template-columns: 1fr; gap: 6px; }
    .hint-chip { width: 100%; justify-content: flex-start; min-height: 40px; padding: 7px 12px; border-radius: 12px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font-size: 14px; font-weight: 600; cursor: pointer; }
    .review-list { display: grid; gap: 7px; max-height: 62dvh; overflow-y: auto; padding-right: 2px; }
    .review-item { width: 100%; text-align: left; display: flex; flex-direction: column; align-items: stretch; gap: 3px; min-height: 54px; padding: 10px 12px; border-radius: 14px; background: var(--card); border: 1.5px solid var(--line); color: var(--ink); cursor: pointer; }
    .review-item__top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11.5px; font-weight: 800; color: var(--muted); }
    .review-badge { font-size: 11px; color: var(--accent); background: #fff2e8; border: 1px solid var(--accent); border-radius: 999px; padding: 1px 7px; }
    .review-item__ans { font-size: 15px; font-weight: 700; color: var(--ink); overflow-wrap: anywhere; }
    .review-item__ans.is-empty { color: var(--muted); font-weight: 500; }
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
    .trump-card { width: 100%; flex: 1; background: var(--card); border: 2px solid var(--gold); border-radius: 16px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }
    .trump-corner { display: flex; justify-content: space-between; font-weight: 800; font-size: 13.5px; }
    .suit-red { color: var(--accent); } .suit-ink { color: var(--ink); }
    .trump-center { text-align: center; padding-bottom: 8px; border-bottom: 1.5px dashed var(--line); }
    .trump-suit { font-size: 26px; line-height: 1.1; }
    .trump-name { font-size: 23px; font-weight: 900; margin: 2px 0; text-align: center; }
    .trump-quote { font-size: 13.5px; color: var(--muted); text-align: center; }
    .trump-rows { display: grid; gap: 7px; }
    .trump-row { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 8px 11px; }
    .trump-label { display: block; font-size: 11.5px; font-weight: 800; color: var(--accent); }
    .trump-val { font-size: 15px; font-weight: 600; overflow-wrap: anywhere; }
    .trump-footer { text-align: center; display: grid; gap: 2px; padding-top: 4px; border-top: 1px dashed var(--line); }
    .trump-footer-title { font-size: 13px; font-weight: 800; color: var(--ink); }
    .trump-footer-sub { font-size: 11.5px; font-weight: 700; color: var(--muted); }
    .trump-bottom-corner { display: flex; justify-content: flex-end; font-weight: 800; font-size: 13px; }
    .gap-box { background: var(--card); border: 1.5px solid var(--line); border-radius: 14px; padding: 9px 11px; display: grid; gap: 5px; }
    .gap-label { font-size: 12.5px; font-weight: 700; color: var(--accent); }
    .gap-input { width: 100%; min-height: 42px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); padding: 8px 10px; font-size: 15px; -webkit-user-select: text; user-select: text; }
    .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .tab-btn { background: var(--card); color: var(--ink); border-color: var(--line); min-height: 42px; }
    .tab-btn.is-active { background: var(--bg); color: #fffdf8; border-color: var(--gold); }
    .disclaimer { font-size: 11px; color: var(--muted); text-align: center; }
    .toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%) translateY(16px); background: var(--ink); color: #fff; padding: 10px 16px; border-radius: 999px; font-size: 12.5px; max-width: calc(100vw - 24px); text-align: center; opacity: 0; pointer-events: none; transition: opacity 0.2s, transform 0.2s; z-index: 99; }
    .toast.is-show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.72); display: none; align-items: center; justify-content: center; padding: 18px; z-index: 120; }
    .modal-backdrop.is-open { display: flex; }
    .modal-box { background: var(--surface); border: 2px solid var(--gold); border-radius: 18px; padding: 16px; max-width: 400px; width: 100%; text-align: center; }
    .modal-box img { width: 100%; border-radius: 12px; display: block; margin-bottom: 10px; }
  `;
  document.head.appendChild(styleEl);

  const root = document.getElementById("app") || document.body;
  root.innerHTML = `
    <main class="app">
      <section id="screen-intro" class="screen is-active">
        <div class="panel">
          <div class="panel-body">
            <div class="center-head"><p class="eyebrow">🎍 お正月の食卓・対話ゲーム</p><h1>親のココロ子シラズ</h1></div>
            <div class="field-box">
              <label for="parent-label-input" class="field-label">親の呼び方（おかん・おとん等／混合防止）</label>
              <input id="parent-label-input" class="text-input" type="text" maxlength="12" placeholder="例：お母さん・お父さん・おかん・おとん" />
            </div>
            <div class="lead-box">
              <div class="lead-step"><span class="lead-num">司会</span><span>スマホを持って進行してね</span></div>
              <div class="lead-step"><span class="lead-num">回答者</span><span>お題に対してみんなで予想してね</span></div>
              <div class="lead-step"><span class="lead-num">親</span><span>予想が出たら答えを発表してね</span></div>
              <p class="rule-note">※答えにくければパスしてもOK！<br>メモは短く・単品がおすすめ（文字崩れ防止）🎍</p>
            </div>
          </div>
          <div class="btn-row">
            <button id="btn-resume" class="btn-secondary" type="button" style="display:none;">前回の続きから再開</button>
            <button id="btn-start" class="btn-primary" type="button">はじめる</button>
            <a class="btn btn-ghost" href="${NOTE_URL}" target="_blank" rel="noopener noreferrer">遊び方・解説はnoteへ</a>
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
              <textarea id="q-input" class="memo-input" placeholder="短いワードでメモ（空欄でもOK）"></textarea>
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
      <section id="screen-review" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div class="result-meta"><span class="eyebrow">🎍 13問の振り返り</span><span id="review-count" class="meta-badge">メモ済 0/13</span></div>
            <p style="font-size:13.5px;color:var(--muted);">タップするとその質問に戻ってメモを直せます。</p>
            <div id="review-list" class="review-list"></div>
          </div>
          <div class="btn-row">
            <button id="btn-to-result" class="btn-primary" type="button">カード（♥♠♦♣）を選ぶ</button>
            <button id="btn-back-q13" class="btn-ghost" type="button">Q13に戻る</button>
            <p class="disclaimer">※医療・介護・法的な判断を確定するものではありません。</p>
          </div>
        </div>
      </section>
      <section id="screen-result" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div class="result-meta"><span class="eyebrow">🎍 結果発表ー！司会がカードを選択</span><span id="memo-count" class="meta-badge">メモ済 0/13</span></div>
            <div id="title-picker" class="title-picker"></div>
            <div id="result-card"></div>
          </div>
          <div class="btn-row">
            <button id="btn-to-outro" class="btn-primary" type="button">結びの言葉へ進む</button>
            <div class="btn-row-2"><button id="btn-back-review" class="btn-ghost" type="button">回答を振り返る</button><button id="btn-restart" class="btn-ghost" type="button">最初からやり直す</button></div>
            <p class="disclaimer">※医療・介護・法的な判断を確定するものではありません。</p>
          </div>
        </div>
      </section>
      <section id="screen-outro" class="screen">
        <div class="panel">
          <div class="panel-body">
            <div class="center-head"><p class="eyebrow">🎍 結びの言葉</p><h2 id="outro-title">カードに合わせた結び</h2></div>
            <div class="lead-box"><p id="outro-closing" style="font-weight:700;"></p><p style="color:var(--muted);font-size:14px;">親のココロ子シラズで遊んだことをシェアしよう！noteを参考に、みんなでどんどん親孝行しよう！</p></div>
          </div>
          <div class="btn-row">
            <button id="btn-to-share" class="btn-primary" type="button">カードを見る・シェアする</button>
            <a class="btn btn-secondary" href="${NOTE_URL}" target="_blank" rel="noopener noreferrer">noteで親孝行のヒントを見る</a>
            <button id="btn-back-result" class="btn-ghost" type="button">カードを選び直す</button>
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
            <p class="disclaimer">※SNS公開用では「困っていること」「無くしたい家事」「もしものとき」を非表示にします。</p>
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

  const state = {
    parentLabel: "",
    memos: Array(QUESTIONS.length).fill(""),
    surprises: Array(QUESTIONS.length).fill(false),
    index: 0,
    selectedType: "food",
    shareMode: "line",
    snsGap: "",
    returnToReview: false
  };

  const screens = {
    intro: document.getElementById("screen-intro"),
    quiz: document.getElementById("screen-quiz"),
    review: document.getElementById("screen-review"),
    result: document.getElementById("screen-result"),
    outro: document.getElementById("screen-outro"),
    share: document.getElementById("screen-share")
  };

  function safeStorageGet() { try { return window.localStorage.getItem(STORAGE_KEY); } catch (_) { return null; } }
  function safeStorageSet(v) { try { window.localStorage.setItem(STORAGE_KEY, v); } catch (_) {} }
  function saveState() {
    safeStorageSet(JSON.stringify({
      parentLabel: state.parentLabel,
      memos: state.memos,
      surprises: state.surprises,
      index: state.index,
      selectedType: state.selectedType,
      snsGap: state.snsGap
    }));
  }
  function loadState() {
    try {
      const raw = safeStorageGet(); if (!raw) return;
      const p = JSON.parse(raw); if (!p || !Array.isArray(p.memos) || p.memos.length !== QUESTIONS.length) return;
      state.parentLabel = String(p.parentLabel || "");
      state.memos = p.memos.map((v) => String(v || ""));
      state.surprises = Array.isArray(p.surprises) && p.surprises.length === QUESTIONS.length ? p.surprises.map(Boolean) : Array(QUESTIONS.length).fill(false);
      state.index = Math.min(Math.max(Number(p.index) || 0, 0), QUESTIONS.length - 1);
      state.selectedType = TYPES[p.selectedType] ? p.selectedType : "food";
      state.snsGap = String(p.snsGap || "");
    } catch (_) {}
  }
  function hasSavedProgress() { return state.memos.some((m) => m.trim().length > 0) || state.surprises.some(Boolean); }
  function refreshResumeButton() { const el = document.getElementById("btn-resume"); if (el) el.style.display = hasSavedProgress() ? "inline-flex" : "none"; }
  function showScreen(name) {
    Object.values(screens).forEach((el) => el && el.classList.remove("is-active"));
    if (screens[name]) screens[name].classList.add("is-active");
    if (name === "intro") {
      document.getElementById("parent-label-input").value = state.parentLabel;
      refreshResumeButton();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function showToast(msg) {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-show");
    clearTimeout(showToast._t); showToast._t = setTimeout(() => t.classList.remove("is-show"), 2600);
  }
  function pickMemo(slots, fallback, limit = 2) {
    const s = new Set(Array.isArray(slots) ? slots : [slots]);
    const seen = new Set();
    const arr = [];
    QUESTIONS.forEach((q, i) => {
      if (!s.has(q.slot)) return;
      const val = state.memos[i].trim();
      if (!val || seen.has(val)) return;
      seen.add(val);
      arr.push(val);
    });
    return arr.length ? arr.slice(0, limit).join(" / ") : fallback;
  }
  function getParentLabel() { return (state.parentLabel || "").trim(); }
  function getCardData() {
    const t = TYPES[state.selectedType] || TYPES.food;
    const q6Place = state.memos[5] ? state.memos[5].trim() : "";
    return {
      ...t,
      food: pickMemo(["food"], t.defaultFood),
      wish: pickMemo(["wish"], t.defaultWish),
      place: q6Place || t.defaultPlace,
      trouble: pickMemo(["trouble"], t.defaultTrouble),
      chore: pickMemo(["chore"], t.defaultChore),
      care: pickMemo(["care"], t.defaultCare, 1)
    };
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
      b.addEventListener("click", () => {
        if (q.slot === "care" || q.slot === "care_who") input.value = label;
        else { const cur = input.value.trim(); input.value = cur ? `${cur}、${label}` : label; }
        state.memos[state.index] = input.value; saveState();
      });
      chips.appendChild(b);
    });
    document.getElementById("btn-prev").disabled = state.index === 0;
    document.getElementById("btn-next").textContent = state.returnToReview ? "振り返りに戻る" : (state.index === QUESTIONS.length - 1 ? "回答を振り返る" : "次へ");
  }
  function renderReview() {
    const filled = state.memos.filter((m) => m.trim().length > 0).length;
    document.getElementById("review-count").textContent = `メモ済 ${filled}/${QUESTIONS.length}`;
    const list = document.getElementById("review-list"); list.innerHTML = "";
    QUESTIONS.forEach((q, i) => {
      const ans = state.memos[i].trim();
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "review-item";
      const badge = state.surprises[i] ? `<span class="review-badge">⚡ 意外</span>` : "";
      btn.innerHTML = `<div class="review-item__top"><span>Q${i + 1} ／ ${q.theme}</span>${badge}</div><div class="review-item__ans ${ans ? "" : "is-empty"}">${ans || "未入力（タップして追記）"}</div>`;
      btn.addEventListener("click", () => { state.index = i; state.returnToReview = true; saveState(); renderQuestion(); showScreen("quiz"); });
      list.appendChild(btn);
    });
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
    const label = getParentLabel();
    const topLeft = label ? `${data.suit} ${label}` : data.rank;
    const bottomRight = label ? `${label} ${data.suit}` : data.rank;
    const rows = inc
      ? `
        <div class="trump-row"><span class="trump-label">食べたいもの</span><span class="trump-val">${data.food}</span></div>
        <div class="trump-row"><span class="trump-label">やりたいこと</span><span class="trump-val">${data.wish}</span></div>
        <div class="trump-row"><span class="trump-label">いきたいところ</span><span class="trump-val">${data.place}</span></div>
        <div class="trump-row"><span class="trump-label">困っていること</span><span class="trump-val">${data.trouble}</span></div>
        <div class="trump-row"><span class="trump-label">無くしたい家事</span><span class="trump-val">${data.chore}</span></div>
        <div class="trump-row"><span class="trump-label">もしものとき</span><span class="trump-val">${data.care}</span></div>
      `
      : `
        <div class="trump-row"><span class="trump-label">たべたい</span><span class="trump-val">${data.food}</span></div>
        <div class="trump-row"><span class="trump-label">やりたい</span><span class="trump-val">${data.wish}</span></div>
        <div class="trump-row"><span class="trump-label">いきたい</span><span class="trump-val">${data.place}</span></div>
      `;
    return `
      <div class="trump-card">
        <div class="trump-corner ${data.colorClass}"><span>${topLeft}</span><span>${tag}</span></div>
        <div class="trump-center">
          <div class="trump-suit ${data.colorClass}">${data.suit}</div>
          <h3 class="trump-name">${data.name}</h3>
          <p class="trump-quote">${data.quote}</p>
        </div>
        <div class="trump-rows">${rows}</div>
        <div class="trump-footer">
          <div class="trump-footer-title">親のココロ子シラズ</div>
          <div class="trump-footer-sub">2027 正月</div>
        </div>
        <div class="trump-bottom-corner ${data.colorClass}"><span>${bottomRight}</span></div>
      </div>
    `;
  }
  function buildSnsBody(data) {
    const label = getParentLabel();
    const who = label ? `（${label}）` : "";
    const lines = [
      "【親のココロ子シラズ】",
      `${data.suit} ${data.name}${who}`,
      "",
      `・たべたい：${data.food}`,
      `・やりたい：${data.wish}`,
      `・いきたい：${data.place}`
    ];
    const gap = state.snsGap.trim();
    if (gap) lines.push(`・ギャップ：${gap}`);
    lines.push(
      "",
      "叶えたらリポストで報告してね！",
      "みんなでどんどん親孝行しよう！",
      "#親のココロ子シラズ"
    );
    return lines.join("\n");
  }
  function buildShareText(data, mode) {
    const label = getParentLabel();
    const who = label ? `（${label}）` : "";
    if (mode === "line") {
      return [
        "【親のココロ子シラズ】",
        `${data.suit} ${data.name}${who}（2027 正月）`,
        "",
        `・食べたいもの\n  ${data.food}`,
        "",
        `・やりたいこと\n  ${data.wish}`,
        "",
        `・いきたいところ\n  ${data.place}`,
        "",
        `・困っていること\n  ${data.trouble}`,
        "",
        `・無くしたい家事\n  ${data.chore}`,
        "",
        `・もしものとき\n  ${data.care}`
      ].join("\n");
    }
    return `${buildSnsBody(data)}\n${SHARE_URL}`;
  }
  function renderResult() {
    document.getElementById("memo-count").textContent = `メモ済 ${state.memos.filter((m) => m.trim().length > 0).length}/${QUESTIONS.length}`;
    renderTitlePicker();
    document.getElementById("result-card").innerHTML = buildTrumpHTML(getCardData(), true, "家族メモ");
  }
  function renderOutro() {
    const t = TYPES[state.selectedType] || TYPES.food;
    const label = getParentLabel();
    document.getElementById("outro-title").textContent = `${t.suit} ${t.name}${label ? `（${label}）` : ""} の結び`;
    document.getElementById("outro-closing").textContent = t.closing;
  }
  function renderShare() {
    const data = getCardData(); const isSns = state.shareMode === "sns";
    document.getElementById("tab-line").classList.toggle("is-active", !isSns); document.getElementById("tab-sns").classList.toggle("is-active", isSns);
    document.getElementById("sns-gap-box").style.display = isSns ? "grid" : "none"; document.getElementById("sns-gap-input").value = state.snsGap;
    document.getElementById("share-actions-line").style.display = isSns ? "none" : "grid"; document.getElementById("share-actions-sns").style.display = isSns ? "grid" : "none";
    document.getElementById("share-card-preview").innerHTML = buildTrumpHTML(data, !isSns, isSns ? "公開カード" : "家族メモ");
  }
  async function copyText(text, suffix = "") {
    try { await navigator.clipboard.writeText(text); showToast(`コピーしました${suffix}`); }
    catch (_) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
      showToast(`コピーしました${suffix}`);
    }
  }
  async function openLineShare() { const text = buildShareText(getCardData(), "line"); await copyText(text, "。画像は保存済みならLINEで選択してね"); window.open(`https://line.me/R/msg/text/?${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); }
  async function openXShare() { const text = buildSnsBody(getCardData()); await copyText(`${text}\n${SHARE_URL}`, "。画像は保存済みならXで添付してね"); window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(SHARE_URL)}`, "_blank", "noopener,noreferrer"); }
  async function openThreadsShare() { const text = `${buildSnsBody(getCardData())}\n${SHARE_URL}`; await copyText(text, "。開かない場合はSafariで開き直してね"); window.open(`https://www.threads.net/intent/post?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); }
  function drawWrapped(ctx, text, x, y, maxW, lh) {
    let line = "", curY = y;
    for (const ch of [...text]) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, curY); line = ch; curY += lh; }
      else line = test;
    }
    if (line) ctx.fillText(line, x, curY);
    return curY + lh;
  }
  async function savePngCard() {
    const data = getCardData(); const isLine = state.shareMode === "line";
    const label = getParentLabel();
    const topLeft = label ? `${data.suit} ${label}` : data.rank;
    const bottomRight = label ? `${label} ${data.suit}` : data.rank;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = isLine ? 1740 : 1240;
    const ctx = canvas.getContext("2d");
    const suitColor = data.colorClass === "suit-red" ? "#a92d24" : "#241d18";

    ctx.fillStyle = "#9e2a22"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fbf7ee"; ctx.fillRect(48, 48, 984, canvas.height - 96);
    ctx.strokeStyle = "#c89d3c"; ctx.lineWidth = 10; ctx.strokeRect(48, 48, 984, canvas.height - 96);

    ctx.textAlign = "left";
    ctx.fillStyle = suitColor; ctx.font = "800 38px sans-serif"; ctx.fillText(topLeft, 96, 132);
    ctx.textAlign = "right";
    ctx.fillStyle = "#685b4f"; ctx.font = "700 28px sans-serif"; ctx.fillText(isLine ? "🎍 家族メモ" : "🎍 公開カード", 984, 130);

    ctx.textAlign = "center";
    ctx.fillStyle = suitColor; ctx.font = "700 76px sans-serif"; ctx.fillText(data.suit, 540, 225);
    ctx.fillStyle = "#241d18"; ctx.font = "900 62px sans-serif"; ctx.fillText(data.name, 540, 310);

    const boxTop = 365;
    const boxH = isLine ? 1080 : 580;
    ctx.fillStyle = "#f4ecda"; ctx.fillRect(96, boxTop, 888, boxH);
    ctx.strokeStyle = "#c89d3c"; ctx.lineWidth = 3; ctx.strokeRect(96, boxTop, 888, boxH);

    ctx.textAlign = "left";
    let y = boxTop + 56;
    const items = isLine
      ? [
          ["食べたいもの", data.food],
          ["やりたいこと", data.wish],
          ["いきたいところ", data.place],
          ["困っていること", data.trouble],
          ["無くしたい家事", data.chore],
          ["もしものとき", data.care]
        ]
      : [
          ["たべたい", data.food],
          ["やりたい", data.wish],
          ["いきたい", data.place]
        ];

    items.forEach(([k, v]) => {
      ctx.fillStyle = "#a92d24"; ctx.font = "700 28px sans-serif"; ctx.fillText(k, 136, y);
      ctx.fillStyle = "#241d18"; ctx.font = "600 32px sans-serif"; y = drawWrapped(ctx, v, 136, y + 44, 808, 42) + 18;
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#241d18"; ctx.font = "800 32px sans-serif"; ctx.fillText("親のココロ子シラズ", 540, canvas.height - 155);
    ctx.fillStyle = "#685b4f"; ctx.font = "700 26px sans-serif"; ctx.fillText("2027 正月", 540, canvas.height - 116);

    ctx.textAlign = "right";
    ctx.fillStyle = suitColor; ctx.font = "800 32px sans-serif"; ctx.fillText(bottomRight, 984, canvas.height - 76);

    const blob = await new Promise((r) => canvas.toBlob(r, "image/png")); if (!blob) return;
    const filename = isLine ? "oya-kokoro-shirazu-family.png" : "oya-kokoro-shirazu-card.png";
    const file = new File([blob], filename, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "親のココロ子シラズ" }); showToast("共有シートを開きました"); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    document.getElementById("png-modal-img").src = URL.createObjectURL(blob);
    document.getElementById("png-modal").classList.add("is-open");
  }

  loadState();

  try {
    document.getElementById("parent-label-input").addEventListener("input", (e) => { state.parentLabel = e.target.value; saveState(); });
    document.getElementById("q-input").addEventListener("input", (e) => { state.memos[state.index] = e.target.value; saveState(); });
    document.getElementById("btn-surprise").addEventListener("click", () => { state.surprises[state.index] = !state.surprises[state.index]; saveState(); renderQuestion(); });
    document.getElementById("sns-gap-input").addEventListener("input", (e) => { state.snsGap = e.target.value; saveState(); });
    document.getElementById("btn-resume").addEventListener("click", () => { state.returnToReview = false; renderQuestion(); showScreen("quiz"); });
    document.getElementById("btn-start").addEventListener("click", () => {
      state.memos = Array(QUESTIONS.length).fill("");
      state.surprises = Array(QUESTIONS.length).fill(false);
      state.index = 0; state.snsGap = ""; state.returnToReview = false;
      saveState(); renderQuestion(); showScreen("quiz");
    });
    document.getElementById("btn-prev").addEventListener("click", () => { if (state.index > 0) { state.index -= 1; saveState(); renderQuestion(); } });
    document.getElementById("btn-next").addEventListener("click", () => {
      if (state.returnToReview) { state.returnToReview = false; renderReview(); showScreen("review"); return; }
      if (state.index < QUESTIONS.length - 1) { state.index += 1; saveState(); renderQuestion(); }
      else { saveState(); renderReview(); showScreen("review"); }
    });
    document.getElementById("btn-to-result").addEventListener("click", () => { renderResult(); showScreen("result"); });
    document.getElementById("btn-back-q13").addEventListener("click", () => { state.index = QUESTIONS.length - 1; state.returnToReview = false; saveState(); renderQuestion(); showScreen("quiz"); });
    document.getElementById("btn-back-review").addEventListener("click", () => { renderReview(); showScreen("review"); });
    document.getElementById("btn-restart").addEventListener("click", () => { state.returnToReview = false; showScreen("intro"); });
    document.getElementById("btn-to-outro").addEventListener("click", () => { renderOutro(); showScreen("outro"); });
    document.getElementById("btn-back-result").addEventListener("click", () => { renderResult(); showScreen("result"); });
    document.getElementById("btn-to-share").addEventListener("click", () => { state.shareMode = "line"; renderShare(); showScreen("share"); });
    document.getElementById("btn-back-outro").addEventListener("click", () => { renderOutro(); showScreen("outro"); });
    document.getElementById("btn-finish-intro").addEventListener("click", () => { state.returnToReview = false; showScreen("intro"); });
    document.getElementById("tab-line").addEventListener("click", () => { state.shareMode = "line"; renderShare(); });
    document.getElementById("tab-sns").addEventListener("click", () => { state.shareMode = "sns"; renderShare(); });
    document.getElementById("btn-share-line").addEventListener("click", openLineShare);
    document.getElementById("btn-share-x").addEventListener("click", openXShare);
    document.getElementById("btn-share-threads").addEventListener("click", openThreadsShare);
    document.getElementById("btn-copy-text").addEventListener("click", () => copyText(buildShareText(getCardData(), state.shareMode)));
    document.getElementById("btn-download-png").addEventListener("click", savePngCard);
    document.getElementById("btn-close-modal").addEventListener("click", () => document.getElementById("png-modal").classList.remove("is-open"));
  } finally {
    document.getElementById("parent-label-input").value = state.parentLabel;
    refreshResumeButton();
    showScreen("intro");
  }
})();
