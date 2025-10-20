let wordList = [];
let questionCount = 0;
let correctCount = 0;
let incorrectCount = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Fetch words from the API
fetch('/words')
  .then(response => {
    if (!response.ok) {
      throw new Error('Failed to fetch words');
    }
    return response.json();
  })
  .then(data => {
    wordList = shuffle(data);
    document.getElementById("wordToSpell").innerText = wordList[questionCount].ja;
    document.getElementById("answer").focus();
  })
  .catch(error => {
    console.error('Error loading words:', error);
    document.getElementById("wordToSpell").innerText = "エラー: 単語を読み込めませんでした";
  });

document.getElementById("submit").onclick = function() {
  if (questionCount >= wordList.length) return;

  let userAnswer = document.getElementById("answer").value;
  let resultText = document.getElementById("resultText");

  if (userAnswer === wordList[questionCount].en) {
    resultText.innerText = "正解！";
    resultText.style.color = "black";
    correctCount++;
  } else {
    resultText.innerText = `正解は: ${wordList[questionCount].en}`;
    resultText.style.color = "red";
    incorrectCount++;
  }

  questionCount++;

  if (questionCount >= 1) {
    document.getElementById("title").classList.add("hidden");
  }

  if (questionCount < 20) {
    document.getElementById("wordToSpell").innerText = wordList[questionCount].ja;
    document.getElementById("answer").value = "";
    document.getElementById("answer").focus();
  } else {
    document.getElementById("wordToSpell").innerText = "ゲーム終了！";
    document.getElementById("answer").disabled = true;
    document.getElementById("submit").disabled = true;

    let score = Math.round((correctCount / (correctCount + incorrectCount)) * 100);
    document.getElementById("stats").innerText = `正解率: ${score}点`;
  }
}
