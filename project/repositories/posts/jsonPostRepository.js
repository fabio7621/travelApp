const { readJson } = require('../../lib/jsonStore');

const listPosts = async () => {
  const posts = await readJson('posts.json');
  return posts;
};

module.exports = {
  listPosts,
};
