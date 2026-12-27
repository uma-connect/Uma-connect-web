const news = [
      {
    id: "20261227-arima-kinen-croix-du-nord",
    date: "2026-12-27",
    category: "race",
    title: "クロワデュノールが有馬記念制覇！父子制覇を達成",
    summary: "C.デムーロ騎手が騎乗したクロワデュノールが有馬記念を制し、父キタサンブラックとの父子制覇を達成。2着はバステール、3着はダノンデサイル。勝ち時計は2分33秒0だった。",
    source: "JRA",
    url: "https://jra.jp/datafile/seiseki/g1/arima/result/arima2026.html"
  },
  {
    id: "20261227-lemaire-leading-jockey",
    date: "2026-12-27",
    category: "jockey",
    title: "C.ルメール騎手が年間176勝、自身4度目の騎手大賞",
    summary: "C.ルメール騎手が年間176勝、うち重賞15勝を挙げ、2026年度のJRAリーディングジョッキーに輝いた。勝利数・勝率・獲得賞金の3部門でトップとなり、自身4度目の騎手大賞を獲得した。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/122708.html"
  },
  {
    id: "20261227-igarashi-kido-final-ride",
    date: "2026-12-27",
    category: "jockey",
    title: "五十嵐雄祐・城戸義政騎手が最後の騎乗を終える",
    summary: "五十嵐雄祐騎手は阪神5Rのノーブルクライ、城戸義政騎手は阪神11Rのヨリノレジェンドで最後の騎乗を迎えた。ともに2着で騎手生活を締めくくった。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/122703.html"
  },{
    id: "20261224-arima-kinen-draw",
    date: "2026-12-24",
    category: "race",
    title: "有馬記念の枠順確定！クロワデュノールは最内1番",
    summary: "27日に開催される有馬記念の枠順が決定。クロワデュノールは1枠1番、メイショウタバルは4枠8番、レガレイラは6枠11番、バステールは8枠15番に入った。",
    source: "日刊スポーツ（JRA-VAN掲載）",
    url: "https://app.jra-van.jp/PCWeb/Article0003.do?arg1=A001&id=202612240001830&service=web"
  },
  {
    id: "20261224-arima-training-weight",
    date: "2026-12-24",
    category: "horse",
    title: "有馬記念、出走馬の調教後馬体重を発表",
    summary: "JRAが有馬記念出走馬の調教後馬体重を公表。クロワデュノールは522kg（前走比＋12kg）、ダノンデサイルは524kg（同＋8kg）だった。レース当日の馬体重とは異なる。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/122403.html"
  },
  {
    id: "20261224-puro-magic-retirement",
    date: "2026-12-24",
    category: "horse",
    title: "GⅠ馬ピューロマジックが引退、繁殖入りへ",
    summary: "今年のスプリンターズSを制したピューロマジックが12月23日付で競走馬登録を抹消された。今後は北海道安平町のノーザンファームで繁殖生活に入る予定。",
    source: "JRA",
    url: "https://jra.jp/news/202612/122406.html"
  },
  

     {
    id: "20261220-asahi-fs-shehzade",
    date: "2026-12-20",
    category: "race",
    title: "朝日杯FS、シェフザーデが2歳マイル王に！",
    summary: "阪神競馬場で行われた朝日杯FSは、岩田望来騎手が騎乗した2番人気のシェフザーデが優勝。2着ディープリメンバーに2馬身差をつけた。勝ち時計は1分33秒7。",
    source: "スポーツ報知（netkeiba掲載）",
    url: "https://news.netkeiba.com/?no=352775&pid=news_view"
  },
  {
    id: "20261220-takada-jump-1000",
    date: "2026-12-20",
    category: "jockey",
    title: "高田潤騎手、JRA障害通算1,000回騎乗達成",
    summary: "高田潤騎手が中山4Rでトータルクラリティに騎乗し、JRA障害競走で通算1,000回騎乗を達成。史上24人目、現役騎手では9人目となった。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/122004.html"
  },
  {
    id: "20261220-arima-pat-support-hours",
    date: "2026-12-20",
    category: "other",
    title: "有馬記念前日・当日、PATサービスセンターの営業時間を拡大",
    summary: "JRAは有馬記念に合わせてPATサービスセンターの営業時間を延長する。12月26日は8時30分から17時30分、27日は7時から17時まで対応する。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/122001.html"
  },{
    id: "20261216-lord-del-rey",
    date: "2026-12-16",
    category: "horse",
    title: "ロードデルレイがJRA登録抹消、今後の進路は未定",
    summary: "2025年の日経新春杯を制したロードデルレイが12月16日付で登録抹消。JRAでの成績は12戦6勝で、今後の行き先は決まっていない。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/121604.html"
  },
  {
    id: "20261216-sunrise-amour",
    date: "2026-12-16",
    category: "horse",
    title: "サンライズアムール、大井競馬へ移籍予定",
    summary: "2025年のクラスターカップ優勝馬サンライズアムールがJRAの登録を抹消。今後は地方競馬の大井競馬場へ移籍する予定となっている。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/121603.html"
  },
  {
    id: "20261216-hohelied",
    date: "2026-12-16",
    category: "horse",
    title: "ホーエリートが現役を退き、繁殖馬へ",
    summary: "2025年のステイヤーズステークスを制したホーエリートが登録抹消。今後は北海道安平町の追分ファームで繁殖生活を送る予定。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/121606.html"
  }, {
    id: "20261213-hanshin-jf",
    date: "2026-12-13",
    category: "race",
    title: "ジーティーマイカが阪神JFを制覇！",
    summary: "12月13日の阪神ジュベナイルフィリーズは、松山弘平騎手が騎乗した1番人気のジーティーマイカが優勝。勝ちタイムは1分33秒3で、2歳牝馬のGⅠタイトルを獲得した。",
    source: "JRA",
    url: "https://www.jra.go.jp/datafile/seiseki/g1/hjf/result/hjf2026.html"
  },
  {
    id: "20261213-matsuyama-1500",
    date: "2026-12-13",
    category: "jockey",
    title: "松山弘平騎手がJRA通算1,500勝達成！",
    summary: "松山弘平騎手が阪神ジュベナイルフィリーズでジーティーマイカに騎乗して勝利。史上22人目、現役8人目となるJRA通算1,500勝を達成した。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/121307.html"
  },
  {
    id: "20261213-hongkong-international",
    date: "2026-12-13",
    category: "race",
    title: "香港国際競走、カーインライジングらが優勝",
    summary: "香港のシャティン競馬場で国際GⅠ競走が開催された。香港スプリントはカーインライジング、香港マイルはリトルパラダイス、香港カップはマッシヴソヴリンが制した。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/121308.html"
  },
  {
    id: "20261212-take-4700",
    date: "2026-12-12",
    category: "jockey",
    title: "武豊騎手、前人未到のJRA通算4,700勝！",
    summary: "12月12日の阪神2Rでスマートソラーレに騎乗した武豊騎手が勝利。中央競馬史上初となるJRA通算4,700勝を達成した。",
    source: "JRA",
    url: "https://www.jra.go.jp/news/202612/121206.html"
  },
  {
    id: "20261212-foreveryoung-ceremony",
    date: "2026-12-12",
    category: "horse",
    title: "フォーエバーヤング、京都競馬場で引退式へ",
    summary: "JRAは2027年1月4日の16時30分頃から京都競馬場で引退式を開催すると発表。引退後は社台スタリオンステーションで種牡馬となる予定。",
    source: "JRA",
    url: "https://jra.jp/news/202612/121205.html"
  },
  {
    id: "20261212-safira-retirement",
    date: "2026-12-12",
    category: "horse",
    title: "重賞馬サフィラが現役引退、繁殖馬へ",
    summary: "2025年の阪神牝馬ステークスを制したサフィラが12月11日付で競走馬登録を抹消。今後はノーザンファームで繁殖馬となる予定。",
    source: "JRA",
    url: "https://jra.jp/news/202612/121207.html"
  },

  {
    id: 1,
    date: "2026-12-11",
    category: "race",
    title: "阪神ジュベナイルフィリーズの枠順が確定！",
    summary: "12月13日に開催される2歳牝馬のGⅠ、阪神ジュベナイルフィリーズの枠順が発表されました。",
    source: "JRA公式ニュース",
    url: "https://www.jra.go.jp/news/"
  },
  {
    id: 2,
    date: "2026-12-11",
    category: "horse",
    title: "有馬記念の外国馬情報が更新",
    summary: "有馬記念に関する外国馬の出走予定および辞退情報がJRAから発表されました。",
    source: "JRA公式ニュース",
    url: "https://www.jra.go.jp/news/"
  },
  {
    id: 3,
    date: "2026-12-11",
    category: "horse",
    title: "イロゴトシの競走馬登録抹消",
    summary: "イロゴトシの競走馬登録抹消が発表されました。",
    source: "JRA公式ニュース",
    url: "https://www.jra.go.jp/news/"
  }
];
