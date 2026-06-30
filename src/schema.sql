-- کاربران

CREATE TABLE IF NOT EXISTS users (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    username TEXT NOT NULL UNIQUE,

    password TEXT NOT NULL,

    fullname TEXT,

    active INTEGER DEFAULT 1,

    created_at TEXT NOT NULL

);

-- تنظیمات

CREATE TABLE IF NOT EXISTS settings (

    key TEXT PRIMARY KEY,

    value TEXT NOT NULL

);

INSERT OR IGNORE INTO settings VALUES
('currency','rial');

INSERT OR IGNORE INTO settings VALUES
('theme','light');

INSERT OR IGNORE INTO settings VALUES
('version','0.2.1');