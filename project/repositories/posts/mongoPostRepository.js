const Post = require('../../models/Post');

const listPosts = async () => {
  const posts = await Post.find().sort({ created_at: -1 });
  return posts;
};

module.exports = {
  listPosts,
};
