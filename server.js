const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 3000;
const page = path.join(__dirname, "index.html");

http
  .createServer((req, res) => {
    fs.readFile(page, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Erro ao carregar o site");
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    });
  })
  .listen(port, "0.0.0.0", () => console.log("Site no ar na porta " + port));
