const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.send("OK");
});

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "User1" },
    { id: 2, name: "User2" }
  ]);
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
