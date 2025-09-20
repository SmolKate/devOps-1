const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();

app.get('/', (req, res) => {
    fetch("http://localhost:3005").then(res =>res.json()).then(date => {
        res.send(`Current date is ${date}\n`)
    })
});

app.listen(3001, () => {
    console.log('Ready')
});