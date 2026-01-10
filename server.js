const express = require('express');
const path = require('path');
const app = express();

// Serve static files
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/effects', express.static(path.join(__dirname, 'effects')));

// Serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
