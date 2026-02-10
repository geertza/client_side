const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();
const port = 3000;
const startFile = 'index.html';

app.use(cors())
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, startFile));
});

app.use(express.static("./"));

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

