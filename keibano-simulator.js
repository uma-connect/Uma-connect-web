
const keibanoSimulator = (() => {

  const horses = [
    { id: 1, frame: 1, name: "ウマコネスター" },
    { id: 2, frame: 2, name: "ゴールドパンダ" },
    { id: 3, frame: 3, name: "グリーンホープ" },
    { id: 4, frame: 4, name: "コネクトキング" },
    { id: 5, frame: 5, name: "ドリームロード" },
    { id: 6, frame: 6, name: "ハッピーホース" },
    { id: 7, frame: 7, name: "サクラウイング" },
    { id: 8, frame: 8, name: "ミライエース" }
  ];

  const ticketTypes = [
    {
      id: "win",
      name: "単勝",
      count: 1,
      ordered: false,
      description: "1着になる馬を選びます。"
    },
    {
      id: "place",
      name: "複勝",
      count: 1,
      ordered: false,
      description: "8頭立てでは3着以内に入る馬を選びます。"
    },
    {
      id: "frame",
      name: "枠連",
      count: 2,
      ordered: false,
      description: "1着と2着の枠番号を順不同で選びます。"
    },
    {
      id: "quinella",
      name: "馬連",
      count: 2,
      ordered: false,
      description: "1着と2着の馬を順不同で選びます。"
    },
    {
      id: "exacta",
      name: "馬単",
      count: 2,
      ordered: true,
      description: "1着と2着の馬を着順通りに選びます。"
    },
    {
      id: "wide",
      name: "ワイド",
      count: 2,
      ordered: false,
      description: "3着以内に入る2頭を選びます。"
    },
    {
      id: "trio",
      name: "三連複",
      count: 3,
      ordered: false,
      description: "1着から3着までの馬を順不同で選びます。"
    },
    {
      id: "trifecta",
      name: "三連単",
      count: 3,
      ordered: true,
      description: "1着から3着までの馬を着順通りに選びます。"
    }
  ];

  const frameColors = [
    "#ffffff",
    "#222222",
    "#d32f35",
    "#2859a8",
    "#e8c52c",
    "#28894c",
    "#ed9638",
    "#e38eae"
  ];

  // 架空レースの着順を生成

  function createResult() {
    const order = horses.map(horse => horse.id);

    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [order[i], order[j]] = [order[j], order[i]];
    }

    return order;
  }

  function sameCombination(a, b) {
    return (
      a.length === b.length &&
      a.every(value => b.includes(value))
    );
  }

  // 馬券の的中条件を判定

  function evaluate(type, selected, result) {

    const ticket = ticketTypes.find(
      item => item.id === type
    );

    if (!ticket) {
      throw new Error("馬券の種類が正しくありません。");
    }

    if (
      !Array.isArray(selected) ||
      selected.length !== ticket.count ||
      new Set(selected).size !== selected.length ||
      selected.some(
        id => !horses.some(horse => horse.id === id)
      )
    ) {
      throw new Error("選択内容が正しくありません。");
    }

    if (
      !Array.isArray(result) ||
      result.length !== horses.length ||
      new Set(result).size !== horses.length ||
      result.some(
        id => !horses.some(horse => horse.id === id)
      )
    ) {
      throw new Error("着順データが正しくありません。");
    }

    const first = result[0];
    const second = result[1];
    const third = result[2];

    let hit = false;
    let explanation = "";
    let correct = "";

    switch (type) {

      case "win":
        hit = selected[0] === first;
        correct = first + "番";
        explanation =
          "単勝は1着の馬を選んでいると的中します。";
        break;

      case "place":
        hit = result.slice(0, 3).includes(selected[0]);
        correct = [first, second, third].join("番・") + "番";
        explanation =
          "この8頭立てのレースでは、3着以内の馬を選んでいると的中します。";
        break;

      case "frame": {
        const winningFrames = [first, second].map(
          id => horses.find(horse => horse.id === id).frame
        );

        hit = sameCombination(selected, winningFrames);
        correct = winningFrames.join("枠－") + "枠";
        explanation =
          "枠連は1着と2着の枠番号が一致すると的中します。着順は問いません。";
        break;
      }

      case "quinella":
        hit = sameCombination(selected, [first, second]);
        correct = first + "－" + second;
        explanation =
          "馬連は1着と2着の馬の組み合わせが一致すると的中します。着順は問いません。";
        break;

      case "exacta":
        hit =
          selected[0] === first &&
          selected[1] === second;

        correct = first + " → " + second;
        explanation =
          "馬単は1着と2着の馬を着順通りに選んでいると的中します。";
        break;

      case "wide":
        hit = selected.every(
          id => result.slice(0, 3).includes(id)
        );

        correct =
          first + "－" + second + " / " +
          first + "－" + third + " / " +
          second + "－" + third;

        explanation =
          "ワイドは3着以内に入った2頭の組み合わせが一致すると的中します。";
        break;

      case "trio":
        hit = sameCombination(
          selected,
          [first, second, third]
        );

        correct = [first, second, third].join("－");
        explanation =
          "三連複は1着から3着までの3頭が一致すると的中します。着順は問いません。";
        break;

      case "trifecta":
        hit =
          selected[0] === first &&
          selected[1] === second &&
          selected[2] === third;

        correct = [first, second, third].join(" → ");
        explanation =
          "三連単は1着から3着までの馬を着順通りに選んでいると的中します。";
        break;
    }

    return {
      hit,
      correct,
      explanation,
      ticketName: ticket.name
    };
  }

  // 体験学習画面の描画

  function render(container) {

    if (!container) return;

    let currentType = "win";
    let selected = [];
    let result = null;

    function element(tag, className, text) {
      const node = document.createElement(tag);

      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;

      return node;
    }

    function button(text, className, action) {
      const node = element("button", className, text);

      node.type = "button";
      node.addEventListener("click", action);

      return node;
    }

    function draw() {

      container.textContent = "";

      const ticket = ticketTypes.find(
        item => item.id === currentType
      );

      const raceCard = element("section", "sim-race");

      raceCard.append(
        element("small", "", "VIRTUAL RACE"),
        element("h3", "", "🏇 ウマコネ記念"),
        element("p", "", "芝2000m・8頭立て・架空レース")
      );

      container.appendChild(raceCard);

      container.appendChild(
        element("h3", "sim-heading", "① 馬券の種類")
      );

      const typeGrid = element("div", "sim-types");

      ticketTypes.forEach(item => {

        const active = currentType === item.id;

        const node = button(
          item.name,
          "sim-type" + (active ? " active" : ""),
          () => {
            currentType = item.id;
            selected = [];
            result = null;
            draw();
          }
        );

        node.setAttribute("aria-pressed", active);
        node.disabled = result !== null;

        typeGrid.appendChild(node);
      });

      container.appendChild(typeGrid);

      container.appendChild(
        element("p", "sim-description", ticket.description)
      );

      const unit = currentType === "frame" ? "枠" : "頭";

      container.appendChild(
        element(
          "h3",
          "sim-heading",
          "② 選択する（" +
          selected.length + "/" +
          ticket.count + unit + "）"
        )
      );

      const horseList = element("div", "sim-horses");

      horses.forEach(horse => {

        const active = selected.includes(horse.id);

        const row = button(
          "",
          "sim-horse" + (active ? " active" : ""),
          () => {

            if (result) return;

            if (active) {
              selected = selected.filter(
                id => id !== horse.id
              );
            } else if (selected.length < ticket.count) {
              selected.push(horse.id);
            }

            draw();
          }
        );

        row.setAttribute("aria-pressed", active);

        row.disabled =
          result !== null ||
          (!active && selected.length >= ticket.count);

        const number = element(
          "span",
          "sim-number",
          String(horse.frame)
        );

        number.style.background =
          frameColors[horse.frame - 1];

        number.style.color =
          horse.frame === 1 || horse.frame === 5
            ? "#222222"
            : "#ffffff";

        const name = element(
          "span",
          "sim-name",
          currentType === "frame"
            ? horse.frame + "枠｜" + horse.name
            : horse.name
        );

        row.append(number, name);

        if (active) {

          const label = ticket.ordered
            ? (selected.indexOf(horse.id) + 1) + "着"
            : "選択済み";

          row.appendChild(
            element("span", "sim-selected", label)
          );
        }

        horseList.appendChild(row);
      });

      container.appendChild(horseList);

      if (!result) {

        const resultButton = button(
          "レース結果を確認する",
          "sim-action",
          () => {
            result = createResult();
            draw();

            const resultArea =
              container.querySelector(".sim-result");

            if (resultArea) {
              resultArea.scrollIntoView({
                behavior: "smooth",
                block: "start"
              });

              resultArea.focus({
                preventScroll: true
              });
            }
          }
        );

        resultButton.disabled =
          selected.length !== ticket.count;

        container.appendChild(resultButton);

      } else {

        const judgement = evaluate(
          currentType,
          selected,
          result
        );

        const resultArea = element(
          "section",
          "sim-result"
        );

        resultArea.tabIndex = -1;

        resultArea.appendChild(
          element("h3", "", "🏁 レース結果")
        );

        const ranking = element("div", "sim-ranking");

        result.forEach((id, index) => {

          const horse = horses.find(
            item => item.id === id
          );

          const row = element(
            "div",
            "sim-rank" + (index < 3 ? " top-three" : "")
          );

          row.append(
            element("strong", "", (index + 1) + "着"),
            element(
              "span",
              "",
              horse.id + "番 " + horse.name
            )
          );

          ranking.appendChild(row);
        });

        resultArea.appendChild(ranking);

        const answer = element(
          "div",
          "sim-answer"
        );

        answer.append(
          element(
            "h3",
            "",
            judgement.hit
              ? "的中条件を満たしています"
              : "的中条件を満たしていません"
          ),
          element(
            "p",
            "",
            "馬券の種類：" + judgement.ticketName
          ),
          element(
            "p",
            "",
            "あなたの選択：" +
            selected.join(ticket.ordered ? " → " : "－")
          ),
          element(
            "p",
            "",
            "的中条件：" + judgement.correct
          ),
          element("p", "", judgement.explanation)
        );

        resultArea.appendChild(answer);

        resultArea.appendChild(
          button(
            "選択画面に戻る",
            "sim-action",
            () => {
              selected = [];
              result = null;
              draw();
              container.scrollIntoView({
                behavior: "smooth",
                block: "start"
              });
            }
          )
        );

        container.appendChild(resultArea);
      }

      container.appendChild(
        element(
          "p",
          "sim-notice",
          "本機能は学習専用です。実際のお金や馬券は使用しません。着順は無作為に生成され、実際の競馬を予測するものではありません。"
        )
      );

      container.appendChild(
        element(
          "p",
          "sim-notice",
          "8頭立て・各枠1頭・同着なしの簡易設定です。出走取消、返還、WIN5などは対象外です。馬券の購入は20歳になってから。"
        )
      );
    }

    draw();
  }

  return {
    horses,
    ticketTypes,
    createResult,
    evaluate,
    render
  };

})();
