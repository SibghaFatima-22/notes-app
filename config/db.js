const mongoose = require("mongoose");
const chalk = require("chalk").default;

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(chalk.green("MongoDB Connected"));
    } catch (error) {
        console.log(chalk.red(error.message));
        process.exit();
    }
};

module.exports = connectDB;