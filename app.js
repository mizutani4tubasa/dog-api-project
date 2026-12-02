

const express = require('express');
const app = express();

// Dog APIのルートを読み込む
const dogRouter = require('./routes/dog');

// /dog にアクセスしたときの設定
app.use('/dog', dogRouter);

// サーバーを起動する
const PORT = 30000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
