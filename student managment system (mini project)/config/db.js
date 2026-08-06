const mogoose = require("mongoose");

const connectdb = async () => {
  try {
    await mogoose.connect(process.env.MONGO_URI);
    console.log("database connected successfully");
  } catch (error) {
    console.log("database connection failed");
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectdb;