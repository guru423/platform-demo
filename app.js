const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Platform Engineering Demo App - Running Successfully!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});