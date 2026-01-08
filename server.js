// 1. Import express
const express = require("express");

// 2. Create express app
const app = express();

// 3. Define PORT
const PORT = 3000;

// 4. GET API
app.get("/hello", (req, res) => {
  res.status(200).json({
    message: "Hello from Node + Express!",
    status: "success"
  });
});
app.get("/users", (req, res) => {
  res.status(200).json({
    message: "this is the list of user nam is shalini and gaurav",
    status: "success"
  });
});

// 5. Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
