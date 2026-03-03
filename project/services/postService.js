const jsonPostRepository = require('../repositories/posts/jsonPostRepository');
const mongoPostRepository = require('../repositories/posts/mongoPostRepository');

const getPostRepository = () => {
  return process.env.DATA_SOURCE === 'json' ? jsonPostRepository : mongoPostRepository;
};

const getAllPosts = async () => {
  const repository = getPostRepository();
  return repository.listPosts();
};

module.exports = {
  getAllPosts,
};
