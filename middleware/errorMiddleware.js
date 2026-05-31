const chalk = require("chalk").default;

const errorHandler = (error, req, res, next) => {

    console.log(chalk.red(error.message));

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message
        });
    }

    res.status(500).json({
        message: "Server Error"
    });
};

module.exports = errorHandler;