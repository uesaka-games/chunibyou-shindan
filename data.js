// data.js
// ==============================
// 中二病覚醒診断 ― ルヴィナの〈心識の儀〉
// 設定・ルール・結果定義
// ==============================

window.SHINDAN_DATA = {
  title: "中二病覚醒診断 ― ルヴィナの〈心識の儀〉 ―",
  intro: "恐れないで。これは裁きではありません。あなたの“物語の深さ”を知るための対話です。",

  selectionRule: {
    total: 10,
    perCategory: { light: 3, fate: 3, dark: 4 },
    eliteMix: { count: 2 }
  },

  ranks5: [
    { key: "light", name: "光の民", min: 0, max: 3,
      headline: "あなたは今、光の中を生きています。",
      body: "まだ闇に深く触れてはいませんが、それは弱さではありません。必要なとき、あなたはきっと目を向けるでしょう。",
      guidance: "物語は、静かに始まるものですよ。" },
    { key: "traveler", name: "影寄りの旅人", min: 4, max: 7,
      headline: "あなたはもう、影に気づいています。",
      body: "それは恐れるものではなく、可能性の入り口。あなたは境界線に立っています。",
      guidance: "焦らなくていい。影は育つものです。" },
    { key: "oracle", name: "空虚を視る巫女", min: 8, max: 11,
      headline: "その目は、すでに深淵を映しています。",
      body: "世界が一枚ではないことを、あなたは知っている。理解されない感覚も、力の一部です。",
      guidance: "闇を否定しないで。それも、あなた自身。" },
    { key: "chosen", name: "創世の選ばれし者", min: 12, max: 15,
      headline: "あなたは、物語を始める側の存在。",
      body: "覚醒は目前。あなたの選択が、世界に影響を与え始めています。",
      guidance: "さあ、新たな章を刻みましょう。" },
    { key: "abyss", name: "深淵に名を刻む者", min: 16, max: 20,
      headline: "闇が、あなたを選んだのです。",
      body: "あなたは闇を演じているのではない。闇と共に、選択している。",
      guidance: "その想像力は、刃にも翼にもなります。" }
  ],

  abyssRitual: {
    title: "最終儀式 ― 深淵に名を刻む資格はあるか ―",
    note: "ここから先は問いではありません。これは――確認です。",
    questions: [
      {
        id: "r1",
        text: "あなたが“理解されない”と感じる理由は？",
        options: [
          { key: "A", text: "言葉が足りないだけ", point: 0 },
          { key: "B", text: "価値観が少し違う", point: 1 },
          { key: "C", text: "視ている世界の階層が違う", point: 2 }
        ]
      },
      {
        id: "r2",
        text: "もし自分の存在が“物語”だとしたら？",
        options: [
          { key: "A", text: "まだ序章", point: 0 },
          { key: "B", text: "転機の途中", point: 1 },
          { key: "C", text: "すでに神話に入っている", point: 2 }
        ]
      },
      {
        id: "r3",
        text: "最後に問います。あなたは「力」をどう扱いますか？",
        options: [
          { key: "A", text: "使わずに隠す", point: 0 },
          { key: "B", text: "必要な時だけ使う", point: 1 },
          { key: "C", text: "使うことで意味を与える", point: 2 }
        ]
      }
    ],
    threshold: 4
  },

  trueAbyss: {
    name: "真・深淵に名を刻む者",
    headline: "……確かに、名は刻まれました。",
    body: "あなたは闇と共に“責任”を引き受けている存在。ここから先は、創造者の領域です。",
    guidance: "闇とは逃げ場ではなく――責任です。"
  }
};
