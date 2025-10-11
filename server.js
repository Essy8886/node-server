const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 4001; // change if 3000 is busy

const server = http.createServer((req, res) => {
  const filePath = path.join(__dirname, "index.html");

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Error loading HTML file");
    } else {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://127.0.0.1:${PORT}/`);
});
