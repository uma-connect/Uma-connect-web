
const jockeyDirectory = [];

// UMA CONNECT JOCKEY DIRECTORY
// 基礎資料：JRA 2026騎手名鑑
// 写真は掲載許諾確認後に追加

function addJockeys(area, rows) {
  rows.trim().split("\n").forEach(row => {
    const [
      id, name, reading, english,
      debut, birthday, birthplace
    ] = row.trim().split("|");

    jockeyDirectory.push({
      id,
      name,
      reading,
      english,
      area,
      debut: Number(debut),
      birthday,
      birthplace,
      photo: "",
      horses: [],
      introduction: ""
    });
  });
}

// ============================
// 関東・美浦所属
// ============================

addJockeys("美浦", `
igarashi-yusuke|五十嵐 雄祐|いがらし ゆうすけ|YUSUKE IGARASHI|2002|1984年2月16日|福島県
ishikawa-yukito|石川 裕紀人|いしかわ ゆきと|YUKITO ISHIKAWA|2014|1995年9月22日|東京都
ishigami-fukamichi|石神 深道|いしがみ ふかみち|FUKAMICHI ISHIGAMI|2024|2005年10月22日|茨城県
ishida-takuro|石田 拓郎|いしだ たくろう|TAKURO ISHIDA|2023|2005年1月20日|茨城県
ishibashi-shu|石橋 脩|いしばし しゅう|SHU ISHIBASHI|2003|1984年4月3日|東京都
ito-takumi|伊藤 工真|いとう たくみ|TAKUMI ITO|2008|1990年2月26日|福島県
iwabe-junji|岩部 純二|いわべ じゅんじ|JUNJI IWABE|1994|1976年3月25日|北海道
uesato-naota|上里 直汰|うえさと なおた|NAOTA UESATO|2025|2007年3月1日|沖縄県
ueno-sho|上野 翔|うえの しょう|SHO UENO|2004|1985年12月23日|熊本県
uchida-hiroyuki|内田 博幸|うちだ ひろゆき|HIROYUKI UCHIDA|2008|1970年7月26日|福岡県
eda-teruo|江田 照男|えだ てるお|TERUO EDA|1990|1972年2月8日|福島県
eda-yusuke|江田 勇亮|えだ ゆうすけ|YUSUKE EDA|1997|1978年9月4日|北海道
endo-tatsuki|遠藤 汰月|えんどう たつき|TATSUKI ENDO|2025|2006年2月14日|福島県
oehara-kei|大江原 圭|おおえはら けい|KEI OEHARA|2008|1990年2月26日|茨城県
ono-takuya|大野 拓弥|おおの たくや|TAKUYA ONO|2005|1986年9月8日|埼玉県
kaneko-mitsuki|金子 光希|かねこ みつき|MITSUKI KANEKO|2000|1982年3月10日|千葉県
kikuzawa-kazuki|菊沢 一樹|きくざわ かずき|KAZUKI KIKUZAWA|2016|1997年8月27日|茨城県
kitamura-hiroshi|北村 宏司|きたむら ひろし|HIROSHI KITAMURA|1999|1980年7月24日|長野県
kusano-taro|草野 太郎|くさの たろう|TARO KUSANO|2007|1989年1月20日|茨城県
kobayashi-shuto|小林 脩斗|こばやし しゅうと|SHUTO KOBAYASHI|2020|2001年11月8日|茨城県
kobayashi-miku|小林 美駒|こばやし みく|MIKU KOBAYASHI|2023|2005年3月19日|新潟県
kobayashi-ryota|小林 凌大|こばやし りょうた|RYOTA KOBAYASHI|2019|2001年2月20日|茨城県
kowata-ikuya|木幡 育也|こわた いくや|IKUYA KOWATA|2017|1998年9月21日|茨城県
kowata-takuya|木幡 巧也|こわた たくや|TAKUYA KOWATA|2016|1996年5月9日|茨城県
kowata-hatsuya|木幡 初也|こわた はつや|HATSUYA KOWATA|2014|1995年4月7日|茨城県
sakaguchi-tomoyasu|坂口 智康|さかぐち ともやす|TOMOYASU SAKAGUCHI|2024|1990年12月16日|福岡県
sasaki-daisuke|佐々木 大輔|ささき だいすけ|DAISUKE SASAKI|2022|2003年11月24日|茨城県
sato-shoma|佐藤 翔馬|さとう しょうま|SHOMA SATO|2023|2004年11月8日|神奈川県
shibata-daichi|柴田 大知|しばた だいち|DAICHI SHIBATA|1996|1977年6月18日|栃木県
shimada-junji|嶋田 純次|しまだ じゅんじ|JUNJI SHIMADA|2011|1993年3月8日|埼玉県
sugawara-ryuichi|菅原 隆一|すがわら りゅういち|RYUICHI SUGAWARA|2010|1992年3月11日|茨城県
sugawara-akira|菅原 明良|すがわら あきら|AKIRA SUGAWARA|2019|2001年3月12日|千葉県
sugihara-makoto|杉原 誠人|すぎはら まこと|MAKOTO SUGIHARA|2011|1992年10月31日|埼玉県
tanabe-hironobu|田辺 裕信|たなべ ひろのぶ|HIRONOBU TANABE|2002|1984年2月12日|福島県
tanihara-yuzuki|谷原 柚希|たにはら ゆずき|YUZUKI TANIHARA|2025|2007年2月20日|千葉県
tannai-yuji|丹内 祐次|たんない ゆうじ|YUJI TANNAI|2004|1985年11月5日|北海道
tsuchida-makoto|土田 真翔|つちだ まこと|MAKOTO TSUCHIDA|2022|2004年2月17日|福島県
tsumura-akihide|津村 明秀|つむら あきひで|AKIHIDE TSUMURA|2004|1986年1月5日|千葉県
tosaki-keita|戸崎 圭太|とさき けいた|KEITA TOSAKI|2013|1980年7月8日|栃木県
nagahama-ko|長浜 鴻緒|ながはま こう|KO NAGAHAMA|2024|2005年11月12日|青森県
nonaka-yutaro|野中 悠太郎|のなか ゆうたろう|YUTARO NONAKA|2015|1996年12月29日|福岡県
hara-yusuke|原 優介|はら ゆうすけ|YUSUKE HARA|2020|2000年6月10日|東京都
harada-kazuma|原田 和真|はらだ かずま|KAZUMA HARADA|2012|1994年1月15日|大阪府
ban-keita|伴 啓太|ばん けいた|KEITA BAN|2013|1993年6月4日|静岡県
funayama-ruisen|舟山 瑠泉|ふなやま るいせん|RUISEN FUNAYAMA|2025|2006年7月28日|千葉県
matsuoka-masami|松岡 正海|まつおか まさみ|MASAMI MATSUOKA|2003|1984年7月18日|神奈川県
matoba-hayato|的場 勇人|まとば はやと|HAYATO MATOBA|2006|1987年11月28日|茨城県
mayuzumi-hiroto|黛 弘人|まゆずみ ひろと|HIROTO MAYUZUMI|2006|1985年11月12日|茨城県
maruta-kyosuke|丸田 恭介|まるた きょうすけ|KYOSUKE MARUTA|2007|1986年5月20日|北海道
maruyama-genki|丸山 元気|まるやま げんき|GENKI MARUYAMA|2009|1990年10月3日|群馬県
miura-kosei|三浦 皇成|みうら こうせい|KOSEI MIURA|2008|1989年12月19日|東京都
mizunuma-genki|水沼 元輝|みずぬま げんき|GENKI MIZUNUMA|2022|2002年9月2日|栃木県
muto-miyabi|武藤 雅|むとう みやび|MIYABI MUTO|2017|1998年1月10日|茨城県
yokoyama-kazuo|横山 和生|よこやま かずお|KAZUO YOKOYAMA|2011|1993年3月23日|茨城県
yokoyama-takeshi|横山 武史|よこやま たけし|TAKESHI YOKOYAMA|2017|1998年12月22日|茨城県
yokoyama-norihiro|横山 典弘|よこやま のりひろ|NORIH IRO YOKOYAMA|1986|1968年2月23日|東京都
yokoyama-ryuto|横山 琉人|よこやま りゅうと|RYUTO YOKOYAMA|2021|2003年1月8日|茨城県
yoshida-hayato|吉田 隼人|よしだ はやと|HAYATO YOSHIDA|2004|1983年12月20日|茨城県
yoshida-yutaka|吉田 豊|よしだ ゆたか|YUTAKA YOSHIDA|1994|1975年4月19日|茨城県
`);

