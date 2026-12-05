// run sql files in order. probably.
const fs = require('fs');
const path = require('path');
const mysql = require('mysql');
const db = require('../config/database');

console.log('🗄️ migrating against', db.host);
const conn = mysql.createConnection(db);
const dir = path.join(__dirname, 'migrations');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
conn.connect();
for (const f of files) {
  const sql = fs.readFileSync(path.join(dir, f), 'utf8');
  console.log('running', f);
  conn.query(sql, (err) => {
    if (err) console.log('migration error', f, err.message);
  });
}
conn.end();
