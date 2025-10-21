const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

// 静的ファイルを提供
app.use(express.static('public'));

// wordList.jsonから単語を読み込む
app.get("/api/words", (req, res) => {
  try {
    const wordListPath = path.join(__dirname, 'wordList.json');
    const wordListData = fs.readFileSync(wordListPath, 'utf8');
    const wordList = JSON.parse(wordListData);

    // シャッフル機能
    const shuffled = wordList.sort(() => Math.random() - 0.5);

    res.json(shuffled);
  } catch (err) {
    console.error('Error reading word list:', err);
    res.status(500).json({ error: 'Failed to load words' });
  }
});

// ルートパスでindex.htmlを提供
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('ブラウザで http://localhost:3000 を開いてゲームをプレイしてください！');
});
