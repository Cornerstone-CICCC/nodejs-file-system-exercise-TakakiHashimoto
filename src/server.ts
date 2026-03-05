// Check the README.md file for instructions to the exercise
import http, { ServerResponse } from "http";
import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "../dist/images", "veryhappydog.jpg");

const PORT = 4040;

const server = http.createServer(
  (req: http.IncomingMessage, res: ServerResponse) => {
    const { url } = req;
    if (url === "/") {
      res.writeHead(200, { "content-type": "text/html" });
      res.write("<h1>Home page that you have reached</h1>");
      res.end();
    }

    if (url === "/view-image") {
      fs.readFile(filePath, (err, data) => {
        if (err) {
          console.error(err);
          res.writeHead(500, { "content-type": "text/plain" });
          res.end("Unable to open the file");
          return;
        }
        res.writeHead(200, { "content-type": "image/jpeg" });
        res.write(data);
        res.end();
      });
      return;
    }

    res.writeHead(404, { "content-type": "text/plain" });
    res.write("Opps...");
    res.end();
  },
);

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
