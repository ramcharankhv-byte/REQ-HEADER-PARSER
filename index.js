// index.js
// where your node app starts

// init project
require("dotenv").config();
var express = require("express");
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require("cors");
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

// your first API endpoint...
app.get("/api/hello", function (req, res) {
  res.json({ greeting: "hello API" });
});

app.get("/api/whoami", (req, res) => {
  const ipAddress;
  // Fetching IP address using ipify API
  fetch("https://ipify.org")
    .then((response) => response.json())
    .then((data) => (ipAdress = data.ip))
    .catch((error) => console.error("Error fetching IP:", error));

  const language = navigator.language || navigator.languages[0];
  const software = navigator.userAgent;

  return res.json({
    ipaddress: ipAddress,
    language: language,
    software: software,
  });
});
// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
