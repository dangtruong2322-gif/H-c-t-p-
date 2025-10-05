const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const { join } = require('path');

const file = join(__dirname, 'data', 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function init() {
  await db.read();
  db.data ||= { users: [], courses: [], reports: [] };
  await db.write();
}

module.exports = { db, init };
