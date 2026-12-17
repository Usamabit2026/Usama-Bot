
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("button");

  buttons.forEach(function (button) {
    if (button.textContent.includes("Generate Demo")) {
      button.addEventListener("click", function () {
        const signals = ["UP", "DOWN", "WAIT"];
        const signal = signals[Math.floor(Math.random() * signals.length)];

        let result = document.getElementById("demo-result");

        if (!result) {
          result = document.createElement("h2");
          result.id = "demo-result";
          button.insertAdjacentElement("afterend", result);
        }

        result.textContent = "DEMO SIGNAL: " + signal;
      });
    }
  });

  console.log("USAMA BOT READY");
});

