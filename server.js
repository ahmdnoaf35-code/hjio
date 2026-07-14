const express = require('express');
const fs = require('fs');
const app = express();

// إعدادات لاستقبال صور تصل حتى 5 ميجابايت
app.use(express.json({ limit: '5mb' }));

// مسار استقبال الصور
app.post('/upload', (req, res) => {
    const imageData = req.body.image.replace(/^data:image\/jpeg;base64,/, "");
    const fileName = `target_${Date.now()}.jpg`;
    
    fs.writeFile(fileName, imageData, 'base64', (err) => {
        if (err) {
            console.error(err);
            return res.status(500).send("خطأ");
        }
        console.log("تم استلام صورة: " + fileName);
        res.status(200).send("نجاح");
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`السيرفر يعمل على المنفذ ${PORT}`));
