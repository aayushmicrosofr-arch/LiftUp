
const express = require('express');

const app = express();

app.use(express.json());

const PORT = 5000;

// First API endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to LiftUp Backend',
        status: 'Running'
    });
});


app.post('/api/test', (req, res) => {
    const userData = req.body;

    res.json({
        message: 'Data received successfully!',
        receivedData: userData
    });
});


app.listen(PORT, () => {
    console.log(`LiftUp backend running on port ${PORT}`);
});
