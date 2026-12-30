const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok', app: 'CloudWise', studentVariant: '26', timestamp: new Date().toISOString() }));
app.get('/api/info', (_req, res) => res.json({ name: 'CloudWise', version: '1.0.1', status: 'running', studentVariant: '26', rateCardStatus: 'sample-placeholder' }));
app.listen(PORT, () => console.log(`CloudWise running on port ${PORT}`));
