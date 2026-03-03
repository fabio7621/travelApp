const { readJson } = require('../../lib/jsonStore');

const listUsers = async () => {
  const users = await readJson('users.json');
  return users;
};

module.exports = {
  listUsers,
};
