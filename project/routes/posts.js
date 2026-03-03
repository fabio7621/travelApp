const express = require('express');
const { getAllPosts } = require('../services/postService');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const posts = await getAllPosts();
    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch posts', error: error.message });
  }
});

module.exports = router;
