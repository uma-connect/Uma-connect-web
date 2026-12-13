// UMA CONNECT
// JOCKEY CHALLENGE
// Ver.1.0

const jockeyChallenge = {

  // 今週の対象騎手
  jockey: {
    id: "tayama-osuke",
    name: "田山 旺佑",
    area: "栗東",
    photo: ""
  },

  // 開催期間
  period: "開催日調整中",

  // 公開ステータス
  status: "準備中",

  // 1レースあたりの仮想購入額
  unit: 100,

  // 企画説明
  description:
    "毎週1人の騎手をピックアップ！全騎乗馬の単勝成績を追いかけよう。",

  // 騎乗予定・結果
  races: [],

  // 過去のチャレンジ成績
  history: []

};

// 成績自動計算
function calculateJockeyChallenge(data) {

  const finished = data.races.filter(
    race => race.status === "確定"
  );

  const rides = finished.length;

  const wins = finished.filter(
    race => race.finish === 1
  ).length;

  const investment = rides * data.unit;

  const payout = finished.reduce(
    (total, race) =>
      total + (race.finish === 1
        ? (Number(race.payout) || 0)
          * data.unit / 100
        : 0),
    0
  );

  const profit = payout - investment;

  const recovery = investment > 0
    ? (payout / investment * 100).toFixed(1)
    : "0.0";

  const winRate = rides > 0
    ? (wins / rides * 100).toFixed(1)
    : "0.0";

  return {
    rides,
    wins,
    investment,
    payout,
    profit,
    recovery,
    winRate
  };

}
