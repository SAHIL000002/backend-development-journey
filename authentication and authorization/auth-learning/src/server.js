const express = require("express");
const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    message: "auth server is running",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
