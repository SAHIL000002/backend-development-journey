require('dotenv').config();
const app = require("./app");
const connectdb = require("./config/db");

const PORT = process.env.PORT || 5000;

connectdb();

app.listen(PORT, () => {
  console.log(`server is runnig at ${PORT}`);
});
