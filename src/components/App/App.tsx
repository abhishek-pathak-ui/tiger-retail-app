import './App.css';

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState({ storeId: '', sku: '', productName: '' });

  const fetchRecords = async () => {
    const res = await axios.get('http://localhost:5000/records', { params: search });
    setRecords(res.data);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append('file', file);
    await axios.post('http://localhost:5000/upload', formData);
    alert('Uploaded');
  };

  const updateRecord = async (index, field, value) => {
    const updated = { ...records[index], [field]: value };
    await axios.put(`http://localhost:5000/records/${index}`, updated);
    fetchRecords();
  };

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 20 }}>
      <h2>Retail Pricing App</h2>

      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={uploadFile}>Upload CSV</button>

      <h3>Search</h3>
      <input placeholder="Store ID" onChange={e => setSearch({ ...search, storeId: e.target.value })} />
      <input placeholder="SKU" onChange={e => setSearch({ ...search, sku: e.target.value })} />
      <input placeholder="Product Name" onChange={e => setSearch({ ...search, productName: e.target.value })} />
      <button onClick={fetchRecords}>Search</button>
    </div>
      <div style={{ maxHeight: 400, overflowY: 'auto', border: '1px solid #ccc' }}>
        <table border="1" cellPadding="5" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f5f5f5' }}>
            <tr>
              <th>Store ID</th>
              <th>SKU</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{r['Store ID']}</td>
                <td>{r['SKU']}</td>
                <td>{r['Product Name']}</td>
                <td>
                  <input
                    value={r['Price']}
                    onChange={e => updateRecord(i, 'Price', e.target.value)}
                  />
                </td>
                <td>{r['Date']}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;