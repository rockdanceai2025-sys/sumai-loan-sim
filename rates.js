/* =====================================================================
 * 住宅ローンシミュレーター 金利データ（毎月更新ファイル）
 * ---------------------------------------------------------------------
 * 更新方法（どちらか）:
 *   A) アプリの「金利データ管理」画面で編集 →「rates.js をダウンロード」
 *      → このファイルを置き換えてコミット
 *   B) このファイルを直接編集し、months に新しい月（"YYYY-MM"）を追加
 *      ※ 過去の月は消さずに残すと、アプリで金利推移を表示できます
 *
 * 各項目:
 *   category : "公庫" | "銀行" | "団体"
 *   type     : "変動" | "固定期間選択" | "全期間固定"
 *   fixedYears: 固定期間（年）。変動=0、全期間固定=返済期間
 *   rate     : 年利（%）
 *   rateKind : "最低" | "最頻" | "引下げ後" | "平均" | "優遇後" など
 *   source / sourceUrl : エビデンス（出典）
 * ===================================================================== */
window.RATE_DATA = {
  updated: "2026-11-19",
  months: {
    "2026-11": {
      note: "2026年11月適用金利。民間比較サイト・各金融機関公表値を基に作成。実際の適用金利は各金融機関で必ず確認してください。",
      items: [
        // ---- 公庫系（住宅金融支援機構） -------------------------------
        { id: "flat35", category: "公庫", provider: "住宅金融支援機構（フラット35）", product: "フラット35（21〜35年・融資率9割以下）", type: "全期間固定", fixedYears: 35, rate: 3.81, rateKind: "最頻・最低", source: "注文住宅の用語辞典（2026/11/02）", sourceUrl: "https://house.ks-product.com/2026/11/02/news-20261102-flat35-nov-2026-rate/", note: "10月3.83%から0.02pt低下。前年同月1.90%" },
        { id: "flat35-over90", category: "公庫", provider: "住宅金融支援機構（フラット35）", product: "フラット35（融資率9割超）", type: "全期間固定", fixedYears: 35, rate: 3.92, rateKind: "最頻", source: "FP相談室ブログ（2026年11月）", sourceUrl: "https://fp-st.com/blog/flat35-kinri202611/", note: "" },
        { id: "flat20", category: "公庫", provider: "住宅金融支援機構（フラット20）", product: "フラット20（15〜20年）", type: "全期間固定", fixedYears: 20, rate: 3.49, rateKind: "最頻", source: "ダイヤモンド不動産研究所（2026年11月版）", sourceUrl: "https://diamond-fudosan.jp/articles/-/121850", note: "" },
        { id: "flat50", category: "公庫", provider: "住宅金融支援機構（フラット50）", product: "フラット50（36〜50年・長期優良住宅等）", type: "全期間固定", fixedYears: 50, rate: 4.11, rateKind: "最頻", source: "LIMO / Yahoo!ニュース（2026年11月）", sourceUrl: "https://news.yahoo.co.jp/articles/45a7ad907f7a97b2aee5f6be395297f81cf4fdd6", note: "融資率9割超は4.22%" },
        { id: "zaikei", category: "公庫", provider: "財形住宅融資（機構・財形住宅金融）", product: "財形住宅融資（5年固定・5年毎見直し）", type: "固定期間選択", fixedYears: 5, rate: 2.83, rateKind: "基準", source: "財形住宅金融 金利一覧", sourceUrl: "https://www.zaijukin.co.jp/rate/", note: "中小企業勤務・18歳以下の子がいる場合は特例で2.53%。金利は年4回改定" },

        // ---- 銀行 ------------------------------------------------------
        { id: "mufg-var", category: "銀行", provider: "三菱UFJ銀行", product: "変動金利", type: "変動", fixedYears: 0, rate: 1.195, rateKind: "最低", source: "価格.com 住宅ローン金利比較（2026/11/01）", sourceUrl: "https://kakaku.com/housing-loan/rate/", note: "11月据え置き" },
        { id: "mizuho-var", category: "銀行", provider: "みずほ銀行", product: "変動金利", type: "変動", fixedYears: 0, rate: 1.275, rateKind: "引下げ後（下限）", source: "イー・ローン 金利推移", sourceUrl: "https://www.eloan.co.jp/home/trendRate.php", note: "掲載時点が古い可能性あり・要確認" },
        { id: "smbc-var", category: "銀行", provider: "三井住友銀行", product: "変動金利", type: "変動", fixedYears: 0, rate: 1.525, rateKind: "引下げ後（下限）", source: "イー・ローン 金利推移", sourceUrl: "https://www.eloan.co.jp/home/trendRate.php", note: "掲載時点が古い可能性あり・要確認" },
        { id: "avg-mega", category: "銀行", provider: "メガバンク平均", product: "変動金利（平均）", type: "変動", fixedYears: 0, rate: 1.332, rateKind: "平均", source: "モゲチェック（2026年11月）", sourceUrl: "https://mogecheck.jp/articles/show/51rzNy7XEJ5o4mQ6ZkVv", note: "" },
        { id: "avg-local", category: "銀行", provider: "地方銀行平均", product: "変動金利（平均）", type: "変動", fixedYears: 0, rate: 1.495, rateKind: "平均", source: "モゲチェック（2026年11月）", sourceUrl: "https://mogecheck.jp/articles/show/51rzNy7XEJ5o4mQ6ZkVv", note: "" },
        { id: "avg-net", category: "銀行", provider: "ネット銀行平均", product: "変動金利（平均）", type: "変動", fixedYears: 0, rate: 1.729, rateKind: "平均", source: "モゲチェック（2026年11月）", sourceUrl: "https://mogecheck.jp/articles/show/51rzNy7XEJ5o4mQ6ZkVv", note: "11月に上昇（SBI新生銀行が+0.25%）" },
        { id: "mufg-10", category: "銀行", provider: "三菱UFJ銀行", product: "10年固定", type: "固定期間選択", fixedYears: 10, rate: 3.89, rateKind: "引下げ後", source: "スゴい住宅ローン探し（2026年11月更新）", sourceUrl: "https://finance.recruit.co.jp/article/rate-ranking/", note: "前月比+0.14%" },
        { id: "smbc-10", category: "銀行", provider: "三井住友銀行", product: "10年固定", type: "固定期間選択", fixedYears: 10, rate: 3.70, rateKind: "引下げ後", source: "SUUMO 住宅ローン金利ランキング", sourceUrl: "https://suumo.jp/article/oyakudachi/oyaku/sumai_nyumon/money/loan_rank/", note: "店頭金利6.30%" },
        { id: "mizuho-10", category: "銀行", provider: "みずほ銀行", product: "10年固定", type: "固定期間選択", fixedYears: 10, rate: 3.40, rateKind: "引下げ後", source: "スゴい住宅ローン探し（2026年11月更新）", sourceUrl: "https://finance.recruit.co.jp/article/rate-ranking/", note: "前月3.60%" },

        // ---- 各種団体（労働金庫・JA など） -------------------------------
        { id: "tokai-rokin-var", category: "団体", provider: "東海ろうきん", product: "変動金利", type: "変動", fixedYears: 0, rate: 1.74, rateKind: "優遇後", source: "ダイヤモンド不動産研究所", sourceUrl: "https://diamond-fudosan.jp/articles/-/1111090", note: "" },
        { id: "tokai-rokin-10", category: "団体", provider: "東海ろうきん", product: "10年固定", type: "固定期間選択", fixedYears: 10, rate: 2.79, rateKind: "優遇後", source: "ダイヤモンド不動産研究所", sourceUrl: "https://diamond-fudosan.jp/articles/-/1111090", note: "" },
        { id: "shizuoka-rokin-var", category: "団体", provider: "静岡ろうきん", product: "変動金利（会員）", type: "変動", fixedYears: 0, rate: 1.325, rateKind: "優遇後（最大）", source: "静岡ろうきん ローン金利（2026/11/01現在）", sourceUrl: "https://shizuoka.rokin.or.jp/kinri/loan/", note: "基準金利3.275%から割引後1.325〜1.375%" },
        { id: "niigata-rokin-var", category: "団体", provider: "新潟ろうきん", product: "変動金利（団体会員）", type: "変動", fixedYears: 0, rate: 1.80, rateKind: "優遇後（最大）", source: "新潟ろうきん 融資金利のご案内", sourceUrl: "https://www.niigata-rokin.or.jp/rate/yuushi_rate.php", note: "通常3.06%、所属団体により1.80〜2.00%" },
        { id: "ja-yokohama-var", category: "団体", provider: "JA横浜", product: "変動金利", type: "変動", fixedYears: 0, rate: 1.45, rateKind: "優遇後", source: "FinNavi JA住宅ローン", sourceUrl: "https://nics-gp.co.jp/finance/home-loans/ja-bank-home/", note: "JAは地域ごとに金利が異なる" },
        { id: "ja-okayama-var", category: "団体", provider: "JA岡山", product: "変動金利", type: "変動", fixedYears: 0, rate: 1.05, rateKind: "優遇後", source: "FinNavi JA住宅ローン", sourceUrl: "https://nics-gp.co.jp/finance/home-loans/ja-bank-home/", note: "JAは地域ごとに金利が異なる" }
      ]
    }
  },

  /* 住宅ローン控除（年度ごとに見直し）
   * limits: 借入限度額（万円）[一般世帯, 子育て・若者夫婦世帯]  years: 控除期間
   * 出典: 各種解説（令和8年度税制改正）。最終確認は国税庁・国交省の公表資料で。 */
  tax: {
    year: 2026,
    rate: 0.007,
    residentTaxCap: 97500,
    source: "住宅ローン控除2026（令和8年度税制改正）各種解説",
    sourceUrl: "https://www.j-anshin.co.jp/column/shinchiku/housing-loan-tax-2026",
    houseTypes: [
      { id: "new-cert", label: "新築：長期優良・低炭素住宅", limits: [4500, 5000], years: 13 },
      { id: "new-zeh", label: "新築：ZEH水準省エネ住宅", limits: [3500, 4500], years: 13 },
      { id: "new-eco", label: "新築：省エネ基準適合住宅", limits: [3000, 4000], years: 13 },
      { id: "new-other", label: "新築：省エネ基準を満たさない住宅", limits: [0, 0], years: 0 },
      { id: "used-cert", label: "中古：長期優良・低炭素・ZEH水準", limits: [3500, 4500], years: 13 },
      { id: "used-eco", label: "中古：省エネ基準適合住宅", limits: [2000, 3000], years: 10 },
      { id: "used-other", label: "中古：その他の住宅", limits: [2000, 2000], years: 10 }
    ]
  }
};
