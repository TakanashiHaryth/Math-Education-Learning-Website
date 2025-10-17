function checkAnswers() {
  let score = 0;

  const correctAnswers = ["B", "A", "C", "D", "B", "C"];

  for (let i = 1; i <= 6; i++) {
    const radios = document.getElementsByName("question" + i);
    const selected = Array.from(radios).find((radio) => radio.checked);
    const feedback = document.getElementById("q" + i + "-feedback");

    if (!feedback) continue;

    if (!selected) {
      feedback.innerText = "⚠️ No answer selected. Please choose an option.";
      feedback.style.color = "orange";
    } else if (selected.value === "true") {
      score++;
      feedback.innerText = "✅ Correct! Well done! 🎉";
      feedback.style.color = "green";
    } else {
      const correctRadio = Array.from(radios).find((r) => r.value === "true");
      let correctLabel = "";
      if (correctRadio) {
        correctLabel = correctRadio.nextSibling.textContent.trim();
      }

      feedback.innerText = `❌ Incorrect. Try again! The correct answer is: ${correctLabel}`;
      feedback.style.color = "red";
    }

    radios.forEach((radio) => (radio.disabled = true));
  }

  alert("You got " + score + " out of 6 correct!");
}

function resetQuiz() {
  const radios = document.querySelectorAll('input[type="radio"]');
  radios.forEach((radio) => {
    radio.checked = false;
    radio.disabled = false;
  });

  for (let i = 1; i <= 6; i++) {
    const feedback = document.getElementById("q" + i + "-feedback");
    if (feedback) {
      feedback.innerText = "";
      feedback.style.color = "";
    }
  }

  const resultBox = document.getElementById("result");
  if (resultBox) {
    resultBox.innerText = "";
  }
}
