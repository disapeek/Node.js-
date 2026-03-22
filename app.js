import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer((req, res) => {
    let filePath;

    if (req.url === "/" || req.url === "/home") {
        filePath = path.join(__dirname, "pages", "home.html");
    } else if (req.url === "/contact") {
        filePath = path.join(__dirname, "pages", "contact.html");
    } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Not Found</h1>");
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500);
            res.end("Server Error");
        } else {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        }
    });
});

server.listen(3000, () => {
    console.log("Server running: http://localhost:3000");
});
