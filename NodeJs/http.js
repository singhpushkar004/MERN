const http = require("http");
const server = http.createServer((req, res) => {
    let body ='';
  if (req.url === "/") {
    res.end("Home Page");
  } else if (req.url === "/about") {
    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      console.log(body);
      res.end("Data received");
    });
  } else {
    res.statusCode = 404;
    res.end("Page Not Found");
  }
});

server.listen(5000);
