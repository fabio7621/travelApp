const fs = require('fs/promises');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

const getJsonPath = (filename) => path.join(dataDir, filename);

const readJson = async (filename) => {
  const fullPath = getJsonPath(filename);
  const content = await fs.readFile(fullPath, 'utf-8');
  return JSON.parse(content);
};

module.exports = {
  readJson,
};
