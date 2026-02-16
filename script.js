let startTime, endTime;

const sentences = [
  "Typing is a useful skill for students.",
  "Practice daily to improve your speed.",
  "JavaScript makes websites interactive.",
  "TypeShala helps you learn typing easily."
];

function startTest() {
  const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
  document.getElementById("sentence").innerText = randomSentence;

  document.getElementById("input").value = "";
  document.getElementById("input").disabled = false;
  document.getElementById("input").focus();

  startTime = new Date().getTime();
}

function showResult() {
  endTime = new Date().getTime();

  let totalTime = (endTime - startTime) / 1000;
  let typedText = document.getElementById("input").value;

  let wordCount = typedText.trim().split(" ").length;
  let speed = Math.round((wordCount / totalTime) * 60);

  document.getElementById("result").innerText =
    "Typing Speed: " + speed + " WPM";
}
