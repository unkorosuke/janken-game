const buttons = document.querySelectorAll("button");
const result = document.getElementById("result");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerHand = Number(button.dataset.hand);
    const cpuHand = Math.floor(Math.random() * 3);
    const hands = ["グー", "チョキ", "パー"];
    let judge = "";

    if (playerHand === cpuHand) judge = "あいこ";
    else if ((playerHand === 0 && cpuHand === 1) ||
             (playerHand === 1 && cpuHand === 2) ||
             (playerHand === 2 && cpuHand === 0)) judge = "勝ち";
    else judge = "負け";

    result.textContent = `あなた：${hands[playerHand]} / 相手：${hands[cpuHand]} → ${judge}`;
  });
});
