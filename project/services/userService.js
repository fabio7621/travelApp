const jsonUserRepository = require('../repositories/users/jsonUserRepository');
const mongoUserRepository = require('../repositories/users/mongoUserRepository');

const getUserRepository = () => {
  return process.env.DATA_SOURCE === 'json' ? jsonUserRepository : mongoUserRepository;
};

const stripPassword = (user) => {
  const plainUser = user && typeof user.toObject === 'function' ? user.toObject() : user;
  const { password, ...safeUser } = plainUser;
  return safeUser;
};

const getAllUsers = async () => {
  const repository = getUserRepository();
  const users = await repository.listUsers();
  return users.map(stripPassword);
};

module.exports = {
  getAllUsers,
};
