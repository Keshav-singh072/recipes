// Simple local server using Express
const express = require("express");
const app = express();
const PORT = 3000;

// Serve all files in the current folder (index.html, index.js, etc.)
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
