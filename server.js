'use strict';

const express = require('express');
const os = require('os');

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

let visitors = 0;

app.get('/', (req, res) => {
  visitors++;
  res.send(`
    <h1>Hello from Kubernetes!</h1>
    <p>Timestamp: ${new Date().toISOString()}</p>
    <p>Container ID: ${os.hostname()}</p>
    <p>Visitors: ${visitors}</p>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});