// File: server.js

const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const cors = require('cors');

const app = express();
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
  records[index] = { ...records[index], ...req.body };
  res.json(records[index]);
});

app.listen(5000, () => console.log('Server running on port 5000'));