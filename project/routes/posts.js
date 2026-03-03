const express = require('express');
const Post = require('../models/Post');
const { readJson } = require('../lib/jsonStore');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    if (process.env.DATA_SOURCE === 'json') {
      const posts = await readJson('posts.json');
      return res.json(posts);
    }

    const posts = await Post.find().sort({ created_at: -1 });
    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch posts', error: error.message });
  }
});

module.exports = router;
