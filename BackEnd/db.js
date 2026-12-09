
const mysql = require('mysql2');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

const envPath = path.join(__dirname, '.env');

console.log('ENV path:', envPath);
console.log('ENV file exists:', fs.existsSync(envPath));

const result = dotenv.config({
    path: envPath,
    debug: true
});

console.log('Loaded variables:', Object.keys(result.parsed || {}));

console.log('Environment check:', {
    host: !!process.env.DB_HOST,
    user: !!process.env.DB_USER,
    password: !!process.env.DB_PASSWORD,
    database: !!process.env.DB_NAME
});

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('MySQL Connection Failed:', err.message);
    } else {
        console.log('MySQL Connected Successfully!');
    }
});

module.exports = db;
