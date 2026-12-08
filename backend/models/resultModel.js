const db = require("../config/db");

const Result = {

    saveResult: (userId, subject, score, totalQuestions, percentage, callback) => {

        const sql = `
        INSERT INTO quiz_results
        (user_id, subject, score, total_questions, percentage)
        VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [userId, subject, score, totalQuestions, percentage],
            callback
        );

    },

    getResultsByUser: (userId, callback) => {

        const sql = `
        SELECT
            id,
            subject,
            score,
            total_questions,
            percentage,
            created_at
        FROM quiz_results
        WHERE user_id=?
        ORDER BY created_at DESC
        `;

        db.query(sql, [userId], callback);

    }

};

module.exports = Result;