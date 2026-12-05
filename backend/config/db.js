
const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: process.env.TIDB_HOST,
    port: Number(process.env.TIDB_PORT || 4000),
    user: process.env.TIDB_USER,
    password: process.env.TIDB_PASSWORD,
    database: process.env.TIDB_DATABASE,

    // Secure TiDB Cloud connection
    ssl: process.env.TIDB_ENABLE_SSL === "true"
        ? { minVersion: "TLSv1.2" }
        : undefined,

    // Connection pool settings
    waitForConnections: true,
    connectionLimit: 5,
    maxIdle: 1,
    idleTimeout: 300000,
    queueLimit: 0,

    // Help prevent unexpected socket disconnections
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,

    connectTimeout: 20000
});

module.exports = db;
