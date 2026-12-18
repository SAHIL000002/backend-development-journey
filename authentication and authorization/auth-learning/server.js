import app from ".src/app.js";
import connectDB from "./src/config/db";

connectDB();

app.listen(3000, function () {
  console.log("server is running at port 3000");
});

