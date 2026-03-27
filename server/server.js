const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let records = []; // In-memory DB (replace with MongoDB/Postgres in prod)

const upload = multer({ dest: 'uploads/' });

// Upload CSV
app.post('/upload', upload.single('file'), (req, res) => {
  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', () => {
      records = records.concat(results);
      fs.unlinkSync(req.file.path);
      res.json({ message: 'Upload successful', count: results.length });
    })
    .on('error', (err) => {
      res.status(400).json({ error: 'CSV parse error', details: err.message });
    });
});

// Search records
app.get('/records', (req, res) => {
  const { storeId, sku, productName } = req.query;

  let filtered = records;

  if (storeId) filtered = filtered.filter(r => r['Store ID'] === storeId);
  if (sku) filtered = filtered.filter(r => r['SKU'] === sku);
  if (productName) filtered = filtered.filter(r => r['Product Name']?.toLowerCase().includes(productName.toLowerCase()));

  res.json(filtered);
});

// Update record
app.put('/records/:index', (req, res) => {
  const index = req.params.index;
  if (index >= 0 && index < records.length) {
    records[index] = { ...records[index], ...req.body };
    res.json(records[index]);
  } else {
    res.status(404).json({ error: 'Record not found' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));