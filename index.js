const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('My name is Kate')
});

app.listen(3001, () => {
    console.log('Ready')
});