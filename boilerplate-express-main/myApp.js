let express = require('express');
let app = express();
let bodyParser = require('body-parser');

// Configure body-parser middleware to parse URL-encoded data
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files from the public folder
app.use('/public', express.static(__dirname + '/public'));

// Serve the HTML page at the root route
app.get('/', function(req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// GET handler at /name for query string (exercise 10)
app.get("/name", function(req, res) {
  const first = req.query.first;
  const last = req.query.last;
  res.json({ name: `${first} ${last}` });
});

// POST handler at /name
app.post("/name", function(req, res) {
  const first = req.body.first;
  const last = req.body.last;
  res.json({ name: `${first} ${last}` });
});

module.exports = app;
