var questions = [
  { text: "What is 2 + 2?", answer: "4" },
  { text: "What color is the sky?", answer: "blue" },
  { text: "How many days in a week?", answer: "7" }
];

var index = 0;
var score = 0;

var questionEl = document.getElementById("question");
var answerEl = document.getElementById("answer");
var resultEl = document.getElementById("result");

function fetchQuestion(i) {
  return new Promise(function(resolve) {
    setTimeout(function() {
      resolve(questions[i]);
    }, 300);
  });
}

function loadNext() {
  fetchQuestion(index).then(function(q) {
    questionEl.textContent = q.text;
    answerEl.value = "";
  });
}

function finish() {
  questionEl.textContent = "Quiz finished";
  answerEl.style.display = "none";
  document.getElementById("submit").style.display = "none";
  resultEl.textContent = "Score: " + score + " / " + questions.length;
}

document.getElementById("submit").addEventListener("click", function() {
  var userAnswer = answerEl.value.trim().toLowerCase();

  fetchQuestion(index).then(function(q) {
    if (userAnswer === q.answer.toLowerCase()) {
      score = score + 1;
    }

    index = index + 1;

    if (index < questions.length) {
      loadNext();
    } else {
      finish();
    }
  });
});

loadNext();