// ============================
// 関西・栗東所属
// ============================

addJockeys("栗東", `
akiyama-toshiki|秋山 稔樹|あきやま としき|TOSHIKI AKIYAMA|2020|2001年9月12日|千葉県
ikezoe-kenichi|池添 謙一|いけぞえ けんいち|KENICHI IKEZOE|1998|1979年7月23日|滋賀県
izumiya-fuma|泉谷 楓真|いずみや ふうま|FUMA IZUMIYA|2020|2001年12月18日|山口県
inoue-toshiki|井上 敏樹|いのうえ としき|TOSHIKI INOUE|2014|1994年12月5日|埼玉県
imamura-seina|今村 聖奈|いまむら せいな|SEINA IMAMURA|2022|2003年11月28日|滋賀県
iwata-mirai|岩田 望来|いわた みらい|MIRAI IWATA|2019|2000年5月31日|兵庫県
iwata-yasunari|岩田 康誠|いわた やすなり|YASUNARI IWATA|2006|1974年3月12日|兵庫県
okubo-yuga|大久保 友雅|おおくぼ ゆうが|YUGA OKUBO|2022|2003年6月1日|滋賀県
ogino-kiwamu|荻野 極|おぎの きわむ|KIWAMU OGINO|2016|1997年9月23日|東京都
ogino-takuma|荻野 琢真|おぎの たくま|TAKUMA OGINO|2007|1988年7月28日|兵庫県
ozawa-daito|小沢 大仁|おざわ だいと|DAITO OZAWA|2021|2003年1月4日|愛知県
onodera-yuta|小野寺 祐太|おのでら ゆうた|YUTA ONODERA|2009|1990年3月12日|宮城県
kato-shota|加藤 祥太|かとう しょうた|SHOTA KATO|2015|1997年3月8日|大阪府
kameda-haruto|亀田 温心|かめだ はると|HARUTO KAMEDA|2019|2001年2月4日|京都府
kawasu-eishun|川須 栄彦|かわす えいしゅん|EISHUN KAWASU|2010|1991年11月9日|福岡県
kawada-yuga|川田 将雅|かわだ ゆうが|YUGA KAWADA|2004|1985年10月15日|佐賀県
kawarada-nana|河原田 菜々|かわはらだ なな|NANA KAWARADA|2023|2004年11月13日|大阪府
kawabata-kaito|川端 海翼|かわばた かいと|KAITO KAWABATA|2022|2003年9月18日|北海道
kawamata-kenji|川又 賢治|かわまた けんじ|KENJI KAWAMATA|2017|1997年11月19日|東京都
kitamura-yuichi|北村 友一|きたむら ゆういち|YUICHI KITAMURA|2006|1986年10月3日|滋賀県
kido-yoshimasa|城戸 義政|きど よしまさ|YOSHIMASA KIDO|2013|1994年1月29日|愛媛県
kuroiwa-yu|黒岩 悠|くろいわ ゆう|YU KUROIWA|2002|1983年10月26日|高知県
kokubun-kyosuke|国分 恭介|こくぶん きょうすけ|KYOSUKE KOKUBUN|2009|1990年12月27日|茨城県
kokubun-yusaku|国分 優作|こくぶん ゆうさく|YUSAKU KOKUBUN|2009|1990年12月27日|茨城県
kosaka-tadashi|小坂 忠士|こさか ただし|TADASHI KOSAKA|2001|1983年2月7日|兵庫県
kozaki-ryoya|小崎 綾也|こざき りょうや|RYOYA KOZAKI|2014|1995年5月13日|滋賀県
komaki-kayata|小牧 加矢太|こまき かやた|KAYATA KOMAKI|2022|1996年12月24日|兵庫県
saito-arata|斎藤 新|さいとう あらた|ARATA SAITO|2019|2001年2月9日|茨城県
sakai-manabu|酒井 学|さかい まなぶ|MANABU SAKAI|1998|1980年2月4日|新潟県
sakai-ryusei|坂井 瑠星|さかい りゅうせい|RYUSEI SAKAI|2016|1997年5月31日|東京都
sameshima-katsuma|鮫島 克駿|さめしま かつま|KATSUMA SAMESHIMA|2015|1996年10月18日|佐賀県
sameshima-ryota|鮫島 良太|さめしま りょうた|RYOTA SAMESHIMA|2005|1987年2月4日|佐賀県
shibata-yuichiro|柴田 裕一郎|しばた ゆういちろう|YUICHIRO SHIBATA|2024|2005年5月20日|滋賀県
takakura-ryo|高倉 稜|たかくら りょう|RYO TAKAKURA|2010|1991年9月4日|熊本県
takasugi-riki|高杉 吏麒|たかすぎ りき|RIKI TAKASUGI|2024|2005年9月28日|滋賀県
takada-jun|高田 潤|たかだ じゅん|JUN TAKADA|1999|1980年11月3日|大阪府
taguchi-kanta|田口 貫太|たぐち かんた|KANTA TAGUCHI|2023|2003年12月10日|岐阜県
take-yutaka|武 豊|たけ ゆたか|YUTAKA TAKE|1987|1969年3月15日|京都府
tamura-taiga|田村 太雅|たむら たいが|TAIGA TAMURA|2006|1986年1月16日|兵庫県
tayama-osuke|田山 旺佑|たやま おうすけ|OSUKE TAYAMA|2025|2006年7月20日|兵庫県
dazai-keisuke|太宰 啓介|だざい けいすけ|KEISUKE DAZAI|1998|1979年4月22日|滋賀県
danno-taisei|団野 大成|だんの たいせい|TAISEI DANNO|2019|2000年6月22日|滋賀県
tsunoda-yamato|角田 大和|つのだ やまと|YAMATO TSUNODA|2021|2001年9月3日|滋賀県
demuro-mirco|M.デムーロ|みるこ でむーろ|MIRCO DEMURO|2015|1979年1月11日|イタリア
tomita-akatsuki|富田 暁|とみた あかつき|AKATSUKI TOMITA|2017|1996年12月11日|茨城県
nakai-yuji|中井 裕二|なかい ゆうじ|YUJI NAKAI|2012|1993年6月25日|京都府
nakamura-masanori|中村 将之|なかむら まさのり|MASANORI NAKAMURA|2005|1986年10月9日|愛知県
nagaoka-yoshihito|長岡 禎仁|ながおか よしひと|YOSHIHITO NAGAOKA|2012|1993年9月25日|和歌山県
nagashima-manami|永島 まなみ|ながしま まなみ|MANAMI NAGASHIMA|2021|2002年10月27日|兵庫県
nanba-yoshiyasu|難波 剛健|なんば よしやす|YOSHIYASU NANBA|2001|1982年11月1日|岡山県
nishizuka-koji|西塚 洸二|にしづか こうじ|KOJI NISHIZUKA|2022|2004年3月9日|ニュージーランド
nishimura-atsuy a|西村 淳也|にしむら あつや|ATSUYA NISHIMURA|2018|1999年7月30日|兵庫県
hamanaka-suguru|浜中 俊|はまなか すぐる|SUGURU HAMANAKA|2007|1988年12月25日|福岡県
hishida-yuji|菱田 裕二|ひしだ ゆうじ|YUJI HISHIDA|2012|1992年9月26日|京都府
fujikake-takahiro|藤懸 貴志|ふじかけ たかひろ|TAKAHIRO FUJIKAKE|2011|1993年2月25日|長野県
furukawa-naho|古川 奈穂|ふるかわ なほ|NAHO FURUKAWA|2021|2000年9月13日|東京都
furukawa-yoshihiro|古川 吉洋|ふるかわ よしひろ|YOSHIHIRO FURUKAWA|1996|1977年9月26日|岡山県
matsumoto-hiroki|松本 大輝|まつもと ひろき|HIROKI MATSUMOTO|2021|2002年10月11日|滋賀県
matsuyama-kohei|松山 弘平|まつやま こうへい|KOHEI MATSUYAMA|2009|1990年3月1日|兵庫県
matsuwaka-fuma|松若 風馬|まつわか ふうま|FUMA MATSUWAKA|2014|1995年9月4日|滋賀県
miyuki-hideaki|幸 英明|みゆき ひであき|HIDEAKI MIYUKI|1994|1976年1月12日|鹿児島県
mori-kazuma|森 一馬|もり かずま|KAZUMA MORI|2011|1993年3月13日|神奈川県
morita-seiya|森田 誠也|もりた せいや|SEIYA MORITA|2025|2007年1月5日|奈良県
yoshimura-seinosuke|吉村 誠之助|よしむら せいのすけ|SEINOSUKE YOSHIMURA|2024|2006年1月4日|兵庫県
lemaire|C.ルメール|くりすとふ るめーる|CHRISTOPHE LEMAIRE|2015|1979年5月20日|フランス
wada-haruki|和田 陽希|わだ はるき|HARUKI WADA|2025|2007年3月15日|滋賀県
`);

// 表記補正
jockeyDirectory.forEach(jockey => {
  jockey.id = jockey.id.replace(/\s/g, "");
  if (jockey.id === "yokoyama-norihiro") {
    jockey.english = "NOR IHIRO YOKOYAMA".replace("NOR I", "NORI");
  }
});

// 五十音順
jockeyDirectory.sort((a, b) =>
  a.reading.localeCompare(b.reading, "ja")
);

console.log(
  "UMA CONNECT 騎手名鑑:",
  jockeyDirectory.length + "名"
);
