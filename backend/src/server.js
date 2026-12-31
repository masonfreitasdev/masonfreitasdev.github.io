'use strict';

const express = require('express');
const app = express();
const port = Number(process.env.PORT || 3000);

app.disable('x-powered-by');
app.get('/health', (_req, res) => {
  res.json({ service: 'shorehost-api', status: 'ok', processManager: 'PM2' });
});

app.listen(port, '0.0.0.0', () => {
  console.log('ShoreHost API listening on port ' + port);
});
