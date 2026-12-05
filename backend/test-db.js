
require("dotenv").config();

const db = require("./config/db");

async function testConnection() {
    let connection;

    try {
        connection = await db.getConnection();

        console.log("TiDB Cloud Connected Successfully!");

        const [rows] = await connection.query(
            "SELECT DATABASE() AS databaseName"
        );

        console.log("Connected Database:", rows[0].databaseName);

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exitCode = 1;

    } finally {
        if (connection) connection.release();
        await db.end();
    }
}

testConnection();
