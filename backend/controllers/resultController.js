const Result = require("../models/resultModel");

exports.saveResult = (req, res) => {

    const {
        userId,
        subject,
        score,
        totalQuestions
    } = req.body;

    if (
        !userId ||
        !subject ||
        score === undefined ||
        totalQuestions === undefined
    ) {

        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });

    }

    const percentage = Number(
        ((score / totalQuestions) * 100).toFixed(2)
    );

    Result.saveResult(
        userId,
        subject,
        score,
        totalQuestions,
        percentage,
        (err) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to Save Result"
                });

            }

            res.status(201).json({

                success: true,
                message: "Quiz Result Saved Successfully"

            });

        }
    );

};

exports.getResults = (req, res) => {

    const userId = req.params.userId;

    Result.getResultsByUser(userId, (err, results) => {

        if (err) {

             console.error(err);

             return res.status(500).json({
             success: false,
             message: err.message
    });

}

        res.status(200).json({

            success: true,
            results

        });

    });

};