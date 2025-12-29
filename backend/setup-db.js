const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

async function setup() {
    try {
        const connection = await mysql.createConnection({
            host: "localhost",
            user: "root",
            password: ""
        });

        console.log("Connected to MySQL server");

        await connection.query("CREATE DATABASE IF NOT EXISTS mushola_db");
        console.log("Database 'mushola_db' created or exists");

        await connection.changeUser({ database: "mushola_db" });

        const sqlPath = path.resolve(__dirname, "../database/mushola.sql");
        const sql = fs.readFileSync(sqlPath, "utf8");

        // Split statements by semicolon (simple approach)
        // Note: This might fail if SQL contains semicolons in strings. 
        // But usually imports are clean. Or execute as one bulk if supported.
        // driver support multiple statements if requested.

        // Enabling multipleStatements in connection
        const textConnection = await mysql.createConnection({
            host: "localhost",
            user: "root",
            password: "",
            database: "mushola_db",
            multipleStatements: true
        });

        await textConnection.query(sql);
        console.log("Imported mushola.sql");

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

setup();
