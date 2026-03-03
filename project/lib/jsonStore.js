const fs = require('fs/promises');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

const readJson = async (filename) => {
  const filePath = path.join(dataDir, filename);
  const content = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(content);
};

module.exports = {
  readJson,
};
