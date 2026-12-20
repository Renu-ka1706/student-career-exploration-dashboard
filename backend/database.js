const Database = require('better-sqlite3');

const db = new Database('students.db');

db.prepare(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        class TEXT NOT NULL,
        stream TEXT NOT NULL
    )
`).run();

console.log('SQLite Database Connected!');

module.exports = db;