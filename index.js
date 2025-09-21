const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const DATE_SERVER_HOST = process.env.DATE_SERVER_HOST || "http://localhost:3005";

app.get('/', (req, res) => {
    fetch(DATE_SERVER_HOST).then(res =>res.json()).then(date => {
        res.send(`Current date is ${date}\n`)
    })
});

app.listen(3001, () => {
    console.log('Ready')
});