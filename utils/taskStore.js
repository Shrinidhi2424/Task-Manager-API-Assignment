// utils/taskStore.js
const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'tasks.json');

async function loadTasks() {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (err) {
    // If file doesn't exist or parse error, return empty list
    return [];
  }
}

async function saveTasks(tasks) {
  const content = JSON.stringify(tasks, null, 2);
  await fs.writeFile(DATA_FILE, content, 'utf-8');
}

module.exports = { loadTasks, saveTasks, DATA_FILE };
