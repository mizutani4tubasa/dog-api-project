
const express = require('express');
const router = express.Router();

// Dog APIから犬の画像情報を取得する
router.get('/', async (req, res) => {
    try {
        const response = await fetch(
            'https://dog.ceo/api/breeds/image/random'
        );

        const data = await response.json();

        res.json(data);
    } catch (error) {
        res.status(500).json({
            error: 'Dog APIの取得に失敗しました'
        });
    }
});

module.exports = router;
