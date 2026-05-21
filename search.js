// 1. 単品メニュー（お肉）
const meats = [
  { name: "カルビ", type: "白皿", thaw: "必要なし", flavor: "タレ", veggie: "タマネギ", one: "8枚", two: "16枚", three: "24枚" },
  { name: "上カル", type: "白皿", thaw: "必要なし", flavor: "タレ", veggie: "ピーマン", one: "6枚", two: "12枚", three: "18枚" },
  { name: "中落ち", type: "白皿", thaw: "必要なし", flavor: "タレ", veggie: "タマネギ", one: "80g", two: "160g", three: "240g" },
  { name: "ロース", type: "白皿", thaw: "必要なし", flavor: "タレ", veggie: "タマネギ", one: "8枚", two: "160g", three: "240g" },
  { name: "ハラミ", type: "白皿", thaw: "必要なし", flavor: "タレ", veggie: "必要なし", one: "8枚", two: "160g", three: "240g" },
  { name: "ネギタン", type: "タン", thaw: "必要なし", veggie: "レモン", one: "5枚", two: "10枚", three: "15枚" },
  { name: "タン塩", type: "タン", thaw: "必要なし", veggie: "レモン", one: "6枚", two: "12枚", three: "18枚" },
  { name: "豚カル", type: "白皿", thaw: "常温解凍", flavor: "タレ・しお", veggie: "必要なし", one: "8枚", two: "16枚", three: "24枚" },
  { name: "豚ロース", type: "白皿", thaw: "500W:10秒×2", flavor: "タレ", veggie: "必要なし", one: "2枚", two: "4枚", three: "6枚" },
  { name: "生ラム", type: "白皿", thaw: "必要なし", flavor: "タレ", veggie: "タマネギ・ピーマン・カボチャ", one: "6枚", two: "12枚", three: "18枚" },
  { name: "ホルモン", type: "黒皿", thaw: "必要なし", flavor: "みそ・しお", one: "130g", two: "240g", three: "350g" },
  { name: "牛ホル", type: "黒皿", thaw: "必要なし", flavor: "みそ・しお", one: "130g", two: "240g", three: "350g" },
  { name: "上ホル", type: "黒皿", thaw: "500w:30秒×2", flavor: "みそ・しお", one: "130g", two: "240g", three: "350g" },
  { name: "ミノ", type: "黒皿", thaw: "500W:40秒×2", flavor: "みそ・しお", one: "70g", two: "140g", three: "210g" },
  { name: "ガツ", type: "黒皿", thaw: "500W:30秒×2", flavor: "みそ・しお", one: "70g", two: "140g", three: "210g" },
  { name: "セセリ", type: "黒皿", thaw: "必要なし", flavor: "タレ・しお", one: "100g", two: "200g", three: "300g" },
  { name: "トントロ", type: "黒皿", thaw: "必要なし", flavor: "しお", one: "8枚", two: "160g", three: "240g" },
  { name: "レバー", type: "黒皿", thaw: "200W:30秒×2", flavor: "タレ・しお", one: "80g", two: "160g", three: "240g" },
  { name: "コブクロ", type: "黒皿", thaw: "500W:20秒×2", flavor: "みそ・しお", one: "1つ", two: "2つ", three: "3つ" },
  { name: "ナンコツ", type: "黒皿", thaw: "500W:30秒×2", flavor: "みそ・しお", one: "1つ", two: "2つ", three: "3つ" }
];

// 2. 海鮮メニュー
const seafood = [
  { name: "イカ", type: "海鮮", thaw: "必要なし", veggie: "タマネギ・ピーマン・カボチャ", one: "1杯分" },
  { name: "エビ", type: "海鮮", thaw: "500W:20秒×2", veggie: "ピーマン・カボチャ", one: "3尾" }
];

// 3. セットメニュー
const sets = [
  {
    name: "ファミリーセット",
    type: "大皿",
    flavor: "タレ",
    veggie: "キャベツ・ピーマン×2・カボチャ×2",
    items: ["カルビ 100g", "ハラミ 100g", "ロース 100g", "トントロ 100g"]
  },
  {
    name: "バラエティーセット",
    type: "大皿",
    flavor: "タレ",
    veggie: "タマネギ・ピーマン・カボチャ",
    items: ["カルビ 90g", "生ラム 100g", "豚カル 100g", "セセリ 100g"]
  },
  {
    name: "ホルモンセット",
    type: "大皿",
    flavor: "みそ",
    veggie: "なし",
    items: ["ホルモン(みそ) 90g", "牛ホルモン(みそ) 90g", "ミノ(みそ) 60g", "レバー(タレ) 5枚"]
  },
  {
    name: "海鮮焼き",
    type: "海鮮",
    veggie: "タマネギ・ピーマン・カボチャ",
    items: ["イカ 1杯", "エビ 2尾", "ホタテ 2個"]
  }
];

const meatList = document.getElementById("meat-list");
const search = document.getElementById("search");

function displayItems(keyword = "") {
  meatList.innerHTML = "";

  // 全ての単品メニュー（肉＋海鮮）を統合
  const allSingles = [...meats, ...seafood];

  // フィルタリング
  const filteredSingles = allSingles.filter(item =>
    item.name.includes(keyword) || item.type.includes(keyword)
  );

  const filteredSets = sets.filter(set =>
    set.name.includes(keyword) || set.type.includes(keyword)
  );

  // 単品の表示（お肉・海鮮）
  filteredSingles.forEach(item => {
    meatList.innerHTML += `
      <div class="card">
        <h2>${item.name}</h2>
        <div class="info-grid">
          <div>
            <p><strong>種類</strong>　${item.type}</p>
            <p><strong>解凍</strong>　${item.thaw}</p>
            ${item.flavor ? `<p><strong>味付け</strong>　${item.flavor}</p>` : ""}
            <p><strong>野菜</strong>　${item.veggie || "なし"}</p> 
          </div>
          <div>
            <p><strong>1人前</strong>　${item.one}</p>
            ${item.two ? `<p><strong>2人前</strong>　${item.two}</p>` : ""}
            ${item.three ? `<p><strong>3人前</strong>　${item.three}</p>` : ""}
          </div>
        </div>
      </div>
    `;
  });

  // セットの表示（デザインを変えてわかりやすく）
   filteredSets.forEach(set => {
    meatList.innerHTML += `
      <div class="card">
        <h2>${set.name}</h2>
        <div class="info-grid">
          <div>
            <p><strong>種類</strong>　${set.type}</p>
            ${set.flavor ? `<p><strong>味付け</strong>　${set.flavor}</p>` : ""}
            <p><strong>野菜</strong>　${set.veggie || "なし"}</p> 
          </div>
          <div>
            <p><strong>内容</strong></p>
            ${set.items.map(i => `<p class="set-item">・${i}</p>`).join("")}
          </div>
        </div>
      </div>
    `;
  });
}

// 初期表示
displayItems();

// 検索入力時のイベント
search.addEventListener("input", () => {
  displayItems(search.value);
});