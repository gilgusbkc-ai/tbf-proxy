const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());

const TAMPA_URL = 'https://ncapps.tampagov.net/callsforservice/TFR/Json';
const PINELLAS_URL = 'https://911.pinellas.gov/actcallspub.htm';

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'Tampa Bay Fire Alert proxy running' });
});

// Tampa TFR JSON feed
app.get('/api/tampa', async (req, res) => {
  try {
    const response = await fetch(TAMPA_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      timeout: 10000
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Pinellas 911 HTML feed
app.get('/api/pinellas', async (req, res) => {
  try {
    const response = await fetch(PINELLAS_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      timeout: 10000
    });
    const html = await response.text();
    res.send(html);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
