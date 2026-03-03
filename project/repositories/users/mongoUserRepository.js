const User = require('../../models/User');

const listUsers = async () => {
  const users = await User.find().select('-password').sort({ created_at: -1 });
  return users;
};

module.exports = {
  listUsers,
};
