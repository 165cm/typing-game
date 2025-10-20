const fs = require('fs');
const mysql = require('mysql2');

const data = JSON.parse(fs.readFileSync('wordList.json', 'utf8'));

// Remove duplicates based on both ja and en fields
const uniqueData = [];
const seen = new Set();

data.forEach(item => {
  const key = `${item.ja}|${item.en}`;
  if (!seen.has(key)) {
    seen.add(key);
    uniqueData.push(item);
  }
});

console.log(`Total words: ${data.length}`);
console.log(`Unique words: ${uniqueData.length}`);
console.log(`Duplicates removed: ${data.length - uniqueData.length}`);

let sql = 'INSERT INTO words (ja, en) VALUES \n';
uniqueData.forEach((item, index) => {
  // Use mysql.escape() to properly escape values and prevent SQL injection
  const escapedJa = mysql.escape(item.ja);
  const escapedEn = mysql.escape(item.en);
  sql += `(${escapedJa}, ${escapedEn})`;
  if (index < uniqueData.length - 1) {
    sql += ',\n';
  } else {
    sql += ';\n';
  }
});

fs.writeFileSync('insert.sql', sql);
console.log('insert.sql generated successfully!');
