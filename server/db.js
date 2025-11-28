const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, 'data.json');

function ensureFile() {
  if (!fs.existsSync(DATA_PATH)) {
    const initial = { users: [], events: [], registrations: [] };
    fs.writeFileSync(DATA_PATH, JSON.stringify(initial, null, 2));
  }
}

function read() {
  ensureFile();
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

function write(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
  getData: () => read(),
  saveData: (data) => write(data),
};

