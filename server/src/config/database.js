const mongoose = require("mongoose");

const database_url = process.env.MONGO_URL;

const connectDB = () => {
  mongoose.connect(database_url).then(() => {
    console.log("Database connected ..✅");
  });
};

module.exports = connectDB;
