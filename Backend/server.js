const express = require('express');

const app = express();

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`LiftUp backend running on port ${PORT}`);
});