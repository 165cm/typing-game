let wordList = [];
let questionCount = 0;
let correctCount = 0;
let incorrectCount = 0;

// Fisher-Yates シャッフルアルゴリズム
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// サーバーから単語リストを取得
fetch('/api/words')
    .then(response => response.json())
    .then(data => {
        wordList = shuffle(data);
        // 最初の単語を表示
        displayCurrentWord();
    })
    .catch(error => {
        console.error('Error loading words:', error);
        document.getElementById("wordToSpell").innerText = "エラー: 単語を読み込めませんでした";
    });

function displayCurrentWord() {
    if (questionCount < wordList.length && questionCount < 20) {
        document.getElementById("wordToSpell").innerText = wordList[questionCount].ja;
        document.getElementById("answer").value = wordList[questionCount].en.charAt(0);
        document.getElementById("answer").focus();
    }
}

document.getElementById("submit").onclick = function() {
    if (wordList.length === 0) {
        alert("単語リストが読み込まれていません");
        return;
    }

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

    // 次の単語へ
    questionCount++;

    // タイトルを非表示にする
    if (questionCount >= 1) {
        document.getElementById("title").classList.add("hidden");
    }

    if (questionCount < 20 && questionCount < wordList.length) {
        displayCurrentWord();
    } else {
        // ゲーム終了
        document.getElementById("wordToSpell").innerText = "ゲーム終了！";
        document.getElementById("answer").disabled = true;
        document.getElementById("submit").disabled = true;

        // 正解率を計算して表示
        let score = Math.round((correctCount / (correctCount + incorrectCount)) * 100);
        document.getElementById("stats").innerText = `正解率: ${score}点`;
    }
}

// Enterキーでも送信できるようにする（HTML側で既に設定済み）
